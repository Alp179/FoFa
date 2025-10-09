'use client'

import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { PRINT_SIZES, PAPER_TYPES, PRINT_BASE_PRICES, type PrintSize, type PaperType } from '@/lib/constants/prices'
import { calculatePrintPrice, formatPrice } from '@/lib/utils/price'

interface PhotoOption {
  id: string
  name: string
  preview: string
  size: PrintSize
  paperType: PaperType
  quantity: number
}

export default function SeceneklerPage() {
  const router = useRouter()
  const [photos, setPhotos] = useState<PhotoOption[]>([])
  const [showCount, setShowCount] = useState(5)

  useEffect(() => {
    const savedPhotos = localStorage.getItem('print_photos')
    if (!savedPhotos) {
      router.push('/baski-siparisi')
      return
    }

    const parsed = JSON.parse(savedPhotos)
    const initialPhotos: PhotoOption[] = parsed.map((p: any) => ({
      ...p,
      size: '10x15' as PrintSize,
      paperType: 'parlak' as PaperType,
      quantity: 1
    }))
    setPhotos(initialPhotos)
  }, [router])

  const updatePhoto = (id: string, updates: Partial<PhotoOption>) => {
    setPhotos(prev => prev.map(p => 
      p.id === id ? { ...p, ...updates } : p
    ))
  }

  const calculateOrderSummary = () => {
    const sizeGroups: Record<PrintSize, Array<{ paperType: PaperType; quantity: number }>> = {} as any
    
    photos.forEach(photo => {
      if (!sizeGroups[photo.size]) {
        sizeGroups[photo.size] = []
      }
      sizeGroups[photo.size].push({ paperType: photo.paperType, quantity: photo.quantity })
    })
    
    const breakdown: Record<PrintSize, { count: number; subtotal: number }> = {} as any
    let total = 0
    
    Object.entries(sizeGroups).forEach(([size, items]) => {
      const printSize = size as PrintSize
      const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
      
      let sizeSubtotal = 0
      items.forEach(item => {
        const price = calculatePrintPrice(printSize, item.paperType, totalQuantity)
        const itemRatio = item.quantity / totalQuantity
        sizeSubtotal += price * itemRatio
      })
      
      breakdown[printSize] = {
        count: totalQuantity,
        subtotal: sizeSubtotal
      }
      
      total += sizeSubtotal
    })
    
    return { total, breakdown }
  }

  const handleContinue = () => {
    localStorage.setItem('print_options', JSON.stringify(photos))
    const summary = calculateOrderSummary()
    alert(`Toplam: ${formatPrice(summary.total)}\n\nÖdeme entegrasyonu yakında eklenecek!`)
  }

  if (photos.length === 0) {
    return null
  }

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <PageHeader>
            <PageTitle>Baskı Seçenekleri</PageTitle>
            <PageSubtitle>
              Her fotoğraf için boyut, kağıt tipi ve adet belirleyin
            </PageSubtitle>
          </PageHeader>

          <Steps>
            <Step>
              <StepNumber>✓</StepNumber>
              <StepLabel>Fotoğraf Yükle</StepLabel>
            </Step>
            <StepLine />
            <Step $active>
              <StepNumber>2</StepNumber>
              <StepLabel>Seçenekler</StepLabel>
            </Step>
            <StepLine />
            <Step>
              <StepNumber>3</StepNumber>
              <StepLabel>Ödeme</StepLabel>
            </Step>
          </Steps>

          <ContentGrid>
            <div>
              <BulkActionsCard>
                <BulkHeader>
                  <BulkIconWrapper>
                    <BulkIcon>⚡</BulkIcon>
                  </BulkIconWrapper>
                  <div>
                    <BulkTitle>Toplu İşlemler</BulkTitle>
                    <BulkDescription>
                      Tüm fotoğraflarınıza aynı anda uygulamak için hızlı seçenekler
                    </BulkDescription>
                  </div>
                </BulkHeader>
                
                <BulkGrid>
                  <BulkCard>
                    <BulkCardHeader>
                      <BulkCardIcon>📏</BulkCardIcon>
                      <BulkCardTitle>Boyut</BulkCardTitle>
                    </BulkCardHeader>
                    <Select
                      value=""
                      onChange={(e) => {
                        const size = e.target.value as PrintSize
                        if (size) {
                          setPhotos(prev => prev.map(p => ({ ...p, size })))
                        }
                      }}
                    >
                      <option value="">Seçiniz...</option>
                      {PRINT_SIZES.map(size => (
                        <option key={size} value={size}>{size} cm</option>
                      ))}
                    </Select>
                  </BulkCard>

                  <BulkCard>
                    <BulkCardHeader>
                      <BulkCardIcon>📄</BulkCardIcon>
                      <BulkCardTitle>Kağıt Tipi</BulkCardTitle>
                    </BulkCardHeader>
                    <BulkButtonGroup>
                      <BulkButton
                        type="button"
                        onClick={() => setPhotos(prev => prev.map(p => ({ ...p, paperType: 'mat' })))}
                      >
                        Mat
                      </BulkButton>
                      <BulkButton
                        type="button"
                        onClick={() => setPhotos(prev => prev.map(p => ({ ...p, paperType: 'parlak' })))}
                      >
                        Parlak
                      </BulkButton>
                    </BulkButtonGroup>
                  </BulkCard>

                  <BulkCard>
                    <BulkCardHeader>
                      <BulkCardIcon>🔢</BulkCardIcon>
                      <BulkCardTitle>Adet</BulkCardTitle>
                    </BulkCardHeader>
                    <BulkQuantityControl>
                      <BulkQuantityButton
                        type="button"
                        onClick={() => {
                          setPhotos(prev => prev.map(p => ({ ...p, quantity: Math.max(1, p.quantity - 1) })))
                        }}
                      >
                        −
                      </BulkQuantityButton>
                      <BulkQuantityLabel>Tümü</BulkQuantityLabel>
                      <BulkQuantityButton
                        type="button"
                        onClick={() => {
                          setPhotos(prev => prev.map(p => ({ ...p, quantity: p.quantity + 1 })))
                        }}
                      >
                        +
                      </BulkQuantityButton>
                    </BulkQuantityControl>
                  </BulkCard>
                </BulkGrid>
              </BulkActionsCard>

              <PhotoList>
                {photos.slice(0, showCount).map((photo) => {
                  const itemPrice = calculatePrintPrice(photo.size, photo.paperType, photo.quantity)
                  
                  return (
                    <PhotoItem key={photo.id}>
                      <PhotoPreview>
                        <img src={photo.preview} alt={photo.name} />
                      </PhotoPreview>

                      <PhotoOptions>
                        <PhotoName>{photo.name}</PhotoName>

                        <OptionGroup>
                          <OptionLabel>Boyut</OptionLabel>
                          <Select
                            value={photo.size}
                            onChange={(e) => updatePhoto(photo.id, { size: e.target.value as PrintSize })}
                          >
                            {PRINT_SIZES.map(size => (
                              <option key={size} value={size}>{size} cm</option>
                            ))}
                          </Select>
                        </OptionGroup>

                        <OptionGroup>
                          <OptionLabel>Kağıt Tipi</OptionLabel>
                          <RadioGroup>
                            {PAPER_TYPES.map(type => (
                              <RadioLabel key={type}>
                                <input
                                  type="radio"
                                  name={`paper-${photo.id}`}
                                  value={type}
                                  checked={photo.paperType === type}
                                  onChange={(e) => updatePhoto(photo.id, { paperType: e.target.value as PaperType })}
                                />
                                <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                              </RadioLabel>
                            ))}
                          </RadioGroup>
                        </OptionGroup>

                        <OptionGroup>
                          <OptionLabel>Adet</OptionLabel>
                          <QuantityControl>
                            <QuantityButton
                              type="button"
                              onClick={() => updatePhoto(photo.id, { quantity: Math.max(1, photo.quantity - 1) })}
                            >
                              −
                            </QuantityButton>
                            <QuantityInput
                              type="number"
                              min="1"
                              value={photo.quantity}
                              onChange={(e) => updatePhoto(photo.id, { quantity: parseInt(e.target.value) || 1 })}
                            />
                            <QuantityButton
                              type="button"
                              onClick={() => updatePhoto(photo.id, { quantity: photo.quantity + 1 })}
                            >
                              +
                            </QuantityButton>
                          </QuantityControl>
                        </OptionGroup>

                        <ItemPrice>
                          <PriceInfo>
                            <PriceLabel>Ara Toplam:</PriceLabel>
                            <PriceBreakdown>
                              {photo.quantity > 1 && (
                                <UnitPrice>
                                  {formatPrice(itemPrice / photo.quantity)} / adet
                                </UnitPrice>
                              )}
                            </PriceBreakdown>
                          </PriceInfo>
                          <PriceValue>{formatPrice(itemPrice)}</PriceValue>
                        </ItemPrice>
                      </PhotoOptions>
                    </PhotoItem>
                  )
                })}
              </PhotoList>

              {showCount < photos.length && (
                <LoadMoreSection>
                  <LoadMoreInfo>
                    {photos.length - showCount} fotoğraf daha var
                  </LoadMoreInfo>
                  <LoadMoreButton onClick={() => setShowCount(prev => prev + 5)}>
                    Daha Fazla Göster ({Math.min(5, photos.length - showCount)})
                  </LoadMoreButton>
                </LoadMoreSection>
              )}

              {showCount > 5 && showCount >= photos.length && (
                <CollapseButton onClick={() => setShowCount(5)}>
                  ↑ Daralt
                </CollapseButton>
              )}
            </div>

            <Sidebar>
              <SummaryBox>
                <SummaryTitle>Sipariş Özeti</SummaryTitle>

                <SummaryDetails>
                  <SummaryRow>
                    <span>Toplam Fotoğraf</span>
                    <span>{photos.length} adet</span>
                  </SummaryRow>
                  <SummaryRow>
                    <span>Toplam Baskı</span>
                    <span>{photos.reduce((sum, p) => sum + p.quantity, 0)} adet</span>
                  </SummaryRow>
                  
                  <SizeSummary>
                    <SizeSummaryTitle>Boyutlara Göre Fiyatlandırma:</SizeSummaryTitle>
                    {(() => {
                      const summary = calculateOrderSummary()
                      return PRINT_SIZES.map(size => {
                        const sizeData = summary.breakdown[size]
                        if (sizeData && sizeData.count > 0) {
                          return (
                            <SizeRowDetailed key={size}>
                              <SizeInfo>
                                <SizeName>{size} cm</SizeName>
                                <SizeCount>{sizeData.count} adet</SizeCount>
                              </SizeInfo>
                              <SizePrice>{formatPrice(sizeData.subtotal)}</SizePrice>
                            </SizeRowDetailed>
                          )
                        }
                        return null
                      })
                    })()}
                  </SizeSummary>
                </SummaryDetails>

                <Divider />
                
                <DiscountAlert>
                  <AlertIcon>🎉</AlertIcon>
                  <AlertText>
                    {(() => {
                      const summary = calculateOrderSummary()
                      
                      let closestToDiscount: { size: PrintSize; needed: number; threshold: number } | null = null
                      let minNeeded = Infinity
                      
                      PRINT_SIZES.forEach(size => {
                        const sizeData = summary.breakdown[size]
                        if (sizeData && sizeData.count > 0) {
                          const breakpoints = PRINT_BASE_PRICES[size]
                          const nextBreakpoint = breakpoints.find(bp => bp.min > sizeData.count)
                          
                          if (nextBreakpoint) {
                            const needed = nextBreakpoint.min - sizeData.count
                            if (needed < minNeeded) {
                              minNeeded = needed
                              closestToDiscount = {
                                size,
                                needed,
                                threshold: nextBreakpoint.min
                              }
                            }
                          }
                        }
                      })
                      
                      const hasActiveDiscount = PRINT_SIZES.some(size => {
                        const sizeData = summary.breakdown[size]
                        return sizeData && sizeData.count >= 10
                      })
                      
                      if (hasActiveDiscount && !closestToDiscount) {
                        return <strong>🎊 Harika! Tüm boyutlarda en iyi fiyatları alıyorsunuz!</strong>
                      }
                      
                      if (closestToDiscount) {
                        const currentCount = summary.breakdown[closestToDiscount.size]?.count || 0
                        return (
                          <>
                            <strong>{closestToDiscount.size} cm</strong> boyutunda{' '}
                            <strong>{closestToDiscount.needed} adet</strong> daha fotoğraf ekleyin,{' '}
                            <strong>{closestToDiscount.threshold}</strong> adetten sonra indirimli fiyat devreye girsin!
                            {currentCount >= 10 && ' 💰'}
                          </>
                        )
                      }
                      
                      return 'Daha fazla fotoğraf ekleyerek indirimli fiyatlardan yararlanın!'
                    })()}
                  </AlertText>
                </DiscountAlert>

                <TotalRow>
                  <TotalLabel>Toplam Tutar</TotalLabel>
                  <TotalPrice>{formatPrice(calculateOrderSummary().total)}</TotalPrice>
                </TotalRow>

                <ActionButtons>
                  <BackButton onClick={() => router.back()}>
                    ← Geri Dön
                  </BackButton>
                  <ContinueButton onClick={handleContinue}>
                    Ödemeye Geç
                  </ContinueButton>
                </ActionButtons>
              </SummaryBox>

              <PriceGuideBox>
                <PriceGuideTitle>💰 Fiyat Rehberi</PriceGuideTitle>
                <PriceGuideSubtitle>Miktar arttıkça birim fiyat düşer!</PriceGuideSubtitle>
                
                <PriceTable>
                  <PriceTableRow $header>
                    <PriceTableCell>Adet</PriceTableCell>
                    <PriceTableCell>10x15</PriceTableCell>
                    <PriceTableCell>13x18</PriceTableCell>
                    <PriceTableCell>15x21</PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow>
                    <PriceTableCell>1-9</PriceTableCell>
                    <PriceTableCell>5₺</PriceTableCell>
                    <PriceTableCell>8₺</PriceTableCell>
                    <PriceTableCell>12₺</PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow $highlight>
                    <PriceTableCell><strong>10-49</strong></PriceTableCell>
                    <PriceTableCell><strong>4.5₺</strong></PriceTableCell>
                    <PriceTableCell><strong>7₺</strong></PriceTableCell>
                    <PriceTableCell><strong>10₺</strong></PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow $highlight>
                    <PriceTableCell><strong>50-99</strong></PriceTableCell>
                    <PriceTableCell><strong>4₺</strong></PriceTableCell>
                    <PriceTableCell><strong>6₺</strong></PriceTableCell>
                    <PriceTableCell><strong>9₺</strong></PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow $highlight>
                    <PriceTableCell><strong>100+</strong></PriceTableCell>
                    <PriceTableCell><DiscountPrice>3.5₺</DiscountPrice></PriceTableCell>
                    <PriceTableCell><DiscountPrice>5.5₺</DiscountPrice></PriceTableCell>
                    <PriceTableCell><DiscountPrice>8₺</DiscountPrice></PriceTableCell>
                  </PriceTableRow>
                </PriceTable>
                
                <ExpandablePrices>
                  <ExpandableHeader>20x30 ve 30x40 boyutları için →</ExpandableHeader>
                  <SmallPriceTable>
                    <PriceTableRow $header>
                      <PriceTableCell>Adet</PriceTableCell>
                      <PriceTableCell>20x30</PriceTableCell>
                      <PriceTableCell>30x40</PriceTableCell>
                    </PriceTableRow>
                    <PriceTableRow>
                      <PriceTableCell>1-9</PriceTableCell>
                      <PriceTableCell>25₺</PriceTableCell>
                      <PriceTableCell>50₺</PriceTableCell>
                    </PriceTableRow>
                    <PriceTableRow $highlight>
                      <PriceTableCell><strong>10-49</strong></PriceTableCell>
                      <PriceTableCell><strong>22₺</strong></PriceTableCell>
                      <PriceTableCell><strong>45₺</strong></PriceTableCell>
                    </PriceTableRow>
                    <PriceTableRow $highlight>
                      <PriceTableCell><strong>50-99</strong></PriceTableCell>
                      <PriceTableCell><strong>20₺</strong></PriceTableCell>
                      <PriceTableCell><strong>40₺</strong></PriceTableCell>
                    </PriceTableRow>
                    <PriceTableRow $highlight>
                      <PriceTableCell><strong>100+</strong></PriceTableCell>
                      <PriceTableCell><DiscountPrice>18₺</DiscountPrice></PriceTableCell>
                      <PriceTableCell><DiscountPrice>35₺</DiscountPrice></PriceTableCell>
                    </PriceTableRow>
                  </SmallPriceTable>
                </ExpandablePrices>
                
                <PriceNote>
                  ℹ️ Parlak kağıt mat kağıda göre %10 daha fazladır
                </PriceNote>
              </PriceGuideBox>

              <InfoBox>
                <InfoTitle>💡 İpucu</InfoTitle>
                <InfoText>
                  Aynı fotoğraftan fazla sayıda bastırarak birim fiyattan indirim kazanabilirsiniz!
                </InfoText>
              </InfoBox>

              <InfoBox>
                <InfoTitle>📦 Teslimat</InfoTitle>
                <InfoText>
                  Siparişiniz özenle paketlenerek 2-3 iş günü içinde kargoya verilir.
                </InfoText>
              </InfoBox>
            </Sidebar>
          </ContentGrid>
        </Container>
      </Main>

      <Footer />
    </PageWrapper>
  )
}

