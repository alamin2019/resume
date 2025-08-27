import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Alamin Hossain - Senior Full-Stack Developer',
  description: 'Senior Full-Stack Developer with 8+ years of experience in Laravel, Node.js, React, Next.js, and Angular. Expert in building scalable, high-performance web applications.',
  keywords: 'Full-Stack Developer, Laravel, Node.js, React.js, Next.js, Angular, TypeScript, PHP, MongoDB, PostgreSQL, MySQL, NestJS, Express.js, Web Development, Bangladesh',
  authors: [{ name: 'Alamin Hossain' }],
  creator: 'Alamin Hossain',
  publisher: 'Alamin Hossain',
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Alamin Hossain - Senior Full-Stack Developer',
    description: 'Senior Full-Stack Developer with 8+ years of experience in Laravel, Node.js, React, Next.js, and Angular. Expert in building scalable, high-performance web applications.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Alamin Hossain Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Alamin Hossain - Senior Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alamin Hossain - Senior Full-Stack Developer',
    description: 'Senior Full-Stack Developer with 8+ years of experience in Laravel, Node.js, React, Next.js, and Angular.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://your-domain.vercel.app',
  },
  verification: {
    // Add your verification codes here if needed
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  )
}
