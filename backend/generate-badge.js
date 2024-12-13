import fs from 'node:fs';
import path, { dirname } from 'node:path';
import { makeBadge } from 'badge-maker';
import { fileURLToPath } from 'node:url';
    
const __dirname = dirname(fileURLToPath(import.meta.url));

// Parse the summary containing the metrics
const coverageSummary = JSON.parse(
  fs.readFileSync(path.join(__dirname, "coverage/coverage-summary.json"), "utf-8")
);

// Generate badge function
const generateBadge = (label, value, color, filename) => {
  const format = {
    label,
    message: `${value}%`,
    color,
  };
  const svg = makeBadge(format);
  fs.writeFileSync(path.join(__dirname, "coverage", filename), svg);
};

// Compute badge's colors
const getColor = (value) => {
  if (value >= 80) return "green";
  if (value >= 60) return "yellow";
  return "red";
};

// Extract relevant metrics
const statements = coverageSummary.total.statements.pct;
const branches = coverageSummary.total.branches.pct;
const functions = coverageSummary.total.functions.pct;
const lines = coverageSummary.total.lines.pct;

// Generate badges
generateBadge("Statements", statements, getColor(statements), "statements-badge.svg");
generateBadge("Branches", branches, getColor(branches), "branches-badge.svg");
generateBadge("Functions", functions, getColor(functions), "functions-badge.svg");
generateBadge("Lines", lines, getColor(lines), "lines-badge.svg");

console.log("Badges successfully generated!");