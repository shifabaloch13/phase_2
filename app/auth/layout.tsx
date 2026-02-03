import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Authentication | TaskFlow',
  description: 'Login or create an account to access your tasks',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-50 dark:to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-xl border border-border shadow-lg p-6">
          {children}
        </div>
      </div>
    </div>
  );
}