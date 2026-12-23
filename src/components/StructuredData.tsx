import { useTranslation } from "./LanguageProvider";

const LINKEDIN_URL = "https://www.linkedin.com/company/carrillo-dynamics-llc";

const StructuredData = () => {
    const { lang } = useTranslation();

    const descriptionEn =
        "Carrillo Dynamics LLC is an operations and automation engineering agency in Chicago, Illinois. We build shop apps for trades: clients request the work, and the owner runs every job from one board.";
    const descriptionEs =
        "Carrillo Dynamics LLC es una agencia de ingeniería de operaciones y automatización en Chicago, Illinois. Construimos apps de taller para oficios: los clientes piden el trabajo y el dueño corre cada trabajo desde un tablero.";
    const description = lang === "en" ? descriptionEn : descriptionEs;

    const organization = {
        "@type": "Organization",
        "@id": "https://carrillodynamics.com/#organization",
        "name": "Carrillo Dynamics",
        "legalName": "Carrillo Dynamics LLC",
        "url": "https://carrillodynamics.com",
        "logo": "https://carrillodynamics.com/bull_PNGs/vect.bull.png",
        "email": "engineering@carrillodynamics.com",
        "foundingDate": "2026-04-17",
        "foundingLocation": {
            "@type": "Place",
            "name": "Chicago, Illinois",
        },
        "founder": {
            "@type": "Person",
            "name": "Nico Carrillo",
            "jobTitle": "Owner",
        },
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Chicago",
            "addressRegion": "IL",
            "addressCountry": "US",
        },
        "sameAs": [LINKEDIN_URL],
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://carrillodynamics.com/#website",
        "name": "Carrillo Dynamics",
        "alternateName": ["Carrillo Dynamics LLC"],
        "url": "https://carrillodynamics.com",
        "description": description,
        "inLanguage": ["en", "es"],
        "publisher": { "@id": "https://carrillodynamics.com/#organization" },
    };

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": "https://carrillodynamics.com/#business",
        "name": "Carrillo Dynamics LLC",
        "legalName": "Carrillo Dynamics LLC",
        "alternateName": "Carrillo Dynamics",
        "url": "https://carrillodynamics.com",
        "logo": "https://carrillodynamics.com/bull_PNGs/vect.bull.png",
        "image": "https://carrillodynamics.com/bull_PNGs/vect.bull.png",
        "email": "engineering@carrillodynamics.com",
        "description": description,
        "foundingDate": "2026-04-17",
        "founder": {
            "@type": "Person",
            "name": "Nico Carrillo",
            "jobTitle": "Owner",
        },
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Chicago",
            "addressRegion": "IL",
            "addressCountry": "US",
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 41.8781,
            "longitude": -87.6298,
        },
        "areaServed": [
            { "@type": "City", "name": "Chicago" },
            { "@type": "State", "name": "Illinois" },
            { "@type": "Country", "name": "United States" },
        ],
        "knowsAbout": [
            "Operations and automation engineering",
            "Trade shop apps",
            "Lead intake and dispatch",
            "Bilingual English Spanish shop apps",
        ],
        "brand": {
            "@type": "Brand",
            "name": "Carrillo Dynamics",
            "slogan": lang === "en" ? "Shop apps for trades." : "Apps de taller para oficios.",
        },
        "parentOrganization": { "@id": "https://carrillodynamics.com/#organization" },
        "sameAs": [LINKEDIN_URL],
        "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "sales",
            "email": "engineering@carrillodynamics.com",
            "availableLanguage": ["English", "Spanish"],
            "url": "https://carrillodynamics.com/book",
        },
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What does Carrillo Dynamics do?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Carrillo Dynamics LLC is an operations and automation engineering agency in Chicago. We build shop apps for local service businesses: the site customers use to request work, and the board owners use to run the shop.",
                },
            },
            {
                "@type": "Question",
                "name": "Who is Carrillo Dynamics for?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Owners of local service businesses: HVAC, plumbing, electrical, roofing, towing, landscaping, waste removal, and similar trades that swing tools or drive trucks.",
                },
            },
            {
                "@type": "Question",
                "name": "Do you work in English and Spanish?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Sites, flows, and conversations can run in English, Spanish, or both.",
                },
            },
            {
                "@type": "Question",
                "name": "How do I get started?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Book a 15-minute call at https://carrillodynamics.com/book. You can also try a live shop app at https://carrillodynamics.com/#try.",
                },
            },
        ],
    };

    return (
        <>
            <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", ...organization })}</script>
            <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        </>
    );
};

export default StructuredData;
