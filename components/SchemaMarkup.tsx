import React from 'react';

const SchemaMarkup: React.FC = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "VENDAZI",
    "image": "https://picsum.photos/1200/630", 
    "description": "Agência de Marketing Local especializada em Google Perfil de Empresas, HubLocal e Inteligência Artificial para negócios locais.",
    "telephone": "+5551984393588",
    "email": "carloslitran@gmail.com",
    "url": "https://www.vendazi.com.br",
    "sameAs": [
      "https://www.instagram.com/vendazi",
      "https://www.facebook.com/vendazi"
    ],
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Serviços de Marketing Local",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gestão de Google Perfil de Empresas"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Otimização de SEO Local"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Produção de Foto e Vídeo Profissional"
          }
        }
      ]
    },
    "memberOf": {
      "@type": "Organization",
      "name": "HubLocal",
      "description": "Parceiro Certificado"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};

export default SchemaMarkup;