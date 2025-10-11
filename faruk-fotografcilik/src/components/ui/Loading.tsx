'use client'

import styled, { keyframes } from 'styled-components'

interface LoadingProps {
  size?: 'small' | 'medium' | 'large'
  text?: string
}

export default function Loading({ size = 'medium', text }: LoadingProps) {
  return (
    <LoadingWrapper>
      <Spinner $size={size} />
      {text && <LoadingText>{text}</LoadingText>}
    </LoadingWrapper>
  )
}

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`

const LoadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(8)};
`

const Spinner = styled.div<{ $size: 'small' | 'medium' | 'large' }>`
  width: ${({ $size }) => {
    switch ($size) {
      case 'small': return '24px'
      case 'large': return '64px'
      default: return '48px'
    }
  }};
  height: ${({ $size }) => {
    switch ($size) {
      case 'small': return '24px'
      case 'large': return '64px'
      default: return '48px'
    }
  }};
  border: 4px solid ${({ theme }) => theme.colors.grey[200]};
  border-top-color: ${({ theme }) => theme.colors.primary.main};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  animation: ${spin} 0.8s linear infinite;
`

const LoadingText = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`