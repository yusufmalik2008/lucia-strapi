// portfolio-frontend/src/components/PortfolioCard.tsx - REPLACE entire file
'use client';

import Image from 'next/image';
import { StrapiProject } from '@/lib/api';
import { Calendar, Github, ExternalLink, Tag } from 'lucide-react';
import { useState } from 'react';

interface PortfolioCardProps {
  project: StrapiProject;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  // Debug the project structure
  const [debug] = useState(false);
  
  if (debug) {
    console.log('📦 Project in PortfolioCard:', {
      id: project.id,
      title: project.title,
      featured: project.featured,
      technologies: project.technologies
    });
  }

  const imageUrl = project.featured_image?.data?.attributes?.url;
  
  // Format date (2025-12-14 becomes "December 14, 2025")
  const formatDate = (dateString: string) => {
    if (!dateString) return 'No date';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  // Ensure technologies is always an array
  const technologies = Array.isArray(project.technologies) 
    ? project.technologies 
    : parseTechnologies(project.technologies);

  function parseTechnologies(tech: any): string[] {
    if (!tech) return [];
    if (Array.isArray(tech)) return tech;
    
    if (typeof tech === 'string') {
      try {
        const parsed = JSON.parse(tech.replace(/\\"/g, '"'));
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        if (tech.includes(',')) {
          return tech.split(',').map((t: string) => t.trim()).filter(Boolean);
        }
        return [tech];
      }
    }
    
    return [];
  }

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        {imageUrl ? (
          <Image
            src={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${imageUrl}`}
            alt={project.title || 'Project image'}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
            <div className="text-4xl">✨</div>
          </div>
        )}
        {project.featured && (
          <div className="absolute top-3 right-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(project.published_date)}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {project.title || 'Untitled Project'}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {project.description || 'No description available'}
        </p>

        {/* Technologies */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Tech Stack</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {technologies.length > 0 ? (
              technologies.map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))
            ) : (
              <span className="text-gray-400 text-sm">No technologies listed</span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black transition-colors"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          )}
          {project.project_url && (
            <a
              href={project.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
