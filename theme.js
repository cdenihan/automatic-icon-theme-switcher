"use strict";

// VS Code's ColorThemeKind values are stable: Light=1, Dark=2,
// HighContrast=3, and HighContrastLight=4.
const LIGHT_THEME_KINDS = new Set([1, 4]);

/**
 * @param {number} colorThemeKind
 * @returns {string}
 */
function settingNameForKind(colorThemeKind) {
  return LIGHT_THEME_KINDS.has(colorThemeKind)
    ? "lightIconTheme"
    : "darkIconTheme";
}

module.exports = {
  settingNameForKind
};
