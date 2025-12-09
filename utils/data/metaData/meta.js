/**
 * Metadata for the Home page.
 * Contains title, description, and JSON-LD structured data.
 */
export const homePageMeta = {
  title: "RIB-IT Boats | Custom Aluminum Rigid Inflatable Boats for Sale USA",
  description:
    "Shop custom rigid inflatable boats with aluminum hulls & Hypalon tubes. Build your own RIB online—11 ft to 28 ft models, high performance options, nationwide delivery.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        description:
          "RIB-IT Boats builds custom rigid inflatable boats (RIBs) with lightweight aluminum hulls, Hypalon tubes, and high-performance designs. Sizes 11–28 ft. Built in the USA.",
        telephone: "(833) 742-2628",
        email: "sales@ribitboats.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Westchester",
          addressRegion: "NY",
          addressCountry: "US",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        foundingDate: "2012",
        sameAs: [
          "https://www.instagram.com/ribitboats/",
          "https://www.facebook.com/RibitBoats/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        inLanguage: "en-US",
        publisher: {
          "@id": "https://www.ribitboats.com/#organization",
        },
        description:
          "Build your custom rigid inflatable boat online. Customize colors, engines, tube materials, and accessories. Nationwide delivery within 90 days.",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.ribitboats.com/#home",
        url: "https://www.ribitboats.com/",
        name: "Custom Rigid Inflatable Boats | RIB-IT Boats USA",
        isPartOf: {
          "@id": "https://www.ribitboats.com/#website",
        },
        about: {
          "@id": "https://www.ribitboats.com/#organization",
        },
        description:
          "Explore custom aluminum hull rigid inflatable boats (RIBs) from 11 ft to 28 ft. Build your own RIB online in 3D — Hypalon tubes, EVA teak floors, dual-engine options, and more.",
        mainEntity: {
          "@id": "https://www.ribitboats.com/models#productCollection",
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://www.ribitboats.com/models#productCollection",
        name: "RIB-IT Boats Model Collection",
        description:
          "Custom rigid inflatable boat models ranging from 11 ft to 28 ft including Classic and Hybrid lines.",
        itemListElement: [
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#330-11ft-Classic",
            name: "330 Classic — 11 FT",
            description:
              "11 ft lightweight aluminum hull rigid inflatable boat with Hypalon tubes. Ideal as a tender or compact performance RIB.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
          },
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#390-13ft-Classic",
            name: "390 Classic — 13 FT",
            description:
              "13 ft aluminum rigid inflatable boat with customizable seating, console, and performance options.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
          },
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#760-25ft-Performance",
            name: "760 RIB — 25 FT (300 HP)",
            description:
              "25 ft high-performance RIB with dual-engine compatibility, EVA teak floor, and heavy-duty Hypalon tubes.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
          },
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#880-28ft-Performance",
            name: "880 RIB — 28 FT",
            description:
              "28 ft premium rigid inflatable boat designed for offshore stability, fishing, family use, and commercial applications.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
          },
        ],
      },
    ],
  },
};

export const aboutPageMeta = {
  title: "About RIB-IT Boats | Custom Aluminum Rigid Inflatable Boats USA",
  description:
    "Discover how RIB-IT Boats builds custom aluminum rigid inflatable boats (RIBs) with Hypalon tubes, hybrid hull tech, and high-performance design made in the USA.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        description:
          "RIB-IT Boats designs and manufactures custom rigid inflatable boats (RIBs) with aluminum hulls, Hypalon tubes, and high-performance features. Built in the USA for strength, speed, and adventure.",
        telephone: "(833) 742-2628",
        email: "sales@ribitboats.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Westchester",
          addressRegion: "NY",
          addressCountry: "US",
        },
        areaServed: {
          "@type": "Country",
          name: "United States",
        },
        foundingDate: "2012",
        sameAs: [
          "https://www.instagram.com/ribitboats/",
          "https://www.facebook.com/RibitBoats/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        inLanguage: "en-US",
        publisher: {
          "@id": "https://www.ribitboats.com/#organization",
        },
        description:
          "Build your own custom rigid inflatable boat (RIB) online with aluminum hulls, Hypalon tubes, and performance options. Order and delivery available nationwide.",
      },
      {
        "@type": "AboutPage",
        "@id": "https://www.ribitboats.com/aboutUs/#webpage",
        url: "https://www.ribitboats.com/aboutUs",
        name: "About Us | RIB-IT Boats",
        isPartOf: {
          "@id": "https://www.ribitboats.com/#website",
        },
        about: {
          "@id": "https://www.ribitboats.com/#organization",
        },
        description:
          "Learn how RIB-IT Boats engineers lightweight aluminum rigid inflatable boats, Hypalon tube systems, EVA teak floors, dual-engine performance options, and a patent-pending Hybrid RIB model.",
        mainEntity: {
          "@type": "Organization",
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
    ],
  },
};

