import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api';
    
    console.log('Testing Strapi connection to:', strapiUrl);
    
    // Test basic connectivity
    const response = await fetch(`${strapiUrl}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // timeout: 5000, // timeout option not supported in fetch
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Test a specific endpoint
    const testEndpoint = `${strapiUrl}/blog-posts?populate=*&pagination[limit]=1`;
    const blogResponse = await fetch(testEndpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      // timeout: 5000, // timeout option not supported in fetch
    });
    
    const blogData = blogResponse.ok ? await blogResponse.json() : null;
    
    return NextResponse.json({
      success: true,
      message: 'Strapi connection test successful',
      strapiUrl,
      strapiResponse: data,
      blogTest: {
        success: blogResponse.ok,
        status: blogResponse.status,
        data: blogData
      },
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Strapi connection test error:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Strapi connection test failed',
      error: error instanceof Error ? error.message : 'Unknown error',
      strapiUrl: process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}