// The one place that holds the site domain (D4).
// Served by the Cloudflare Worker `modsift-docs` on this custom domain (see AGENTS.md, deployment status).
export const SITE_URL = "https://modsift.hagicode.com"
export const SITE_BASE = "/"

// The public release mirror of ModSift: the installers and the issue tracker. The one place that names it (the residue
// gate allows exactly `<org>/ModSift.Release`); pages import these instead of writing the address.
export const RELEASE_REPO_URL = "https://github.com/HagiCode-org/ModSift.Release"
export const RELEASES_URL = "https://github.com/HagiCode-org/ModSift.Release/releases"
export const ISSUES_URL = "https://github.com/HagiCode-org/ModSift.Release/issues"
// The web demo of the app, built and deployed from the ModSift repository (its docs/web-demo.md).
export const DEMO_URL = "https://modsift-demo.hagicode.com"
export const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9P60K34M7TVH"
