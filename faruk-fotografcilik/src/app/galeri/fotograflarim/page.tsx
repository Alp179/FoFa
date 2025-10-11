'use client'

import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

interface Film {
  id: string
  created_at: string
  expires_at: string
  photos: Photo[]
}

interface Photo {
  id: string
  photo_url: string
  thumbnail_url: string
  sequence_number: number
}

export default function FotograflarimPage() {
  const router = useRouter()
  const [films, setFilms] = useState<Film[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [phone, setPhone] = useState('')

  // Klavye navigasyonu
useEffect(() => {
  if (!selectedPhoto) return

  const handleKeyPress = (e: KeyboardEvent) => {
    const currentFilm = films.find(f => 
      f.photos.some(p => p.id === selectedPhoto.id)
    )
    
    if (!currentFilm) return

    const currentIndex = currentFilm.photos.findIndex(
      p => p.id === selectedPhoto.id
    )

    if (e.key === 'ArrowRight' && currentIndex < currentFilm.photos.length - 1) {
      setSelectedPhoto(currentFilm.photos[currentIndex + 1])
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
      setSelectedPhoto(currentFilm.photos[currentIndex - 1])
    } else if (e.key === 'Escape') {
      setSelectedPhoto(null)
    }
  }

  window.addEventListener('keydown', handleKeyPress)
  return () => window.removeEventListener('keydown', handleKeyPress)
}, [selectedPhoto, films])

  useEffect(() => {
    const savedPhone = sessionStorage.getItem('gallery_phone')
    if (!savedPhone) {
      router.push('/galeri/giris')
      return
    }

    setPhone(savedPhone)
    fetchFilms(savedPhone)
  }, [router])

  const fetchFilms = async (phoneNumber: string) => {
  try {
    const response = await fetch('/api/gallery', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phone: phoneNumber })
    })

    const result = await response.json()

    if (result.success && result.films) {
      // API'den gelen veriyi component'in beklediği formata dönüştür
      const formattedFilms = result.films.map((film: any) => ({
        id: film.id,
        created_at: film.created_at,
        expires_at: film.expires_at,
        photos: film.film_photos || []
      }))
      
      setFilms(formattedFilms)
    } else {
      setFilms([])
    }
    
    setLoading(false)
  } catch (error) {
    console.error('Error fetching films:', error)
    setFilms([])
    setLoading(false)
  }
}
  const calculateDaysRemaining = (expiresAt: string) => {
    const now = new Date()
    const expiry = new Date(expiresAt)
    const diff = expiry.getTime() - now.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  const handleDownload = (photo: Photo) => {
    const link = document.createElement('a')
    link.href = photo.photo_url
    link.download = `foto-${photo.sequence_number}.jpg`
    link.click()
  }

 const handleDownloadAll = async (film: Film) => {
  try {
    setLoading(true)
    
    // JSZip ile ZIP dosyası oluştur
    const JSZip = (await import('jszip')).default
    const FileSaver = (await import('file-saver')).default
    
    const zip = new JSZip()
    const folder = zip.folder(`Film-${film.id}`)
    
    // Her fotoğrafı ZIP'e ekle
    for (const photo of film.photos) {
      try {
        const response = await fetch(photo.photo_url)
        const blob = await response.blob()
        folder?.file(`foto-${photo.sequence_number}.jpg`, blob)
      } catch (error) {
        console.error(`Fotoğraf ${photo.sequence_number} indirilemedi:`, error)
      }
    }
    
    // ZIP dosyasını oluştur ve indir
    const content = await zip.generateAsync({ type: 'blob' })
    FileSaver.saveAs(content, `faruk-fotografcilik-film-${film.id}.zip`)
    
    setLoading(false)
    alert('Tüm fotoğraflar başarıyla indirildi!')
    
  } catch (error) {
    console.error('ZIP indirme hatası:', error)
    setLoading(false)
    alert('Fotoğraflar indirilirken bir hata oluştu. Lütfen tekrar deneyin.')
  }
}

  const handleLogout = () => {
    sessionStorage.removeItem('gallery_phone')
    router.push('/galeri/giris')
  }

  if (loading) {
    return (
      <PageWrapper>
        <Header />
        <Main>
          <Container>
            <LoadingText>Fotoğraflar yükleniyor...</LoadingText>
          </Container>
        </Main>
        <Footer />
      </PageWrapper>
    )
  }

  if (films.length === 0) {
    return (
      <PageWrapper>
        <Header />
        <Main>
          <Container>
            <EmptyState>
              <EmptyIcon>📭</EmptyIcon>
              <EmptyTitle>Henüz Fotoğraf Bulunamadı</EmptyTitle>
              <EmptyText>
                Bu telefon numarasına ait banyo edilmiş film bulunmamaktadır veya 
                fotoğraflarınızın 2 haftalık erişim süresi dolmuş olabilir.
              </EmptyText>
              <BackButton onClick={handleLogout}>
                Farklı Numara ile Giriş Yap
              </BackButton>
            </EmptyState>
          </Container>
        </Main>
        <Footer />
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <Header />
      
      <Main>
        <Container>
          <PageHeader>
            <HeaderLeft>
              <PageTitle>Fotoğraflarım</PageTitle>
              <PhoneInfo>📱 {phone}</PhoneInfo>
            </HeaderLeft>
            <LogoutButton onClick={handleLogout}>
              Çıkış Yap
            </LogoutButton>
          </PageHeader>

          {films.map((film) => {
            const daysRemaining = calculateDaysRemaining(film.expires_at)
            
            return (
              <FilmSection key={film.id}>
                <FilmHeader>
                  <FilmInfo>
                    <FilmTitle>Film #{film.id}</FilmTitle>
                    <FilmMeta>
                      {film.photos.length} fotoğraf • 
                      {daysRemaining > 0 ? (
                        <ExpiryWarning $warning={daysRemaining <= 3}>
                          {daysRemaining} gün kaldı
                        </ExpiryWarning>
                      ) : (
                        <ExpiryWarning $warning>Süresi dolmuş</ExpiryWarning>
                      )}
                    </FilmMeta>
                  </FilmInfo>
                  <DownloadAllButton onClick={() => handleDownloadAll(film)}>
                    ⬇️ Tümünü İndir (ZIP)
                  </DownloadAllButton>
                </FilmHeader>

                {daysRemaining <= 3 && daysRemaining > 0 && (
                  <WarningBox>
                    <WarningIcon>⚠️</WarningIcon>
                    <WarningText>
                      <strong>Dikkat!</strong> Fotoğraflarınızın erişim süresi 
                      <strong> {daysRemaining} gün</strong> sonra dolacak. 
                      Lütfen fotoğraflarınızı indirin!
                    </WarningText>
                  </WarningBox>
                )}

                <PhotoGrid>
                  {film.photos.map((photo) => (
                    <PhotoCard key={photo.id} onClick={() => setSelectedPhoto(photo)}>
                      <PhotoImage>
                        <img src={photo.thumbnail_url} alt={`Fotoğraf ${photo.sequence_number}`} />
                      </PhotoImage>
                      <PhotoOverlay>
                        <PhotoNumber>#{photo.sequence_number}</PhotoNumber>
                        <PhotoActions>
                          <ActionButton
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedPhoto(photo)
                            }}
                          >
                            👁️
                          </ActionButton>
                          <ActionButton
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDownload(photo)
                            }}
                          >
                            ⬇️
                          </ActionButton>
                        </PhotoActions>
                      </PhotoOverlay>
                    </PhotoCard>
                  ))}
                </PhotoGrid>
              </FilmSection>
            )
          })}
        </Container>
      </Main>

      {selectedPhoto && (
  <Lightbox onClick={() => setSelectedPhoto(null)}>
    <LightboxContent onClick={(e) => e.stopPropagation()}>
      <CloseButton onClick={() => setSelectedPhoto(null)}>✕</CloseButton>
      
      {/* Sol ok butonu */}
      {(() => {
        const currentFilm = films.find(f => 
          f.photos.some(p => p.id === selectedPhoto.id)
        )
        const currentIndex = currentFilm?.photos.findIndex(
          p => p.id === selectedPhoto.id
        ) ?? -1
        
        return currentIndex > 0 && (
          <NavButton 
            $position="left"
            onClick={(e) => {
              e.stopPropagation()
              if (currentFilm && currentIndex > 0) {
                setSelectedPhoto(currentFilm.photos[currentIndex - 1])
              }
            }}
          >
            ‹
          </NavButton>
        )
      })()}

      <LightboxImage>
        <img src={selectedPhoto.photo_url} alt={`Fotoğraf ${selectedPhoto.sequence_number}`} />
      </LightboxImage>

      {/* Sağ ok butonu */}
      {(() => {
        const currentFilm = films.find(f => 
          f.photos.some(p => p.id === selectedPhoto.id)
        )
        const currentIndex = currentFilm?.photos.findIndex(
          p => p.id === selectedPhoto.id
        ) ?? -1
        const maxIndex = (currentFilm?.photos.length ?? 0) - 1
        
        return currentIndex < maxIndex && (
          <NavButton 
            $position="right"
            onClick={(e) => {
              e.stopPropagation()
              if (currentFilm && currentIndex < maxIndex) {
                setSelectedPhoto(currentFilm.photos[currentIndex + 1])
              }
            }}
          >
            ›
          </NavButton>
        )
      })()}
      
      <LightboxActions>
        <LightboxInfo>Fotoğraf #{selectedPhoto.sequence_number}</LightboxInfo>
        <LightboxDownload onClick={() => handleDownload(selectedPhoto)}>
          ⬇️ İndir
        </LightboxDownload>
      </LightboxActions>
    </LightboxContent>
  </Lightbox>
)}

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
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing(8)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing(4)};
    align-items: flex-start;
  }
