import './globals.css'
import Providers from './Providers'

export const metadata = {
  title: 'Smart Anti Carry-Back System | Mining Fleet Intelligence',
  description: 'AI-powered carry-back detection and prevention system for mining dump trucks. Caterpillar-grade fleet intelligence.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
