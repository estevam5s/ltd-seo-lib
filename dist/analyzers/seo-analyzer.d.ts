/**
 * SEO Analyzer - Analyzes page for SEO best practices
 */
import { SEOIssue, URLInfo } from "../types/index.js";
export declare class SEOAnalyzer {
    private issues;
    analyze(page: URLInfo): SEOIssue[];
    private checkMetaTags;
    private checkHeadingStructure;
    private checkImages;
    private checkLinks;
    private checkPerformance;
    private checkMobile;
    private checkContentQuality;
    private checkSocialTags;
    private checkAccessibility;
    private checkSchemaOrg;
}
//# sourceMappingURL=seo-analyzer.d.ts.map