// Styled Components
const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const Main = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing(12)} 0;
  background: ${({ theme }) => theme.colors.grey[50]};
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

const Steps = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing(12)};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`

const Step = styled.div<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  opacity: ${({ $active }) => $active ? 1 : 0.5};
`

const StepNumber = styled.div`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
`

const StepLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
`

const StepLine = styled.div`
  width: 80px;
  height: 2px;
  background: ${({ theme }) => theme.colors.grey[300]};
  margin: 0 ${({ theme }) => theme.spacing(4)};
`

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: ${({ theme }) => theme.spacing(8)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`

const BulkActionsCard = styled.div`
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.main} 0%, 
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  padding: ${({ theme }) => theme.spacing(8)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  box-shadow: ${({ theme }) => theme.shadows.xl};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
  border: 3px solid ${({ theme }) => theme.colors.primary.light};
`

const BulkHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(4)};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  color: ${({ theme }) => theme.colors.text.inverse};
`

const BulkIconWrapper = styled.div`
  width: 60px;
  height: 60px;
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${({ theme }) => theme.shadows.lg};
`

const BulkIcon = styled.div`
  font-size: 3rem;
  flex-shrink: 0;
`

const BulkTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.inverse};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const BulkDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.grey[100]};
`

const BulkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(4)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const BulkCard = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }
`

const BulkCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const BulkCardIcon = styled.div`
  font-size: 1.5rem;
