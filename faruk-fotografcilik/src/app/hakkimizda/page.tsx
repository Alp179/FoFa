'use client'

import styled from 'styled-components'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function HakkimizdaPage() {
  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <HeroSection>
          <Container>
            <HeroContent>
              <HeroTitle>Faruk Fotoğrafçılık</HeroTitle>
              <HeroSubtitle>
                Analog Fotoğrafın Kalbi İstanbul'da Atıyor
              </HeroSubtitle>
            </HeroContent>
          </Container>
        </HeroSection>

        <Container>
          <ContentSection>
            <SectionTitle>Hikayemiz</SectionTitle>
            <Text>
              Faruk Fotoğrafçılık olarak, 1985 yılından beri İstanbul'un kalbinde 
              analog fotoğraf tutkusunu yaşatıyoruz. Film fotoğrafçılığının benzersiz 
              dokusunu ve zamanın ruhunu yakalama sanatını gelecek nesillere aktarmak 
              için çalışıyoruz.
            </Text>
            <Text>
              Sirkeci'deki atölyemizde, her bir filmle bir hikaye anlatıyoruz. 
              Profesyonel ekipmanlarımız ve yılların deneyimiyle, fotoğraflarınızın 
              en iyi şekilde hayat bulmasını sağlıyoruz.
            </Text>
          </ContentSection>

          <ContentSection>
            <SectionTitle>Hizmetlerimiz</SectionTitle>
            
            <ServiceGrid>
              <ServiceCard>
                <ServiceIcon>🎞️</ServiceIcon>
                <ServiceTitle>Film Satışı</ServiceTitle>
                <ServiceText>
                  35mm ve 120mm formatında renkli ve siyah-beyaz filmler. 
                  Kodak, Fujifilm, Ilford gibi önde gelen markalar.
                </ServiceText>
              </ServiceCard>

              <ServiceCard>
                <ServiceIcon>🔬</ServiceIcon>
                <ServiceTitle>Profesyonel Film Banyo</ServiceTitle>
                <ServiceText>
                  C-41 ve siyah-beyaz film banyo hizmetleri. Yüksek çözünürlüklü 
                  dijital tarama dahil.
                </ServiceText>
              </ServiceCard>

              <ServiceCard>
                <ServiceIcon>🖼️</ServiceIcon>
                <ServiceTitle>Fotoğraf Baskı</ServiceTitle>
                <ServiceText>
                  10x15'ten 30x40'a kadar mat ve parlak kağıt seçenekleriyle 
                  profesyonel baskı hizmeti.
                </ServiceText>
              </ServiceCard>
            </ServiceGrid>
          </ContentSection>

          <ContentSection>
            <SectionTitle>Neden Biz?</SectionTitle>
            
            <FeatureGrid>
              <FeatureItem>
                <FeatureIcon>✨</FeatureIcon>
                <FeatureText>
                  <strong>40 Yıllık Deneyim</strong> - 1985'ten beri analog fotoğraf
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>🎯</FeatureIcon>
                <FeatureText>
                  <strong>Profesyonel Ekipman</strong> - En kaliteli banyo makineleri
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>⚡</FeatureIcon>
                <FeatureText>
                  <strong>Hızlı Teslimat</strong> - 2-3 iş günü içinde hazır
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>💰</FeatureIcon>
                <FeatureText>
                  <strong>Uygun Fiyat</strong> - Kaliteden ödün vermeden
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>🔒</FeatureIcon>
                <FeatureText>
                  <strong>Güvenli Saklama</strong> - Dijital fotoğraflarınız 2 hafta erişilebilir
                </FeatureText>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>❤️</FeatureIcon>
                <FeatureText>
                  <strong>Tutku ile Hizmet</strong> - Her filmle bir hikaye anlatıyoruz
                </FeatureText>
              </FeatureItem>
            </FeatureGrid>
          </ContentSection>

          <ContentSection>
            <SectionTitle>Konumumuz</SectionTitle>
            <Text>
              Tarihi Sirkeci bölgesinde, ulaşımı kolay bir konumda bulunuyoruz. 
              Tüm toplu taşıma araçlarına yakınız.
            </Text>
            <AddressBox>
              <strong>Faruk Fotoğrafçılık Sirkeci</strong><br />
              Hoca Paşa, Ankara Cd. No:16/A<br />
              34110 Fatih/İstanbul<br />
              <PhoneText>📞 +90 XXX XXX XX XX</PhoneText>
            </AddressBox>
          </ContentSection>

          <CTASection>
            <CTATitle>Analog Fotoğrafın Keyfini Çıkarın!</CTATitle>
            <CTAText>
              Film seçiminden baskıya kadar her aşamada yanınızdayız.
            </CTAText>
            <CTAButtons>
              <CTAButton href="/magaza">Film Satın Al</CTAButton>
              <CTAButtonSecondary href="/iletisim">İletişime Geç</CTAButtonSecondary>
            </CTAButtons>
          </CTASection>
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
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.dark} 0%, 
    ${({ theme }) => theme.colors.primary.main} 50%,
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  padding: ${({ theme }) => theme.spacing(24)} 0;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.inverse};
`

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing(6)};
`

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const HeroTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['5xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  color: ${({ theme }) => theme.colors.text.inverse};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  }
`

const HeroSubtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  color: ${({ theme }) => theme.colors.grey[100]};
  line-height: 1.8;
`

const ContentSection = styled.section`
  padding: ${({ theme }) => theme.spacing(16)} 0;
  border-bottom: 2px solid ${({ theme }) => theme.colors.grey[200]};

  &:last-of-type {
    border-bottom: none;
  }
`

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
  text-align: center;
`

const Text = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`

const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(8)};
  margin-top: ${({ theme }) => theme.spacing(8)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const ServiceCard = styled.div`
  background: ${({ theme }) => theme.colors.background.paper};
  padding: ${({ theme }) => theme.spacing(8)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  text-align: center;
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
  transition: all ${({ theme }) => theme.transitions.base};

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
    border-color: ${({ theme }) => theme.colors.primary.light};
  }
`

const ServiceIcon = styled.div`
  font-size: 4rem;
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const ServiceTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const ServiceText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;
`

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing(6)};
  max-width: 800px;
  margin: 0 auto;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const FeatureIcon = styled.div`
  font-size: 2rem;
  flex-shrink: 0;
`

const FeatureText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;

  strong {
    color: ${({ theme }) => theme.colors.text.primary};
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }
`

const AddressBox = styled.div`
  max-width: 500px;
  margin: ${({ theme }) => theme.spacing(6)} auto 0;
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.background.paper};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.primary.light};
  text-align: center;
  line-height: 2;
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.primary};
`

const PhoneText = styled.div`
  margin-top: ${({ theme }) => theme.spacing(3)};
  color: ${({ theme }) => theme.colors.primary.main};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`

const CTASection = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(16)} 0;
  background: ${({ theme }) => theme.colors.primary.main}10;
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  margin: ${({ theme }) => theme.spacing(12)} 0;
`

const CTATitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const CTAText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
`

const CTAButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  justify-content: center;
  flex-wrap: wrap;
`

const CTAButton = styled.a`
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }
`

const CTAButtonSecondary = styled.a`
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
  background: transparent;
  color: ${({ theme }) => theme.colors.primary.main};
  border: 2px solid ${({ theme }) => theme.colors.primary.main};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
  }
`