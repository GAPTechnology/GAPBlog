import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
    title,
    description,
    keywords,
    image = '/favicon.png',
    url,
    type = 'website',
    schema
}) => {
    const siteUrl = "https://blog.gaptechnologies.co";
    const mainSiteUrl = "https://gaptechnologies.co";
    const absoluteUrl = url ? `${siteUrl}${url}` : siteUrl;
    const absoluteImage = image.startsWith('http') ? image : `${mainSiteUrl}${image}`;

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{title}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={absoluteUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={absoluteUrl} />
            <meta property="og:image" content={absoluteImage} />
            <meta property="og:site_name" content="GAP Technologies Blog" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={absoluteImage} />

            {/* Structured Data (Schema.org) */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}

            {/* Default Blog Schema */}
            {!schema && (
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Blog",
                        "name": "GAP Technologies Blog",
                        "url": siteUrl,
                        "description": "Expert insights on cybersecurity, AI, ESG compliance, and emerging technology trends from GAP Technologies.",
                        "publisher": {
                            "@type": "Organization",
                            "name": "GAP Technologies",
                            "url": mainSiteUrl,
                            "logo": `${mainSiteUrl}/favicon.png`
                        }
                    })}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
