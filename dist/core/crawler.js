/**
 * Web Crawler - Crawls and fetches web pages
 */
import axios from "axios";
import * as cheerio from "cheerio";
export class WebCrawler {
    client;
    options;
    visited = new Set();
    constructor(baseUrl, options) {
        this.options = {
            maxPages: options?.maxPages || 50,
            maxDepth: options?.maxDepth || 3,
            timeout: options?.timeout || 30000,
            userAgent: options?.userAgent || "SEO-Lib/1.0",
            respectRobots: options?.respectRobots ?? true,
            followRedirects: options?.followRedirects ?? true,
            maxConcurrent: options?.maxConcurrent || 5,
        };
        this.client = axios.create({
            timeout: this.options.timeout,
            maxRedirects: this.options.followRedirects ? 10 : 0,
            headers: {
                "User-Agent": this.options.userAgent,
            },
        });
    }
    async crawlPage(url) {
        if (this.visited.has(url)) {
            return null;
        }
        try {
            const startTime = Date.now();
            const response = await this.client.get(url, {
                maxContentLength: 10 * 1024 * 1024,
            });
            const loadTime = (Date.now() - startTime) / 1000;
            this.visited.add(url);
            const html = response.data;
            const $ = cheerio.load(html);
            const urlInfo = {
                url: response.request?.res?.responseUrl || url,
                statusCode: response.status,
                contentType: response.headers["content-type"] || "",
                loadTime,
                size: Buffer.byteLength(html, "utf8"),
                title: $("title").text().trim(),
                metaDescription: $('meta[name="description"]').attr("content") || "",
                h1: [],
                h2: [],
                linksInternal: [],
                linksExternal: [],
                images: [],
                scripts: [],
                styles: [],
                forms: [],
                canonical: "",
                ogTags: {},
                twitterTags: {},
                schemaOrg: [],
                viewport: $('meta[name="viewport"]').attr("content") || "",
                language: $("html").attr("lang") || "",
                warnings: [],
                errors: [],
                securityIssues: [],
            };
            // Extract headings
            $("h1").each((_, el) => {
                const text = $(el).text().trim();
                if (text)
                    urlInfo.h1.push(text);
            });
            $("h2").each((_, el) => {
                const text = $(el).text().trim();
                if (text)
                    urlInfo.h2.push(text);
            });
            // Extract images
            $("img").each((_, el) => {
                const src = $(el).attr("src") || $(el).attr("data-src") || "";
                if (src) {
                    urlInfo.images.push({
                        src,
                        alt: $(el).attr("alt") || "",
                        loading: $(el).attr("loading") || "eager",
                    });
                }
            });
            // Extract scripts
            $("script[src]").each((_, el) => {
                const src = $(el).attr("src");
                if (src)
                    urlInfo.scripts.push(src);
            });
            // Extract styles
            $('link[rel="stylesheet"]').each((_, el) => {
                const href = $(el).attr("href");
                if (href)
                    urlInfo.styles.push(href);
            });
            // Extract forms
            $("form").each((_, el) => {
                urlInfo.forms.push({
                    action: $(el).attr("action") || "",
                    method: $(el).attr("method") || "get",
                    hasPasswordField: $(el).find('input[type="password"]').length > 0,
                    hasCsrfToken: $(el).find('input[name*="csrf"], input[name*="token"]').length > 0,
                });
            });
            // Extract OG tags
            $('meta[property^="og:"]').each((_, el) => {
                const property = $(el).attr("property");
                const content = $(el).attr("content");
                if (property && content)
                    urlInfo.ogTags[property] = content;
            });
            // Extract Twitter tags
            $('meta[name^="twitter:"]').each((_, el) => {
                const name = $(el).attr("name");
                const content = $(el).attr("content");
                if (name && content)
                    urlInfo.twitterTags[name] = content;
            });
            // Extract Schema.org
            $('script[type="application/ld+json"]').each((_, el) => {
                try {
                    const content = $(el).html();
                    if (content) {
                        const data = JSON.parse(content);
                        urlInfo.schemaOrg.push(data);
                    }
                }
                catch {
                    /* ignore */
                }
            });
            // Canonical
            urlInfo.canonical = $('link[rel="canonical"]').attr("href") || "";
            // Extract links (internal and external)
            const baseUrlObj = new URL(url);
            $("a[href]").each((_, el) => {
                const href = $(el).attr("href") || "";
                if (href && !href.startsWith("#") && !href.startsWith("javascript:")) {
                    try {
                        const linkUrl = new URL(href, url);
                        if (linkUrl.hostname === baseUrlObj.hostname) {
                            urlInfo.linksInternal.push(linkUrl.href);
                        }
                        else {
                            urlInfo.linksExternal.push(linkUrl.href);
                        }
                    }
                    catch {
                        // ignore invalid URLs
                    }
                }
            });
            return urlInfo;
        }
        catch {
            return null;
        }
    }
}
//# sourceMappingURL=crawler.js.map