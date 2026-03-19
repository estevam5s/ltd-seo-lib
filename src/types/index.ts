/**
 * SEO-Lib Type Definitions
 * Professional SEO, Security and Performance Analyzer
 */

export enum Severity {
  CRITICAL = "critical",
  HIGH = "high",
  MEDIUM = "medium",
  LOW = "low",
  INFO = "info",
}

export enum Grade {
  A_PLUS = "A+",
  A = "A",
  B = "B",
  C = "C",
  D = "D",
  F = "F",
}

export interface URLInfo {
  url: string
  statusCode: number
  contentType: string
  loadTime: number
  size: number
  title: string
  metaDescription: string
  h1: string[]
  h2: string[]
  linksInternal: string[]
  linksExternal: string[]
  images: ImageInfo[]
  scripts: string[]
  styles: string[]
  forms: FormInfo[]
  canonical: string
  ogTags: Record<string, string>
  twitterTags: Record<string, string>
  schemaOrg: Record<string, unknown>[]
  viewport: string
  language: string
  warnings: string[]
  errors: string[]
  securityIssues: SecurityIssue[]
}

export interface ImageInfo {
  src: string
  alt: string
  loading: string
  width?: number
  height?: number
}

export interface FormInfo {
  action: string
  method: string
  hasPasswordField: boolean
  hasCsrfToken: boolean
}

export interface SecurityIssue {
  severity: Severity
  title: string
  description: string
  url: string
  evidence: string
  recommendation: string
  cweId?: string
  category: string
}

export interface SEOIssue {
  severity: Severity
  category: string
  title: string
  description: string
  url: string
  evidence: string
  recommendation: string
}

export interface PerformanceMetric {
  name: string
  value: number
  unit: string
  score: number
  description: string
  recommendation: string
}

export interface AuditReport {
  url: string
  scanDate: string
  totalUrls: number
  totalPagesCrawled: number
  totalErrors: number
  totalWarnings: number
  totalSecurityIssues: number
  seoScore: number
  performanceScore: number
  securityScore: number
  overallScore: number
  grade: Grade
  pages: URLInfo[]
  seoIssues: SEOIssue[]
  securityIssues: SecurityIssue[]
  performanceMetrics: PerformanceMetric[]
  recommendations: string[]
  scanDuration: number
  headers: Record<string, string>
  resources: ResourceInfo[]
}

export interface ResourceInfo {
  url: string
  type: string
  size: number
  loadTime: number
  status: number
}

export interface CrawlerOptions {
  maxPages: number
  maxDepth: number
  timeout: number
  userAgent: string
  respectRobots: boolean
  followRedirects: boolean
  maxConcurrent: number
}

export interface AnalyzerConfig {
  checkAccessibility: boolean
  checkPerformance: boolean
  checkSecurity: boolean
  checkSEO: boolean
  checkPII: boolean
  checkCredentials: boolean
}

export interface CLIOptions {
  url: string
  output?: string
  format?: "json" | "html" | "markdown" | "all"
  maxPages?: number
  maxDepth?: number
  noColor?: boolean
  verbose?: boolean
  includePerformance?: boolean
  includeSecurity?: boolean
  includeSEO?: boolean
  skipResources?: boolean
}

export interface ExpressMiddlewareOptions {
  reportPath?: string
  generateOnRequest?: boolean
  customHeader?: string
}

export function getGrade(score: number): Grade {
  if (score >= 95) return Grade.A_PLUS
  if (score >= 90) return Grade.A
  if (score >= 80) return Grade.B
  if (score >= 70) return Grade.C
  if (score >= 60) return Grade.D
  return Grade.F
}

export function getGradeColor(grade: Grade): string {
  const colors: Record<Grade, string> = {
    [Grade.A_PLUS]: "\x1b[32m", // green
    [Grade.A]: "\x1b[32m",
    [Grade.B]: "\x1b[36m", // cyan
    [Grade.C]: "\x1b[33m", // yellow
    [Grade.D]: "\x1b[33m",
    [Grade.F]: "\x1b[31m", // red
  }
  return colors[grade] || colors[Grade.F]
}

export function getSeverityEmoji(severity: Severity): string {
  const emojis: Record<Severity, string> = {
    [Severity.CRITICAL]: "🔴",
    [Severity.HIGH]: "🟠",
    [Severity.MEDIUM]: "🟡",
    [Severity.LOW]: "🔵",
    [Severity.INFO]: "⚪",
  }
  return emojis[severity] || "⚪"
}
