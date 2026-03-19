/**
 * Web Crawler - Crawls and fetches web pages
 */
import { URLInfo, CrawlerOptions } from "../types/index.js";
export declare class WebCrawler {
    private client;
    private options;
    private visited;
    constructor(baseUrl: string, options?: Partial<CrawlerOptions>);
    crawlPage(url: string): Promise<URLInfo | null>;
}
//# sourceMappingURL=crawler.d.ts.map