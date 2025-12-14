// portfolio-frontend/src/lib/test-connection.ts - REPLACE entire file
import axios from 'axios';

export async function testStrapiConnection() {
  try {
    console.log('🔍 Testing connection to:', 'http://localhost:1337/api/projects?populate=*');
    
    const response = await axios.get('http://localhost:1337/api/projects?populate=*');
    
    console.log('✅ Strapi connection successful!');
    console.log('📊 Status:', response.status);
    console.log('📦 Data structure:', {
      hasData: !!response.data.data,
      isArray: Array.isArray(response.data.data),
      length: response.data.data?.length || 0
    });
    
    if (response.data.data && response.data.data.length > 0) {
      const project = response.data.data[0];
      console.log('🎯 First project structure:', Object.keys(project));
      console.log('📝 Project details:', {
        id: project.id,
        // Access title directly (not project.attributes.title)
        title: project.title,
        description: project.description,
        technologies: project.technologies,
        technologiesType: typeof project.technologies,
        // Note: These are direct properties, not nested under attributes
        published_date: project.published_date,
        featured: project.featured
      });
    }
    
    return response.data;
  } catch (error: any) {
    console.error('❌ Strapi connection failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    return null;
  }
}
