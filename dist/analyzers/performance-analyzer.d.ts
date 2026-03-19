/**
 * Performance Analyzer - Measures page performance metrics
 */
import { PerformanceMetric, URLInfo, ResourceInfo } from "../types/index.js";
export declare class PerformanceAnalyzer {
    analyze(pages: URLInfo[], resources: ResourceInfo[]): PerformanceMetric[];
    private getAverageLoadTime;
    private getAveragePageSize;
    private getTitleOptimizationScore;
    private getResourceCount;
    private getScriptOptimizationScore;
    private getImageOptimizationScore;
    private getCacheScore;
}
//# sourceMappingURL=performance-analyzer.d.ts.map