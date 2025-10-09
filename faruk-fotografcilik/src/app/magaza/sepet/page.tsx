'use client'

import styled from 'styled-components'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils/price'
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '@/lib/constants/prices'

export default function SepetPage() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore()
  const subtotal = getTotal()
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = subtotal + shippingFee

  if (items.length === 0) {
    return (
      <PageWrapper>
        <Header />
        <Main>
          <Container>
            <EmptyCart>
              <EmptyIcon>🛒</EmptyIcon>
              <EmptyTitle>Sepetiniz Boş</EmptyTitle>
              <EmptyText>Henüz sepetinize ürün eklemediniz.</EmptyText>
              <BackButton href="/magaza">Alışverişe Başla</BackButton>
            </EmptyCart>
          </Container>
        </Main>
        <Footer />
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <PageTitle>Sepetim</PageTitle>

          <CartContent>
            <CartItems>
              {items.map((item) => (
                <CartItem key={item.id}>
                  <ItemImage>
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} />
                    ) : (
                      <PlaceholderImage>🎞️</PlaceholderImage>
                    )}
                  </ItemImage>

                  <ItemInfo>
                    <ItemName>{item.name}</ItemName>
                    <ItemPrice>{formatPrice(item.price)}</ItemPrice>
                  </ItemInfo>

                  <QuantityControl>
                    <QuantityButton 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </QuantityButton>
                    <QuantityDisplay>{item.quantity}</QuantityDisplay>
                    <QuantityButton 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </QuantityButton>
                  </QuantityControl>

                  <ItemTotal>{formatPrice(item.price * item.quantity)}</ItemTotal>

                  <RemoveButton onClick={() => removeItem(item.id)}>
                    ✕
                  </RemoveButton>
                </CartItem>
              ))}
            </CartItems>

            <CartSummary>
              <SummaryTitle>Sipariş Özeti</SummaryTitle>
              
              <SummaryRow>
                <SummaryLabel>Ara Toplam</SummaryLabel>
                <SummaryValue>{formatPrice(subtotal)}</SummaryValue>
              </SummaryRow>

              <SummaryRow>
                <SummaryLabel>Kargo</SummaryLabel>
                <SummaryValue>
                  {shippingFee === 0 ? (
                    <FreeShipping>Ücretsiz</FreeShipping>
                  ) : (
                    formatPrice(shippingFee)
                  )}
                </SummaryValue>
              </SummaryRow>

              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <ShippingInfo>
                  {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} değerinde daha ürün ekleyin, 
                  kargo ücretsiz olsun!
                </ShippingInfo>
              )}

              <Divider />

              <SummaryRow>
                <TotalLabel>Toplam</TotalLabel>
                <TotalValue>{formatPrice(total)}</TotalValue>
              </SummaryRow>

              <CheckoutButton href="/magaza/odeme">
                Ödemeye Geç
              </CheckoutButton>

              <ClearButton onClick={clearCart}>
                Sepeti Temizle
              </ClearButton>
            </CartSummary>
          </CartContent>
        </Container>
      </Main>

      <Footer />
    </PageWrapper>
  )
}

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const Main = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing(12)} 0;
`

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing(6)};
`

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['4xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(10)};
`

const CartContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: ${({ theme }) => theme.spacing(8)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
`

const CartItem = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: ${({ theme }) => theme.spacing(4)};
  align-items: center;
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 80px 1fr;
    gap: ${({ theme }) => theme.spacing(3)};
  }
`

const ItemImage = styled.div`
  width: 100px;
  height: 100px;
  background: ${({ theme }) => theme.colors.grey[100]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const PlaceholderImage = styled.div`
  font-size: 3rem;
`

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`

const ItemName = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const ItemPrice = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing(1)};
`

const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
  }
`

const QuantityDisplay = styled.div`
  min-width: 32px;
  text-align: center;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`

const ItemTotal = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
`

const RemoveButton = styled.button`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.text.secondary};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.error};
    transform: scale(1.2);
  }
`

const CartSummary = styled.div`
  background: ${({ theme }) => theme.colors.background.paper};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: ${({ theme }) => theme.spacing(6)};
  height: fit-content;
  position: sticky;
  top: 100px;
`

const SummaryTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  color: ${({ theme }) => theme.colors.text.primary};
`

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const SummaryLabel = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
`

const SummaryValue = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const FreeShipping = styled.span`
  color: ${({ theme }) => theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`

const ShippingInfo = styled.div`
  padding: ${({ theme }) => theme.spacing(3)};
  background: ${({ theme }) => theme.colors.accent.main}20;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.accent.dark};
  margin: ${({ theme }) => theme.spacing(3)} 0;
`

const Divider = styled.hr`
  border: none;
  border-top: 2px solid ${({ theme }) => theme.colors.grey[200]};
  margin: ${({ theme }) => theme.spacing(4)} 0;
`

const TotalLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const TotalValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
`

const CheckoutButton = styled(Link)`
  display: block;
  width: 100%;
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  text-align: center;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  margin-top: ${({ theme }) => theme.spacing(6)};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-2px);
  }
`

const ClearButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(3)};
  margin-top: ${({ theme }) => theme.spacing(3)};
  color: ${({ theme }) => theme.colors.error};
  border: 2px solid ${({ theme }) => theme.colors.error};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.error};
    color: ${({ theme }) => theme.colors.text.inverse};
  }
`

const EmptyCart = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(20)} 0;
`

const EmptyIcon = styled.div`
  font-size: 6rem;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const EmptyTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  color: ${({ theme }) => theme.colors.text.primary};
`

const EmptyText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
`

const BackButton = styled(Link)`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-2px);
  }
`