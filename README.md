# 🎬 CineHover for Jellyfin

<p align="center">
  <img src="https://img.shields.io/badge/Jellyfin%20Version-10.11+-AA5CC3?logo=jellyfin&logoColor=00A4DC&labelColor=111111" alt="Jellyfin 10.11+" />
  <img src="https://img.shields.io/badge/Status-Experimental-00A4DC?labelColor=111111" alt="Experimental" />
  <a href="https://github.com/CloudFromAbove/CineHover/releases">
    <img alt="Latest Release" src="https://img.shields.io/github/v/release/CloudFromAbove/CineHover?include_prereleases&label=Latest%20Release&labelColor=111111&color=AA5CC3" />
  </a>
  <a href="https://github.com/CloudFromAbove/CineHover/releases">
    <img alt="Total Downloads" src="https://img.shields.io/github/downloads/CloudFromAbove/CineHover/total?label=Downloads&labelColor=111111&color=00A4DC" />
  </a>
  <img alt="License" src="https://img.shields.io/github/license/CloudFromAbove/CineHover?labelColor=111111&color=AC05FF" />
</p>

<br>

<h1 align="center">Cinematic hover previews for Jellyfin</h1>

<p align="center">
CineHover adds cinematic hover panels to Jellyfin movie, series and episode cards.
</p>

<p align="center">
It brings trailers, backdrop previews, metadata, production flags and compact language badges directly into the Jellyfin Web browsing experience.
</p>

<br>

<p align="center">
  <img src="logo/logo.png" alt="CineHover banner" width="600" />
</p>

---

> [!NOTE]
> CineHover is currently in beta.
>
> The plugin is usable and installable through the Jellyfin plugin repository manifest, but some bugs and edge cases remain. Feedback, issue reports and compatibility testing are welcome.

## Recent updates

