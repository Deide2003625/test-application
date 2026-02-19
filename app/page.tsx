import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-gray-800">
          Bienvenue sur Posts App 📝
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Une application fullstack de gestion de posts construite avec Next.js, Prisma et Supabase
        </p>
        <Link 
          href="/posts" 
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
        >
          Voir tous les posts →
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="card text-center">
          <div className="text-4xl mb-4">✍️</div>
          <h3 className="text-xl font-semibold mb-2">Créer</h3>
          <p className="text-gray-600">Créez facilement de nouveaux posts</p>
        </div>
        
        <div className="card text-center">
          <div className="text-4xl mb-4">📖</div>
          <h3 className="text-xl font-semibold mb-2">Lire</h3>
          <p className="text-gray-600">Consultez tous vos posts</p>
        </div>
        
        <div className="card text-center">
          <div className="text-4xl mb-4">✏️</div>
          <h3 className="text-xl font-semibold mb-2">Modifier</h3>
          <p className="text-gray-600">Éditez et supprimez vos posts</p>
        </div>
      </div>

      <div className="mt-12 card bg-blue-50">
        <h2 className="text-2xl font-bold mb-4">🚀 Stack technique</h2>
        <ul className="space-y-2 text-gray-700">
          <li>✅ <strong>Next.js 14</strong> - App Router avec Server Components</li>
          <li>✅ <strong>API Routes</strong> - API RESTful intégrée</li>
          <li>✅ <strong>Prisma ORM</strong> - Gestion élégante de la base de données</li>
          <li>✅ <strong>Supabase PostgreSQL</strong> - Base de données cloud</li>
          <li>✅ <strong>TypeScript</strong> - Type safety</li>
          <li>✅ <strong>Tailwind CSS</strong> - Styling moderne</li>
        </ul>
      </div>
    </div>
  )
}