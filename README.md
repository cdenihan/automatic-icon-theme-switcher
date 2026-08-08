<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="Automatic Icon Theme Switcher icon">
</p>

# Automatic Icon Theme Switcher

[![CI](https://github.com/cdenihan/automatic-icon-theme-switcher/actions/workflows/ci.yml/badge.svg)](https://github.com/cdenihan/automatic-icon-theme-switcher/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Automatic Icon Theme Switcher keeps VS Code's file icon theme in sync with the active editor color theme. Choose any installed file icon theme for light mode and any other installed file icon theme for dark mode.

The extension is intentionally tiny and event-driven. It activates after VS Code finishes starting, performs one synchronization, and then waits for VS Code's native color-theme change event. It does not poll, run timers, or watch files.

## Features

- Works with any installed VS Code file icon themes.
- Separate light and dark icon-theme settings.
- Treats High Contrast Light as light and High Contrast as dark.
- Applies configuration changes immediately.
- Avoids settings writes when the correct icon theme is already active.
- No telemetry, network requests, background timers, or runtime dependencies.

## Setup

Configure the file icon theme IDs you want to use:

```json
{
  "automaticIconThemeSwitcher.lightIconTheme": "your-light-icon-theme-id",
  "automaticIconThemeSwitcher.darkIconTheme": "your-dark-icon-theme-id"
}
```

Both settings are empty by default, so installing the extension never replaces your icon theme until you configure it. If either setting is empty, the extension leaves the current icon theme unchanged for that appearance.

To find an icon theme's ID, select it with **Preferences: File Icon Theme**, then inspect the resulting `workbench.iconTheme` value in your settings JSON.

For automatic operating-system light/dark switching, enable:

```json
{
  "window.autoDetectColorScheme": true
}
```

You can also set `workbench.preferredLightColorTheme` and `workbench.preferredDarkColorTheme` to your preferred editor themes.

### Catppuccin example

Install [Catppuccin Icons for VSCode](https://marketplace.visualstudio.com/items?itemName=Catppuccin.catppuccin-vsc-icons), then use:

```json
{
  "automaticIconThemeSwitcher.lightIconTheme": "catppuccin-latte",
  "automaticIconThemeSwitcher.darkIconTheme": "catppuccin-mocha"
}
```

Catppuccin is only an example; the extension does not depend on it and works with any installed file icon themes.

## How it works

The extension activates with `onStartupFinished`, reads `vscode.window.activeColorTheme`, and updates `workbench.iconTheme` only when the configured icon theme is not already active. It then subscribes to `vscode.window.onDidChangeActiveColorTheme` for future changes. Configuration changes are also handled immediately.

Light and High Contrast Light use the light icon setting. Dark and High Contrast use the dark icon setting. Updates are applied to the global VS Code configuration.

There are no runtime package dependencies.

## Install from a VSIX

1. Download or build `automatic-icon-theme-switcher.vsix`.
2. In VS Code, run **Extensions: Install from VSIX...** from the Command Palette.
3. Select the VSIX file and reload VS Code if prompted.

## Development

Node.js 22 or newer is required for the packaging tool.

```sh
npm install
npm test
npm run package
```

The packaged extension is written to `dist/automatic-icon-theme-switcher.vsix`.

To test the extension in VS Code, open this repository and press `F5` to launch an Extension Development Host.

## Publishing

The manifest uses `cdenihan` as the VS Code Marketplace publisher ID. Before the first Marketplace release, create or verify that publisher at the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage), then authenticate `vsce` and run:

```sh
npx vsce publish
```

Repository maintainers can also add a `VSCE_PAT` repository secret and run the **Publish to Visual Studio Marketplace** workflow manually. Pushing a version tag such as `v1.0.0` creates a GitHub release with the packaged VSIX attached.

## Privacy

The extension does not collect telemetry or personal data and does not make network requests. It reads the active VS Code color-theme kind and the extension's two settings, then updates `workbench.iconTheme` when needed.

## Contributing and support

Bug reports and feature requests are welcome in [GitHub Issues](https://github.com/cdenihan/automatic-icon-theme-switcher/issues). See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance and [SECURITY.md](SECURITY.md) for reporting security issues.

## License

MIT © Connor Denihan.