`

const BulkCardTitle = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
`

const BulkButtonGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(2)};
`

const BulkButton = styled.button`
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const BulkQuantityControl = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: ${({ theme }) => theme.spacing(2)};
  align-items: center;
`

const BulkQuantityButton = styled.button`
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const BulkQuantityLabel = styled.div`
  text-align: center;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary.main};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`

const PhotoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(6)};
`

const PhotoItem = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: ${({ theme }) => theme.spacing(6)};
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const PhotoPreview = styled.div`
  width: 200px;
  height: 200px;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.grey[100]};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 100%;
    height: 250px;
  }
`

const PhotoOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
`

const PhotoName = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
`

const OptionGroup = styled.div``

const OptionLabel = styled.label`
  display: block;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`

const Select = styled.select`
  width: 100%;
  max-width: 200px;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  background: ${({ theme }) => theme.colors.background.default};
  cursor: pointer;
  transition: border-color ${({ theme }) => theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const RadioGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
`

const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  cursor: pointer;

  input[type="radio"] {
    width: 20px;
    height: 20px;
    cursor: pointer;
  }

  span {
    font-size: ${({ theme }) => theme.typography.fontSize.base};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`

const QuantityControl = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing(1)};
`

const QuantityButton = styled.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
  }
`

const QuantityInput = styled.input`
  width: 60px;
  text-align: center;
  border: none;
  background: transparent;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.base};

  &:focus {
    outline: none;
  }

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`

