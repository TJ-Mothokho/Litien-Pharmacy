import { useEffect } from 'react';

interface StructuredDataProps {
  businessData: {
    name: string;
    description: string;
    phone: string;
    email: string;
    address: {
      full: string;
      street: string;
      city: string;
      postalCode: string;
    };
  };
  rating: {
    average: number;
    count: number;
  };
}

export function StructuredData({ businessData, rating }: StructuredDataProps) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Pharmacy',
      name: businessData.name,
      description: businessData.description,
      telephone: businessData.phone,
      email: businessData.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessData.address.street,
        addressLocality: businessData.address.city,
        postalCode: businessData.address.postalCode,
        addressCountry: 'ZA',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: rating.average,
        reviewCount: rating.count,
      },
      priceRange: '$$',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Sunday',
          opens: '09:00',
          closes: '16:00',
        },
      ],
    });
    
    document.head.appendChild(script);
    
    return () => {
      document.head.removeChild(script);
    };
  }, [businessData, rating]);

  return null;
}
