// portfolio-frontend/src/app/page.tsx - REPLACE entire file
import { getProjects } from '@/lib/api';
import PortfolioCard from '@/components/PortfolioCard';
import Link from 'next/link';

export default async function Home() {
  const projects = await getProjects();

  // Debug: log the projects structure
  console.log('📊 Projects in Home component:', projects);
  if (projects.length > 0) {
    console.log('🔍 First project structure:', {
      id: projects[0].id,
      title: projects[0].title,
      featured: projects[0].featured,
      hasAttributes: 'attributes' in projects[0]
    });
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          My Portfolio
        </h1>
        <p className="text-lg text-gray-600 mb-4">
          Welcome to my showcase of projects built with modern web technologies.
        </p>
        <div className="flex gap-4 items-center">
          <a
            href="http://localhost:1337/admin"
            target="_blank"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            🔧 Strapi Admin
          </a>
          <Link
            href="/debug"
            className="inline-flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black transition-colors"
          >
            🐛 Debug API
          </Link>
          <div className="ml-auto text-sm text-gray-500">
            Projects: {projects.length}
          </div>
        </div>
      </header>

      {projects.length === 0 ? (
        <div className="max-w-6xl mx-auto text-center p-12 border-2 border-dashed border-gray-300 rounded-2xl">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            No Projects Yet
          </h2>
          <p className="text-gray-500 mb-6">
            Add your first project in the Strapi admin panel
          </p>
        </div>
      ) : (
        <>
          {/* Featured Projects Section - FIXED */}
          <div className="max-w-6xl mx-auto mb-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Featured Projects
              </h2>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {/* Using project.featured directly, not project.attributes.featured */}
                {projects.filter(project => project.featured).length} featured
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter(project => project.featured)  // FIXED: project.featured, not project.attributes.featured
                .map(project => (
                  <PortfolioCard key={project.id} project={project} />
                ))}
            </div>
          </div>

          {/* All Projects Section */}
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                All Projects
              </h2>
              <span className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                {projects.length} total
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <PortfolioCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
