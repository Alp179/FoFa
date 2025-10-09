'use client'

import { useState } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { DEVELOPING_PRICES, type FilmCategory } from '@/lib/constants/prices'
import { formatPrice } from '@/lib/utils/price'

const filmOptions = [
  { value: '35mm-color' as FilmCategory, label: '35mm Renkli (C-41)', description: 'Renkli negatif film banyo hizmeti' },
  { value: '35mm-bw' as FilmCategory, label: '35mm Siyah Beyaz', description: 'Siyah beyaz film banyo hizmeti' },
  { value: '120mm-color' as FilmCategory, label: '120mm Renkli (C-41)', description: 'Orta format renkli negatif' },
  { value: '120mm-bw' as FilmCategory, label: '120mm Siyah Beyaz', description: 'Orta format siyah beyaz' },
]

export default function BanyoSiparisiPage() {
  const router = useRouter()
  const [filmType, setFilmType] = useState<FilmCategory>('35mm-color')
  const [filmCount, setFilmCount] = useState(1)
  const [notes, setNotes] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')

  const pricePerFilm = DEVELOPING_PRICES[filmType]
  const totalPrice = pricePerFilm * filmCount

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Geçici olarak alert gösterelim, ödeme entegrasyonu sonra gelecek
    alert(`Sipariş özeti:\n${filmCount} adet ${filmType} film\nToplam: ${formatPrice(totalPrice)}\n\nÖdeme sayfasına yönlendiriliyorsunuz...`)
    
    // TODO: Ödeme sayfasına yönlendir
    // router.push('/banyo-siparisi/odeme')
  }

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <PageHeader>
            <PageTitle>Film Banyo Siparişi</PageTitle>
            <PageSubtitle>
              Filmlerinizi profesyonel ekipmanlarla banyo ediyoruz. 
              Dijital tarama hizmeti dahildir.
            </PageSubtitle>
          </PageHeader>

          <ContentGrid>
            <OrderForm onSubmit={handleSubmit}>
              <Section>
                <SectionTitle>Film Bilgileri</SectionTitle>
                
                <FormGroup>
                  <Label>Film Tipi *</Label>
                  <FilmTypeGrid>
                    {filmOptions.map((option) => (
                      <FilmTypeCard
                        key={option.value}
                        $selected={filmType === option.value}
                        onClick={() => setFilmType(option.value)}
                        type="button"
                      >
                        <FilmTypeLabel>{option.label}</FilmTypeLabel>
                        <FilmTypeDescription>{option.description}</FilmTypeDescription>
                        <FilmTypePrice>{formatPrice(DEVELOPING_PRICES[option.value])}</FilmTypePrice>
                      </FilmTypeCard>
                    ))}
                  </FilmTypeGrid>
                </FormGroup>

                <FormGroup>
                  <Label>Film Adedi *</Label>
                  <QuantityControl>
                    <QuantityButton 
                      type="button"
                      onClick={() => setFilmCount(Math.max(1, filmCount - 1))}
                    >
                      −
                    </QuantityButton>
                    <QuantityDisplay>{filmCount}</QuantityDisplay>
                    <QuantityButton 
                      type="button"
                      onClick={() => setFilmCount(filmCount + 1)}
                    >
                      +
                    </QuantityButton>
                  </QuantityControl>
                </FormGroup>

                <FormGroup>
                  <Label>Notlar (Opsiyonel)</Label>
                  <Textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    placeholder="Özel talepleriniz varsa buraya yazabilirsiniz..."
                  />
                </FormGroup>
              </Section>

              <Section>
                <SectionTitle>İletişim Bilgileri</SectionTitle>
                
                <FormGroup>
                  <Label>Ad Soyad *</Label>
                  <Input 
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    placeholder="Adınız Soyadınız"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>E-posta *</Label>
                  <Input 
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    required
                    placeholder="ornek@email.com"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Telefon *</Label>
                  <Input 
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                    placeholder="05XX XXX XX XX"
                  />
                </FormGroup>
              </Section>

              <SubmitButton type="submit">
                Ödemeye Geç ({formatPrice(totalPrice)})
              </SubmitButton>
            </OrderForm>

            <Sidebar>
              <InfoBox>
                <InfoTitle>📦 Kargo Talimatları</InfoTitle>
                <InfoText>
                  Ödemenizi tamamladıktan sonra filmlerinizi aşağıdaki adrese kargolayın:
                </InfoText>
                <AddressBox>
                  <strong>Faruk Fotoğrafçılık</strong><br />
                  Honyar Mh. Ankara Cd. No:55/A<br />
                  34110 Fatih/İstanbul<br />
                  <PhoneText>Tel: +90 XXX XXX XX XX</PhoneText>
                </AddressBox>
                <InfoText>
                  <strong>Önemli:</strong> Paketin üzerine sipariş numaranızı yazmayı unutmayın!
                </InfoText>
              </InfoBox>

              <InfoBox>
                <InfoTitle>⏱️ İşlem Süresi</InfoTitle>
                <InfoText>
                  Filmleriniz tarafımıza ulaştıktan sonra 2-3 iş günü içinde banyo edilir ve dijital tarama tamamlanır.
                </InfoText>
              </InfoBox>

              <InfoBox>
                <InfoTitle>📸 Dijital Tarama</InfoTitle>
                <InfoText>
                  Tüm fotoğraflarınız yüksek çözünürlükte taranır ve telefon numaranızla galeri bölümünden 2 hafta boyunca erişebilirsiniz.
                </InfoText>
              </InfoBox>

              <PriceSummary>
                <SummaryRow>
                  <span>Film Başına</span>
                  <span>{formatPrice(pricePerFilm)}</span>
                </SummaryRow>
                <SummaryRow>
                  <span>Adet</span>
                  <span>{filmCount}</span>
                </SummaryRow>
                <Divider />
                <TotalRow>
                  <span>Toplam</span>
                  <TotalPrice>{formatPrice(totalPrice)}</TotalPrice>
                </TotalRow>
              </PriceSummary>
            </Sidebar>
          </ContentGrid>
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
  max-width: 600px;
  margin: 0 auto;
