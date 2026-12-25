<div align="center">

<img src="docs/marca/logo.svg" alt="Logo: LTD SEO Lib" width="120" />

# LTD SEO Lib: auditoria de sites em Node.js

**Confere SEO, segurança e desempenho de um site pelo terminal ou dentro do seu código.**

Biblioteca e linha de comando em TypeScript, criada no LTD (Laboratório de Transformação Digital, Estácio Florianópolis). Lê meta tags, títulos, links, imagens, cabeçalhos de segurança e tempo de resposta. O manual abaixo está em inglês, como no npm.

🔗 **npm:** [www.npmjs.com/package/ltd-seo-lib](https://www.npmjs.com/package/ltd-seo-lib) · **LTD:** [ltdestacio.com.br](https://ltdestacio.com.br)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** A pasta `dist/` é gerada por `npm run build`: edite só `src/`. Varra apenas sites seus ou autorizados e use os limites de páginas e profundidade.

<br/>

![Node.js 18+](https://img.shields.io/badge/Node.js_18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![npm_ltd-seo-lib](https://img.shields.io/badge/npm_ltd--seo--lib-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a_MIT-1E2B25?style=for-the-badge&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Quick Start](#-quick-start)
5. [Features](#-features)
6. [CLI Usage](#-cli-usage)
7. [Library Usage](#-library-usage)
8. [Scores](#-scores)
9. [Express Middleware](#-express-middleware)
10. [API Reference](#-api-reference)
11. [Troubleshooting](#-troubleshooting)
12. [Example Project](#-example-project)
13. [Contributing](#-contributing)
14. [Estrutura de pastas](#-estrutura-de-pastas)
15. [Perguntas frequentes](#-perguntas-frequentes)
16. [Licença](#-licença)

---

## 🎯 O que é

Biblioteca e CLI para Node.js que audita SEO, segurança e desempenho de qualquer site: meta tags, títulos, links, imagens, cabeçalhos HTTP e tempo de resposta. Relatório no terminal, API e middleware Express.

---

## 🏷 É um SaaS ou Micro-SaaS?

Biblioteca de código aberto. Não é um serviço.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 56 |
| Linhas de código | 3.963 |
| Linguagens principais | TypeScript, JavaScript |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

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

## ⚠ Troubleshooting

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

## 📁 Estrutura de pastas

```text
src/analyzers/   as conferências de SEO, segurança e desempenho
src/core/        navegação pelas páginas e notas
src/cli/ e bin/  linha de comando
src/express/     middleware
src/reporters/   formatos de relatório
dist/            resultado compilado
```

---

## ❓ Perguntas frequentes

**Substitui o Lighthouse?**
Não. Ela não abre um navegador: confere o que o servidor devolve.

**Uma nota alta garante posição no Google?**
Não. A nota mostra só os itens técnicos conferidos.

---

## 📄 Licença

MIT, conforme o `package.json`.

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
