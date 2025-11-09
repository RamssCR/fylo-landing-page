import type { Metadata } from 'next'
import { Raleway, Open_Sans } from 'next/font/google'
import './globals.css'

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin'],
})

const openSans = Open_Sans({
  variable: '--font-open-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Fylo dark theme landing page',
  description:
    'A dark theme landing page for Fylo built with Next.js and Tailwind CSS',
  keywords: ['Fylo', 'landing page', 'dark theme', 'Next.js', 'Tailwind CSS'],
  authors: [{ name: 'RamssCR', url: 'https://github.com/RamssCR' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${openSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
