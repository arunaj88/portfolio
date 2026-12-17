export type Theme = "dark" | "light";

/** Key that older versions of the site used to remember the theme. Cleared on load. */
export const LEGACY_THEME_STORAGE_KEY = "aj-theme";

/**
 * Runs before first paint. Every visit opens in dark mode; the toggle only changes
 * the theme for the current visit. Also clears any theme saved by an older version.
 */
export const themeInitScript = `(function(){document.documentElement.setAttribute('data-theme','dark');try{localStorage.removeItem('${LEGACY_THEME_STORAGE_KEY}');}catch(e){}})();`;
