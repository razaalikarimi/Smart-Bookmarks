import { redirect } from 'next/navigation'
import { getUser } from '@/features/auth/actions'
import { getUserBookmarks } from '@/features/bookmarks/actions'
import { DashboardClient } from './client'

export default async function DashboardPage() {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: bookmarks, error } = await getUserBookmarks()

  return (
    <DashboardClient
      user={user}
      initialBookmarks={bookmarks || []}
      error={error}
    />
  )
}
