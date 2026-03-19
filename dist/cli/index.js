/**
 * CLI - Command Line Interface for SEO-Lib
 */
import { Command } from "commander";
import chalk from "chalk";
import { AuditEngine } from "../core/audit-engine.js";
import { generateMarkdownReport, generateHTMLReport, generateJSONReport } from "../reporters/index.js";
import * as fs from "fs";
const version = "1.0.0";
export async function runCLI(args) {
    const program = new Command();
    program
        .name("seo-lib")
        .description("Professional SEO, Security and Performance Analyzer")
        .version(version)
        .argument("<url>", "URL to analyze")
        .option("-o, --output <path>", "Output file path")
        .option("-f, --format <format>", "Output format (json|markdown|html|all)", "all")
        .option("-m, --max-pages <number>", "Maximum pages to crawl", "10")
        .option("-d, --max-depth <number>", "Maximum crawl depth", "2")
        .option("--no-color", "Disable colored output")
        .option("-v, --verbose", "Verbose output")
        .option("--no-seo", "Skip SEO analysis")
        .option("--no-security", "Skip security analysis")
        .option("--no-performance", "Skip performance analysis")
        .action(async (url, options) => {
        await analyzeSite(url, options);
    });
    await program.parseAsync(args);
}
async function analyzeSite(url, options) {
    console.log(chalk.cyan(`
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║   ███████╗███╗   ██╗ ██████╗ ███████╗███████╗██╗   ██╗     ║
║   ██╔════╝████╗  ██║██╔════╝ ██╔════╝██╔════╝██║   ██║     ║
║   ███████╗██╔██╗ ██║██║  ███╗█████╗  ███████╗██║   ██║     ║
║   ╚════██║██║╚██╗██║██║   ██║██╔══╝  ╚════██║██║   ██║     ║
║   ███████║██║ ╚████║╚██████╔╝███████╗███████║╚██████╔╝     ║
║   ╚══════╝╚═╝  ╚═══╝ ╚═════╝ ╚══════╝╚══════╝ ╚═════╝      ║
║                                                                  ║
║   SEO & Security Analyzer v${version}                              ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
  `));
    console.log(chalk.dim(`\n  📡 Analyzing: ${url}\n`));
    const engine = new AuditEngine();
    try {
        const report = await engine.audit(url, {
            maxPages: options.maxPages || 10,
            maxDepth: options.maxDepth || 2,
            checkSEO: options.includeSEO !== false,
            checkSecurity: options.includeSecurity !== false,
            checkPerformance: options.includePerformance !== false,
        });
        console.log(chalk.green(`\n  ✅ Analysis complete!\n`));
        console.log(chalk.bold("  📊 SCORES:\n"));
        console.log(`  SEO Score:        ${formatScore(report.seoScore)}`);
        console.log(`  Security Score:   ${formatScore(report.securityScore)}`);
        console.log(`  Performance Score: ${formatScore(report.performanceScore)}`);
        console.log(chalk.bold(`\n  Overall Score:    ${formatScore(report.overallScore)} (${report.grade})\n`));
        console.log(chalk.dim("  ─".repeat(50)));
        console.log(`  Pages crawled:     ${report.totalPagesCrawled}`);
        console.log(`  Security issues:   ${report.totalSecurityIssues}`);
        console.log(`  SEO issues:        ${report.seoIssues.length}`);
        console.log(`  Duration:          ${report.scanDuration.toFixed(2)}s\n`);
        if (report.recommendations.length > 0) {
            console.log(chalk.bold("  💡 RECOMMENDATIONS:\n"));
            for (const rec of report.recommendations.slice(0, 5)) {
                console.log(`  ${rec}`);
            }
            console.log("");
        }
        const outputFormat = options.format || "all";
        const outputPath = options.output || "./seo-report";
        if (outputFormat === "json" || outputFormat === "all") {
            const jsonPath = outputPath.endsWith(".json") ? outputPath : `${outputPath}.json`;
            fs.writeFileSync(jsonPath, generateJSONReport(report));
            console.log(chalk.green(`  📄 JSON report saved: ${jsonPath}`));
        }
        if (outputFormat === "markdown" || outputFormat === "all") {
            const mdPath = outputPath.endsWith(".md") ? outputPath : `${outputPath}.md`;
            fs.writeFileSync(mdPath, generateMarkdownReport(report));
            console.log(chalk.green(`  📄 Markdown report saved: ${mdPath}`));
        }
        if (outputFormat === "html" || outputFormat === "all") {
            const htmlPath = outputPath.endsWith(".html") ? outputPath : `${outputPath}.html`;
            fs.writeFileSync(htmlPath, generateHTMLReport(report));
            console.log(chalk.green(`  📄 HTML report saved: ${htmlPath}`));
        }
        console.log("");
    }
    catch (error) {
        console.error(chalk.red(`\n  ✗ Error: ${error instanceof Error ? error.message : String(error)}\n`));
        process.exit(1);
    }
}
function formatScore(score) {
    const color = score >= 80 ? chalk.green : score >= 60 ? chalk.yellow : chalk.red;
    return color(`${score}/100`);
}
//# sourceMappingURL=index.js.map