`

const HeaderLeft = styled.div``

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize['4xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
`

const PhoneInfo = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text.secondary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

const LogoutButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.background.default};
  color: ${({ theme }) => theme.colors.text.secondary};
  border: 2px solid ${({ theme }) => theme.colors.grey[300]};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.error};
    color: ${({ theme }) => theme.colors.error};
  }
`

const FilmSection = styled.div`
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: ${({ theme }) => theme.spacing(8)};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};
`

const FilmHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing(6)};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing(4)};
    align-items: flex-start;
  }
`

const FilmInfo = styled.div``

const FilmTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(1)};
`

const FilmMeta = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
`

const ExpiryWarning = styled.span<{ $warning?: boolean }>`
  color: ${({ theme, $warning }) => 
    $warning ? theme.colors.error : theme.colors.success};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`

const DownloadAllButton = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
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

const WarningBox = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(3)};
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.error}10;
  border: 2px solid ${({ theme }) => theme.colors.error};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const WarningIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
`

const WarningText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.6;

  strong {
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    color: ${({ theme }) => theme.colors.error};
  }
`

const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing(4)};
`

const PhotoCard = styled.div`
  position: relative;
  aspect-ratio: 3/2;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  border: 2px solid ${({ theme }) => theme.colors.grey[200]};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
    border-color: ${({ theme }) => theme.colors.primary.main};
  }
