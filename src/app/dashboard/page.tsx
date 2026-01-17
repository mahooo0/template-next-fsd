import { getCurrentUser } from '@/entities/user';
import { LogoutButton } from '@/features/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <LogoutButton />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Welcome, {user.firstName}!</h2>
          <div className="space-y-2 text-gray-600">
            <p>
              <span className="font-medium text-gray-800">Email:</span> {user.email}
            </p>
            <p>
              <span className="font-medium text-gray-800">Name:</span> {user.firstName}{' '}
              {user.lastName}
            </p>
            <p>
              <span className="font-medium text-gray-800">Member since:</span>{' '}
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Protected Content</h2>
          <p className="text-gray-600">
            This page is only visible to authenticated users. The authentication is
            handled via Server Actions and httpOnly cookies.
          </p>
        </div>
      </main>
    </div>
  );
}
