/**
 * SEO Analyzer - Analyzes page for SEO best practices
 */
import { Severity } from "../types/index.js";
export class SEOAnalyzer {
    issues = [];
    analyze(page) {
        this.issues = [];
        this.checkMetaTags(page);
        this.checkHeadingStructure(page);
        this.checkImages(page);
        this.checkLinks(page);
        this.checkPerformance(page);
        this.checkMobile(page);
        this.checkContentQuality(page);
        this.checkSocialTags(page);
        this.checkAccessibility(page);
        this.checkSchemaOrg(page);
        return this.issues;
    }
    checkMetaTags(page) {
        if (!page.title) {
            this.issues.push({
                severity: Severity.HIGH,
                category: "Meta Tags",
                title: "Missing Title",
                description: "Page does not have a <title> tag",
                url: page.url,
                evidence: "No title tag found",
                recommendation: "Add a descriptive <title> tag with 50-60 characters",
            });
        }
        else if (page.title.length < 30) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Meta Tags",
                title: "Title Too Short",
                description: `Title is too short (${page.title.length} characters)`,
                url: page.url,
                evidence: page.title,
                recommendation: "Use a title with 50-60 characters",
            });
        }
        else if (page.title.length > 60) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Meta Tags",
                title: "Title Too Long",
                description: `Title is too long (${page.title.length} characters)`,
                url: page.url,
                evidence: page.title.substring(0, 70),
                recommendation: "Keep title under 60 characters",
            });
        }
        if (!page.metaDescription) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Meta Tags",
                title: "Missing Meta Description",
                description: "Page does not have a meta description",
                url: page.url,
                evidence: "No meta description found",
                recommendation: "Add a meta description of 150-160 characters",
            });
        }
        else if (page.metaDescription.length < 120) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Meta Tags",
                title: "Meta Description Too Short",
                description: `Meta description is too short (${page.metaDescription.length} characters)`,
                url: page.url,
                evidence: page.metaDescription,
                recommendation: "Use a meta description of 150-160 characters",
            });
        }
        const viewport = page.viewport;
        if (!viewport) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Mobile",
                title: "Missing Viewport Meta",
                description: "Page does not have viewport meta tag",
                url: page.url,
                evidence: "No viewport meta tag",
                recommendation: 'Add <meta name="viewport" content="width=device-width, initial-scale=1">',
            });
        }
        if (!page.canonical) {
            this.issues.push({
                severity: Severity.INFO,
                category: "Meta Tags",
                title: "Missing Canonical URL",
                description: "Page does not have a canonical URL",
                url: page.url,
                evidence: "No canonical link found",
                recommendation: "Add a canonical URL to prevent duplicate content issues",
            });
        }
    }
    checkHeadingStructure(page) {
        if (page.h1.length === 0) {
            this.issues.push({
                severity: Severity.HIGH,
                category: "Structure",
                title: "No H1 Tag",
                description: "Page has no H1 tag",
                url: page.url,
                evidence: "No H1 found",
                recommendation: "Add exactly one H1 per page",
            });
        }
        else if (page.h1.length > 1) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Structure",
                title: "Multiple H1 Tags",
                description: `Page has ${page.h1.length} H1 tags`,
                url: page.url,
                evidence: page.h1.slice(0, 3).join(", "),
                recommendation: "Use only one H1 per page",
            });
        }
        if (page.h2.length === 0) {
            this.issues.push({
                severity: Severity.INFO,
                category: "Structure",
                title: "No H2 Tags",
                description: "Page has no H2 tags",
                url: page.url,
                evidence: "No H2 found",
                recommendation: "Use H2 tags to structure your content",
            });
        }
    }
    checkImages(page) {
        const imagesWithoutAlt = page.images.filter((img) => !img.alt);
        if (imagesWithoutAlt.length > 0) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Images",
                title: "Images without Alt Text",
                description: `${imagesWithoutAlt.length} image(s) without alt attribute`,
                url: page.url,
                evidence: imagesWithoutAlt
                    .slice(0, 3)
                    .map((img) => img.src)
                    .join(", "),
                recommendation: "Add descriptive alt text to all images",
            });
        }
        const largeImages = page.images.filter((img) => img.width && img.width > 1920);
        if (largeImages.length > 0) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Images",
                title: "Large Images",
                description: `${largeImages.length} image(s) larger than 1920px`,
                url: page.url,
                evidence: largeImages
                    .slice(0, 3)
                    .map((img) => img.src)
                    .join(", "),
                recommendation: "Resize images to optimal dimensions",
            });
        }
    }
    checkLinks(page) {
        if (page.linksInternal.length === 0) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Links",
                title: "No Internal Links",
                description: "Page has no internal links",
                url: page.url,
                evidence: "0 internal links",
                recommendation: "Add links to other pages on your site",
            });
        }
        if (page.linksExternal.length === 0) {
            this.issues.push({
                severity: Severity.INFO,
                category: "Links",
                title: "No External Links",
                description: "Page has no external links",
                url: page.url,
                evidence: "0 external links",
                recommendation: "Consider adding relevant external links for reference",
            });
        }
    }
    checkPerformance(page) {
        if (page.loadTime > 3.0) {
            this.issues.push({
                severity: Severity.HIGH,
                category: "Performance",
                title: "Slow Page Load",
                description: `Load time: ${page.loadTime.toFixed(2)}s`,
                url: page.url,
                evidence: `${page.loadTime.toFixed(2)}s`,
                recommendation: "Optimize images, use CDN, minimize CSS/JS",
            });
        }
        else if (page.loadTime > 2.0) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Performance",
                title: "Moderate Page Load",
                description: `Load time: ${page.loadTime.toFixed(2)}s`,
                url: page.url,
                evidence: `${page.loadTime.toFixed(2)}s`,
                recommendation: "Consider optimizing for faster load times",
            });
        }
        const sizeInMB = page.size / (1024 * 1024);
        if (sizeInMB > 5) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Performance",
                title: "Large Page Size",
                description: `Page size: ${sizeInMB.toFixed(2)}MB`,
                url: page.url,
                evidence: `${(page.size / 1024).toFixed(0)}KB`,
                recommendation: "Compress resources, implement lazy loading",
            });
        }
    }
    checkMobile(page) {
        if (!page.viewport) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Mobile",
                title: "No Mobile Optimization",
                description: "Viewport meta tag not found",
                url: page.url,
                evidence: "No viewport",
                recommendation: "Add viewport meta tag for mobile devices",
            });
        }
    }
    checkContentQuality(page) {
        if (page.title.length < 10 && page.metaDescription.length < 50) {
            this.issues.push({
                severity: Severity.INFO,
                category: "Content",
                title: "Minimal Content",
                description: "Page appears to have minimal content",
                url: page.url,
                evidence: "Short title and description",
                recommendation: "Add more relevant and descriptive content",
            });
        }
    }
    checkSocialTags(page) {
        if (!page.ogTags["og:title"]) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Social",
                title: "Missing Open Graph Title",
                description: "No og:title for social sharing",
                url: page.url,
                evidence: "No og:title",
                recommendation: "Add Open Graph meta tags",
            });
        }
        if (!page.ogTags["og:description"]) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Social",
                title: "Missing Open Graph Description",
                description: "No og:description for social sharing",
                url: page.url,
                evidence: "No og:description",
                recommendation: "Add og:description for better social sharing",
            });
        }
        if (!page.ogTags["og:image"]) {
            this.issues.push({
                severity: Severity.LOW,
                category: "Social",
                title: "Missing Open Graph Image",
                description: "No og:image for social sharing",
                url: page.url,
                evidence: "No og:image",
                recommendation: "Add an image for social sharing",
            });
        }
        if (!page.twitterTags["twitter:card"]) {
            this.issues.push({
                severity: Severity.INFO,
                category: "Social",
                title: "Missing Twitter Card",
                description: "No Twitter Card meta tags",
                url: page.url,
                evidence: "No twitter:card",
                recommendation: "Add Twitter Card meta tags",
            });
        }
    }
    checkAccessibility(page) {
        const imagesWithoutAlt = page.images.filter((img) => !img.alt);
        if (imagesWithoutAlt.length > 0) {
            this.issues.push({
                severity: Severity.MEDIUM,
                category: "Accessibility",
                title: "Accessibility Issues",
                description: `${imagesWithoutAlt.length} images without alt text`,
                url: page.url,
                evidence: "Images missing alt attribute",
                recommendation: "Add alt text for screen readers and accessibility",
            });
        }
    }
    checkSchemaOrg(page) {
        if (page.schemaOrg.length === 0) {
            this.issues.push({
                severity: Severity.INFO,
                category: "Structured Data",
                title: "No Schema.org Data",
                description: "Page has no structured data",
                url: page.url,
                evidence: "No schema.org markup",
                recommendation: "Add Schema.org structured data for better SEO",
            });
        }
    }
}
//# sourceMappingURL=seo-analyzer.js.map