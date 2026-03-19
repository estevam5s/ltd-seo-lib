/**
 * Performance Analyzer - Measures page performance metrics
 */
export class PerformanceAnalyzer {
    analyze(pages, resources) {
        const metrics = [];
        if (pages.length === 0) {
            return metrics;
        }
        metrics.push(this.getAverageLoadTime(pages));
        metrics.push(this.getAveragePageSize(pages));
        metrics.push(this.getTitleOptimizationScore(pages));
        metrics.push(this.getResourceCount(resources));
        metrics.push(this.getScriptOptimizationScore(resources));
        metrics.push(this.getImageOptimizationScore(pages));
        metrics.push(this.getCacheScore(resources));
        return metrics;
    }
    getAverageLoadTime(pages) {
        const avgLoadTime = pages.reduce((sum, p) => sum + p.loadTime, 0) / pages.length;
        let score = 100;
        let recommendation = "Excellent load time!";
        if (avgLoadTime > 5) {
            score = 20;
            recommendation = "Critical: Optimize immediately. Consider lazy loading and CDN.";
        }
        else if (avgLoadTime > 3) {
            score = 50;
            recommendation = "Needs improvement: Optimize images and enable compression.";
        }
        else if (avgLoadTime > 2) {
            score = 70;
            recommendation = "Good but can improve: Minify CSS/JS and enable caching.";
        }
        else if (avgLoadTime > 1) {
            score = 85;
            recommendation = "Good performance. Continue monitoring.";
        }
        return {
            name: "Average Load Time",
            value: avgLoadTime,
            unit: "s",
            score,
            description: `Average: ${avgLoadTime.toFixed(2)}s`,
            recommendation,
        };
    }
    getAveragePageSize(pages) {
        const avgSize = pages.reduce((sum, p) => sum + p.size, 0) / pages.length;
        const avgSizeKB = avgSize / 1024;
        let score = 100;
        let recommendation = "Optimal page size!";
        if (avgSizeKB > 5000) {
            score = 20;
            recommendation = "Critical: Page too large. Compress and optimize.";
        }
        else if (avgSizeKB > 2000) {
            score = 50;
            recommendation = "Large page size. Consider lazy loading and compression.";
        }
        else if (avgSizeKB > 1000) {
            score = 70;
            recommendation = "Moderate size. Could be optimized further.";
        }
        else if (avgSizeKB > 500) {
            score = 85;
            recommendation = "Good size. Keep monitoring.";
        }
        return {
            name: "Average Page Size",
            value: avgSizeKB,
            unit: "KB",
            score,
            description: `Average: ${avgSizeKB.toFixed(1)}KB`,
            recommendation,
        };
    }
    getTitleOptimizationScore(pages) {
        const pagesWithTitle = pages.filter((p) => p.title && p.title.length >= 30 && p.title.length <= 60);
        const percentage = (pagesWithTitle.length / pages.length) * 100;
        let score = Math.round(percentage);
        let recommendation = "All pages have optimized titles!";
        if (percentage < 50) {
            recommendation = "Many pages need title optimization.";
        }
        else if (percentage < 80) {
            recommendation = "Some pages need title optimization.";
        }
        return {
            name: "Title Optimization",
            value: percentage,
            unit: "%",
            score,
            description: `${pagesWithTitle.length}/${pages.length} pages`,
            recommendation,
        };
    }
    getResourceCount(resources) {
        const scriptCount = resources.filter((r) => r.type === "script").length;
        const cssCount = resources.filter((r) => r.type === "css").length;
        const imageCount = resources.filter((r) => r.type === "image").length;
        let score = 100;
        let recommendation = "Good resource management!";
        const totalResources = resources.length;
        if (totalResources > 100) {
            score = 30;
            recommendation = "Too many resources. Consider bundling and lazy loading.";
        }
        else if (totalResources > 50) {
            score = 60;
            recommendation = "Many resources. Consider code splitting.";
        }
        else if (totalResources > 30) {
            score = 80;
            recommendation = "Moderate resource count.";
        }
        return {
            name: "Resource Count",
            value: totalResources,
            unit: "resources",
            score,
            description: `${scriptCount} scripts, ${cssCount} CSS, ${imageCount} images`,
            recommendation,
        };
    }
    getScriptOptimizationScore(resources) {
        const scripts = resources.filter((r) => r.type === "script");
        const totalSize = scripts.reduce((sum, s) => sum + s.size, 0);
        const totalSizeKB = totalSize / 1024;
        let score = 100;
        let recommendation = "Scripts well optimized!";
        if (totalSizeKB > 500) {
            score = 30;
            recommendation = "Scripts too large. Minify and consider lazy loading.";
        }
        else if (totalSizeKB > 300) {
            score = 60;
            recommendation = "Scripts could be smaller. Consider minification.";
        }
        else if (totalSizeKB > 150) {
            score = 80;
            recommendation = "Good script optimization.";
        }
        return {
            name: "Script Optimization",
            value: totalSizeKB,
            unit: "KB",
            score,
            description: `${scripts.length} scripts, ${totalSizeKB.toFixed(1)}KB total`,
            recommendation,
        };
    }
    getImageOptimizationScore(pages) {
        const allImages = pages.flatMap((p) => p.images);
        const imagesWithAlt = allImages.filter((img) => img.alt && img.alt.length > 0);
        const percentage = allImages.length > 0 ? (imagesWithAlt.length / allImages.length) * 100 : 100;
        let score = Math.round(percentage);
        let recommendation = "All images have alt text!";
        if (percentage < 50) {
            recommendation = "Many images need alt text for accessibility.";
        }
        else if (percentage < 80) {
            recommendation = "Some images need alt text.";
        }
        return {
            name: "Image Alt Text",
            value: percentage,
            unit: "%",
            score,
            description: `${imagesWithAlt.length}/${allImages.length} with alt`,
            recommendation,
        };
    }
    getCacheScore(resources) {
        const cachedResources = resources.filter((r) => r.status === 304);
        const percentage = resources.length > 0 ? (cachedResources.length / resources.length) * 100 : 100;
        let score = Math.round(percentage);
        let recommendation = "Good caching configuration!";
        if (percentage < 30) {
            recommendation = "Enable browser caching for better performance.";
        }
        else if (percentage < 60) {
            recommendation = "Improve cache headers for static resources.";
        }
        return {
            name: "Cache Efficiency",
            value: percentage,
            unit: "%",
            score,
            description: `${cachedResources.length}/${resources.length} cached`,
            recommendation,
        };
    }
}
//# sourceMappingURL=performance-analyzer.js.map