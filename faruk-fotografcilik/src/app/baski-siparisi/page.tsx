'use client'

import { useState, useCallback } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/navigation'
import { useDropzone } from 'react-dropzone'
import toast, { Toaster } from 'react-hot-toast'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

interface UploadedPhoto {
  id: string
  file: File
  preview: string
}

export default function BaskiSiparisiPage() {
  const router = useRouter()
  const [photos, setPhotos] = useState<UploadedPhoto[]>([])

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const duplicates: string[] = []
    const newPhotos: UploadedPhoto[] = []

    acceptedFiles.forEach(file => {
      // Aynı isim ve boyutta dosya var mı kontrol et
      const isDuplicate = photos.some(
        p => p.file.name === file.name && p.file.size === file.size
      )

      if (isDuplicate) {
        duplicates.push(file.name)
      } else {
        newPhotos.push({
          id: Math.random().toString(36).substr(2, 9),
          file,
          preview: URL.createObjectURL(file)
        })
      }
    })

    if (newPhotos.length > 0) {
      setPhotos(prev => [...prev, ...newPhotos])
      
      // setTimeout ile toast'u bir sonraki tick'e ertele
      setTimeout(() => {
        toast.success(`${newPhotos.length} fotoğraf başarıyla yüklendi! 📸`, {
          duration: 3000,
          position: 'top-center',
        })
      }, 0)
    }

    if (duplicates.length > 0) {
      const displayNames = duplicates.slice(0, 2).join(', ')
      const remainingCount = duplicates.length - 2
      const message = duplicates.length === 1
        ? `"${duplicates[0]}" zaten yüklü`
        : remainingCount > 0
        ? `${duplicates.length} fotoğraf zaten yüklü: ${displayNames} ve ${remainingCount} diğer...`
        : `${duplicates.length} fotoğraf zaten yüklü: ${displayNames}`

      // setTimeout ile toast'u bir sonraki tick'e ertele
      setTimeout(() => {
        toast.error(message, {
          duration: 4000,
          position: 'top-center',
        })
      }, 0)
    }
  }, [photos])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.tiff', '.tif']
    },
    maxSize: 50 * 1024 * 1024, // 50MB
  })

  const removePhoto = (id: string) => {
    setPhotos(prev => {
      const photo = prev.find(p => p.id === id)
      if (photo) {
        URL.revokeObjectURL(photo.preview)
        
        setTimeout(() => {
          toast.success('Fotoğraf kaldırıldı', {
            duration: 2000,
            position: 'bottom-right',
          })
        }, 0)
      }
      return prev.filter(p => p.id !== id)
    })
  }

  const handleContinue = () => {
    if (photos.length === 0) {
      toast.error('Lütfen en az bir fotoğraf yükleyin', {
        duration: 3000,
        position: 'top-center',
      })
      return
    }
    
    // Fotoğrafları localStorage'a kaydet (geçici)
    const photoData = photos.map(p => ({
      id: p.id,
      name: p.file.name,
      preview: p.preview
    }))
    localStorage.setItem('print_photos', JSON.stringify(photoData))
    
    router.push('/baski-siparisi/secenekler')
  }

  const handleClearAll = () => {
    setPhotos([])
    
    setTimeout(() => {
      toast.success('Tüm fotoğraflar temizlendi', {
        duration: 2000,
        position: 'bottom-right',
      })
    }, 0)
  }

  // Fotoğraf sayısına göre grid boyutunu belirle
  const getGridSize = () => {
    const count = photos.length
    if (count <= 4) return 200
    if (count <= 9) return 180
    if (count <= 16) return 160
    if (count <= 25) return 140
    return 120
  }

  const gridSize = getGridSize()

  return (
    <PageWrapper>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#363636',
            padding: '16px',
            borderRadius: '12px',
            fontSize: '14px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <Header />
      
      <Main>
        <Container>
          <PageHeader>
            <PageTitle>Fotoğraf Baskı Siparişi</PageTitle>
            <PageSubtitle>
              Fotoğraflarınızı yükleyin, boyut ve kağıt seçeneklerini belirleyin
            </PageSubtitle>
          </PageHeader>

          <Steps>
            <Step $active>
              <StepNumber>1</StepNumber>
              <StepLabel>Fotoğraf Yükle</StepLabel>
            </Step>
            <StepLine />
            <Step>
              <StepNumber>2</StepNumber>
              <StepLabel>Seçenekler</StepLabel>
            </Step>
            <StepLine />
            <Step>
              <StepNumber>3</StepNumber>
              <StepLabel>Ödeme</StepLabel>
            </Step>
          </Steps>

          <UploadSection>
            <DropZone {...getRootProps()} $isDragActive={isDragActive}>
              <input {...getInputProps()} />
              <UploadIcon>📸</UploadIcon>
              {isDragActive ? (
                <UploadText>Fotoğrafları buraya bırakın...</UploadText>
              ) : (
                <>
                  <UploadText>
                    Fotoğrafları sürükleyip bırakın veya tıklayarak seçin
                  </UploadText>
                  <UploadHint>
                    JPG, PNG, TIFF formatları desteklenir (Maks. 50MB)
                  </UploadHint>
                </>
              )}
            </DropZone>

            {photos.length > 0 && (
              <PhotoGrid $gridSize={gridSize}>
                {photos.map((photo) => (
                  <PhotoCard key={photo.id}>
                    <PhotoPreview $gridSize={gridSize}>
                      <img src={photo.preview} alt={photo.file.name} />
                    </PhotoPreview>
                    <PhotoInfo>
                      <PhotoName>{photo.file.name}</PhotoName>
                      <PhotoSize>
                        {(photo.file.size / 1024 / 1024).toFixed(2)} MB
                      </PhotoSize>
                    </PhotoInfo>
                    <RemoveButton onClick={() => removePhoto(photo.id)}>
                      ✕
                    </RemoveButton>
                  </PhotoCard>
                ))}
              </PhotoGrid>
            )}

            {photos.length > 0 && (
              <ActionBar>
                <PhotoCount>{photos.length} fotoğraf yüklendi</PhotoCount>
                <ButtonGroup>
                  <ClearButton onClick={handleClearAll}>
                    Tümünü Temizle
                  </ClearButton>
                  <ContinueButton onClick={handleContinue}>
                    Devam Et →
                  </ContinueButton>
                </ButtonGroup>
              </ActionBar>
            )}
          </UploadSection>

          <InfoSection>
            <InfoCard>
              <InfoIcon>✨</InfoIcon>
              <InfoTitle>Yüksek Kalite</InfoTitle>
              <InfoText>
                Profesyonel baskı makineleri ile en iyi kalitede baskı
              </InfoText>
            </InfoCard>

            <InfoCard>
              <InfoIcon>⚡</InfoIcon>
              <InfoTitle>Hızlı Teslimat</InfoTitle>
              <InfoText>
                Siparişiniz 2-3 iş günü içinde kargoya verilir
              </InfoText>
            </InfoCard>

            <InfoCard>
              <InfoIcon>💰</InfoIcon>
              <InfoTitle>Uygun Fiyat</InfoTitle>
              <InfoText>
                Miktar arttıkça birim fiyat düşer, avantajlı paketler
              </InfoText>
            </InfoCard>
          </InfoSection>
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
`

const Steps = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing(12)};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`

const Step = styled.div<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
  opacity: ${({ $active }) => $active ? 1 : 0.5};
`

const StepNumber = styled.div`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
`

const StepLabel = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
`

const StepLine = styled.div`
  width: 80px;
  height: 2px;
  background: ${({ theme }) => theme.colors.grey[300]};
  margin: 0 ${({ theme }) => theme.spacing(4)};
`

const UploadSection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing(12)};
`

const DropZone = styled.div<{ $isDragActive: boolean }>`
  border: 3px dashed ${({ theme, $isDragActive }) => 
    $isDragActive ? theme.colors.primary.main : theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: ${({ theme }) => theme.spacing(16)};
  text-align: center;
  background: ${({ theme, $isDragActive }) => 
    $isDragActive ? theme.colors.primary.main + '10' : theme.colors.background.default};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.base};
  margin-bottom: ${({ theme }) => theme.spacing(8)};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary.main};
    background: ${({ theme }) => theme.colors.primary.main + '05'};
  }
