import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - TaskFlow',
  description: 'Learn more about TaskFlow and our mission to help you manage tasks efficiently.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About TaskFlow</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Empowering teams and individuals to achieve more with our intuitive task management platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            At TaskFlow, we believe that effective task management is the cornerstone of productivity.
            Our mission is to provide intuitive, powerful tools that help individuals and teams
            streamline their workflows and achieve their goals.
          </p>
          <p className="text-gray-600">
            We're committed to continuously improving our platform to meet the evolving needs
            of modern professionals who demand flexibility, reliability, and ease of use.
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Choose TaskFlow?</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Intuitive and user-friendly interface</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Real-time collaboration features</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Secure and reliable data protection</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span className="text-gray-700">Flexible customization options</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Story</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-3xl mx-auto">
          <p className="text-gray-600 leading-relaxed">
            TaskFlow was founded with a simple idea: managing tasks shouldn't be complicated.
            What started as a small team looking to solve their own productivity challenges
            has grown into a comprehensive platform trusted by thousands of users worldwide.
            We continue to innovate and evolve, always keeping our users' needs at the heart of our development process.
          </p>
        </div>
      </div>
    </div>
  );
}