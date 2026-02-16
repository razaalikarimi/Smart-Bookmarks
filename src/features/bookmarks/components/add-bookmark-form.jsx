'use client'

import { useState, useTransition } from 'react'
import { Button, Input, Card } from '@/components/ui'
import { createBookmark } from '@/features/bookmarks/actions'

export function AddBookmarkForm({ onSuccess }) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Title is required')
      return
    }

    if (!url.trim()) {
      setError('URL is required')
      return
    }

    startTransition(async () => {
      const result = await createBookmark({ title, url })

      if (result.success) {
        setTitle('')
        setUrl('')
        onSuccess?.()
      } else {
        setError(result.error || 'Failed to add bookmark')
      }
    })
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Bookmark</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="My Favorite Website"
          disabled={isPending}
          required
        />

        <Input
          label="URL"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          disabled={isPending}
          required
        />

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <Button type="submit" isLoading={isPending} className="w-full">
          Add Bookmark
        </Button>
      </form>
    </Card>
  )
}
