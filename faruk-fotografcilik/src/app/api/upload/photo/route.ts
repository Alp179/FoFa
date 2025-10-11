import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const orderId = formData.get('orderId') as string

    if (!file || !orderId) {
      return NextResponse.json(
        { error: 'Dosya ve sipariş ID gerekli' },
        { status: 400 }
      )
    }

    // Dosya boyutu kontrolü (50MB)
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Dosya boyutu 50MB\'dan küçük olmalı' },
        { status: 400 }
      )
    }

    // Dosya tipi kontrolü
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/tiff']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Sadece JPG, PNG ve TIFF formatları desteklenir' },
        { status: 400 }
      )
    }

    const supabase = createServiceClient()

    // Benzersiz dosya adı oluştur
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(7)
    const fileExt = file.name.split('.').pop()
    const fileName = `${orderId}/${timestamp}-${randomStr}.${fileExt}`

    // Dosyayı ArrayBuffer'a çevir
    const arrayBuffer = await file.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)

    // Supabase Storage'a yükle
    const { data, error } = await supabase.storage
      .from('uploaded-photos')
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: false
      })

    if (error) {
      console.error('Storage error:', error)
      return NextResponse.json(
        { error: 'Dosya yüklenemedi' },
        { status: 500 }
      )
    }

    // Public URL oluştur
    const { data: { publicUrl } } = supabase.storage
      .from('uploaded-photos')
      .getPublicUrl(fileName)

    return NextResponse.json({
      success: true,
      fileName: data.path,
      url: publicUrl
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Sunucu hatası' },
      { status: 500 }
    )
  }
}
