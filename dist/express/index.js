/**
 * Express Middleware - Integrate SEO analysis into Express apps
 */
import { AuditEngine } from "../core/audit-engine.js";
import { generateJSONReport } from "../reporters/index.js";
import * as fs from "fs";
export class SEOMiddleware {
    engine;
    options;
    lastReport = null;
    lastAuditTime = 0;
    constructor(options = {}) {
        this.options = {
            reportPath: options.reportPath || "./seo-report.json",
            autoAudit: options.autoAudit ?? true,
            auditInterval: options.auditInterval || 3600000,
            checkSEO: options.checkSEO ?? true,
            checkSecurity: options.checkSecurity ?? true,
            checkPerformance: options.checkPerformance ?? true,
            ...options,
        };
        this.engine = new AuditEngine();
    }
    middleware() {
        return async (req, res, next) => {
            if (this.options.apiKey && req.headers["x-seo-key"] !== this.options.apiKey) {
                return res.status(401).json({ error: "Unauthorized" });
            }
            if (req.path === "/seo/report") {
                if (req.method === "GET") {
                    if (!this.lastReport) {
                        return res.status(404).json({ error: "No audit report available" });
                    }
                    return res.json(this.lastReport);
                }
                if (req.method === "POST") {
                    const force = req.query.force === "true";
                    const timeSinceLastAudit = Date.now() - this.lastAuditTime;
                    if (!force && timeSinceLastAudit < (this.options.auditInterval || 3600000)) {
                        return res.json({
                            message: "Audit recently completed",
                            lastAudit: new Date(this.lastAuditTime).toISOString(),
                            nextAuditIn: Math.ceil((this.options.auditInterval || 3600000) - timeSinceLastAudit) / 1000,
                        });
                    }
                    try {
                        const url = req.body.url || process.env.SITE_URL || "http://localhost:3000";
                        const report = await this.engine.audit(url, {
                            checkSEO: this.options.checkSEO,
                            checkSecurity: this.options.checkSecurity,
                            checkPerformance: this.options.checkPerformance,
                        });
                        this.lastReport = report;
                        this.lastAuditTime = Date.now();
                        fs.writeFileSync(this.options.reportPath || "./seo-report.json", generateJSONReport(report));
                        return res.json(report);
                    }
                    catch (error) {
                        return res.status(500).json({ error: error instanceof Error ? error.message : "Audit failed" });
                    }
                }
                return res.status(405).json({ error: "Method not allowed" });
            }
            if (req.path === "/seo/health") {
                return res.json({
                    status: "ok",
                    lastAudit: this.lastReport ? new Date(this.lastAuditTime).toISOString() : null,
                    uptime: process.uptime(),
                });
            }
            next();
        };
    }
    async audit(url) {
        const report = await this.engine.audit(url, {
            checkSEO: this.options.checkSEO,
            checkSecurity: this.options.checkSecurity,
            checkPerformance: this.options.checkPerformance,
        });
        this.lastReport = report;
        this.lastAuditTime = Date.now();
        if (this.options.reportPath) {
            fs.writeFileSync(this.options.reportPath, generateJSONReport(report));
        }
        return report;
    }
    getLastReport() {
        return this.lastReport;
    }
}
export function createSEOMiddleware(options) {
    const middleware = new SEOMiddleware(options);
    return middleware.middleware();
}
//# sourceMappingURL=index.js.map