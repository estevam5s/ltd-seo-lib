/**
 * Security Scanner - Detects vulnerabilities and exposed data
 */
import { Severity } from "../types/index.js";
const CREDENTIAL_PATTERNS = {
    AWS_ACCESS_KEY: {
        pattern: /AKIA[0-9A-Z]{16}/,
        description: "AWS Access Key ID",
    },
    AWS_SECRET_KEY: {
        pattern: /[A-Za-z0-9/+=]{40}/,
        description: "AWS Secret Access Key",
    },
    PRIVATE_KEY: {
        pattern: /-----BEGIN\s+(RSA|EC|DSA|OPENSSH)?\s*PRIVATE\s+KEY-----/,
        description: "Private Key",
    },
    API_KEY_GENERIC: {
        pattern: /api[_-]?key["']?\s*[:=]\s*["']?[a-zA-Z0-9_-]{20,}/i,
        description: "Generic API Key",
    },
    GOOGLE_API: {
        pattern: /AIza[0-9A-Za-z_-]{35}/,
        description: "Google API Key",
    },
    STRIPE_KEY: {
        pattern: /sk_live_[0-9a-zA-Z]{24,}/,
        description: "Stripe Live Key",
    },
    SENDGRID_KEY: {
        pattern: /SG\.[a-zA-Z0-9_-]{22}\.[a-zA-Z0-9_-]{43}/,
        description: "SendGrid API Key",
    },
    GITHUB_TOKEN: {
        pattern: /gh[pousr]_[A-Za-z0-9_]{36,}/,
        description: "GitHub Token",
    },
    JWT_TOKEN: {
        pattern: /eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/,
        description: "JWT Token",
    },
    BASIC_AUTH: {
        pattern: /[A-Za-z0-9]+:[A-Za-z0-9]+@/,
        description: "Basic Auth URL",
    },
    DATABASE_URL: {
        pattern: /(mysql|postgres|postgresql|mongodb|redis):\/\/[^\s]+/i,
        description: "Database Connection String",
    },
    SUPABASE_URL: {
        pattern: /https:\/\/[a-zA-Z0-9]{20,}\.supabase\.co/i,
        description: "Supabase URL",
    },
    NPM_TOKEN: {
        pattern: /npm_[A-Za-z0-9]{36}/,
        description: "NPM Token",
    },
    OPENAI_KEY: {
        pattern: /sk-[A-Za-z0-9]{48}/,
        description: "OpenAI API Key",
    },
    OPENROUTER_KEY: {
        pattern: /sk-or-v1-[a-f0-9]{100,}/,
        description: "OpenRouter API Key",
    },
    SLACK_TOKEN: {
        pattern: /xox[baprs]-[0-9]{10,12}-[0-9]{10,12}-[a-zA-Z0-9]{24,}/,
        description: "Slack Token",
    },
};
const PII_PATTERNS = {
    CPF: {
        pattern: /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/,
        description: "CPF",
    },
    CPF_RAW: {
        pattern: /\b\d{11}\b/,
        description: "CPF sem formatação",
    },
    CNPJ: {
        pattern: /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/,
        description: "CNPJ",
    },
    TELEFONE_BR: {
        pattern: /\b\(?\d{2}\)?[\s.-]?\d{4,5}[\s.-]?\d{4}\b/,
        description: "Telefone Brasileiro",
    },
    EMAIL: {
        pattern: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
        description: "Email",
    },
    CEP: {
        pattern: /\b\d{5}-\d{3}\b/,
        description: "CEP",
    },
    CARTAO_CREDITO: {
        pattern: /\b\d{4}[\s.-]?\d{4}[\s.-]?\d{4}[\s.-]?\d{4}\b/,
        description: "Cartão de Crédito",
    },
};
const REQUIRED_SECURITY_HEADERS = [
    "strict-transport-security",
    "content-security-policy",
    "x-content-type-options",
    "x-frame-options",
    "referrer-policy",
];
const INSECURE_HEADERS = ["x-powered-by", "server", "x-aspnet-version", "x-generator"];
export class SecurityScanner {
    issues = [];
    scan(htmlContent, headers, url) {
        this.issues = [];
        this.checkSecurityHeaders(headers, url);
        this.checkCredentials(htmlContent, url);
        this.checkPII(htmlContent, url);
        this.checkSuspiciousURLs(htmlContent, url);
        this.checkInsecureForms(htmlContent, url, headers);
        this.checkCookies(headers, url);
        return this.issues;
    }
    checkSecurityHeaders(headers, url) {
        const headersLower = {};
        for (const [key, value] of Object.entries(headers)) {
            headersLower[key.toLowerCase()] = value;
        }
        for (const header of REQUIRED_SECURITY_HEADERS) {
            if (!headersLower[header.toLowerCase()]) {
                this.issues.push({
                    severity: Severity.MEDIUM,
                    title: `Missing Security Header: ${header}`,
                    description: `${header} is not configured`,
                    url,
                    evidence: `Header ${header} not found`,
                    recommendation: `Add ${header} header with appropriate value`,
                    category: "Security Headers",
                });
            }
        }
        for (const header of INSECURE_HEADERS) {
            if (headersLower[header.toLowerCase()]) {
                this.issues.push({
                    severity: Severity.LOW,
                    title: `Information Disclosure: ${header}`,
                    description: `Header reveals server information`,
                    url,
                    evidence: `${header}: ${headersLower[header.toLowerCase()]}`,
                    recommendation: `Remove or obfuscate the ${header} header`,
                    category: "Information Disclosure",
                });
            }
        }
        const cors = headersLower["access-control-allow-origin"];
        if (cors === "*") {
            this.issues.push({
                severity: Severity.HIGH,
                title: "CORS Wildcard",
                description: "Access-Control-Allow-Origin allows all origins (*)",
                url,
                evidence: "access-control-allow-origin: *",
                recommendation: "Restrict CORS to specific domains",
                cweId: "CWE-346",
                category: "CORS",
            });
        }
    }
    checkCredentials(content, url) {
        for (const [name, { pattern, description }] of Object.entries(CREDENTIAL_PATTERNS)) {
            const matches = content.match(new RegExp(pattern.source, "gi"));
            if (matches && matches.length > 0) {
                this.issues.push({
                    severity: Severity.CRITICAL,
                    title: `Exposed Credential: ${description}`,
                    description: `Potential ${description} found in source code`,
                    url,
                    evidence: `Match: ${matches[0].substring(0, 50)}...`,
                    recommendation: "Remove credentials immediately. Revoke and regenerate keys.",
                    cweId: "CWE-798",
                    category: "Credential Exposure",
                });
            }
        }
    }
    checkPII(content, url) {
        for (const [name, { pattern, description }] of Object.entries(PII_PATTERNS)) {
            const matches = content.match(new RegExp(pattern.source, "g"));
            if (matches && matches.length > 0 && matches.length < 10) {
                this.issues.push({
                    severity: Severity.HIGH,
                    title: `Personal Data Exposed: ${description}`,
                    description: "Potential personal data found in source code",
                    url,
                    evidence: `Found ${matches.length} potential ${description}`,
                    recommendation: "Ensure LGPD compliance. Personal data should not be in source code.",
                    cweId: "CWE-359",
                    category: "LGPD Compliance",
                });
            }
        }
    }
    checkSuspiciousURLs(content, url) {
        const urlsWithAuth = content.match(/https?:\/\/[^\s<>"']+:[^\s<>"']+@[^\s<>"']+/gi);
        if (urlsWithAuth) {
            this.issues.push({
                severity: Severity.CRITICAL,
                title: "URL with Embedded Credentials",
                description: "URL contains credentials in plaintext",
                url,
                evidence: urlsWithAuth[0]?.substring(0, 100) || "",
                recommendation: "Remove credentials from URL. Use Authorization headers or secure tokens.",
                cweId: "CWE-598",
                category: "Credential Exposure",
            });
        }
        if (url.startsWith("https://")) {
            const httpUrls = content.match(/http:\/\/[^\s<>"']+(?![^<]*>)/gi);
            if (httpUrls && httpUrls.length > 0) {
                this.issues.push({
                    severity: Severity.LOW,
                    title: "Insecure Resources",
                    description: "Resources loaded via HTTP on HTTPS page",
                    url,
                    evidence: `Found ${httpUrls.length} HTTP resource(s)`,
                    recommendation: "Migrate all resources to HTTPS",
                    cweId: "CWE-829",
                    category: "Mixed Content",
                });
            }
        }
    }
    checkInsecureForms(html, url, headers) {
        const formRegex = /<form[^>]*>[\s\S]*?<\/form>/gi;
        const forms = html.match(formRegex) || [];
        for (const form of forms) {
            const actionMatch = form.match(/action=["']([^"']+)["']/i);
            const methodMatch = form.match(/method=["']([^"']+)["']/i);
            const action = actionMatch?.[1] || "";
            const method = methodMatch?.[1]?.toLowerCase() || "get";
            if (method === "post" && action && !action.startsWith("https") && !action.startsWith("/")) {
                this.issues.push({
                    severity: Severity.HIGH,
                    title: "Insecure Form Action",
                    description: "Form may send data without HTTPS",
                    url,
                    evidence: `action=${action}`,
                    recommendation: "Use HTTPS URLs for form actions",
                    cweId: "CWE-319",
                    category: "Form Security",
                });
            }
            if (form.includes('type="password"') && !form.match(/csrf|token|csrf/i)) {
                this.issues.push({
                    severity: Severity.MEDIUM,
                    title: "Form without CSRF Protection",
                    description: "Password field form without CSRF token",
                    url,
                    evidence: "Password input without CSRF protection",
                    recommendation: "Add CSRF token to form",
                    cweId: "CWE-352",
                    category: "CSRF",
                });
            }
        }
    }
    checkCookies(headers, url) {
        const setCookie = headers["set-cookie"] || headers["Set-Cookie"] || "";
        if (setCookie) {
            const cookieLower = setCookie.toLowerCase();
            if (!cookieLower.includes("secure")) {
                this.issues.push({
                    severity: Severity.MEDIUM,
                    title: "Cookie without Secure Flag",
                    description: "Cookie can be transmitted over non-HTTPS",
                    url,
                    evidence: setCookie.substring(0, 100),
                    recommendation: "Add Secure flag to cookie",
                    cweId: "CWE-614",
                    category: "Cookie Security",
                });
            }
            if (!cookieLower.includes("httponly")) {
                this.issues.push({
                    severity: Severity.MEDIUM,
                    title: "Cookie without HttpOnly Flag",
                    description: "Cookie accessible via JavaScript (XSS risk)",
                    url,
                    evidence: setCookie.substring(0, 100),
                    recommendation: "Add HttpOnly flag to cookie",
                    cweId: "CWE-1004",
                    category: "Cookie Security",
                });
            }
            if (!cookieLower.includes("samesite")) {
                this.issues.push({
                    severity: Severity.LOW,
                    title: "Cookie without SameSite Attribute",
                    description: "Cookie vulnerable to CSRF attacks",
                    url,
                    evidence: setCookie.substring(0, 100),
                    recommendation: "Add SameSite=Strict or Lax",
                    cweId: "CWE-16",
                    category: "Cookie Security",
                });
            }
        }
    }
}
//# sourceMappingURL=security-scanner.js.map