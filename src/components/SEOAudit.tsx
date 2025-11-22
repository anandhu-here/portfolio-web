import { useEffect, useState } from 'react';

interface SEOAuditProps {
  enabled?: boolean;
}

interface SEOIssue {
  type: 'error' | 'warning' | 'info';
  message: string;
  element?: string;
}

export function SEOAudit({ enabled = false }: SEOAuditProps) {
  const [issues, setIssues] = useState<SEOIssue[]>([]);

  useEffect(() => {
    if (!enabled || process.env.NODE_ENV === 'production') return;

    const auditSEO = () => {
      const foundIssues: SEOIssue[] = [];

      // Check title
      const title = document.title;
      if (!title) {
        foundIssues.push({ type: 'error', message: 'Missing page title', element: '<title>' });
      } else if (title.length < 30) {
        foundIssues.push({ type: 'warning', message: `Title too short (${title.length} chars). Recommended: 30-60 chars`, element: '<title>' });
      } else if (title.length > 60) {
        foundIssues.push({ type: 'warning', message: `Title too long (${title.length} chars). Recommended: 30-60 chars`, element: '<title>' });
      }

      // Check meta description
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      if (!description) {
        foundIssues.push({ type: 'error', message: 'Missing meta description', element: 'meta[name="description"]' });
      } else if (description.length < 120) {
        foundIssues.push({ type: 'warning', message: `Meta description too short (${description.length} chars). Recommended: 120-160 chars`, element: 'meta[name="description"]' });
      } else if (description.length > 160) {
        foundIssues.push({ type: 'warning', message: `Meta description too long (${description.length} chars). Recommended: 120-160 chars`, element: 'meta[name="description"]' });
      }

      // Check H1 tags
      const h1Tags = document.querySelectorAll('h1');
      if (h1Tags.length === 0) {
        foundIssues.push({ type: 'error', message: 'No H1 tag found', element: '<h1>' });
      } else if (h1Tags.length > 1) {
        foundIssues.push({ type: 'warning', message: `Multiple H1 tags found (${h1Tags.length}). Recommended: 1 per page`, element: '<h1>' });
      }

      // Check images without alt text
      const imagesWithoutAlt = document.querySelectorAll('img:not([alt])');
      if (imagesWithoutAlt.length > 0) {
        foundIssues.push({ type: 'warning', message: `${imagesWithoutAlt.length} images without alt text`, element: '<img>' });
      }

      // Check canonical URL
      const canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        foundIssues.push({ type: 'warning', message: 'Missing canonical URL', element: 'link[rel="canonical"]' });
      }

      // Check Open Graph tags
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      const ogImage = document.querySelector('meta[property="og:image"]');

      if (!ogTitle) foundIssues.push({ type: 'warning', message: 'Missing Open Graph title', element: 'meta[property="og:title"]' });
      if (!ogDescription) foundIssues.push({ type: 'warning', message: 'Missing Open Graph description', element: 'meta[property="og:description"]' });
      if (!ogImage) foundIssues.push({ type: 'warning', message: 'Missing Open Graph image', element: 'meta[property="og:image"]' });

      // Check structured data
      const structuredData = document.querySelector('script[type="application/ld+json"]');
      if (!structuredData) {
        foundIssues.push({ type: 'info', message: 'No structured data found', element: 'script[type="application/ld+json"]' });
      }

      // Check lang attribute
      if (!document.documentElement.lang) {
        foundIssues.push({ type: 'warning', message: 'Missing lang attribute on html element', element: '<html>' });
      }

      setIssues(foundIssues);
    };

    // Run audit after a brief delay to allow dynamic content to load
    const timer = setTimeout(auditSEO, 1000);
    return () => clearTimeout(timer);
  }, [enabled]);

  if (!enabled || process.env.NODE_ENV === 'production' || issues.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
        <div className="mb-3 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-orange-500"></div>
          <h3 className="text-sm font-semibold text-gray-900">SEO Audit</h3>
          <span className="text-xs text-gray-500">({issues.length} issues)</span>
        </div>

        <div className="max-h-64 space-y-2 overflow-y-auto">
          {issues.map((issue, index) => (
            <div
              key={index}
              className={`rounded-md p-2 text-xs ${
                issue.type === 'error'
                  ? 'bg-red-50 text-red-700'
                  : issue.type === 'warning'
                  ? 'bg-yellow-50 text-yellow-700'
                  : 'bg-blue-50 text-blue-700'
              }`}
            >
              <div className="flex items-start gap-1">
                <span className="font-medium">
                  {issue.type === 'error' ? '❌' : issue.type === 'warning' ? '⚠️' : 'ℹ️'}
                </span>
                <div>
                  <p>{issue.message}</p>
                  {issue.element && (
                    <p className="mt-1 font-mono text-xs opacity-70">{issue.element}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 text-xs text-gray-500">
          💡 This panel only shows in development
        </div>
      </div>
    </div>
  );
}

// Usage: Add <SEOAudit enabled={true} /> to your app in development