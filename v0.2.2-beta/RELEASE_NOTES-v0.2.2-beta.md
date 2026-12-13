# CineHover 0.2.2-beta

Jellyfin displays **0.2.2.0**. This beta adds support for Jellyfin 12.4 alongside the 10.11 build. It preserves existing preferences and does not require a library rescan.

### What changes from 0.2.1-beta

- **Hover and audio** ([#1](https://github.com/CloudFromAbove/CineHover/issues/1)). A closed preview releases clicks. Reopen a film to toggle its trailer sound or click the right edge to open its details.
- **Mixed libraries** ([#6](https://github.com/CloudFromAbove/CineHover/issues/6)). Series and episode cards show the series name, episode number and still when available. Previews work on cards loaded after scrolling. Season pages using list rows remain outside this change.
- **Dark panels** ([#7](https://github.com/CloudFromAbove/CineHover/issues/7)). Switch on **General → Dark hover panels** to move the title over the image and the metadata above the synopsis. Light panels remain the default.
- **13 languages.** Automatic mode follows Jellyfin Web. Choose the track language independently for audio and subtitle badges. The interface supports Arabic, Dutch, English, French, German, Italian, Japanese, Korean, Polish, Portuguese, Russian, Simplified Chinese and Spanish.
- **Permissions and privacy.** Only signed-in users can read settings and only administrators can save them. Changing accounts clears the preview cache. The player restricts local artwork and video URLs to the same origin.
- **Installation.** The loader respects Jellyfin’s base URL. The automatic registration setting now persists. Failed saves display a message.

### Upgrade notes

| Jellyfin Server | Manual download | Minimum server version |
| --- | --- | --- |
| 12.4 | `CineHover-0.2.2-beta-Jellyfin-12.4-catalog.zip` | 12.4.0 |
| 10.11 | `CineHover-0.2.2-beta-Jellyfin-10.11-catalog.zip` | 10.11.8 |

Use the [CineHover catalog](https://raw.githubusercontent.com/CloudFromAbove/CineHover/main/manifest.json) or install one matching ZIP. For manual installation, stop Jellyfin, move the previous CineHover folder outside `plugins`, and extract the ZIP directly into `plugins/CineHover/`. The DLL goes at the top level of that folder. Keep the existing XML configuration, restart Jellyfin, then hard-refresh Jellyfin Web.

On 12.4, check File Transformation if the plugin is active but no previews appear. Replacing File Transformation 2.5.9.0 with 3.0.3.0 restored previews in tests with JavaScript Injector 3.4.0.0. Keep one CinemaHover Loader enabled.

### Verification

Tested with Firefox and Chromium on Jellyfin 12.4 and Chromium on 10.11.11. Eleven browser tests passed. Local trailers, account permissions, dark mode and language persistence were checked. Live YouTube playback and native mobile apps still need separate testing.

See [PR #8](https://github.com/CloudFromAbove/CineHover/pull/8) and the [full changelog](https://github.com/CloudFromAbove/CineHover/blob/main/CHANGELOG.md). SHA-256 checksums and SPDX build inventories accompany the packages.