const ItemPrice = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: ${({ theme }) => theme.spacing(4)};
  border-top: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const PriceInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`

const PriceLabel = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const PriceBreakdown = styled.div``

const UnitPrice = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

const PriceValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
`

const LoadMoreSection = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(8)} 0;
  margin-top: ${({ theme }) => theme.spacing(6)};
  border-top: 2px dashed ${({ theme }) => theme.colors.grey[300]};
`

const LoadMoreInfo = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const LoadMoreButton = styled.button`
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
  background: ${({ theme }) => theme.colors.background.default};
  color: ${({ theme }) => theme.colors.primary.main};
  border: 2px solid ${({ theme }) => theme.colors.primary.main};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};
  box-shadow: ${({ theme }) => theme.shadows.md};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`

const CollapseButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(3)};
  margin-top: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.grey[100]};
  color: ${({ theme }) => theme.colors.text.secondary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.grey[200]};
  }
`

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(6)};
`

const SummaryBox = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.primary.light};
  position: sticky;
  top: 100px;
`

const SummaryTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const SummaryDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
`

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`

const SizeSummary = styled.div`
  margin-top: ${({ theme }) => theme.spacing(4)};
  padding-top: ${({ theme }) => theme.spacing(4)};
  border-top: 1px solid ${({ theme }) => theme.colors.grey[200]};
`

