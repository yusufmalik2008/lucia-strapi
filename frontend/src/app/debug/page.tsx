// portfolio-frontend/src/app/debug/page.tsx - REPLACE entire file
'use client';

import { useEffect, useState } from 'react';
import { getProjects } from '@/lib/api';
import axios from 'axios';

export default function DebugPage() {
  const [rawData, setRawData] = useState<any>(null);
  const [normalizedData, setNormalizedData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        
        // 1. Get raw API response
        const rawResponse = await axios.get('http://localhost:1337/api/projects?populate=*');
        setRawData(rawResponse.data);
        
        // 2. Get normalized data from our API service
        const projects = await getProjects();
        setNormalizedData(projects);
        
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Unknown error');
        console.error('❌ Error in debug page:', err);
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">API Connection Debug</h1>
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">🔧 API Connection Debug</h1>
      
      {error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-red-800 mb-2">❌ Connection Error</h2>
          <p className="text-red-700">{error}</p>
          <pre className="mt-4 text-sm bg-red-100 p-4 rounded overflow-auto">
            Check if Strapi is running at: http://localhost:1337
          </pre>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Success Status */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-green-800">✅ Connection Successful!</h2>
                <p className="text-green-700">
                  Found {rawData?.meta?.pagination?.total || 0} project(s)
                </p>
              </div>
            </div>
          </div>

          {/* Data Structure Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Raw API Response */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-blue-800 mb-4 flex items-center gap-2">
                <span className="text-lg">📦</span> Raw API Response
              </h2>
              <div className="space-y-3 mb-4">
                <div className="flex gap-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    Data Type: {Array.isArray(rawData?.data) ? 'Array' : typeof rawData?.data}
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    Count: {rawData?.data?.length || 0}
                  </span>
                </div>
                {rawData?.data?.[0] && (
                  <div className="bg-white p-4 rounded-lg border">
                    <h3 className="font-bold text-gray-800 mb-2">First Project Keys:</h3>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(rawData.data[0]).map((key) => (
                        <span key={key} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {key}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto text-sm max-h-96">
                {JSON.stringify(rawData, null, 2)}
              </pre>
            </div>

            {/* Normalized Data */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-purple-800 mb-4 flex items-center gap-2">
                <span className="text-lg">✨</span> Normalized Data (Frontend)
              </h2>
              <div className="space-y-3 mb-4">
                <div className="flex gap-2">
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    Projects: {normalizedData.length}
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    Featured: {normalizedData.filter(p => p.featured).length}
                  </span>
                </div>
                {normalizedData[0] && (
                  <div className="bg-white p-4 rounded-lg border">
                    <h3 className="font-bold text-gray-800 mb-2">First Project Structure:</h3>
                    <div className="space-y-1 text-sm">
                      <div><span className="font-medium">ID:</span> {normalizedData[0].id}</div>
                      <div><span className="font-medium">Title:</span> {normalizedData[0].title}</div>
                      <div><span className="font-medium">Featured:</span> {normalizedData[0].featured ? '✅ Yes' : '❌ No'}</div>
                      <div>
                        <span className="font-medium">Technologies:</span>{' '}
                        {Array.isArray(normalizedData[0].technologies) 
                          ? normalizedData[0].technologies.join(', ')
                          : JSON.stringify(normalizedData[0].technologies)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto text-sm max-h-96">
                {JSON.stringify(normalizedData, null, 2)}
              </pre>
            </div>
          </div>

          {/* Project Details */}
          <div className="bg-white border border-gray-300 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📋 Project Details</h2>
            {normalizedData.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No projects found</p>
            ) : (
              <div className="space-y-4">
                {normalizedData.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                      <div className="flex gap-2">
                        {project.featured && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">
                            ⭐ Featured
                          </span>
                        )}
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          ID: {project.id}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-3">{project.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Dates:</span>
                        <div className="text-gray-600">
                          <div>Published: {project.published_date}</div>
                          <div>Created: {new Date(project.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                      
                      <div>
                        <span className="font-medium text-gray-700">URLs:</span>
                        <div className="space-y-1">
                          {project.project_url && (
                            <a href={project.project_url} target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline block truncate">
                              🌐 {project.project_url}
                            </a>
                          )}
                          {project.github_url && (
                            <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                               className="text-gray-600 hover:underline block truncate">
                              💻 {project.github_url}
                            </a>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <span className="font-medium text-gray-700">Tech Stack:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Array.isArray(project.technologies) && project.technologies.length > 0 ? (
                            project.technologies.map((tech) => (
                              <span key={tech} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                {tech}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-400 text-xs">No technologies listed</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">⚡ Quick Actions</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href="http://localhost:1337/admin"
                target="_blank"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                📝 Open Strapi Admin
              </a>
              <a
                href="http://localhost:1337/api/projects?populate=*"
                target="_blank"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                🔗 View Raw API
              </a>
              <a
                href="/"
                className="inline-flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-black transition-colors"
              >
                🏠 Back to Portfolio
              </a>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                🔄 Refresh Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
