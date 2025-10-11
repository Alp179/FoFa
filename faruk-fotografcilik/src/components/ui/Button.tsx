'use client'

import styled from 'styled-components'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger'
  size?: 'small' | 'medium' | 'large'
  fullWidth?: boolean
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  children,
  onClick,
  type = 'button',
  disabled = false
}: ButtonProps) {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </StyledButton>
  )
}

const StyledButton = styled.button<{
  $variant: 'primary' | 'secondary' | 'outline' | 'danger'
  $size: 'small' | 'medium' | 'large'
  $fullWidth: boolean
}>`
  width: ${({ $fullWidth }) => $fullWidth ? '100%' : 'auto'};
  
  padding: ${({ theme, $size }) => {
    switch ($size) {
      case 'small': return `${theme.spacing(2)} ${theme.spacing(4)}`
      case 'large': return `${theme.spacing(4)} ${theme.spacing(8)}`
      default: return `${theme.spacing(3)} ${theme.spacing(6)}`
    }
  }};
  
  font-size: ${({ theme, $size }) => {
    switch ($size) {
      case 'small': return theme.typography.fontSize.sm
      case 'large': return theme.typography.fontSize.lg
      default: return theme.typography.fontSize.base
    }
  }};
  
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;
  border: 2px solid transparent;
  
  ${({ theme, $variant }) => {
    switch ($variant) {
      case 'primary':
        return `
          background: ${theme.colors.primary.main};
          color: ${theme.colors.text.inverse};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.primary.dark};
            transform: translateY(-2px);
            box-shadow: ${theme.shadows.lg};
          }
        `
      case 'secondary':
        return `
          background: ${theme.colors.secondary.main};
          color: ${theme.colors.text.inverse};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.secondary.dark};
            transform: translateY(-2px);
            box-shadow: ${theme.shadows.lg};
          }
        `
      case 'outline':
        return `
          background: transparent;
          color: ${theme.colors.primary.main};
          border-color: ${theme.colors.primary.main};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.primary.main};
            color: ${theme.colors.text.inverse};
          }
        `
      case 'danger':
        return `
          background: ${theme.colors.error};
          color: ${theme.colors.text.inverse};
          
          &:hover:not(:disabled) {
            background: ${theme.colors.error};
            opacity: 0.9;
            transform: translateY(-2px);
            box-shadow: ${theme.shadows.lg};
          }
        `
    }
  }}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
`