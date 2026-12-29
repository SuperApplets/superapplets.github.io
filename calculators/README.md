# Agency Calculators by SuperApplets

Install the ZIP through Plugins → Add New → Upload Plugin and activate. Add a Shortcode block with [sa_calculator tool="roas" currency="USD"]. Change roas to ctr, cpc, cpa, cpm, conversion, aov, pacing, breakeven or budget. The three-letter currency labels money results without converting values.

Use consistent dates, currencies and attribution windows. These examples use illustrative numbers. Results update as you type. The script is bundled locally, uses the browser's Custom Elements API, stores no input and makes no network requests. Themes must call wp_footer(). Clear any asset caches after updates.

For non-WordPress sites, host calculators.js yourself, load it once using a deferred script tag and insert <sa-calculator tool="cpc" currency="USD"></sa-calculator>. Set --sa-accent, --sa-ink or --sa-surface in CSS for custom colors. No attribution or backlink is required.

Version 1.0.0. Copyright 2026 SuperApplets. Distributed under GPL-2.0-or-later, without warranty. License terms at https://www.gnu.org/licenses/old-licenses/gpl-2.0.html