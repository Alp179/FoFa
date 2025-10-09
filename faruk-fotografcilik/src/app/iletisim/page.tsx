'use client'

import styled from 'styled-components'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function IletisimPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert('Mesajınız alındı! En kısa sürede size dönüş yapacağız.')
  }

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <PageTitle>İletişim</PageTitle>
          
          <ContentGrid>
            <ContactInfo>
              <InfoSection>
  <InfoIcon>📍</InfoIcon>
  <InfoTitle>Adres</InfoTitle>
  <InfoText>
    Faruk Fotoğrafçılık Sirkeci<br />
    Hobyar Mh. Ankara Cd. No:55/A<br />
    34110 Fatih/İstanbul
  </InfoText>
</InfoSection>

              <InfoSection>
                <InfoIcon>📧</InfoIcon>
                <InfoTitle>E-posta</InfoTitle>
                <InfoText>info@farukfotografcilik.com</InfoText>
              </InfoSection>

              <InfoSection>
                <InfoIcon>📞</InfoIcon>
                <InfoTitle>Telefon</InfoTitle>
                <InfoText>+90 XXX XXX XX XX</InfoText>
              </InfoSection>

              <InfoSection>
                <InfoIcon>🕐</InfoIcon>
                <InfoTitle>Çalışma Saatleri</InfoTitle>
                <InfoText>
                  Pazartesi - Cumartesi<br />
                  10:00 - 19:00
                </InfoText>
              </InfoSection>
            </ContactInfo>

            <ContactForm onSubmit={handleSubmit}>
              <FormTitle>Bize Ulaşın</FormTitle>
              
              <FormGroup>
                <Label>Adınız Soyadınız</Label>
                <Input 
                  type="text" 
                  required 
                  placeholder="Ad Soyad"
                />
              </FormGroup>

              <FormGroup>
                <Label>E-posta</Label>
                <Input 
                  type="email" 
                  required 
                  placeholder="ornek@email.com"
                />
              </FormGroup>

              <FormGroup>
                <Label>Telefon</Label>
                <Input 
                  type="tel" 
                  placeholder="05XX XXX XX XX"
                />
              </FormGroup>

              <FormGroup>
                <Label>Mesajınız</Label>
                <Textarea 
                  required 
                  rows={6}
                  placeholder="Mesajınızı buraya yazın..."
                />
              </FormGroup>

              <SubmitButton type="submit">
                Mesaj Gönder
              </SubmitButton>
            </ContactForm>
          </ContentGrid>
          <MapSection>
            <MapTitle>Konumumuz</MapTitle>
            <MapContainer>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1790.0453172771076!2d28.974290610899523!3d41.01463567791429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9eab09ec7fb%3A0xdb7b5fafd91357ea!2zRmFydWsgRm90b8SfcmFmw6fEsWzEsWsgU2lya2VjaQ!5e0!3m2!1str!2str!4v1759999491423!5m2!1str!2str" 
                width="100%" 
                height="450" 
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </MapContainer>
          </MapSection>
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
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(12)};
`

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing(12)};

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(6)};
`

const InfoSection = styled.div`
  background: ${({ theme }) => theme.colors.background.paper};
  padding: ${({ theme }) => theme.spacing(6)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const InfoIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const InfoTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const InfoText = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.8;
`

const ContactForm = styled.form`
  background: ${({ theme }) => theme.colors.background.paper};
  padding: ${({ theme }) => theme.spacing(8)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const FormTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing(5)};
`

const Label = styled.label`
  display: block;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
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

  &::placeholder {
    color: ${({ theme }) => theme.colors.grey[400]};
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

  &::placeholder {
    color: ${({ theme }) => theme.colors.grey[400]};
  }
`

const SubmitButton = styled.button`
  width: 100%;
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
const MapSection = styled.div`
  margin-top: ${({ theme }) => theme.spacing(12)};
`

const MapTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(8)};
`

const MapContainer = styled.div`
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};

  iframe {
    display: block;
  }
`