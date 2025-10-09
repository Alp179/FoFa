'use client'

import styled from 'styled-components'
import Link from 'next/link'

export default function Footer() {
  return (
    <FooterWrapper>
      <Container>
        <FooterSection>
          <SectionTitle>Faruk Fotoğrafçılık</SectionTitle>
          <Text>
            Analog fotoğraf tutkunları için profesyonel film satışı, 
            banyo ve baskı hizmetleri.
          </Text>
        </FooterSection>

        <FooterSection>
          <SectionTitle>Hızlı Linkler</SectionTitle>
          <FooterLink href="/magaza">Film Mağazası</FooterLink>
          <FooterLink href="/banyo-siparisi">Film Banyo</FooterLink>
          <FooterLink href="/baski-siparisi">Fotoğraf Baskı</FooterLink>
          <FooterLink href="/galeri/giris">Galeri</FooterLink>
        </FooterSection>

        <FooterSection>
          <SectionTitle>İletişim</SectionTitle>
          <Text>Email: info@farukfotografcilik.com</Text>
          <Text>Telefon: +90 XXX XXX XX XX</Text>
          <Text>Adres: İstanbul, Türkiye</Text>
        </FooterSection>
      </Container>

      <Copyright>
        <Container>
          <Text>© 2025 Faruk Fotoğrafçılık. Tüm hakları saklıdır.</Text>
        </Container>
      </Copyright>
    </FooterWrapper>
  )
}

const FooterWrapper = styled.footer`
  background: ${({ theme }) => theme.colors.secondary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  margin-top: auto;
`

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(6)};
`

const FooterSection = styled.div`
  display: inline-block;
  vertical-align: top;
  width: 33.33%;
  padding: ${({ theme }) => theme.spacing(6)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 100%;
    padding: ${({ theme }) => theme.spacing(4)} 0;
  }
`

const SectionTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
  color: ${({ theme }) => theme.colors.text.inverse};
`

const FooterLink = styled(Link)`
  display: block;
  color: ${({ theme }) => theme.colors.grey[300]};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.accent.main};
  }
`

const Text = styled.p`
  color: ${({ theme }) => theme.colors.grey[300]};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  line-height: 1.6;
`

const Copyright = styled.div`
  background: ${({ theme }) => theme.colors.secondary.dark};
  padding: ${({ theme }) => theme.spacing(4)} 0;
  text-align: center;
  border-top: 1px solid ${({ theme }) => theme.colors.grey[800]};
`