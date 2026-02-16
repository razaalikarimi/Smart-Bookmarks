import { redirect } from 'next/navigation'
import { getUser } from '@/features/auth/actions'
import Link from 'next/link'

export default async function Home() {
  const user = await getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl mb-6 shadow-2xl">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Smart Bookmarks
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The modern way to save, organize, and access your favorite websites.
            Real-time sync across all your devices.
          </p>

          <Link
            href="/login"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105"
          >
            Get Started Free
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Real-time Sync
            </h3>
            <p className="text-gray-600">
              Changes sync instantly across all your devices. Add a bookmark on
              one device, see it everywhere.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Secure & Private
            </h3>
            <p className="text-gray-600">
              Your bookmarks are protected with enterprise-grade security and
              Row Level Security policies.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">☁️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Cloud Powered
            </h3>
            <p className="text-gray-600">
              Access your bookmarks from anywhere, anytime. Never lose a
              bookmark again.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
