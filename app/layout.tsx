import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tea or Botched',
  description: 'Share a thought or image. Get the brutal truth.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
