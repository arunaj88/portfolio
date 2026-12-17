export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "aj-theme";

/**
 * Runs before first paint to apply the saved theme and avoid a flash.
 * Dark is the default; a saved choice wins.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;
