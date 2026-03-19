/**
 * Audit Engine - Main orchestrator for website auditing
 */
import { WebCrawler } from "./crawler.js";
import { SEOAnalyzer } from "../analyzers/seo-analyzer.js";
import { SecurityScanner } from "../analyzers/security-scanner.js";
import { PerformanceAnalyzer } from "../analyzers/performance-analyzer.js";
import { getGrade, } from "../types/index.js";
export class AuditEngine {
    seoAnalyzer;
    securityScanner;
    performanceAnalyzer;
    constructor() {
        this.seoAnalyzer = new SEOAnalyzer();
        this.securityScanner = new SecurityScanner();
        this.performanceAnalyzer = new PerformanceAnalyzer();
    }
    async audit(url, options = {}, onProgress) {
        const startTime = Date.now();
        const crawlerOptions = {
            maxPages: options.maxPages || 10,
            maxDepth: options.maxDepth || 2,
            timeout: options.timeout || 30000,
        };
        const crawler = new WebCrawler(url, crawlerOptions);
        const baseUrl = new URL(url).origin;
        let pages = [];
        let resources = [];
        let headers = {};
        const visitedUrls = new Set();
        const queue = [{ url, depth: 0 }];
        const maxPages = options.maxPages || 10;
        const maxDepth = options.maxDepth || 2;
        while (queue.length > 0 && pages.length < maxPages) {
            const { url: currentUrl, depth } = queue.shift();
            if (visitedUrls.has(currentUrl) || depth > maxDepth) {
                continue;
            }
            visitedUrls.add(currentUrl);
            try {
                onProgress?.({ current: pages.length + 1, total: maxPages, url: currentUrl });
                const result = await crawler.crawlPage(currentUrl);
                if (result) {
                    pages.push(result);
                    headers = { "content-type": result.contentType };
                    // Add internal links to queue
                    if (depth < maxDepth) {
                        for (const link of result.linksInternal) {
                            if (!visitedUrls.has(link) && link.startsWith(baseUrl)) {
                                queue.push({ url: link, depth: depth + 1 });
                            }
                        }
                    }
                }
            }
            catch (e) {
                // Handle error
            }
        }
        const seoIssues = [];
        const securityIssues = [];
        const performanceMetrics = [];
        for (const page of pages) {
            if (options.checkSEO !== false) {
                const issues = this.seoAnalyzer.analyze(page);
                seoIssues.push(...issues);
            }
            if (options.checkSecurity !== false) {
                const issues = this.securityScanner.scan("", headers, page.url);
                securityIssues.push(...issues);
            }
        }
        if (options.checkPerformance !== false) {
            performanceMetrics.push(...this.performanceAnalyzer.analyze(pages, resources));
        }
        const seoScore = this.calculateSEOScore(seoIssues);
        const performanceScore = this.calculatePerformanceScore(performanceMetrics);
        const securityScore = this.calculateSecurityScore(securityIssues);
        const overallScore = Math.round(seoScore * 0.35 + performanceScore * 0.35 + securityScore * 0.3);
        const recommendations = this.generateRecommendations(seoIssues, securityIssues, performanceMetrics);
        const duration = (Date.now() - startTime) / 1000;
        return {
            url,
            scanDate: new Date().toISOString(),
            totalUrls: pages.length,
            totalPagesCrawled: pages.length,
            totalErrors: securityIssues.filter((i) => i.severity === "critical" || i.severity === "high").length,
            totalWarnings: [...seoIssues, ...securityIssues].filter((i) => i.severity === "medium" || i.severity === "low")
                .length,
            totalSecurityIssues: securityIssues.length,
            seoScore,
            performanceScore,
            securityScore,
            overallScore,
            grade: getGrade(overallScore),
            pages,
            seoIssues,
            securityIssues,
            performanceMetrics,
            recommendations,
            scanDuration: duration,
            headers,
            resources,
        };
    }
    calculateSEOScore(issues) {
        let score = 100;
        for (const issue of issues) {
            switch (issue.severity) {
                case "critical":
                    score -= 15;
                    break;
                case "high":
                    score -= 10;
                    break;
                case "medium":
                    score -= 5;
                    break;
                case "low":
                    score -= 2;
                    break;
            }
        }
        return Math.max(0, Math.min(100, score));
    }
    calculateSecurityScore(issues) {
        let score = 100;
        for (const issue of issues) {
            switch (issue.severity) {
                case "critical":
                    score -= 25;
                    break;
                case "high":
                    score -= 15;
                    break;
                case "medium":
                    score -= 8;
                    break;
                case "low":
                    score -= 3;
                    break;
            }
        }
        return Math.max(0, Math.min(100, score));
    }
    calculatePerformanceScore(metrics) {
        if (metrics.length === 0)
            return 100;
        const totalScore = metrics.reduce((sum, m) => sum + m.score, 0);
        return Math.round(totalScore / metrics.length);
    }
    generateRecommendations(seoIssues, securityIssues, performanceMetrics) {
        const recommendations = [];
        const criticalSEO = seoIssues.filter((i) => i.severity === "critical" || i.severity === "high");
        if (criticalSEO.length > 0) {
            recommendations.push(`🔴 High Priority: Fix ${criticalSEO.length} critical SEO issues`);
        }
        const criticalSecurity = securityIssues.filter((i) => i.severity === "critical" || i.severity === "high");
        if (criticalSecurity.length > 0) {
            recommendations.push(`🔴 URGENT: ${criticalSecurity.length} critical security vulnerabilities found`);
        }
        const poorPerformance = performanceMetrics.filter((m) => m.score < 70);
        if (poorPerformance.length > 0) {
            recommendations.push("🟠 Improve performance: Optimize images, use CDN, compress resources");
        }
        const lowPerfMetric = performanceMetrics.find((m) => m.name === "Average Load Time");
        if (lowPerfMetric && lowPerfMetric.value > 3) {
            recommendations.push("⚡ High load time detected. Consider lazy loading and caching strategies.");
        }
        if (recommendations.length === 0) {
            recommendations.push("✅ Site well optimized! Continue maintaining best practices.");
        }
        return recommendations;
    }
}
//# sourceMappingURL=audit-engine.js.map