'use client'

import styled from 'styled-components'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'

export default function Header() {
 const [mounted, setMounted] = useState(false)
  const itemCount = useCartStore((state) => state.getItemCount())

  return (
    <HeaderWrapper>
      <Container>
        <Logo href="/">
          <LogoText>Faruk Fotoğrafçılık</LogoText>
        </Logo>

        <Nav>
          <NavLink href="/magaza">Mağaza</NavLink>
          <NavLink href="/banyo-siparisi">Film Banyo</NavLink>
          <NavLink href="/baski-siparisi">Fotoğraf Baskı</NavLink>
          <NavLink href="/galeri/giris">Galeriye Giriş</NavLink>
          <NavLink href="/iletisim">İletişim</NavLink>
          
          <CartLink href="/magaza/sepet">
            🛒
            {mounted && itemCount > 0 && <CartBadge>{itemCount}</CartBadge>}
          </CartLink>
        </Nav>
      </Container>
    </HeaderWrapper>
  )
}

const HeaderWrapper = styled.header`
  background: ${({ theme }) => theme.colors.background.default};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  border-bottom: 1px solid ${({ theme }) => theme.colors.grey[200]};
`

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(6)};
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const Logo = styled(Link)`
  text-decoration: none;
`

const LogoText = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary.main};
  margin: 0;
`

const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing(8)};
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`

const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.primary.main};
  }
`

const CartLink = styled(Link)`
  position: relative;
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  transition: transform ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: scale(1.1);
  }
`

const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.text.inverse};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  padding: ${({ theme }) => theme.spacing(1)} ${({ theme }) => theme.spacing(2)};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  min-width: 20px;
  text-align: center;
`