// portfolio-frontend/src/lib/strapi.ts - NEW FILE
import axios from 'axios';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

const apiClient = axios.create({
  baseURL: `${STRAPI_URL}/api`,
});

// Helper to normalize Strapi data (handles both v3 and v4 formats)
export function normalizeStrapiData(data: any): any[] {
  if (!data) return [];
  
  // If data is an array
  if (Array.isArray(data)) {
    return data.map(item => {
      // Check if it's Strapi v4 format (has attributes)
      if (item.attributes) {
        return {
          id: item.id,
          ...item.attributes
        };
      }
      // Strapi v3 format (direct properties)
      return item;
    });
  }
  
  // If data is a single object
  if (data.attributes) {
    return [{
      id: data.id,
      ...data.attributes
    }];
  }
  
  return [data];
}

// Parse technologies from string or array
export function parseTechnologies(tech: any): string[] {
  if (!tech) return [];
  if (Array.isArray(tech)) return tech;
  
  if (typeof tech === 'string') {
    try {
      // Try to parse JSON string like "[\"React\", \"Node.js\"]"
      const parsed = JSON.parse(tech.replace(/\\"/g, '"'));
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      // If parsing fails, split by comma or return as single item
      if (tech.includes(',')) {
        return tech.split(',').map((t: string) => t.trim()).filter(Boolean);
      }
      return [tech];
    }
  }
  
  return [];
}

// Universal project fetcher
export async function fetchProjects(filters?: any): Promise<any[]> {
  try {
    let url = '/projects?populate=*';
    if (filters?.featured) {
      url += `&filters[featured][$eq]=true`;
    }
    
    const response = await apiClient.get(url);
    const normalizedData = normalizeStrapiData(response.data.data);
    
    // Parse technologies for each project
    return normalizedData.map(project => ({
      ...project,
      technologies: parseTechnologies(project.technologies)
    }));
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}
