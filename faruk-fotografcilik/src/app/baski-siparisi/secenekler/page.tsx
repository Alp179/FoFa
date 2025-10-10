'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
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
  const fileInputRef = useRef<HTMLInputElement>(null)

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

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const newPhotos: PhotoOption[] = Array.from(files).map(file => {
      const preview = URL.createObjectURL(file)
      return {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        preview,
        size: '10x15' as PrintSize,
        paperType: 'parlak' as PaperType,
        quantity: 1
      }
    })

    // Yeni fotoğrafları EN BAŞA ekle
    setPhotos(prev => [...newPhotos, ...prev])
    
    // localStorage'ı güncelle
    const allPhotos = [...newPhotos, ...photos]
    const photoData = allPhotos.map(p => ({
      id: p.id,
      name: p.name,
      preview: p.preview
    }))
    localStorage.setItem('print_photos', JSON.stringify(photoData))

    // Input'u sıfırla (aynı dosyayı tekrar seçebilmek için)
    if (event.target) {
      event.target.value = ''
    }
  }, [photos])

  const handleAddMoreClick = () => {
    // Dosya input'unu tetikle
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const updatePhoto = (id: string, updates: Partial<PhotoOption>) => {
    setPhotos(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...updates } : p)
      
      // localStorage'ı güncelle
      const photoData = updated.map(p => ({
        id: p.id,
        name: p.name,
        preview: p.preview
      }))
      localStorage.setItem('print_photos', JSON.stringify(photoData))
      
      return updated
    })
  }

  const getActivePhotos = () => {
    return photos.filter(p => p.quantity > 0)
  }

  const calculateOrderSummary = () => {
    const activePhotos = getActivePhotos()
    const sizeGroups: Record<PrintSize, Array<{ paperType: PaperType; quantity: number }>> = {} as any
    
    activePhotos.forEach(photo => {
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

  const isExpanded = showCount >= photos.length

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <HiddenFileInput
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/tiff,image/tif"
            multiple
            onChange={handleFileSelect}
          />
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
              <PriceGuideBox>
                <PriceGuideTitle>💰 Fiyat Rehberi</PriceGuideTitle>
                <PriceGuideSubtitle>Miktar arttıkça birim fiyat düşer!</PriceGuideSubtitle>
                
                <PriceTable>
                  <PriceTableRow $header>
                    <PriceTableCell>Adet</PriceTableCell>
                    <PriceTableCell>10x15</PriceTableCell>
                    <PriceTableCell>13x18</PriceTableCell>
                    <PriceTableCell>15x21</PriceTableCell>
                    <PriceTableCell>20x30</PriceTableCell>
                    <PriceTableCell>30x40</PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow>
                    <PriceTableCell>1-9</PriceTableCell>
                    <PriceTableCell>5₺</PriceTableCell>
                    <PriceTableCell>8₺</PriceTableCell>
                    <PriceTableCell>12₺</PriceTableCell>
                    <PriceTableCell>25₺</PriceTableCell>
                    <PriceTableCell>50₺</PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow $highlight>
                    <PriceTableCell><strong>10-49</strong></PriceTableCell>
                    <PriceTableCell><strong>4.5₺</strong></PriceTableCell>
                    <PriceTableCell><strong>7₺</strong></PriceTableCell>
                    <PriceTableCell><strong>10₺</strong></PriceTableCell>
                    <PriceTableCell><strong>22₺</strong></PriceTableCell>
                    <PriceTableCell><strong>45₺</strong></PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow $highlight>
                    <PriceTableCell><strong>50-99</strong></PriceTableCell>
                    <PriceTableCell><strong>4₺</strong></PriceTableCell>
                    <PriceTableCell><strong>6₺</strong></PriceTableCell>
                    <PriceTableCell><strong>9₺</strong></PriceTableCell>
                    <PriceTableCell><strong>20₺</strong></PriceTableCell>
                    <PriceTableCell><strong>40₺</strong></PriceTableCell>
                  </PriceTableRow>
                  <PriceTableRow $highlight>
                    <PriceTableCell><strong>100+</strong></PriceTableCell>
                    <PriceTableCell><DiscountPrice>3.5₺</DiscountPrice></PriceTableCell>
                    <PriceTableCell><DiscountPrice>5.5₺</DiscountPrice></PriceTableCell>
                    <PriceTableCell><DiscountPrice>8₺</DiscountPrice></PriceTableCell>
                    <PriceTableCell><DiscountPrice>18₺</DiscountPrice></PriceTableCell>
                    <PriceTableCell><DiscountPrice>35₺</DiscountPrice></PriceTableCell>
                  </PriceTableRow>
                </PriceTable>
                
                <PriceNote>
                  ℹ️ Parlak kağıt mat kağıda göre %10 daha fazladır
                </PriceNote>
              </PriceGuideBox>

              <BulkActionsCard>
                <BulkTitle>⚡ Toplu İşlemler</BulkTitle>
                
                <BulkGrid>
                  <BulkItem>
                    <BulkLabel>Boyut</BulkLabel>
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
                  </BulkItem>

                  <BulkItem>
                    <BulkLabel>Kağıt Tipi</BulkLabel>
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
                  </BulkItem>

                  <BulkItem>
                    <BulkLabel>Adet</BulkLabel>
                    <BulkQuantityControl>
                      <BulkQuantityButton
                        type="button"
                        onClick={() => {
                          setPhotos(prev => prev.map(p => ({ ...p, quantity: Math.max(0, p.quantity - 1) })))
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
                  </BulkItem>
                </BulkGrid>
              </BulkActionsCard>

              <PhotoList>
                {photos.slice(0, showCount).map((photo) => {
                  const itemPrice = photo.quantity > 0 ? calculatePrintPrice(photo.size, photo.paperType, photo.quantity) : 0
                  const isCancelled = photo.quantity === 0
                  
                  return (
                    <PhotoItem key={photo.id} $isExpanded={isExpanded} $isCancelled={isCancelled}>
                      <PhotoPreview $isExpanded={isExpanded} $isCancelled={isCancelled}>
                        <img src={photo.preview} alt={photo.name} />
                        {isCancelled && (
                          <CancelledOverlay>
                            <CancelledIcon>✕</CancelledIcon>
                            <CancelledText>İptal Edildi</CancelledText>
                          </CancelledOverlay>
                        )}
                      </PhotoPreview>

                      <PhotoOptions>
                        <PhotoName $isCancelled={isCancelled}>{photo.name}</PhotoName>

                        <OptionsRow>
                          <OptionGroup>
                            <OptionLabel>Boyut</OptionLabel>
                            <Select
                              value={photo.size}
                              onChange={(e) => updatePhoto(photo.id, { size: e.target.value as PrintSize })}
                              disabled={isCancelled}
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
                                <RadioLabel key={type} $isDisabled={isCancelled}>
                                  <input
                                    type="radio"
                                    name={`paper-${photo.id}`}
                                    value={type}
                                    checked={photo.paperType === type}
                                    onChange={(e) => updatePhoto(photo.id, { paperType: e.target.value as PaperType })}
                                    disabled={isCancelled}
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
                                onClick={() => {
                                  const newQuantity = Math.max(0, photo.quantity - 1)
                                  updatePhoto(photo.id, { quantity: newQuantity })
                                }}
                              >
                                −
                              </QuantityButton>
                              <QuantityInput
                                type="number"
                                min="0"
                                value={photo.quantity}
                                onChange={(e) => {
                                  const value = parseInt(e.target.value)
                                  updatePhoto(photo.id, { quantity: isNaN(value) ? 0 : Math.max(0, value) })
                                }}
                              />
                              <QuantityButton
                                type="button"
                                onClick={() => updatePhoto(photo.id, { quantity: photo.quantity + 1 })}
                              >
                                +
                              </QuantityButton>
                            </QuantityControl>
                          </OptionGroup>
                        </OptionsRow>

                        <ItemPrice $isCancelled={isCancelled}>
                          {!isCancelled ? (
                            <>
                              <PriceInfo>
                                <PriceLabel>Ara Toplam:</PriceLabel>
                                {photo.quantity > 1 && (
                                  <UnitPrice>
                                    {formatPrice(itemPrice / photo.quantity)} / adet
                                  </UnitPrice>
                                )}
                              </PriceInfo>
                              <PriceValue>{formatPrice(itemPrice)}</PriceValue>
                            </>
                          ) : (
                            <CancelledMessage>
                              Bu fotoğraf sepetten çıkarıldı
                            </CancelledMessage>
                          )}
                        </ItemPrice>
                      </PhotoOptions>
                    </PhotoItem>
                  )
                })}

                <AddMoreCard $isExpanded={isExpanded} onClick={handleAddMoreClick}>
                  <AddMoreIcon>📸</AddMoreIcon>
                  <AddMoreTitle>Daha Fazla Fotoğraf Ekle</AddMoreTitle>
                  <AddMoreText>
                    Yeni fotoğraflar eklemek için tıklayın
                  </AddMoreText>
                </AddMoreCard>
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
                    <span>{getActivePhotos().reduce((sum, p) => sum + p.quantity, 0)} adet</span>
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

const HiddenFileInput = styled.input`
  display: none;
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

const PriceGuideBox = styled.div`
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.success}15 0%, 
    ${({ theme }) => theme.colors.primary.main}15 100%
  );
  padding: ${({ theme }) => theme.spacing(3)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.success};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const PriceGuideTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const PriceGuideSubtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const PriceTable = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const PriceTableRow = styled.div<{ $header?: boolean; $highlight?: boolean }>`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
  padding: ${({ theme }) => theme.spacing(1)};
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
  font-size: 10px;
  padding: ${({ theme }) => theme.spacing(0.5)};
`

const DiscountPrice = styled.span`
  color: ${({ theme }) => theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`

const PriceNote = styled.div`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.text.secondary};
  text-align: center;
  padding: ${({ theme }) => theme.spacing(1)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
`

const BulkActionsCard = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const BulkTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const BulkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(3)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const BulkItem = styled.div``

const BulkLabel = styled.label`
  display: block;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const BulkButtonGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(2)};
`

const BulkButton = styled.button`
  padding: ${({ theme }) => theme.spacing(2)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border: 1px solid ${({ theme }) => theme.colors.grey[300]};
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
  border: 1px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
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
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.primary.main};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`

const PhotoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
`

const PhotoItem = styled.div<{ $isExpanded: boolean; $isCancelled?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $isExpanded }) => $isExpanded ? '112px' : '150px'} 1fr;
  gap: ${({ theme, $isExpanded }) => $isExpanded ? theme.spacing(3) : theme.spacing(4)};
  padding: ${({ theme, $isExpanded }) => $isExpanded ? theme.spacing(3) : theme.spacing(4)};
  background: ${({ theme, $isCancelled }) => 
    $isCancelled ? theme.colors.grey[100] : theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme, $isCancelled }) => 
    $isCancelled ? theme.colors.grey[300] : theme.colors.grey[200]};
  opacity: ${({ $isCancelled }) => $isCancelled ? 0.6 : 1};
  transition: all ${({ theme }) => theme.transitions.base};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const PhotoPreview = styled.div<{ $isExpanded: boolean; $isCancelled?: boolean }>`
  position: relative;
  width: ${({ $isExpanded }) => $isExpanded ? '112px' : '150px'};
  height: ${({ $isExpanded }) => $isExpanded ? '112px' : '150px'};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.grey[100]};
  transition: all ${({ theme }) => theme.transitions.base};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: ${({ $isCancelled }) => $isCancelled ? 'grayscale(100%)' : 'none'};
    transition: filter ${({ theme }) => theme.transitions.base};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 100%;
    height: 200px;
  }
`

const CancelledOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
`

const CancelledIcon = styled.div`
  font-size: 2rem;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const CancelledText = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: 1px;
`

const PhotoOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(3)};
`

const PhotoName = styled.div<{ $isCancelled?: boolean }>`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme, $isCancelled }) => 
    $isCancelled ? theme.colors.text.secondary : theme.colors.text.primary};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  text-decoration: ${({ $isCancelled }) => $isCancelled ? 'line-through' : 'none'};
