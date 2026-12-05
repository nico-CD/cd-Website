import { useTranslation } from "./LanguageProvider";

const StructuredData = () => {
    const { lang } = useTranslation();

    const descriptionEn =
        "Losing jobs? We got your back. We build the shop apps for local businesses. Your clients book online, you manage the work on your phone. Book a call. English and Spanish.";
    const descriptionEs =
        "¿Trabajos perdidos? Aquí estamos. Armamos las apps de taller para negocios locales. Sus clientes agendan en línea, usted maneja el trabajo en el teléfono. Agende su llamada. Inglés y español.";

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Carrillo Dynamics LLC",
        "url": "https://carrillodynamics.com",
        "alternateName": ["Carrillo Dynamics", "CD Demos"],
        "description": lang === "en" ? descriptionEn : descriptionEs,
        "inLanguage": ["en", "es"],
        "publisher": {
            "@type": "Organization",
            "name": "Carrillo Dynamics LLC",
            "url": "https://carrillodynamics.com",
            "logo": "https://carrillodynamics.com/bull_PNGs/vect.bull.png",
            "email": "engineering@carrillodynamics.com",
        },
    };

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Carrillo Dynamics LLC",
        "url": "https://carrillodynamics.com",
        "logo": "https://carrillodynamics.com/bull_PNGs/vect.bull.png",
        "image": "https://carrillodynamics.com/bull_PNGs/vect.bull.png",
        "email": "engineering@carrillodynamics.com",
        "description": lang === "en" ? descriptionEn : descriptionEs,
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
            "Service business automation",
            "Trade shop apps",
            "Lead intake and dispatch",
            "Bilingual English Spanish shop apps",
            "HVAC plumbing electrical workflow automation",
        ],
        "brand": {
            "@type": "Brand",
            "name": "Carrillo Dynamics",
            "slogan": lang === "en" ? "Shop apps for local shops." : "Apps de taller para negocios locales.",
        },
        "sameAs": [
            "https://demo.carrillodynamics.com",
        ],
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
                    "text": "Carrillo Dynamics builds shop apps for local service businesses: the site customers use to request work, and the phone board owners use to run the shop. Book a 15-minute call to map the baseline for your trade.",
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
                    "text": "Book a 15-minute call at https://carrillodynamics.com/book. You can also preview live trade demos at https://demo.carrillodynamics.com.",
                },
            },
        ],
    };

    return (
        <>
            <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        </>
    );
};

export default StructuredData;
