import Link from 'next/link';
import { isAuthenticated } from '@/entities/user';

export default async function HomePage() {
  const authenticated = await isAuthenticated();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Next.js + FSD Template</h1>
      <p className="text-lg text-gray-600 mb-8 text-center max-w-lg">
        A production-ready Next.js template with Feature-Sliced Design architecture
      </p>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg mb-2">Feature-Sliced Design</h3>
          <p className="text-gray-600 text-sm">
            Scalable architecture for enterprise applications
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg mb-2">JWT Authentication</h3>
          <p className="text-gray-600 text-sm">
            Secure auth with httpOnly cookies and Server Actions
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg mb-2">App Router</h3>
          <p className="text-gray-600 text-sm">
            Next.js 14+ with Server Components and Middleware
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        {authenticated ? (
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Go to Dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
