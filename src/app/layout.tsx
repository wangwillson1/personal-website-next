import './globals.css'
import { Roboto_Slab } from 'next/font/google'

const roboto_slab = Roboto_Slab({ subsets: ['latin'] })

export const metadata = {
  title: 'willsonwang.com',
  description: 'Willson Wang\'s personal website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico?v=fc38cff2" sizes="16x16 32x32 48x48" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=fc38cff2" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=fc38cff2" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=fc38cff2" />
        <link rel="manifest" href="/site.webmanifest?v=fc38cff2" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className={roboto_slab.className}>{children}</body>
    </html>
  )
}
