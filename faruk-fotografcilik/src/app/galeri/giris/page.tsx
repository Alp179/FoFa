'use client'

import { useState } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function GaleriGirisPage() {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const formatPhoneNumber = (value: string) => {
    // Sadece rakamları al
    const numbers = value.replace(/\D/g, '')
    
    // 0 ile başlamazsa 0 ekle
    const withZero = numbers.startsWith('0') ? numbers : '0' + numbers
    
    // Maximum 11 karakter (05XXXXXXXXX)
    return withZero.slice(0, 11)
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    setPhone(formatted)
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (phone.length !== 11) {
      setError('Lütfen geçerli bir telefon numarası girin (05XX XXX XX XX)')
      return
    }

    setLoading(true)
    setError('')

    try {
      // TODO: API çağrısı yapılacak
      // Şimdilik simüle edelim
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Geçici olarak localStorage'a kaydet
      sessionStorage.setItem('gallery_phone', phone)
      
      // Fotoğraflar sayfasına yönlendir
      router.push('/galeri/fotograflarim')
      
    } catch (err) {
      setError('Bir hata oluştu. Lütfen tekrar deneyin.')
      setLoading(false)
    }
  }

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <LoginCard>
            <IconWrapper>
              <Icon>📸</Icon>
            </IconWrapper>

            <Title>Film Galerinize Erişin</Title>
            <Subtitle>
              Banyo edilmiş filmlerinizi görmek için telefon numaranızı girin
            </Subtitle>

            <Form onSubmit={handleSubmit}>
              <InputGroup>
                <Label>Telefon Numarası</Label>
                <PhoneInput
                  type="tel"
                  placeholder="05XX XXX XX XX"
                  value={phone}
                  onChange={handlePhoneChange}
                  disabled={loading}
                  $hasError={!!error}
                />
                {error && <ErrorText>{error}</ErrorText>}
              </InputGroup>

              <SubmitButton type="submit" disabled={loading || phone.length !== 11}>
                {loading ? 'Kontrol Ediliyor...' : 'Fotoğraflarımı Gör'}
              </SubmitButton>
            </Form>

            <InfoBox>
              <InfoIcon>ℹ️</InfoIcon>
              <InfoText>
                <strong>Önemli Bilgi:</strong> Fotoğraflarınız banyo tarihinden itibaren 
                2 hafta boyunca erişilebilir olacaktır. Bu süre sonunda otomatik olarak silinir.
              </InfoText>
            </InfoBox>

            <HelpSection>
              <HelpTitle>Filmlerinizi bulamıyor musunuz?</HelpTitle>
              <HelpText>
                Filmleriniz henüz banyo edilmemiş olabilir veya 2 haftalık süre dolmuş olabilir. 
                Daha fazla bilgi için bizimle iletişime geçin.
              </HelpText>
              <ContactLink href="/iletisim">İletişime Geç →</ContactLink>
            </HelpSection>
          </LoginCard>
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
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.dark} 0%, 
    ${({ theme }) => theme.colors.primary.main} 50%,
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
`

const Container = styled.div`
  max-width: 600px;
  width: 100%;
  padding: 0 ${({ theme }) => theme.spacing(6)};
`

const LoginCard = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  padding: ${({ theme }) => theme.spacing(10)};
  box-shadow: ${({ theme }) => theme.shadows['2xl']};
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing(6)};
  }
`

const IconWrapper = styled.div`
  width: 100px;
  height: 100px;
  margin: 0 auto ${({ theme }) => theme.spacing(6)};
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.main} 0%, 
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${({ theme }) => theme.shadows.xl};
`

const Icon = styled.div`
  font-size: 3.5rem;
`

const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
  line-height: 1.6;
`

const Form = styled.form`
  margin-bottom: ${({ theme }) => theme.spacing(8)};
`

const InputGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  text-align: left;
`

const Label = styled.label`
  display: block;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`

const PhoneInput = styled.input<{ $hasError?: boolean }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(4)};
  border: 3px solid ${({ theme, $hasError }) => 
    $hasError ? theme.colors.error : theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  text-align: center;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  letter-spacing: 1px;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${({ theme, $hasError }) => 
      $hasError ? theme.colors.error : theme.colors.primary.main};
    box-shadow: 0 0 0 4px ${({ theme, $hasError }) => 
      $hasError ? theme.colors.error + '20' : theme.colors.primary.main + '20'};
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.grey[100]};
    cursor: not-allowed;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.grey[400]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.normal};
  }
`

const ErrorText = styled.div`
  margin-top: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.error};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

const SubmitButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(4)};
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.main} 0%, 
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`

const InfoBox = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(3)};
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.accent.main}10;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 2px solid ${({ theme }) => theme.colors.accent.main};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
  text-align: left;
`

const InfoIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
`

const InfoText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.6;

  strong {
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    color: ${({ theme }) => theme.colors.accent.dark};
  }
`

const HelpSection = styled.div`
  padding-top: ${({ theme }) => theme.spacing(6)};
  border-top: 2px solid ${({ theme }) => theme.colors.grey[200]};
  text-align: left;
`

const HelpTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const HelpText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  color: ${({ theme }) => theme.colors.primary.main};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.accent.main};
  }
`