/**
 * SEO-Lib Type Definitions
 * Professional SEO, Security and Performance Analyzer
 */
export var Severity;
(function (Severity) {
    Severity["CRITICAL"] = "critical";
    Severity["HIGH"] = "high";
    Severity["MEDIUM"] = "medium";
    Severity["LOW"] = "low";
    Severity["INFO"] = "info";
})(Severity || (Severity = {}));
export var Grade;
(function (Grade) {
    Grade["A_PLUS"] = "A+";
    Grade["A"] = "A";
    Grade["B"] = "B";
    Grade["C"] = "C";
    Grade["D"] = "D";
    Grade["F"] = "F";
})(Grade || (Grade = {}));
export function getGrade(score) {
    if (score >= 95)
        return Grade.A_PLUS;
    if (score >= 90)
        return Grade.A;
    if (score >= 80)
        return Grade.B;
    if (score >= 70)
        return Grade.C;
    if (score >= 60)
        return Grade.D;
    return Grade.F;
}
export function getGradeColor(grade) {
    const colors = {
        [Grade.A_PLUS]: "\x1b[32m", // green
        [Grade.A]: "\x1b[32m",
        [Grade.B]: "\x1b[36m", // cyan
        [Grade.C]: "\x1b[33m", // yellow
        [Grade.D]: "\x1b[33m",
        [Grade.F]: "\x1b[31m", // red
    };
    return colors[grade] || colors[Grade.F];
}
export function getSeverityEmoji(severity) {
    const emojis = {
        [Severity.CRITICAL]: "🔴",
        [Severity.HIGH]: "🟠",
        [Severity.MEDIUM]: "🟡",
        [Severity.LOW]: "🔵",
        [Severity.INFO]: "⚪",
    };
    return emojis[severity] || "⚪";
}
//# sourceMappingURL=index.js.map