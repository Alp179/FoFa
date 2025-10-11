'use client'

import { useEffect, useState } from 'react'
import styled from 'styled-components'
import toast, { Toaster } from 'react-hot-toast'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { createClient } from '@/lib/supabase/client'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils/price'

interface Product {
  id: string
  name: string
  category: string
  description: string
  price: number
  image_url: string | null
  in_stock: boolean
}

export default function MagazaPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    async function fetchProducts() {
      console.log('Fetching products...')
      const supabase = createClient()
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('in_stock', true)
        .order('category')

      console.log('Data:', data)
      console.log('Error:', error)

      if (error) {
        console.error('Error fetching products:', error)
        toast.error('Ürünler yüklenirken bir hata oluştu', {
          duration: 3000,
          position: 'top-center',
        })
      } else {
        setProducts(data || [])
      }
      setLoading(false)
    }

    fetchProducts()
  }, [])

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter)

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image_url: product.image_url || undefined,
      category: product.category
    })
    
    toast.success(`${product.name} sepete eklendi! 🎬`, {
      duration: 3000,
      position: 'bottom-right',
    })
  }

  return (
    <PageWrapper>
      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#363636',
            padding: '16px',
            borderRadius: '12px',
            fontSize: '14px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Header />
      
      <Main>
        <Container>
          <PageHeader>
            <PageTitle>Film Mağazası</PageTitle>
            <PageSubtitle>35mm ve 120mm formatında analog filmler</PageSubtitle>
          </PageHeader>

          <FilterBar>
            <FilterButton 
              $active={filter === 'all'} 
              onClick={() => setFilter('all')}
            >
              Tümü
            </FilterButton>
            <FilterButton 
              $active={filter === '35mm-color'} 
              onClick={() => setFilter('35mm-color')}
            >
              35mm Renkli
            </FilterButton>
            <FilterButton 
              $active={filter === '35mm-bw'} 
              onClick={() => setFilter('35mm-bw')}
            >
              35mm Siyah Beyaz
            </FilterButton>
            <FilterButton 
              $active={filter === '120mm-color'} 
              onClick={() => setFilter('120mm-color')}
            >
              120mm Renkli
            </FilterButton>
            <FilterButton 
              $active={filter === '120mm-bw'} 
              onClick={() => setFilter('120mm-bw')}
            >
              120mm Siyah Beyaz
            </FilterButton>
          </FilterBar>

          {loading ? (
            <LoadingText>Ürünler yükleniyor...</LoadingText>
          ) : (
            <ProductGrid>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id}>
                  <ProductImage>
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} />
                    ) : (
                      <PlaceholderImage>🎞️</PlaceholderImage>
                    )}
                  </ProductImage>
                  <ProductInfo>
                    <ProductName>{product.name}</ProductName>
                    <ProductDescription>{product.description}</ProductDescription>
                    <ProductPrice>{formatPrice(product.price)}</ProductPrice>
                    <AddToCartButton onClick={() => handleAddToCart(product)}>
                      Sepete Ekle
                    </AddToCartButton>
                  </ProductInfo>
                </ProductCard>
              ))}
            </ProductGrid>
          )}

          {!loading && filteredProducts.length === 0 && (
            <EmptyState>Bu kategoride ürün bulunamadı.</EmptyState>
          )}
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

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(12)};
`

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['4xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const PageSubtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const FilterBar = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(3)};
  margin-bottom: ${({ theme }) => theme.spacing(10)};
  flex-wrap: wrap;
  justify-content: center;
`

const FilterButton = styled.button<{ $active: boolean }>`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.fast};
  
  background: ${({ theme, $active }) => 
    $active ? theme.colors.primary.main : theme.colors.background.paper};
  color: ${({ theme, $active }) => 
    $active ? theme.colors.text.inverse : theme.colors.text.primary};
  border: 2px solid ${({ theme, $active }) => 
    $active ? theme.colors.primary.main : theme.colors.grey[300]};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing(8)};
`

const ProductCard = styled.div`
  background: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  transition: all ${({ theme }) => theme.transitions.base};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
    border-color: ${({ theme }) => theme.colors.primary.light};
  }
`

const ProductImage = styled.div`
  width: 100%;
  height: 250px;
  background: ${({ theme }) => theme.colors.grey[100]};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const PlaceholderImage = styled.div`
  font-size: 5rem;
`

const ProductInfo = styled.div`
  padding: ${({ theme }) => theme.spacing(6)};
`

const ProductName = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const ProductDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  line-height: 1.6;
`

const ProductPrice = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const AddToCartButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(3)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-1px);
  }
`

const LoadingText = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(20)};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(20)};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
`