export const modelsPageMeta = {
  title: "RIB Models | Custom Aluminum RIB Boats for Sale (11–28 ft)",
  description:
    "Explore 11–28 ft aluminum rigid inflatable boats. Shop Classic & Hybrid RIB models with Hypalon tubes, EVA teak floors, and performance options. Build your RIB online.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        description:
          "RIB-IT Boats builds custom aluminum rigid inflatable boats (RIBs) with Hypalon tubes, high-performance engineering, EVA teak floors, and options from 11 to 28 feet.",
        telephone: "(833) 742-2628",
        email: "sales@ribitboats.com",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        inLanguage: "en-US",
        publisher: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.ribitboats.com/models/#webpage",
        url: "https://www.ribitboats.com/models",
        name: "RIB Models | Custom Rigid Inflatable Boats (11–28 ft) | RIB-IT Boats",
        description:
          "Explore custom RIB-IT Boats models from 11 ft to 28 ft. Choose Classic or Hybrid RIBs with aluminum hulls, Hypalon tubes, EVA floors, fishing setups, and dual-engine options.",
        isPartOf: {
          "@id": "https://www.ribitboats.com/#website",
        },
        about: {
          "@id": "https://www.ribitboats.com/models#productCollection",
        },
        mainEntity: {
          "@id": "https://www.ribitboats.com/models#productCollection",
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://www.ribitboats.com/models#productCollection",
        name: "RIB-IT Boats Models",
        description:
          "Collection of rigid inflatable boat models including 11 ft, 13 ft, 25 ft, and 28 ft aluminum RIBs in Classic and Hybrid configurations.",
        itemListElement: [
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#330-11ft-Classic",
            name: "330 Classic — 11 FT",
            description:
              "11 ft aluminum rigid inflatable boat with Hypalon tubes — ideal tender or compact adventure RIB.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
            category: "11 ft RIB boat",
          },
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#390-13ft-Classic",
            name: "390 Classic — 13 FT",
            description:
              "13 ft aluminum hull RIB with customizable seating, steering console, flooring, and color options.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
            category: "13 ft RIB boat",
          },
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#760-25ft-Performance",
            name: "760 RIB — 25 FT (300 HP)",
            description:
              "25 ft high-performance RIB with dual-engine capability, EVA teak floors, and offshore stability.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
            category: "25 ft RIB boat",
          },
          {
            "@type": "Product",
            "@id": "https://www.ribitboats.com/models#880-28ft-Performance",
            name: "880 RIB — 28 FT",
            description:
              "28 ft premium RIB engineered for speed, fishing setups, family use, and commercial applications.",
            brand: {
              "@id": "https://www.ribitboats.com/#organization",
            },
            category: "28 ft RIB boat",
          },
        ],
      },
    ],
  },
};

export const contactPageMeta = {
  title: "Contact RIB-IT Boats | Sales, Custom Builds & Support",
  description:
    "Contact RIB-IT Boats for sales inquiries, custom RIB builds, service questions, or support. Call, email, or submit the contact form today.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        logo: "https://www.ribitboats.com/wp-content/uploads/2024/11/RIBIT-Boats-Logo.png",
        description:
          "RIB-IT Boats builds premium aluminum-hull RIBs engineered for unmatched durability and performance.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sarasota",
          addressLocality: "Florida",
          addressCountry: "US",
        },
        telephone: "+1-941-220-3146",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+1-941-220-3146",
            contactType: "sales",
            email: "info@ribitboats.com",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        publisher: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.ribitboats.com/contact-us/#webpage",
        url: "https://www.ribitboats.com/contact-us/",
        name: "Contact RIB-IT Boats",
        description:
          "Get in touch with RIB-IT Boats for sales, custom builds, and support. Call, email, or submit the contact form.",
        isPartOf: {
          "@id": "https://www.ribitboats.com/#website",
        },
        about: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "ContactPage",
        "@id": "https://www.ribitboats.com/contact-us/#contactpage",
        url: "https://www.ribitboats.com/contact-us/",
        contactType: "customer service",
        description:
          "Reach out to our team for inquiries, custom RIB builds, or dealership information.",
        mainEntityOfPage: {
          "@id": "https://www.ribitboats.com/contact-us/#webpage",
        },
      },
    ],
  },
};

export const servicesPageMeta = {
  title: "RIB-IT Boats Services | Custom Builds, Repairs & Installations",
  description:
    "Discover RIB-IT Boats’ services including custom RIB builds, repairs, maintenance, rigging, and marine equipment installations. Built and serviced in Florida.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        logo: "https://www.ribitboats.com/wp-content/uploads/2024/11/RIBIT-Boats-Logo.png",
        description:
          "RIB-IT Boats manufactures aluminum-hull rigid inflatable boats and provides full-service support.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Florida",
          addressCountry: "US",
        },
        telephone: "+1-941-220-3146",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+1-941-220-3146",
            contactType: "customer service",
            email: "info@ribitboats.com",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        publisher: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.ribitboats.com/services/#webpage",
        url: "https://www.ribitboats.com/services/",
        name: "RIB-IT Boats Services",
        description:
          "Explore RIB-IT Boats services including custom RIB builds, repair, maintenance, and accessory installations.",
        isPartOf: {
          "@id": "https://www.ribitboats.com/#website",
        },
        about: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.ribitboats.com/services/#service1",
        name: "Custom RIB Builds",
        description:
          "Fully customizable rigid inflatable boats engineered with premium aluminum hulls and tailored specifications.",
        provider: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.ribitboats.com/services/#service2",
        name: "Boat Repair & Maintenance",
        description:
          "Professional RIB repair, tube replacement, aluminum work, and routine maintenance.",
        provider: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "Service",
        "@id": "https://www.ribitboats.com/services/#service3",
        name: "Rigging & Installations",
        description:
          "Outboard rigging, electronics, lighting, seating, and marine equipment installation.",
        provider: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
    ],
  },
};

