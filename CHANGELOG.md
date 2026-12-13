# Changelog

The [README](README.md) lists the three most recent versions. This file records changes and upgrade instructions by version.

## [0.2.2-beta] — 2026-12-13

Published from [PR #8](https://github.com/CloudFromAbove/CineHover/pull/8). Jellyfin displays **0.2.2.0**. No database migration or library rescan is needed. The [plugin catalog](https://raw.githubusercontent.com/CloudFromAbove/CineHover/main/manifest.json) now serves both builds.

### What changes from 0.2.1-beta

- **Hover and playback** ([#1](https://github.com/CloudFromAbove/CineHover/issues/1)). Hidden panels release the pointer. Reopening a film keeps audio controls and clicks attached to that film. A click near the right edge opens the intended details page.
- **Mixed libraries** ([#6](https://github.com/CloudFromAbove/CineHover/issues/6)). Series and episode cards now show the series name and episode number when available. An episode still takes priority over the series backdrop. Cards added after page load and recycled cards are picked up automatically.
- **Dark panels** ([#7](https://github.com/CloudFromAbove/CineHover/issues/7)). Switch on dark panels under General to move the title onto the picture and show the metadata above the synopsis. Light panels remain the default. Playback and watchlist buttons are outside this update.
- **Languages.** The settings form and preview controls support 13 languages. Automatic mode follows Jellyfin Web, falls back to the browser if the page has no language and uses English for unsupported locales. The track language is independent and defaults to the interface language. Existing French and English choices are preserved. Film titles and synopses come from Jellyfin.
- **Permissions.** Reading settings requires a signed-in session. Saving uses Jellyfin’s administrator policy. Changing accounts clears cached previews. Local posters and video URLs must belong to the same origin. YouTube controls send messages only to the embedded player’s origin.
- **Configuration.** Automatic loader registration now saves correctly. The settings page reports save failures. The loader, settings and media use the configured server path, including installations under `/jellyfin/`.

### Upgrade notes

1. Use the catalog or select the matching ZIP for a manual installation. Jellyfin 12.4.0 uses .NET 10. The separate 10.11 build requires Jellyfin 10.11.8 or later and uses .NET 9. On 12.4, File Transformation 2.5.9.0 failed at startup. Updating it to 3.0.3.0 restored previews with JavaScript Injector 3.4.0.0.
2. For manual installation, stop Jellyfin. Move the old CineHover folder outside `plugins`. Back up `plugins/configurations/Jellyfin.Plugin.CinemaHover.xml` and leave the original in place.
3. Extract the matching catalog ZIP directly into `plugins/CineHover/` so that the DLL sits at the top level of that folder. Start Jellyfin, check for **0.2.2.0 Active** and reload Jellyfin Web. Re-enable the previous folder and restore the saved XML with the server stopped to roll back.
4. Keep one loader active. Restart the server after changing automatic registration. Reload the browser after changing preferences.

### Verification and limits

- On Jellyfin Server and Web 12.4, Firefox and Chromium opened and reopened a film preview, played a local trailer, toggled sound, displayed series and episode cards and navigated to the correct details page. The 10.11.11 build passed the same browsing scenario in Chromium.
- On both servers, anonymous configuration requests returned HTTP 401. A signed-in viewer could read settings and received HTTP 403 on save. An administrator could save and read settings.
- Eleven automated browser tests passed. Firefox saved and read back all 13 languages and automatic mode on 12.4. Two rebuilds produced the same 12.4 DLL. NuGet reported no known vulnerable packages in the direct or transitive dependency graphs at test time.
- The tests used synthetic media. Live YouTube playback, third-party themes and every client device were not tested. Season pages using list rows remain outside card support.

## [0.2.1-beta] — 2026-06-12

Corrected the package layout and fixed preview suppression on mobile devices. [Release](https://github.com/CloudFromAbove/CineHover/releases/tag/v0.2.1-beta)

## [0.2.0-beta] — 2026-05-25

First catalog beta with automatic loader registration, movie and series previews, trailers and language badges. [Release](https://github.com/CloudFromAbove/CineHover/releases/tag/v0.2.0-beta)