const SizeSummaryTitle = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const SizeRowDetailed = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.grey[50]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const SizeInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`

const SizeName = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`

const SizeCount = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const SizePrice = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
`

const Divider = styled.hr`
  border: none;
  border-top: 2px solid ${({ theme }) => theme.colors.grey[200]};
  margin: ${({ theme }) => theme.spacing(4)} 0;
`

const DiscountAlert = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.accent.main}15;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 2px solid ${({ theme }) => theme.colors.accent.main};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const AlertIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
`

const AlertText = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.5;

  strong {
    color: ${({ theme }) => theme.colors.accent.dark};
  }
`

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const TotalLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const TotalPrice = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
`

const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
`

const BackButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  color: ${({ theme }) => theme.colors.text.primary};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.primary.main};
  }
`

const ContinueButton = styled.button`
  padding: ${({ theme }) => theme.spacing(4)};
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

const PriceGuideBox = styled.div`
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.success}15 0%, 
    ${({ theme }) => theme.colors.primary.main}15 100%
  );
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.success};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const PriceGuideTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const PriceGuideSubtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const PriceTable = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const PriceTableRow = styled.div<{ $header?: boolean; $highlight?: boolean }>`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme, $header, $highlight }) => 
    $header ? theme.colors.primary.main : 
    $highlight ? theme.colors.success + '10' : 
    theme.colors.background.default};
  color: ${({ theme, $header }) => 
    $header ? theme.colors.text.inverse : theme.colors.text.primary};
  font-weight: ${({ theme, $header }) => 
    $header ? theme.typography.fontWeight.bold : theme.typography.fontWeight.normal};
  border-bottom: ${({ theme, $header }) => 
    $header ? 'none' : `1px solid ${theme.colors.grey[200]}`};

  &:last-child {
    border-bottom: none;
  }
`

const PriceTableCell = styled.div`
  text-align: center;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  padding: ${({ theme }) => theme.spacing(1)};
`

const DiscountPrice = styled.span`
  color: ${({ theme }) => theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`

const ExpandablePrices = styled.div`
  margin-top: ${({ theme }) => theme.spacing(3)};
`

const ExpandableHeader = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.primary.main};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  text-align: center;
`

const SmallPriceTable = styled(PriceTable)`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`

const PriceNote = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
  text-align: center;
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
`

const InfoBox = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(5)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const InfoTitle = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const InfoText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;
  `