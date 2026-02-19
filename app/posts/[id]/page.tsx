'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Post {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({ title: '', content: '' })
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchPost()
  }, [params.id])

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/posts/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setPost(data)
        setFormData({ title: data.title, content: data.content })
      } else {
        alert('Post non trouvé')
        router.push('/posts')
      }
    } catch (error) {
      console.error('Erreur lors du chargement du post:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Veuillez remplir tous les champs')
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch(`/api/posts/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const updatedPost = await response.json()
        setPost(updatedPost)
        setEditing(false)
        alert('Post mis à jour avec succès!')
      } else {
        const error = await response.json()
        alert(`Erreur: ${error.error}`)
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error)
      alert('Erreur lors de la mise à jour du post')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce post ?')) {
      return
    }

    try {
      const response = await fetch(`/api/posts/${params.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        alert('Post supprimé avec succès!')
        router.push('/posts')
      } else {
        alert('Erreur lors de la suppression')
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      alert('Erreur lors de la suppression du post')
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Chargement du post...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">Post non trouvé</p>
        <Link href="/posts" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Retour à la liste
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/posts" className="text-blue-600 hover:underline">
          ← Retour à la liste des posts
        </Link>
      </div>

      {editing ? (
        // Mode édition
        <div className="card">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Modifier le post ✏️</h1>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Titre
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-field"
                disabled={submitting}
              />
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                Contenu
              </label>
              <textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={12}
                className="input-field"
                disabled={submitting}
              />
            </div>

            <div className="flex gap-4">
              <button 
                type="submit" 
                className="btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Enregistrement...' : 'Enregistrer les modifications'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false)
                  setFormData({ title: post.title, content: post.content })
                }}
                className="btn-secondary"
                disabled={submitting}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      ) : (
        // Mode lecture
        <div className="card">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-4xl font-bold text-gray-800 flex-1">
              {post.title}
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Modifier
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger"
              >
                Supprimer
              </button>
            </div>
          </div>

          <div className="mb-6 text-sm text-gray-500 space-y-1">
            <p>
              📅 Créé le {new Date(post.createdAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
            <p>
              🔄 Modifié le {new Date(post.updatedAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-700 text-lg whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}