'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { getUser } from '@/features/auth/actions'

function isValidUrl(url) {
  try {
    const urlObj = new URL(url)
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
  } catch {
    return false
  }
}

export async function createBookmark(data) {
  try {
    const user = await getUser()

    if (!user) {
      return { success: false, error: 'Unauthorized' }
    }

    if (!data.title?.trim()) {
      return { success: false, error: 'Title is required' }
    }

    if (!data.url?.trim() || !isValidUrl(data.url)) {
      return { success: false, error: 'Valid URL is required' }
    }

    const supabase = await createClient()

    const { error } = await supabase
      .from('bookmarks')
      .insert({
        title: data.title.trim(),
        url: data.url.trim(),
        user_id: user.id,
      })

    if (error) {
      console.error('Error creating bookmark:', error)
      return { success: false, error: 'Failed to create bookmark' }
    }

    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Unexpected error creating bookmark:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

export async function deleteBookmark(bookmarkId) {
  try {
    const user = await getUser()

    if (!user) {
      return { success: false, error: 'Unauthorized' }
    }

    const supabase = await createClient()

    const { data } = await supabase
      .from('bookmarks')
      .select('user_id')
      .eq('id', bookmarkId)
      .single()

    const bookmark = data

    if (!bookmark) {
      return { success: false, error: 'Bookmark not found' }
    }

    if (bookmark.user_id !== user.id) {
      return { success: false, error: 'Unauthorized to delete this bookmark' }
    }

    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .eq('id', bookmarkId)

    if (error) {
      console.error('Error deleting bookmark:', error)
      return { success: false, error: 'Failed to delete bookmark' }
    }

    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Unexpected error deleting bookmark:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

export async function getUserBookmarks() {
  try {
    const user = await getUser()

    if (!user) {
      return { data: null, error: 'Unauthorized' }
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching bookmarks:', error)
      return { data: null, error: 'Failed to fetch bookmarks' }
    }

    return { data, error: null }
  } catch (error) {
    console.error('Unexpected error fetching bookmarks:', error)
    return { data: null, error: 'An unexpected error occurred' }
  }
}
