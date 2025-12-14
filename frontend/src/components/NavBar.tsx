// portfolio-frontend/src/components/NavBar.tsx
import Link from 'next/link';

export default function NavBar() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              🚀 My Portfolio
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link href="/" className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
              <Link href="/debug" className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                Debug
              </Link>
              <a
                href="http://localhost:1337/admin"
                target="_blank"
                className="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Strapi Admin
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-sm text-gray-500">
              Connected to: <span className="font-mono text-xs">localhost:1337</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
