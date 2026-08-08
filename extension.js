"use strict";

const vscode = require("vscode");
const { settingNameForKind } = require("./theme");

/**
 * Keeps the file icon theme aligned with the active color theme.
 *
 * @param {vscode.ColorTheme} colorTheme
 * @returns {Promise<void>}
 */
async function updateIconTheme(colorTheme) {
  const extensionConfiguration = vscode.workspace.getConfiguration(
    "automaticIconThemeSwitcher"
  );
  const desiredIconTheme = extensionConfiguration.get(
    settingNameForKind(colorTheme.kind),
    ""
  );

  if (!desiredIconTheme) {
    return;
  }

  const configuration = vscode.workspace.getConfiguration("workbench");

  if (configuration.get("iconTheme") === desiredIconTheme) {
    return;
  }

  try {
    await configuration.update(
      "iconTheme",
      desiredIconTheme,
      vscode.ConfigurationTarget.Global
    );
  } catch (error) {
    console.error(
      "[Automatic Icon Theme Switcher] Failed to switch the file icon theme:",
      error
    );
  }
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  void updateIconTheme(vscode.window.activeColorTheme);

  context.subscriptions.push(
    vscode.window.onDidChangeActiveColorTheme((colorTheme) => {
      void updateIconTheme(colorTheme);
    }),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("automaticIconThemeSwitcher")) {
        void updateIconTheme(vscode.window.activeColorTheme);
      }
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
