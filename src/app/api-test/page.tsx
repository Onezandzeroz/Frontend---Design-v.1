'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  getPosts, 
  getCaseStudies, 
  getFAQs, 
  getTeamMembers, 
  getTestimonials,
  StrapiPost,
  StrapiCaseStudy,
  StrapiFAQ,
  StrapiTeamMember,
  StrapiTestimonial
} from '@/lib/strapi';

interface TestResult {
  name: string;
  success: boolean;
  data?: any;
  error?: string;
  time: number;
}

export default function TestPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);

  const runTest = async (name: string, testFunction: () => Promise<any>) => {
    const startTime = Date.now();
    try {
      const data = await testFunction();
      const endTime = Date.now();
      setResults(prev => [...prev, {
        name,
        success: true,
        data,
        time: endTime - startTime
      }]);
    } catch (error) {
      const endTime = Date.now();
      setResults(prev => [...prev, {
        name,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        time: endTime - startTime
      }]);
    }
  };

  const runAllTests = async () => {
    setLoading(true);
    setResults([]);
    
    await runTest('Strapi Posts', getPosts);
    await runTest('Strapi Case Studies', getCaseStudies);
    await runTest('Strapi FAQs', getFAQs);
    await runTest('Strapi Team Members', getTeamMembers);
    await runTest('Strapi Testimonials', getTestimonials);
    
    setLoading(false);
  };

  const clearResults = () => {
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Strapi API Integration Test</h1>
          <p className="text-gray-600 mb-6">
            This page tests the connection between the frontend and Strapi backend for the Deber Ventilation website.
          </p>
          
          <div className="flex gap-4 mb-6">
            <Button 
              onClick={runAllTests} 
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {loading ? 'Running Tests...' : 'Run All Tests'}
            </Button>
            <Button 
              onClick={clearResults} 
              variant="outline"
              disabled={loading}
            >
              Clear Results
            </Button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-800 mb-2">Environment Configuration</h3>
            <p className="text-sm text-blue-700">
              <strong>Strapi API URL:</strong> {process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api'}
            </p>
          </div>
        </div>

        {/* Test Results */}
        <div className="space-y-4">
          {results.map((result, index) => (
            <Card key={index} className={`border-l-4 ${result.success ? 'border-green-500' : 'border-red-500'}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{result.name}</CardTitle>
                    <CardDescription>
                      Response time: {result.time}ms
                    </CardDescription>
                  </div>
                  <Badge variant={result.success ? "default" : "destructive"}>
                    {result.success ? "Success" : "Failed"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {result.success ? (
                  <div>
                    <p className="text-green-600 mb-2">✓ API call successful</p>
                    <details className="cursor-pointer">
                      <summary className="text-sm text-gray-600 hover:text-gray-800">View Response Data</summary>
                      <pre className="mt-2 p-4 bg-gray-100 rounded text-xs overflow-auto max-h-40">
                        {JSON.stringify(result.data, null, 2)}
                      </pre>
                    </details>
                  </div>
                ) : (
                  <div>
                    <p className="text-red-600 mb-2">✗ API call failed</p>
                    <p className="text-sm text-gray-700">Error: {result.error}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {results.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Tests Run Yet</h3>
            <p className="text-gray-500">Click "Run All Tests" to test the Strapi API connection</p>
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Running Tests</h3>
            <p className="text-gray-500">Testing Strapi API connections...</p>
          </div>
        )}
      </div>
    </div>
  );
}