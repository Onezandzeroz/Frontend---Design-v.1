import fs from 'fs/promises';
import path from 'path';

// Path to shared content directory (same level as the project)
const SHARED_CONTENT_DIR = path.join(process.cwd(), 'shared-content');

// Content types
export type ContentType = 'news' | 'testimonials' | 'case-studies' | 'team' | 'leadership';

// Interfaces for content types
export interface NewsPost {
  id: string | number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string | null;
  publishedTime: string;
  author: string;
  tags: string[];
  featured: boolean;
}

export interface Testimonial {
  id: string | number;
  name: string;
  company: string;
  content: string;
  rating: number;
  year: string;
  industry?: string;
  image: string | null;
  featured: boolean;
  order: number;
}

export interface CaseStudy {
  id: string | number;
  title: string;
  slug: string;
  description?: string;
  content?: string;
  year: string;
  type?: string;
  category: string;
  client?: string;
  location?: string;
  totalentreprenor?: string;
  projektering?: string;
  anlaeg?: string;
  challenge?: string;
  solution?: string;
  result?: string;
  image: string | null;
  images: string[];
  technologies: string[];
  testimonial?: string;
  featured: boolean;
  order: number;
}

export interface TeamMember {
  id: string | number;
  name: string;
  position: string;
  bio?: string;
  image: string | null;
  email?: string;
  phone?: string;
  experience?: string;
  education?: string;
  expertise?: string[];
  certifications?: string[];
  specialties?: string[];
  isLeader: boolean;
  department?: string;
  order: number;
}

// File patterns for each content type
const CONTENT_PATTERNS: Record<ContentType, { pattern: RegExp; type: string }> = {
  'news': { pattern: /^news-.*\.json$/, type: 'news-post' },
  'testimonials': { pattern: /^testimonial-.*\.json$/, type: 'testimonial' },
  'case-studies': { pattern: /^case-.*\.json$/, type: 'case-study' },
  'team': { pattern: /^team-.*\.json$/, type: 'team-member' },
  'leadership': { pattern: /^team-.*\.json$/, type: 'team-member' }
};

/**
 * Read all JSON files from the shared content directory matching a pattern
 * Excludes template files (files containing .template.)
 */
async function readJsonFiles(pattern: RegExp): Promise<any[]> {
  const jsonDir = path.join(SHARED_CONTENT_DIR, 'json');
  
  try {
    const files = await fs.readdir(jsonDir);
    const matchingFiles = files.filter(f => 
      pattern.test(f) && !f.includes('.template.')
    );
    
    const contents = await Promise.all(
      matchingFiles.map(async (file) => {
        const filePath = path.join(jsonDir, file);
        const content = await fs.readFile(filePath, 'utf-8');
        try {
          return JSON.parse(content);
        } catch {
          console.error(`Failed to parse JSON: ${file}`);
          return null;
        }
      })
    );
    
    return contents.filter(Boolean);
  } catch (error) {
    console.error('Error reading content directory:', error);
    return [];
  }
}

/**
 * Get news posts (Seneste nyt)
 */
export async function getNewsPosts(limit?: number): Promise<NewsPost[]> {
  const posts = await readJsonFiles(CONTENT_PATTERNS['news'].pattern);
  
  // Sort by publishedTime descending
  const sorted = posts.sort((a, b) => 
    new Date(b.publishedTime).getTime() - new Date(a.publishedTime).getTime()
  );
  
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Get testimonials (Hvad vores kunder siger)
 */
export async function getTestimonials(limit?: number, featuredOnly?: boolean): Promise<Testimonial[]> {
  let testimonials = await readJsonFiles(CONTENT_PATTERNS['testimonials'].pattern);
  
  if (featuredOnly) {
    testimonials = testimonials.filter(t => t.featured);
  }
  
  // Sort by order
  const sorted = testimonials.sort((a, b) => (a.order || 0) - (b.order || 0));
  
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Get case studies (Udvalgte Projekter)
 */
export async function getCaseStudies(limit?: number, featuredOnly?: boolean): Promise<CaseStudy[]> {
  let caseStudies = await readJsonFiles(CONTENT_PATTERNS['case-studies'].pattern);
  
  if (featuredOnly) {
    caseStudies = caseStudies.filter(c => c.featured);
  }
  
  // Sort by order
  const sorted = caseStudies.sort((a, b) => (a.order || 0) - (b.order || 0));
  
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Get team members (Vores Team)
 */
export async function getTeamMembers(limit?: number, leadersOnly?: boolean, nonLeadersOnly?: boolean): Promise<TeamMember[]> {
  let members = await readJsonFiles(CONTENT_PATTERNS['team'].pattern);
  
  if (leadersOnly) {
    members = members.filter(m => m.isLeader);
  } else if (nonLeadersOnly) {
    members = members.filter(m => !m.isLeader);
  }
  
  // Sort by order
  const sorted = members.sort((a, b) => (a.order || 0) - (b.order || 0));
  
  return limit ? sorted.slice(0, limit) : sorted;
}

/**
 * Get leadership team (Ledelsen)
 */
export async function getLeadership(limit?: number): Promise<TeamMember[]> {
  return getTeamMembers(limit, true);
}

/**
 * Get a single news post by slug
 */
export async function getNewsPostBySlug(slug: string): Promise<NewsPost | null> {
  const posts = await getNewsPosts();
  return posts.find(p => p.slug === slug) || null;
}

/**
 * Get a single case study by slug
 */
export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  const caseStudies = await getCaseStudies();
  return caseStudies.find(c => c.slug === slug) || null;
}

/**
 * Check if content directory exists and is accessible
 */
export async function checkContentAvailability(): Promise<{
  available: boolean;
  path: string;
  error?: string;
}> {
  try {
    await fs.access(SHARED_CONTENT_DIR);
    return { available: true, path: SHARED_CONTENT_DIR };
  } catch (error) {
    return { 
      available: false, 
      path: SHARED_CONTENT_DIR,
      error: 'Content directory not accessible'
    };
  }
}

/**
 * Get all content statistics
 */
export async function getContentStats(): Promise<{
  news: number;
  testimonials: number;
  caseStudies: number;
  teamMembers: number;
  leaders: number;
}> {
  const [news, testimonials, caseStudies, team, leaders] = await Promise.all([
    getNewsPosts(),
    getTestimonials(),
    getCaseStudies(),
    getTeamMembers(),
    getLeadership()
  ]);
  
  return {
    news: news.length,
    testimonials: testimonials.length,
    caseStudies: caseStudies.length,
    teamMembers: team.length,
    leaders: leaders.length
  };
}
