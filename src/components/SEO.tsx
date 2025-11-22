import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  structuredData?: object;
}

const defaultSEO = {
  title: 'Wyecare Solutions - Complete Care Home Management Software',
  description:
    "Transform your care home operations with Wyecare's comprehensive platform. Manage residents, staff scheduling, payroll, compliance, and analytics in one integrated solution. CQC compliant and built for UK care homes.",
  keywords:
    'care home software, care management system, CQC compliance, care home technology, resident management, staff scheduling, payroll software, care home analytics, UK care software, nursing home management',
  image: '/images/wyecare-og-image.jpg',
  url: 'https://wyecare-solutions.web.app',
  type: 'website' as const,
  author: 'Wyecare Solutions Limited',
};

export function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  structuredData,
}: SEOProps) {
  const seoTitle = title ? `${title} | Wyecare Solutions` : defaultSEO.title;
  const seoDescription = description || defaultSEO.description;
  const seoKeywords = keywords || defaultSEO.keywords;
  const seoImage = image || defaultSEO.image;
  const seoUrl = url || defaultSEO.url;
  const seoAuthor = author || defaultSEO.author;

  useEffect(() => {
    // Update document title
    document.title = seoTitle;

    // Update or create meta tags
    const updateMetaTag = (
      name: string,
      content: string,
      property?: boolean
    ) => {
      const attribute = property ? 'property' : 'name';
      let element = document.querySelector(
        `meta[${attribute}="${name}"]`
      ) as HTMLMetaElement;

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    // Basic meta tags
    updateMetaTag('description', seoDescription);
    updateMetaTag('keywords', seoKeywords);
    updateMetaTag('author', seoAuthor);
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('googlebot', 'index, follow');

    // Open Graph tags
    updateMetaTag('og:title', seoTitle, true);
    updateMetaTag('og:description', seoDescription, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', seoUrl, true);
    updateMetaTag('og:image', seoImage, true);
    updateMetaTag('og:image:alt', seoTitle, true);
    updateMetaTag('og:site_name', 'Wyecare Solutions', true);
    updateMetaTag('og:locale', 'en_GB', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', seoTitle);
    updateMetaTag('twitter:description', seoDescription);
    updateMetaTag('twitter:image', seoImage);
    updateMetaTag('twitter:image:alt', seoTitle);
    updateMetaTag('twitter:creator', '@WyecareSolutions');
    updateMetaTag('twitter:site', '@WyecareSolutions');

    // Additional meta tags
    if (publishedTime) {
      updateMetaTag('article:published_time', publishedTime, true);
    }
    if (modifiedTime) {
      updateMetaTag('article:modified_time', modifiedTime, true);
    }

    // Structured data
    if (structuredData) {
      let scriptElement = document.querySelector(
        '#structured-data'
      ) as HTMLScriptElement;
      if (!scriptElement) {
        scriptElement = document.createElement('script');
        scriptElement.id = 'structured-data';
        scriptElement.type = 'application/ld+json';
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(structuredData);
    }

    // Canonical URL
    let linkElement = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement;
    if (!linkElement) {
      linkElement = document.createElement('link');
      linkElement.rel = 'canonical';
      document.head.appendChild(linkElement);
    }
    linkElement.href = seoUrl;

    // Language and region
    document.documentElement.lang = 'en-GB';
  }, [
    seoTitle,
    seoDescription,
    seoKeywords,
    seoImage,
    seoUrl,
    seoAuthor,
    type,
    publishedTime,
    modifiedTime,
    structuredData,
  ]);

  return null;
}

// Default structured data for the organization
export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Wyecare Solutions',
  applicationCategory: 'HealthcareApplication',
  applicationSubCategory: 'Care Management Software',
  operatingSystem: 'Web Browser, iOS, Android',
  description:
    'Comprehensive care home management software for UK care providers. Manage residents, staff, compliance, and operations in one integrated platform.',
  url: 'https://wyecare-solutions.web.app',
  author: {
    '@type': 'Organization',
    name: 'Wyecare Solutions Limited',
    url: 'https://wyecare-solutions.web.app',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'contact@wyecaresolutions.com',
      availableLanguage: 'English',
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'GB',
    },
  },
  offers: {
    '@type': 'Offer',
    price: 'Contact for pricing',
    priceCurrency: 'GBP',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    'Resident Management',
    'Care Planning',
    'Staff Scheduling',
    'Payroll Management',
    'CQC Compliance',
    'Incident Reporting',
    'Family Portal',
    'Analytics & Reporting',
    'Mobile App Support',
    'Multi-location Support',
  ],
  screenshot:
    'https://wyecare-solutions.web.app/images/screenshots/dashboard.png',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '150',
    bestRating: '5',
    worstRating: '1',
  },
};

// Care home industry specific structured data
export const careHomeServiceStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Care Home Management Software',
  provider: {
    '@type': 'Organization',
    name: 'Wyecare Solutions Limited',
  },
  areaServed: {
    '@type': 'Country',
    name: 'United Kingdom',
  },
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Care Home Providers',
  },
  category: 'Healthcare Technology',
  description:
    'Professional care home management software designed for UK care providers. Streamline operations, ensure compliance, and improve care quality.',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Wyecare Solutions Software Features',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Resident Management System',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Staff Scheduling & Payroll',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'CQC Compliance Tools',
        },
      },
    ],
  },
};