`

const PhotoImage = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.colors.grey[100]};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const PhotoOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.7) 100%);
  opacity: 0;
  transition: opacity ${({ theme }) => theme.transitions.fast};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing(3)};

  ${PhotoCard}:hover & {
    opacity: 1;
  }
`

const PhotoNumber = styled.div`
  color: ${({ theme }) => theme.colors.text.inverse};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`

const PhotoActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing(2)};
  justify-content: flex-end;
`

const ActionButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.background.default};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    transform: scale(1.1);
    background: ${({ theme }) => theme.colors.primary.main};
  }
`

const LoadingText = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(20)};
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  color: ${({ theme }) => theme.colors.text.secondary};
`

const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(20)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
`

const EmptyIcon = styled.div`
  font-size: 6rem;
  margin-bottom: ${({ theme }) => theme.spacing(6)};
`

const EmptyTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing(4)};
`

const EmptyText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-bottom: ${({ theme }) => theme.spacing(8)};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`

const BackButton = styled.button`
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(8)};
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

const Lightbox = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: ${({ theme }) => theme.zIndex.modal};
  padding: ${({ theme }) => theme.spacing(6)};
`

const LightboxContent = styled.div`
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
`

const CloseButton = styled.button`
  position: absolute;
  top: -${({ theme }) => theme.spacing(12)};
  right: 0;
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.background.default};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.error};
    color: ${({ theme }) => theme.colors.text.inverse};
    transform: rotate(90deg);
  }
`

const LightboxImage = styled.div`
  max-width: 90vw;
  max-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
    border-radius: ${({ theme }) => theme.borderRadius.lg};
  }
`

const LightboxActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.background.default};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`

const LightboxInfo = styled.div`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
`

const LightboxDownload = styled.button`
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.primary.main};
  color: ${({ theme }) => theme.colors.text.inverse};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primary.dark};
  }
`
const NavButton = styled.button<{ $position: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  ${({ $position }) => $position}: ${({ theme }) => theme.spacing(4)};
  transform: translateY(-50%);
  width: 60px;
  height: 60px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.background.default};
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.fast};
  opacity: 0.8;

  &:hover {
    opacity: 1;
    transform: translateY(-50%) scale(1.1);
    background: ${({ theme }) => theme.colors.primary.main};
    color: ${({ theme }) => theme.colors.text.inverse};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    width: 48px;
    height: 48px;
    font-size: 2rem;
    ${({ $position }) => $position}: ${({ theme }) => theme.spacing(2)};
  }
`