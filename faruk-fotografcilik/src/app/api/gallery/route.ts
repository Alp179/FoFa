import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const { phone } = await request.json()

    if (!phone) {
      return NextResponse.json(
        { error: 'Telefon numarası gerekli' },
        { status: 400 }
      )
    }

    const supabase = createServiceClient()

    // Telefon numarasına ait, süresi dolmamış filmleri bul
    const { data: films, error: filmsError } = await supabase
      .from('developed_films')
      .select(`
        id,
        created_at,
        expires_at,
        film_photos (
          id,
          photo_url,
          thumbnail_url,
          sequence_number
        )
      `)
      .eq('customer_phone', phone)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })

    if (filmsError) {
      console.error('Database error:', filmsError)
      return NextResponse.json(
        { error: 'Veritabanı hatası' },
        { status: 500 }
      )
    }

    // Fotoğrafları sequence_number'a göre sırala
    const filmsWithSortedPhotos = films?.map(film => ({
      ...film,
      film_photos: film.film_photos?.sort((a, b) => 
        (a.sequence_number || 0) - (b.sequence_number || 0)
      ) || []
    })) || []

    return NextResponse.json({
      success: true,
      films: filmsWithSortedPhotos,
      count: filmsWithSortedPhotos.length
    })

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    )
  }
}