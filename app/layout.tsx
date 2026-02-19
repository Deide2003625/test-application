import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Posts App',
  description: 'Application CRUD avec Next.js et Prisma',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold hover:text-blue-200">
                📝 Posts App
              </Link>
              <div className="flex gap-4">
                <Link href="/" className="hover:text-blue-200">
                  Accueil
                </Link>
                <Link href="/posts" className="hover:text-blue-200">
                  Posts
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
