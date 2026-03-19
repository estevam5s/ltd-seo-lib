/**
 * Security Scanner - Detects vulnerabilities and exposed data
 */
import { SecurityIssue } from "../types/index.js";
export declare class SecurityScanner {
    private issues;
    scan(htmlContent: string, headers: Record<string, string>, url: string): SecurityIssue[];
    private checkSecurityHeaders;
    private checkCredentials;
    private checkPII;
    private checkSuspiciousURLs;
    private checkInsecureForms;
    private checkCookies;
}
//# sourceMappingURL=security-scanner.d.ts.map