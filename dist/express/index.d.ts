/**
 * Express Middleware - Integrate SEO analysis into Express apps
 */
import type { Request, Response, NextFunction } from "express";
export interface SEOMiddlewareOptions {
    reportPath?: string;
    autoAudit?: boolean;
    auditInterval?: number;
    checkSEO?: boolean;
    checkSecurity?: boolean;
    checkPerformance?: boolean;
    apiKey?: string;
}
export declare class SEOMiddleware {
    private engine;
    private options;
    private lastReport;
    private lastAuditTime;
    constructor(options?: SEOMiddlewareOptions);
    middleware(): (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    audit(url: string): Promise<any>;
    getLastReport(): any;
}
export declare function createSEOMiddleware(options?: SEOMiddlewareOptions): (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=index.d.ts.map