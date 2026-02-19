import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/posts - Récupérer tous les posts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: {
        id: 'desc'
      }
    })
    return NextResponse.json(posts)
  } catch (error) {
    console.error('Erreur lors de la récupération des posts:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des posts' },
      { status: 500 }
    )
  }
}

// POST /api/posts - Créer un nouveau post
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, content } = body

    // Validation basique
    if (!title || !content) {
      return NextResponse.json(
        { error: 'Le titre et le contenu sont requis' },
        { status: 400 }
      )
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        
      }
    })

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error('Erreur lors de la création du post:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création du post' },
      { status: 500 }
    )
  }
}