`

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: ${({ theme }) => theme.spacing(8)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`

const OrderForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(6)};
`

const Section = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing(5)};

  &:last-child {
    margin-bottom: 0;
  }
`

const Label = styled.label`
  display: block;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const FilmTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing(4)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`

const FilmTypeCard = styled.button<{ $selected: boolean }>`
  padding: ${({ theme }) => theme.spacing(4)};
  border: 2px solid ${({ theme, $selected }) => 
    $selected ? theme.colors.primary.main : theme.colors.grey[300]};
  background: ${({ theme, $selected }) => 
    $selected ? theme.colors.primary.main + '10' : theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  text-align: left;
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary.main};
    transform: translateY(-2px);
  }
`

const FilmTypeLabel = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const FilmTypeDescription = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const FilmTypePrice = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
`

const QuantityControl = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  background: ${({ theme }) => theme.colors.grey[100]};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing(2)};
`

const QuantityButton = styled.button`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
  }
`

const QuantityDisplay = styled.div`
  min-width: 50px;
  text-align: center;
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`

const Input = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(3)};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  transition: border-color ${({ theme }) => theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const Textarea = styled.textarea`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(3)};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  font-family: inherit;
  resize: vertical;
  transition: border-color ${({ theme }) => theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const SubmitButton = styled.button`
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-2px);
  }
`

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(6)};
`

const InfoBox = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const InfoTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const InfoText = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing(3)};

  &:last-child {
    margin-bottom: 0;
  }
`

const AddressBox = styled.div`
  background: ${({ theme }) => theme.colors.grey[50]};
  padding: ${({ theme }) => theme.spacing(4)};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin: ${({ theme }) => theme.spacing(3)} 0;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.text.primary};
`

const PhoneText = styled.div`
  margin-top: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.primary.main};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

const PriceSummary = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.primary.light};
`

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const Divider = styled.hr`
  border: none;
  border-top: 2px solid ${({ theme }) => theme.colors.grey[200]};
  margin: ${({ theme }) => theme.spacing(4)} 0;
`

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const TotalPrice = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  color: ${({ theme }) => theme.colors.primary.main};
`