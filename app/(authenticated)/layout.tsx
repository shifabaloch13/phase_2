import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Sidebar from '@/components/Sidebar';
import DynamicHeader from './DynamicHeader';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TaskFlow - Advanced Todo Application',
  description: 'A sophisticated task management application with advanced features. Streamline your workflow with our powerful productivity tools.',
};

import AuthenticatedLayoutWrapper from './AuthenticatedLayoutWrapper';

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AuthenticatedLayoutWrapper>{children}</AuthenticatedLayoutWrapper>
    </div>
  );
}