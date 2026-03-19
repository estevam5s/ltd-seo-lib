/**
 * Audit Engine - Main orchestrator for website auditing
 */
import { AuditReport } from "../types/index.js";
export interface AuditOptions {
    maxPages?: number;
    maxDepth?: number;
    timeout?: number;
    checkSEO?: boolean;
    checkSecurity?: boolean;
    checkPerformance?: boolean;
}
export declare class AuditEngine {
    private seoAnalyzer;
    private securityScanner;
    private performanceAnalyzer;
    constructor();
    audit(url: string, options?: AuditOptions, onProgress?: (progress: {
        current: number;
        total: number;
        url: string;
    }) => void): Promise<AuditReport>;
    private calculateSEOScore;
    private calculateSecurityScore;
    private calculatePerformanceScore;
    private generateRecommendations;
}
//# sourceMappingURL=audit-engine.d.ts.map