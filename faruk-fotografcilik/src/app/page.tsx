'use client'

import styled from 'styled-components'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <PageWrapper>
      <Header />
      
      <main>
        {/* Hero Section */}
        <HeroSection>
          <HeroContent>
            <HeroTitle>Analog Fotoğrafın Adresi</HeroTitle>
            <HeroSubtitle>
              Film satışı, profesyonel banyo ve baskı hizmetleri ile 
              analog fotoğraf tutkunlarının buluşma noktası
            </HeroSubtitle>
            <HeroButtons>
              <PrimaryButton href="/magaza">Film Mağazası</PrimaryButton>
              <SecondaryButton href="/baski-siparisi">Fotoğraf Baskısı</SecondaryButton>
            </HeroButtons>
          </HeroContent>
        </HeroSection>

        {/* Services Section */}
        <ServicesSection>
          <SectionTitle>Hizmetlerimiz</SectionTitle>
          <ServicesGrid>
            <ServiceCard>
              <ServiceIcon>🎞️</ServiceIcon>
              <ServiceTitle>Film Mağazası</ServiceTitle>
              <ServiceDescription>
                35mm ve 120mm formatında renkli ve siyah-beyaz filmler. 
                Kodak, Fujifilm, Ilford markaları.
              </ServiceDescription>
              <ServiceLink href="/magaza">Mağazaya Git →</ServiceLink>
            </ServiceCard>

            <ServiceCard>
              <ServiceIcon>🔬</ServiceIcon>
              <ServiceTitle>Film Banyo</ServiceTitle>
              <ServiceDescription>
                Profesyonel ekipmanlarla C-41 ve siyah-beyaz film banyo hizmeti. 
                Dijital tarama dahil.
              </ServiceDescription>
              <ServiceLink href="/banyo-siparisi">Sipariş Ver →</ServiceLink>
            </ServiceCard>

            <ServiceCard>
              <ServiceIcon>🖼️</ServiceIcon>
              <ServiceTitle>Fotoğraf Baskı</ServiceTitle>
              <ServiceDescription>
                10x15'ten 30x40'a kadar mat ve parlak baskı seçenekleri. 
                Hızlı teslimat.
              </ServiceDescription>
              <ServiceLink href="/baski-siparisi">Baskı Yaptır →</ServiceLink>
            </ServiceCard>
          </ServicesGrid>
        </ServicesSection>
      </main>

      <Footer />
    </PageWrapper>
  )
}

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.dark} 0%, 
    ${({ theme }) => theme.colors.primary.main} 50%,
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  color: ${({ theme }) => theme.colors.text.inverse};
  padding: ${({ theme }) => theme.spacing(32)} ${({ theme }) => theme.spacing(6)};
  text-align: center;
`

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const HeroTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['5xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  color: ${({ theme }) => theme.colors.text.inverse};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  }
`

const HeroSubtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  margin-bottom: ${({ theme }) => theme.spacing(10)};
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.grey[100]};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${({ theme }) => theme.typography.fontSize.lg};
  }
`

const HeroButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  justify-content: center;
  flex-wrap: wrap;
`

const PrimaryButton = styled(Link)`
  background: ${({ theme }) => theme.colors.accent.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  &:hover {
    background: ${({ theme }) => theme.colors.accent.light};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }
`

const SecondaryButton = styled(Link)`
  background: transparent;
  color: ${({ theme }) => theme.colors.text.inverse};
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
  border: 2px solid ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.text.inverse};
    color: ${({ theme }) => theme.colors.primary.main};
  }
`

const ServicesSection = styled.section`
  padding: ${({ theme }) => theme.spacing(20)} ${({ theme }) => theme.spacing(6)};
  max-width: 1280px;
  margin: 0 auto;
`

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['4xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing(16)};
  color: ${({ theme }) => theme.colors.text.primary};
`

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing(8)};
`

const ServiceCard = styled.div`
  background: ${({ theme }) => theme.colors.background.paper};
  padding: ${({ theme }) => theme.spacing(8)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  text-align: center;
  transition: all ${({ theme }) => theme.transitions.base};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};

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
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  margin-bottom: ${({ theme }) => theme.spacing(3)};
  color: ${({ theme }) => theme.colors.text.primary};
`

const ServiceDescription = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const ServiceLink = styled(Link)`
  color: ${({ theme }) => theme.colors.primary.main};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.accent.main};
  }
`