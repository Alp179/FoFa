import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Toaster } from 'react-hot-toast';
import StyledComponentsRegistry from "@/lib/registry";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: {
    default: "Faruk Fotoğrafçılık - Analog Film ve Baskı Hizmetleri",
    template: "%s | Faruk Fotoğrafçılık"
  },
  description: "İstanbul Sirkeci'de 1985'ten beri analog fotoğraf hizmetleri. 35mm ve 120mm film satışı, profesyonel film banyo ve fotoğraf baskı hizmetleri.",
  keywords: ["analog film", "film fotoğraf", "film banyo", "fotoğraf baskı", "35mm film", "120mm film", "kodak", "fujifilm", "ilford", "sirkeci fotoğrafçı", "istanbul fotoğrafçı"],
  authors: [{ name: "Faruk Fotoğrafçılık" }],
  creator: "Faruk Fotoğrafçılık",
  publisher: "Faruk Fotoğrafçılık",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.farukfotografcilik.com",
    siteName: "Faruk Fotoğrafçılık",
    title: "Faruk Fotoğrafçılık - Analog Film ve Baskı Hizmetleri",
    description: "35mm ve 120mm film satışı, profesyonel film banyo ve fotoğraf baskı hizmetleri",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Faruk Fotoğrafçılık"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Faruk Fotoğrafçılık",
    description: "Analog film ve baskı hizmetleri",
    images: ["/og-image.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <html lang="tr" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${poppins.variable}`}>
        <StyledComponentsRegistry>
          <ThemeProvider>
            {children}
            <Toaster 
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
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}