- **[0.2.2-beta](CHANGELOG.md)** · Published through [PR #8](https://github.com/CloudFromAbove/CineHover/pull/8). Adds a Jellyfin 12.4 build, 13 languages, dark panels, mixed-library episode previews and administrator-only settings changes. Includes fixes for hover controls and servers under a base path.
- **[0.2.1-beta](https://github.com/CloudFromAbove/CineHover/releases/tag/v0.2.1-beta)** · Fixed package layout and mobile behavior.
- **[0.2.0-beta](https://github.com/CloudFromAbove/CineHover/releases/tag/v0.2.0-beta)** · First catalog beta with trailers, language badges and automatic script registration.

[Full changelog and upgrade notes](CHANGELOG.md)

**Manual downloads for 0.2.2-beta** · [Jellyfin 12.4](https://raw.githubusercontent.com/CloudFromAbove/CineHover/594b14ed760191f7f31d4517d85982677364de72/v0.2.2-beta/CineHover-0.2.2-beta-Jellyfin-12.4-catalog.zip) · [Jellyfin 10.11](https://raw.githubusercontent.com/CloudFromAbove/CineHover/594b14ed760191f7f31d4517d85982677364de72/v0.2.2-beta/CineHover-0.2.2-beta-Jellyfin-10.11-catalog.zip) · [SHA-256](https://raw.githubusercontent.com/CloudFromAbove/CineHover/594b14ed760191f7f31d4517d85982677364de72/v0.2.2-beta/SHA256SUMS)

## 🚀 Quick Start

### 1. Install the required companion plugins

CineHover currently depends on the Jellyfin frontend customization ecosystem.

Required:

- [JavaScript Injector](https://github.com/n00bcodr/Jellyfin-JavaScript-Injector)
- [File Transformation](https://github.com/IAmParadox27/jellyfin-plugin-file-transformation)

> [!IMPORTANT]
> **Jellyfin 10.11+ is required.**
>
> Use the matching build for your server. The catalog includes separate builds for 10.11.8+ and 12.4.0+. See the [upgrade notes](CHANGELOG.md) before using the catalog.

### 2. Add the CineHover plugin repository

In Jellyfin:

```text
Dashboard → Plugins → Repositories → Add
```

Repository URL:

```text
https://raw.githubusercontent.com/CloudFromAbove/CineHover/main/manifest.json
```

Then install CineHover from:

```text
Dashboard → Plugins → Catalog
```

### 3. Restart the full Jellyfin service or container

> [!IMPORTANT]
> After installing or updating CineHover, restart the entire Jellyfin container or system service.
>
> A restart from the Jellyfin web interface may not be enough for the automatic JavaScript Injector registration to run.

For Docker installations:

```bash
docker restart jellyfin
```

Replace `jellyfin` with your container name.

### 4. Check JavaScript Injector

After the full restart, JavaScript Injector should show a plugin script named:

```text
CinemaHover Loader
```

If it does not appear, see [Troubleshooting](#%EF%B8%8F-troubleshooting).

---

## 📸 Preview

<div align="center">
<table>
<tr>
<td align="center">

<sub>Local trailers</sub>

<img src="screenshots/screenshot_local_trailer.png" width="600" alt="Centered Positioning preview"/>

</td>
<td align="center">

<sub>Youtube trailers (the buttons disappear after a few seconds)</sub>

<img src="screenshots/screenshot_youtube_trailer.png" width="600" alt="Custom Positioning preview"/>

</td>
</tr>
</table>

<details>
<summary>▶️ <b>Show Preview Video</b></summary>
<br/>

<img src="screenshots/demo.gif" width="700" alt=""/>

</details>

</div>

---

## ✨ Features

### 🎞️ Elegant and minimalistic hover panels

- Hover panels on movie, series and episode cards, including mixed libraries
- Trailer or backdrop preview depending on available metadata and settings
- Metadata display with title, overview, runtime, director and year
- Episode stills, series titles and season/episode numbers when available

### ▶️ Trailer support

- Local and YouTube trailer support
- Option to prefer local trailers
- Configurable preload behavior

### 🏷️ Visual metadata

- Production country flags
- Compact language badges
- Configurable badge separator

### ⚙️ Configuration

- 13 languages for settings and preview controls
- Optional dark hover panels under **General** (light by default). Save and reload Jellyfin Web to apply.
- Configurable open / close delays
- Hover safe margin and z-index adjustment
- Debug logs and JavaScript Injector auto-registration toggle

<details>
<summary><strong>Show detailed behavior</strong></summary>

CineHover loads a frontend script inside Jellyfin Web through JavaScript Injector.  
The plugin then binds hover behavior to Jellyfin movie, series and episode cards.

The hover panel can display:

- trailer or backdrop
- title
- director
- overview
- runtime
- production year
- country flags
- language badges

</details>

---

## 🌍 Available languages

Choose **Language → Interface language** to follow Jellyfin Web automatically or select a fixed language. Existing preferences are preserved. This setting applies to the whole server. Automatic mode follows each client’s language.

Français · English · Español · Deutsch · Italiano · Português · Nederlands · Polski · Русский · العربية · 简体中文 · 日本語 · 한국어

**Track language** determines which audio and subtitle tracks the badges describe. Automatic mode follows the interface. Jellyfin supplies film titles and descriptions.

### Language badges

CineHover also displays compact media-language badges based on Jellyfin audio and subtitle metadata.

| Native language | Possible badges |
|---|---|
| French | `VF`, `VO`, `VOST` |
| English | `Dub`, `Original`, `Sub` |

> Badge detection depends on the quality of your Jellyfin metadata, audio stream language tags and subtitle stream language tags.

---

## 🧩 Compatibility

### Jellyfin version

| Jellyfin version | Support |
|---|---:|
| 12.4 | Tested on 12.4.0 with File Transformation 3.0.3.0 and JavaScript Injector 3.4.0.0 |
| 10.11 | Tested on 10.11.11 |
| 10.10 and older | ❌ Not supported |

### Jellyfin clients

| Client | Status | Notes |
|---|---:|---|
| Jellyfin Web | ✅ Supported | Main target |
| Desktop browser | ✅ Supported | Recommended |
| Mobile web | ⚠️ Limited | Hover behavior may not be useful |
| Android / iOS apps | ⚠️ Depends | Only if they use the Web UI |
| Android TV | ❌ Unsupported | Native client |
| Third-party clients | ❌ Unsupported | Not based on Jellyfin Web |

### Companion plugin compatibility

CineHover is currently compatible with:

- [MediaBar](https://github.com/prayag17/Jellyfin-MediaBar)
- [Jellyfin Enhanced](https://github.com/n00bcodr/Jellyfin-Enhanced)

Required companion plugins:

- [JavaScript Injector](https://github.com/n00bcodr/Jellyfin-JavaScript-Injector)
- [File Transformation](https://github.com/IAmParadox27/jellyfin-plugin-file-transformation)

---

## 🧠 How it works

CineHover is a Jellyfin server plugin that exposes:

```text
/CinemaHover/config
/CinemaHover/client.js
/CinemaHover/style.css
```

The frontend layer is loaded into Jellyfin Web through JavaScript Injector.

When JavaScript Injector supports plugin script registration, CineHover can automatically register a minimal loader. This loader only loads same-origin resources from your Jellyfin server:

```text
/CinemaHover/style.css
/CinemaHover/client.js
```

No Jellyfin token, API key, local address or user-specific data is embedded in the injected loader.

<details>
<summary><strong>Manual loader fallback</strong></summary>

If automatic registration does not work, you can manually add this loader to JavaScript Injector:

```js
(function () {
    "use strict";

    const VERSION = "manual-loader-0.2.2";
    const root = new URL("../CinemaHover/", window.location.href);

    function loadCinemaHoverCss() {
        if (document.getElementById("cinema-hover-css")) {
            return;
        }

        const link = document.createElement("link");
        link.id = "cinema-hover-css";
        link.rel = "stylesheet";
        link.href = new URL("style.css?v=" + encodeURIComponent(VERSION), root).href;
        document.head.appendChild(link);
    }

    function loadCinemaHoverScript() {
        if (document.getElementById("cinema-hover-client")) {
            return;
        }

        const script = document.createElement("script");
        script.id = "cinema-hover-client";
        script.src = new URL("client.js?v=" + encodeURIComponent(VERSION), root).href;
        script.defer = true;
        document.head.appendChild(script);
    }

    function init() {
        loadCinemaHoverCss();
        loadCinemaHoverScript();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
```

</details>

### Section targeting

CineHover can use Jellyfin section markers to identify where hover behavior should apply.

When section numbering is available, sections can be identified with attributes and classes such as:

```html
<div class="verticalSection jf-section-1" data-jf-section="1">
```

This makes section detection more stable on customized home pages, especially with layouts that already number Jellyfin sections.

CineHover can also fall back to classic Jellyfin section detection when these markers are not present. This keeps the plugin usable on both standard Jellyfin Web pages and customized pages that expose `data-jf-section` / `jf-section-*` markers.

This system is mainly intended for internal targeting and future customization options. Cards are matched by item type and ID, independently of the library type.

---

## Browser regression tests

From the repository root, run `npm install --no-save --package-lock=false playwright`, `npx playwright install chromium` and `node --test tests/hover.cjs`. Set `CHROMIUM_PATH` to use an existing Chromium executable. Tests use a mock Jellyfin API and synthetic cards. They do not contact a Jellyfin server.

## ⚙️ Configuration

CineHover includes several settings tabs:

| Tab | Purpose |
|---|---|
| General | Enable CineHover, choose dark panels and configure device behavior |
| Trailers | Choose local trailers, YouTube trailers or backdrop fallback |
| Performance | Adjust hover opening delay, closing delay and local trailer lookup cooldown |
| Language | Choose interface language and native language used for badges |
| Advanced | Configure safe margin, z-index, debug logs and JavaScript Injector auto-registration |

---

## 🛠️ Troubleshooting

### `CinemaHover Loader` does not appear in JavaScript Injector

After installing or updating CineHover, JavaScript Injector should show a plugin script named `CinemaHover Loader`.

If it does not appear:

1. Make sure JavaScript Injector and File Transformation are installed and enabled.
2. Restart the entire Jellyfin container or system service.
3. Check JavaScript Injector again under plugin scripts.
4. If it still does not appear, use the manual loader fallback.

For Docker installations:

```bash
docker restart jellyfin
```

### Hover does not appear

Check the following:

1. CineHover is installed and enabled.
2. JavaScript Injector and File Transformation are installed and enabled.
3. `CinemaHover Loader` appears in JavaScript Injector, or the manual loader is installed.
4. The browser page was hard-refreshed after installation.
5. You are using Jellyfin Web on a browser that supports hover interactions.

### Trailers do not play

Check the following:

1. Local trailers or YouTube trailers are enabled in CineHover settings.
2. The media item has a local trailer or a remote trailer available in Jellyfin metadata.
3. Browser privacy tools, ad blockers or network restrictions are not blocking YouTube if YouTube trailers are used.

---

## ⚠️ Known limitations

- Experimental frontend injection
- May break after Jellyfin Web updates
- May conflict with custom themes or frontend plugins
- YouTube playback can be affected by browser settings, blockers or network restrictions
- Language badge detection depends on metadata quality
- JavaScript Injector and File Transformation are currently required
- Designed for Jellyfin Web only

---

## 🧑‍💻 Development

Run from the repository root with the matching .NET SDK.

```bash
# Jellyfin 10.11 with .NET 9
dotnet build Jellyfin.Plugin.CinemaHover -c Release

# Jellyfin 12.4 with .NET 10
dotnet build Jellyfin.Plugin.CinemaHover -c Release -p:JellyfinMajor=12
```

The two DLLs have the same filename. Keep the outputs under `net9.0` and `net10.0` separate.

---

## 🔐 Security notes

The settings endpoint requires authentication for reads and Jellyfin administrator privileges for writes. The web client uses Jellyfin’s session.

CineHover does not intentionally embed:

- Jellyfin access tokens
- API keys
- local IP addresses
- external JavaScript URLs
- user-specific data

The JavaScript Injector loader only loads same-origin resources served by the plugin.

---

## 💬 Feedback and contributions

Suggestions, remarks, bug reports and feature ideas are welcome.

Because CineHover is still experimental, feedback from different Jellyfin setups is especially useful:

- browser compatibility
- Jellyfin theme conflicts
- trailer detection issues
- metadata / language badge problems
- layout issues on different screen sizes
- compatibility with other Jellyfin UI plugins

Feel free to open an issue or start a discussion.

---

## 🗺️ Roadmap

Possible future improvements:

- easier installation flow
- plugin repository manifest improvements
- more UI customization
- improved language detection
- better handling of Jellyfin dynamic page changes
- optional section targeting
- additional visual customization options

---

## Inspirations & acknowledgments

CineHover is inspired by the Jellyfin frontend customization ecosystem.

Special thanks and references:

- [HoverTrailer](https://github.com/Fovty/HoverTrailer) — trailer preview concept and Jellyfin hover-preview inspiration
- [Jellyfin JavaScript Injector](https://github.com/n00bcodr/Jellyfin-JavaScript-Injector) — required frontend injection mechanism
- [File Transformation](https://github.com/IAmParadox27/jellyfin-plugin-file-transformation) — required companion plugin
- [MediaBar](https://github.com/prayag17/Jellyfin-MediaBar) — tested compatible companion plugin
- [Awesome Jellyfin](https://github.com/awesome-jellyfin/awesome-jellyfin) — a great curated list to discover many other high-quality Jellyfin plugins, themes and community projects
- The Jellyfin community and plugin ecosystem

HoverTrailer already provides a mature trailer-hover plugin with many positioning and playback options; CineHover takes a more experimental visual-preview approach focused on cinematic metadata panels, language badges and local UI customization.

---

## 📄 License

This project is licensed under the GPL-3.0 license.

See [LICENSE](https://github.com/CloudFromAbove/CineHover/blob/main/LICENSE).

---

## Disclaimer

CineHover is an unofficial experimental plugin for Jellyfin.

It dynamically modifies the Jellyfin Web frontend and may require adjustments after Jellyfin updates. It is not affiliated with or endorsed by the Jellyfin project.

---

<div align="center">

### Enjoying CineHover?

If CineHover improves your Jellyfin browsing experience, you can help the project by:
⭐ Starring the repository ⦁ 🐛 Reporting bugs ⦁ 💡 Sharing ideas or feature suggestions ⦁ 🧪 Testing on different Jellyfin setups

Suggestions, remarks and compatibility feedback are welcome.

</div>
