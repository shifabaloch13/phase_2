import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppProviders } from './providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TaskFlow - Advanced Todo Application',
  description: 'A sophisticated task management application with advanced features. Streamline your workflow with our powerful productivity tools.',
  keywords: ['task management', 'productivity', 'todo app', 'project management', 'team collaboration'],
  authors: [{ name: 'TaskFlow Team' }],
  creator: 'TaskFlow',
  publisher: 'TaskFlow',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.taskflow.com',
    title: 'TaskFlow - Advanced Todo Application',
    description: 'A sophisticated task management application with advanced features. Streamline your workflow with our powerful productivity tools.',
    siteName: 'TaskFlow',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TaskFlow - Advanced Todo Application',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TaskFlow - Advanced Todo Application',
    description: 'A sophisticated task management application with advanced features. Streamline your workflow with our powerful productivity tools.',
    images: ['/twitter-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-gray-50 antialiased`}>
        <AppProviders>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg min-h-[calc(100vh-200px)]">
                  <div className="p-6">
                    {children}
                  </div>
                </div>
              </div>
            </main>
            <Footer />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}