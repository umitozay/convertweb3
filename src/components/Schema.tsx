export default function Schema() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ConvertWeb3",
    "url": "https://convertweb3.com/",
    "description": "The ultimate Web3 & Crypto Conversion Micro-SaaS platform.",
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "ConvertWeb3 Ethereum Unit Converter",
    "operatingSystem": "Web",
    "applicationCategory": "FinanceApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "ratingCount": "1250"
    }
  };

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Gwei?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gwei is a denomination of the cryptocurrency Ether (ETH), used on the Ethereum network to denote gas prices. 1 Gwei is equal to 0.000000001 ETH."
        }
      },
      {
        "@type": "Question",
        "name": "How is Gas Calculated in Ethereum?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gas is calculated by multiplying the gas limit (the maximum amount of gas you're willing to consume) by the base fee plus the priority fee (tip) per unit of gas, usually measured in Gwei."
        }
      },
      {
        "@type": "Question",
        "name": "How do I convert Wei to Ether?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To convert Wei to Ether, divide the amount in Wei by 1,000,000,000,000,000,000 (10^18), as 1 Ether equals 1 quintillion Wei."
        }
      },
      {
        "@type": "Question",
        "name": "Is ConvertWeb3 free to use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, ConvertWeb3 is completely free to use for all your cryptocurrency unit and fiat conversion needs."
        }
      },
      {
        "@type": "Question",
        "name": "How accurate are the fiat conversions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our fiat conversions use real-time data fetched from leading crypto APIs, cached via edge networks to provide up-to-date and accurate pricing."
        }
      },
      {
        "@type": "Question",
        "name": "What is Finney?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Finney is a denomination of Ether. 1 Finney is equal to 0.001 Ether, or 10^15 Wei. It is named after Hal Finney, a cryptographic pioneer."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://convertweb3.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Ethereum Converter",
        "item": "https://convertweb3.com/#converter"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
