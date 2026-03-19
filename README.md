<div align="center">

<h1>🔍 LTD SEO-Lib</h1>

**Professional SEO, Security and Performance Analyzer for Node.js**

[![npm](https://img.shields.io/npm/v/ltd-seo-lib)](https://www.npmjs.com/package/ltd-seo-lib)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-5-blue)](https://typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

</div>

---

## 🚀 Quick Start

### CLI (Recommended)

```bash
# Install globally
npm install -g ltd-seo-lib

# Run analysis
ltd-seo-lib https://example.com

# Or use npx
npx ltd-seo-lib https://example.com
```

### As a Library

```bash
npm install ltd-seo-lib
```

```javascript
import { AuditEngine } from "ltd-seo-lib"

const engine = new AuditEngine()
const report = await engine.audit("https://example.com")

console.log(`Score: ${report.overallScore}/100 (${report.grade})`)
```

---

## 📋 Features

### 🔍 SEO Analysis

- Meta tags (title, description, keywords)
- Heading structure (H1-H6)
- Internal and external links
- Image optimization (alt text)
- Open Graph tags
- Twitter Cards
- Schema.org / Structured Data
- Canonical URLs

### ⚡ Performance

- Page load time
- Page size
- HTTP status
- Content-Type
- Compression

### 🔒 Security

- Security headers (CSP, HSTS, X-Frame-Options)
- Leaked credentials detection
- Personal data verification (LGPD compliance)

### 🌐 Web Crawler

- Recursive page crawling
- Depth limit
- Page limit
- Same-domain filter

---

## 💻 CLI Usage

### Basic Commands

```bash
# Basic scan
ltd-seo-lib https://example.com

# Limit pages
ltd-seo-lib https://example.com --max-pages 50

# Limit depth
ltd-seo-lib https://example.com --max-depth 3

# Output formats
ltd-seo-lib https://example.com --format json
ltd-seo-lib https://example.com --format markdown
ltd-seo-lib https://example.com --format html
ltd-seo-lib https://example.com --format all

# Save to file
ltd-seo-lib https://example.com --output ./report

# Skip categories
ltd-seo-lib https://example.com --no-seo
ltd-seo-lib https://example.com --no-security
ltd-seo-lib https://example.com --no-performance
```

### Help

```bash
ltd-seo-lib --help
```

---

## 📖 Library Usage

### Basic Analysis

```javascript
import { AuditEngine } from "ltd-seo-lib"

const engine = new AuditEngine()
const report = await engine.audit("https://example.com")

console.log(report.overallScore) // 0-100
console.log(report.grade) // A+ to F
console.log(report.seoScore)
console.log(report.securityScore)
console.log(report.performanceScore)
```

### Custom Options

```javascript
const report = await engine.audit("https://example.com", {
  maxPages: 50,
  maxDepth: 3,
  checkSEO: true,
  checkSecurity: true,
  checkPerformance: true,
})
```

### Access Detailed Data

```javascript
// SEO Issues
for (const issue of report.seoIssues) {
  console.log(`[${issue.severity}] ${issue.title}`)
  console.log(issue.description)
  console.log(issue.recommendation)
}

// Security Issues
for (const issue of report.securityIssues) {
  console.log(`[${issue.severity}] ${issue.title}`)
}

// Pages crawled
for (const page of report.pages) {
  console.log(page.url)
  console.log(page.statusCode)
  console.log(page.loadTime)
}

// Recommendations
for (const rec of report.recommendations) {
  console.log(rec)
}
```

---

## 📊 Scores

| Score  | Grade | Description   |
| ------ | ----- | ------------- |
| 95-100 | A+    | Excellent     |
| 90-94  | A     | Very Good     |
| 80-89  | B     | Good          |
| 70-79  | C     | Average       |
| 60-69  | D     | Below Average |
| 0-59   | F     | Critical      |

### Score Calculation

- **SEO (35%):** Meta tags, structure, links, images
- **Performance (35%):** Load time, size, resources
- **Security (30%):** Headers, credentials, personal data

---

## 🔌 Express Middleware

```javascript
import express from "express"
import { auditMiddleware } from "ltd-seo-lib"

const app = express()

app.use(
  auditMiddleware({
    enabled: process.env.NODE_ENV === "production",
    reportPath: "./audit-reports",
    minScore: 70,
    alertEmail: "admin@example.com",
  })
)

app.listen(3000)
```

---

## 📦 API Reference

### AuditEngine

```javascript
const engine = new AuditEngine(options?)
```

#### Methods

- `audit(url, options?)` - Complete site analysis
- `auditSEOPage(url)` - SEO analysis only
- `auditSecurityPage(url)` - Security analysis only
- `auditPerformancePage(url)` - Performance analysis only

### AuditReport Interface

```typescript
interface AuditReport {
  url: string
  scanDate: string
  scanDuration: number
  totalPagesCrawled: number
  totalUrls: number
  totalErrors: number
  totalWarnings: number
  totalSecurityIssues: number
  seoScore: number
  securityScore: number
  performanceScore: number
  overallScore: number
  grade: string
  seoIssues: SEOIssue[]
  securityIssues: SecurityIssue[]
  recommendations: string[]
  pages: PageReport[]
}
```

### Options

| Option             | Type    | Default | Description                  |
| ------------------ | ------- | ------- | ---------------------------- |
| `maxPages`         | number  | 10      | Maximum pages to crawl       |
| `maxDepth`         | number  | 2       | Maximum crawl depth          |
| `checkSEO`         | boolean | true    | Include SEO analysis         |
| `checkSecurity`    | boolean | true    | Include security analysis    |
| `checkPerformance` | boolean | true    | Include performance analysis |

---

## ⚠️ Troubleshooting

### "Cannot find package 'ltd-seo-lib'"

Make sure to install the package locally:

```bash
npm install ltd-seo-lib
```

Or use npx:

```bash
npx ltd-seo-lib https://example.com
```

### ES Module Error

If you get module errors, add `"type": "module"` to your `package.json`:

```json
{
  "type": "module"
}
```

### Common Issues

1. **Timeout**: Increase timeout in options
2. **CORS errors**: Some sites block crawlers
3. **Missing data**: Some sites require JavaScript rendering

---

## 📝 Example Project

See the `seo/` folder for a complete example:

```bash
cd seo
npm install
npm start
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch (`git checkout -b feat/new-feature`)
3. Commit (`git commit -m 'feat: new feature'`)
4. Push (`git push origin feat/new-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License - [LTD - Laboratório de Transformação Digital](https://ltdestacio.com.br)

---

<div align="center">

**Developed with ❤️ by LTD - Laboratório de Transformação Digital**

Estácio · Florianópolis, SC

[npm](https://www.npmjs.com/package/ltd-seo-lib) · [GitHub](https://github.com/estevam5s/ltd-seo-lib)

</div>