export const warrantyPageMeta = {
  title: "RIB-IT Boats Warranty | Hull & Tube Coverage",
  description:
    "Review RIB-IT Boats’ warranty coverage, including 5-year aluminum hull protection and 3-year tube warranties for long-lasting confidence on the water.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        logo: "https://www.ribitboats.com/wp-content/uploads/2024/11/RIBIT-Boats-Logo.png",
        description:
          "RIB-IT Boats manufactures aluminum-hull RIBs and offers comprehensive product warranties for long-term confidence on the water.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Florida",
          addressCountry: "US",
        },
        telephone: "+1-941-220-3146",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        publisher: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.ribitboats.com/warranty/#webpage",
        url: "https://www.ribitboats.com/warranty/",
        name: "RIB-IT Boats Warranty",
        description:
          "Learn about RIB-IT Boats warranty coverage for aluminum hulls, tubes, components, and electrical systems.",
        isPartOf: {
          "@id": "https://www.ribitboats.com/#website",
        },
        about: {
          "@id": "https://www.ribitboats.com/#organization",
        },
      },
      {
        "@type": "WarrantyPromise",
        "@id": "https://www.ribitboats.com/warranty/#warranty",
        durationOfWarranty: {
          "@type": "QuantitativeValue",
          value: "5",
          unitText: "years",
        },
        name: "Aluminum Hull Warranty",
        description:
          "RIB-IT Boats provides a 5-year structural warranty on aluminum hulls against defects in materials or workmanship.",
        warrantedItem: {
          "@type": "Product",
          name: "RIB-IT Boats Aluminum Hull RIBs",
          brand: {
            "@id": "https://www.ribitboats.com/#organization",
          },
        },
      },
      {
        "@type": "WarrantyPromise",
        "@id": "https://www.ribitboats.com/warranty/#warranty-tubes",
        durationOfWarranty: {
          "@type": "QuantitativeValue",
          value: "3",
          unitText: "years",
        },
        name: "Tube Warranty",
        description:
          "3-year warranty on Hypalon or PVC inflatable tubes, covering defects and seam integrity.",
        warrantedItem: {
          "@type": "Product",
          name: "Inflatable RIB Tubes",
          brand: {
            "@id": "https://www.ribitboats.com/#organization",
          },
        },
      },
    ],
  },
};

export const financingPageMeta = {
  title: "RIB-IT Boats Financing | Apply for RIB Boat Financing",
  description:
    "Explore flexible RIB-IT Boats financing options. Fast approvals and nationwide delivery.",
  jsonLD: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://www.ribitboats.com/#organization",
        name: "RIB-IT Boats",
        url: "https://www.ribitboats.com/",
        logo: "https://www.ribitboats.com/wp-content/uploads/2024/11/RIBIT-Boats-Logo.png",
        description:
          "RIB-IT Boats manufactures custom aluminum hull RIBs and offers financing options for buyers across the United States.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Florida",
          addressCountry: "US",
        },
        telephone: "+1-941-220-3146",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ribitboats.com/#website",
        url: "https://www.ribitboats.com/",
        name: "RIB-IT Boats",
        publisher: { "@id": "https://www.ribitboats.com/#organization" },
      },
      {
        "@type": "WebPage",
        "@id": "https://www.ribitboats.com/financing/#webpage",
        url: "https://www.ribitboats.com/financing/",
        name: "RIB-IT Boats Financing",
        description:
          "Explore financing options for custom aluminum RIBs. Apply for flexible boat financing and get your RIB-IT Boat delivered nationwide.",
        isPartOf: { "@id": "https://www.ribitboats.com/#website" },
        about: { "@id": "https://www.ribitboats.com/#organization" },
      },
      {
        "@type": "FinancialProduct",
        "@id": "https://www.ribitboats.com/financing/#finance-product",
        name: "RIB-IT Boats Financing Plans",
        description:
          "Flexible financing plans for custom RIB-IT Boats, including 100% financing options depending on approval.",
        provider: { "@id": "https://www.ribitboats.com/#organization" },
        areaServed: "US",
        loanTerm: "Varies based on lender approval",
        feesAndCommissionsSpecification: "Varies by financing partner",
      },
      {
        "@type": "Service",
        "@id": "https://www.ribitboats.com/financing/#finance-service",
        serviceType: "Boat Financing",
        provider: { "@id": "https://www.ribitboats.com/#organization" },
        description:
          "Financing assistance for aluminum rigid inflatable boats, helping customers secure competitive rates and fast approvals.",
      },
    ],
  },
};
