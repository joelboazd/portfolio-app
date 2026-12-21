import {
  certifications,
  education,
  faqs,
  profile,
  projects,
  SITE_URL,
  skillGroups,
} from '@/data/portfolio';

export function StructuredData() {
  const allSkills = skillGroups.flatMap((group) => group.skills);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: `${profile.name} — Portfolio`,
        description: profile.resumeSummary,
        inLanguage: 'en',
        publisher: {
          '@id': `${SITE_URL}#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}#profilepage`,
        url: SITE_URL,
        name: `${profile.name} | ${profile.role}`,
        description: profile.resumeSummary,
        inLanguage: 'en',
        isPartOf: {
          '@id': `${SITE_URL}#website`,
        },
        mainEntity: {
          '@id': `${SITE_URL}#person`,
        },
        dateModified: '2026-12-21',
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#person`,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.resumeSummary,
        url: SITE_URL,
        image: profile.avatarUrl,
        email: `mailto:${profile.email}`,
        telephone: '+91-8921813615',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kannur',
          addressRegion: 'Kerala',
          addressCountry: 'IN',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'Rayans Creative',
          url: 'https://www.rayanscreative.com/',
        },
        alumniOf: education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.institution,
        })),
        hasCredential: certifications.map((cert) => ({
          '@type': 'EducationalOccupationalCredential',
          name: cert.title,
          recognizedBy: {
            '@type': 'Organization',
            name: cert.issuer,
          },
        })),
        knowsLanguage: ['English', 'Malayalam', 'Tamil', 'Hindi'],
        knowsAbout: allSkills,
        sameAs: [profile.githubUrl, profile.linkedinUrl],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}#projects`,
        name: 'Selected Live Websites & Applications',
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.description,
            url: project.url,
            creator: {
              '@id': `${SITE_URL}#person`,
            },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
