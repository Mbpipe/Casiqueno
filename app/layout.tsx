import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://mbpipe.github.io/Casiqueno'),
  title: 'Casiqueno | Disco Funk & Acid Jazz',
  description: 'Disco funk y acid jazz para bailar sin pensar. Escucha nuestro nuevo single Ojalá Menta.',
  keywords: ['Casiqueno', 'disco funk', 'acid jazz', 'música latina', 'Ojalá Menta'],
  authors: [{ name: 'Casiqueno' }],
  openGraph: {
    title: 'Casiqueno | Disco Funk & Acid Jazz',
    description: 'Disco funk y acid jazz para bailar sin pensar. Escucha nuestro nuevo single Ojalá Menta.',
    images: ['/Cover-Mentolado.png'],
    type: 'website',
    siteName: 'Casiqueno',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casiqueno | Disco Funk & Acid Jazz',
    description: 'Disco funk y acid jazz para bailar sin pensar.',
    images: ['/Cover-Mentolado.png'],
  },
  icons: {
    icon: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

