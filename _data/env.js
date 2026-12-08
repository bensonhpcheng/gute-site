// Build environment. Set SITE_ENV=staging on the staging host (or locally)
// to get: noindex + robots Disallow, a STAGING ribbon, and forms that
// don't send real submissions. Production (GitHub Pages) leaves it unset.
module.exports = { staging: process.env.SITE_ENV === "staging" };
