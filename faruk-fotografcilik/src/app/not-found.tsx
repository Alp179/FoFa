'use client'

import styled from 'styled-components'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function NotFound() {
  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <Content>
            <ErrorCode>404</ErrorCode>
            <ErrorIcon>📸</ErrorIcon>
            <Title>Sayfa Bulunamadı</Title>
            <Description>
              Aradığınız sayfa mevcut değil veya taşınmış olabilir.
            </Description>
            <ButtonGroup>
              <HomeButton href="/">Ana Sayfaya Dön</HomeButton>
              <ShopButton href="/magaza">Film Mağazası</ShopButton>
            </ButtonGroup>
          </Content>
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
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing(12)} 0;
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.grey[50]} 0%, 
    ${({ theme }) => theme.colors.primary.main}10 100%
  );
`

const Container = styled.div`
  max-width: 600px;
  width: 100%;
  padding: 0 ${({ theme }) => theme.spacing(6)};
`

const Content = styled.div`
  text-align: center;
  background: ${({ theme }) => theme.colors.background.default};
  padding: ${({ theme }) => theme.spacing(12)};
  border-radius: ${({ theme }) => theme.borderRadius['2xl']};
  box-shadow: ${({ theme }) => theme.shadows['2xl']};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const ErrorCode = styled.div`
  font-size: 8rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  color: ${({ theme }) => theme.colors.primary.main};
  line-height: 1;
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  background: linear-gradient(135deg, 
    ${({ theme }) => theme.colors.primary.main} 0%, 
    ${({ theme }) => theme.colors.accent.main} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 5rem;
  }
`

const ErrorIcon = styled.div`
  font-size: 5rem;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  animation: float 3s ease-in-out infinite;

  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-20px);
    }
  }
`

const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(10)};
  line-height: 1.6;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
  justify-content: center;
  flex-wrap: wrap;
`

const HomeButton = styled(Link)`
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

const ShopButton = styled(Link)`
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