`

const OptionsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(3)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const OptionGroup = styled.div``

const OptionLabel = styled.label`
  display: block;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`

const Select = styled.select`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(1.5)} ${({ theme }) => theme.spacing(2)};
  border: 1px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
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
  gap: ${({ theme }) => theme.spacing(3)};
`

const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  cursor: pointer;

  input[type="radio"] {
    width: 16px;
    height: 16px;
    cursor: pointer;
  }

  span {
    font-size: ${({ theme }) => theme.typography.fontSize.sm};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`

const QuantityControl = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing(0.5)};
`

const QuantityButton = styled.button`
  width: 28px;
  height: 28px;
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

const QuantityInput = styled.input`
  width: 45px;
  text-align: center;
  border: none;
  background: transparent;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};

  &:focus {
    outline: none;
  }

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`

const ItemPrice = styled.div<{ $isCancelled?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: ${({ theme }) => theme.spacing(3)};
  border-top: 1px solid ${({ theme }) => theme.colors.grey[200]};
  opacity: ${({ $isCancelled }) => $isCancelled ? 0.7 : 1};
`

const CancelledMessage = styled.div`
  width: 100%;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-style: italic;
`

const PriceInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
`

const PriceLabel = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`

const UnitPrice = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

const PriceValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
`

const AddMoreCard = styled.div<{ $isExpanded: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${({ theme, $isExpanded }) => $isExpanded ? theme.spacing(6) : theme.spacing(8)};
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.main}10 0%, 
    ${({ theme }) => theme.colors.accent.main}10 100%
  );
  border: 2px dashed ${({ theme }) => theme.colors.primary.main};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.base};
  user-select: none;

  &:hover {
    background: linear-gradient(135deg, 
      ${({ theme }) => theme.colors.primary.main}20 0%, 
      ${({ theme }) => theme.colors.accent.main}20 100%
    );
    border-color: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  &:active {
    transform: translateY(0);
  }
`

const AddMoreIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  opacity: 0.8;
`

const AddMoreTitle = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary.main};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const AddMoreText = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  text-align: center;
`

const LoadMoreSection = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(6)} 0;
  margin-top: ${({ theme }) => theme.spacing(4)};
  border-top: 2px dashed ${({ theme }) => theme.colors.grey[300]};
`

const LoadMoreInfo = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const LoadMoreButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.background.default};
  color: ${({ theme }) => theme.colors.primary.main};
  border: 2px solid ${({ theme }) => theme.colors.primary.main};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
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
  padding: ${({ theme }) => theme.spacing(2.5)};
  margin-top: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.grey[100]};
  color: ${({ theme }) => theme.colors.text.secondary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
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