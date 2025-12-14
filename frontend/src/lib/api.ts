// portfolio-frontend/src/lib/api.ts - REPLACE entire file
import { fetchProjects, parseTechnologies } from './strapi';

export interface StrapiProject {
  id: number;
  documentId?: string;
  title: string;
  description: string;
  slug: string;
  content: any[];
  technologies: string[];
  project_url: string;
  github_url: string;
  published_date: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  featured_image: {
    data: {
      attributes: {
        url: string;
        alternativeText: string;
      }
    } | null
  } | null;
}

export async function getProjects(): Promise<StrapiProject[]> {
  return fetchProjects() as Promise<StrapiProject[]>;
}

export async function getFeaturedProjects(): Promise<StrapiProject[]> {
  const projects = await fetchProjects({ featured: true });
  return projects as StrapiProject[];
}

export async function getProjectBySlug(slug: string): Promise<StrapiProject | null> {
  try {
    const projects = await fetchProjects();
    const project = projects.find(p => p.slug === slug);
    return project as StrapiProject || null;
  } catch (error) {
    console.error('Error fetching project by slug:', error);
    return null;
  }
}
