'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'

export function useRealtimeBookmarks({
  userId,
  initialBookmarks = [],
}) {
  const [bookmarks, setBookmarks] = useState(initialBookmarks)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const channelRef = useRef(null)

  useEffect(() => {
    if (initialBookmarks.length === 0) {
      loadBookmarks()
    }
  }, [])

  const loadBookmarks = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error

      setBookmarks(data || [])
    } catch (err) {
      console.error('Error loading bookmarks:', err)
      setError('Failed to load bookmarks')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const supabase = createClient()

    const channel = supabase
      .channel(`bookmarks:user_id=eq.${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setBookmarks((current) => [payload.new, ...current])
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setBookmarks((current) =>
            current.filter((bookmark) => bookmark.id !== payload.old.id)
          )
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setBookmarks((current) =>
            current.map((bookmark) =>
              bookmark.id === payload.new.id
                ? payload.new
                : bookmark
            )
          )
        }
      )
      .subscribe((status) => {
      })

    channelRef.current = channel

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId])

  const optimisticAdd = useCallback((bookmark) => {
    setBookmarks((current) => [bookmark, ...current])
  }, [])

  const optimisticDelete = useCallback((bookmarkId) => {
    setBookmarks((current) =>
      current.filter((bookmark) => bookmark.id !== bookmarkId)
    )
  }, [])

  return {
    bookmarks,
    isLoading,
    error,
    optimisticAdd,
    optimisticDelete,
    refresh: loadBookmarks,
  }
}
