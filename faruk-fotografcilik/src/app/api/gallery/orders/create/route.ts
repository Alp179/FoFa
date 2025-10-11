import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'
import { generateOrderNumber } from '@/lib/utils/price'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, customerInfo, items, totalAmount, shippingAddress, notes } = body

    // Validasyon
    if (!type || !customerInfo || !totalAmount) {
      return NextResponse.json(
        { error: 'Eksik bilgiler' },
        { status: 400 }
      )
    }

    const supabase = createServiceClient()
    const orderNumber = generateOrderNumber()

    // Sipariş tipine göre farklı tablolara kaydet
    if (type === 'shop') {
      // Mağaza siparişi
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          customer_name: customerInfo.name,
          customer_phone: customerInfo.phone,
          customer_email: customerInfo.email,
          shipping_address: shippingAddress,
          total_amount: totalAmount,
          payment_status: 'pending'
        })
        .select()
        .single()

      if (orderError) throw orderError

      // Sipariş ürünlerini ekle
      if (items && items.length > 0) {
        const orderItems = items.map((item: any) => ({
          order_id: order.id,
          product_id: item.productId,
          quantity: item.quantity,
          unit_price: item.price,
          subtotal: item.price * item.quantity
        }))

        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems)

        if (itemsError) throw itemsError
      }

      return NextResponse.json({
        success: true,
        orderId: order.id,
        orderNumber: order.order_number
      })

    } else if (type === 'developing') {
      // Film banyo siparişi
      const { data: order, error } = await supabase
        .from('developing_orders')
        .insert({
          order_number: orderNumber,
          customer_name: customerInfo.name,
          customer_phone: customerInfo.phone,
          customer_email: customerInfo.email,
          film_type: items.filmType,
          film_count: items.filmCount,
          notes: notes || null,
          total_amount: totalAmount,
          payment_status: 'pending'
        })
        .select()
        .single()

      if (error) throw error

      return NextResponse.json({
        success: true,
        orderId: order.id,
        orderNumber: order.order_number
      })

    } else if (type === 'print') {
      // Baskı siparişi
      const { data: order, error: orderError } = await supabase
        .from('print_orders')
        .insert({
          order_number: orderNumber,
          customer_name: customerInfo.name,
          customer_phone: customerInfo.phone,
          customer_email: customerInfo.email,
          shipping_address: shippingAddress,
          total_amount: totalAmount,
          payment_status: 'pending'
        })
        .select()
        .single()

      if (orderError) throw orderError

      // Baskı öğelerini ekle
      if (items && items.length > 0) {
        const printItems = items.map((item: any) => ({
          print_order_id: order.id,
          photo_url: item.photoUrl,
          size: item.size,
          paper_type: item.paperType,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          subtotal: item.subtotal
        }))

        const { error: itemsError } = await supabase
          .from('print_order_items')
          .insert(printItems)

        if (itemsError) throw itemsError
      }

      return NextResponse.json({
        success: true,
        orderId: order.id,
        orderNumber: order.order_number
      })
    }

    return NextResponse.json(
      { error: 'Geçersiz sipariş tipi' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Sipariş oluşturulamadı' },
      { status: 500 }
    )
  }
}