`

const UploadIcon = styled.div`
  font-size: 5rem;
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const UploadText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const UploadHint = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const PhotoGrid = styled.div<{ $gridSize: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${({ $gridSize }) => $gridSize}px, 1fr));
  gap: ${({ theme }) => theme.spacing(4)};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
  transition: all ${({ theme }) => theme.transitions.base};
`

const PhotoCard = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`

const PhotoPreview = styled.div<{ $gridSize: number }>`
  width: 100%;
  height: ${({ $gridSize }) => $gridSize}px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.grey[100]};
  transition: all ${({ theme }) => theme.transitions.base};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const PhotoInfo = styled.div`
  padding: ${({ theme }) => theme.spacing(3)};
`

const PhotoName = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const PhotoSize = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const RemoveButton = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing(2)};
  right: ${({ theme }) => theme.spacing(2)};
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.text.inverse};
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all ${({ theme }) => theme.transitions.fast};

  ${PhotoCard}:hover & {
    opacity: 1;
  }

  &:hover {
    transform: scale(1.1);
  }
`

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const PhotoCount = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(4)};
`

const ClearButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  border: 2px solid ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.error};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.error};
    color: ${({ theme }) => theme.colors.text.inverse};
  }
`

const ContinueButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(8)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
    transform: translateY(-2px);
  }
`

const InfoSection = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing(6)};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`

const InfoCard = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const InfoIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing(3)};
`

const InfoTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const InfoText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  line-height: 1.6;
`