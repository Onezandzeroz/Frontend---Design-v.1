// src/lib/strapi.ts
import axios from 'axios';

// Define types for your Strapi data
export interface StrapiImage {
  data: {
    id: number;
    attributes: {
      url: string;
      alternativeText?: string;
    };
  };
}

export interface StrapiPost {
  id: number;
  attributes: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    publishedTime: string;
    author: string;
    image?: StrapiImage;
    tags?: string[];
    featured?: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

export interface StrapiCaseStudy {
  id: number;
  attributes: {
    title: string;
    description: string;
    slug: string;
    year: string;
    type: string;
    category: string;
    image?: StrapiImage;
    technologies?: string[];
    featured?: boolean;
    order?: number;
  };
}

export interface StrapiFAQ {
  id: number;
  attributes: {
    question: string;
    answer: string;
    category: string;
    order: number;
    createdAt: string;
    updatedAt: string;
  };
}

export interface StrapiTeamMember {
  id: number;
  attributes: {
    name: string;
    position: string;
    bio?: string;
    image?: StrapiImage;
    email?: string;
    phone?: string;
    order?: number;
    Leder?: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

export interface StrapiTestimonial {
  id: number;
  attributes: {
    name: string;
    company: string;
    content: string;
    rating: number;
    year: string;
    industry?: string;
    image?: StrapiImage;
    featured?: boolean;
    order?: number;
    createdAt: string;
    updatedAt: string;
  };
}

export interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.config.method?.toUpperCase()} ${response.config.url} - Status: ${response.status}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data
    });
    return Promise.reject(error);
  }
);

// Blog/News API functions
export const getPosts = async (): Promise<StrapiResponse<StrapiPost>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiPost>>('/blog-posts?populate=*');
    return response.data;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};

export const getPost = async (slug: string): Promise<StrapiResponse<StrapiPost>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiPost>>(`/blog-posts?filters[slug][$eq]=${slug}&populate=*`);
    return response.data;
  } catch (error) {
    console.error('Error fetching post:', error);
    throw error;
  }
};

// Case Studies API functions
export const getCaseStudies = async (): Promise<StrapiResponse<StrapiCaseStudy>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiCaseStudy>>('/projects?populate=*');
    return response.data;
  } catch (error) {
    console.error('Error fetching case studies:', error);
    throw error;
  }
};

export const getCaseStudy = async (slug: string): Promise<StrapiResponse<StrapiCaseStudy>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiCaseStudy>>(`/projects?filters[slug][$eq]=${slug}&populate=*`);
    return response.data;
  } catch (error) {
    console.error('Error fetching case study:', error);
    throw error;
  }
};

// Contact Form API function - using local Next.js API route
export const submitContactForm = async (formData: ContactFormData): Promise<any> => {
  try {
    // Use local Next.js API route instead of Strapi
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

// FAQ API functions
export const getFAQs = async (): Promise<StrapiResponse<StrapiFAQ>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiFAQ>>('/faq-items?populate=*&sort[0]=order:asc');
    return response.data;
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    throw error;
  }
};

export const getFAQsByCategory = async (category: string): Promise<StrapiResponse<StrapiFAQ>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiFAQ>>(`/faq-items?filters[category][$eq]=${category}&populate=*&sort[0]=order:asc`);
    return response.data;
  } catch (error) {
    console.error('Error fetching FAQs by category:', error);
    throw error;
  }
};

// Team API functions
export const getTeamMembers = async (): Promise<StrapiResponse<StrapiTeamMember>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiTeamMember>>('/team-members?populate=*&sort[0]=order:asc');
    return response.data;
  } catch (error) {
    console.error('Error fetching team members:', error);
    throw error;
  }
};

export const getTeamMembersByLeaderStatus = async (isLeader: boolean): Promise<StrapiResponse<StrapiTeamMember>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiTeamMember>>(`/team-members?filters[Leder][$eq]=${isLeader}&populate=*&sort[0]=order:asc`);
    return response.data;
  } catch (error) {
    console.error('Error fetching team members by leader status:', error);
    throw error;
  }
};

// Keep the old function name for backward compatibility but filter by leader status
export const getTeamMembersByDepartment = async (department: string): Promise<StrapiResponse<StrapiTeamMember>> => {
  try {
    // Since department field doesn't exist, return all team members
    // You could implement custom logic here based on your needs
    console.warn('Department field not found in backend, returning all team members');
    const response = await api.get<StrapiResponse<StrapiTeamMember>>('/team-members?populate=*&sort[0]=order:asc');
    return response.data;
  } catch (error) {
    console.error('Error fetching team members by department:', error);
    throw error;
  }
};

// Testimonials API functions
export const getTestimonials = async (): Promise<StrapiResponse<StrapiTestimonial>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiTestimonial>>('/testimonials?populate=*&sort[0]=order:asc');
    return response.data;
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    throw error;
  }
};

export const getFeaturedTestimonials = async (): Promise<StrapiResponse<StrapiTestimonial>> => {
  try {
    const response = await api.get<StrapiResponse<StrapiTestimonial>>('/testimonials?filters[featured][$eq]=true&populate=*&sort[0]=order:asc');
    return response.data;
  } catch (error) {
    console.error('Error fetching featured testimonials:', error);
    throw error;
  }
};

// Utility function to get image URL from Strapi image object
export const getStrapiImageUrl = (image?: StrapiImage): string | null => {
  if (!image || !image.data || !image.data.attributes.url) {
    return null;
  }
  const baseUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';
  return `${baseUrl}${image.data.attributes.url}`;
};

// Utility function to get image alt text from Strapi image object
export const getStrapiImageAlt = (image?: StrapiImage, fallbackAlt: string = ''): string => {
  if (!image || !image.data || !image.data.attributes.alternativeText) {
    return fallbackAlt;
  }
  return image.data.attributes.alternativeText || fallbackAlt;
};