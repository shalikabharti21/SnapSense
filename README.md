<p align="center">
  <a href="https://github.com/shalikabharti21/SnapSense/releases/latest">
    <img src="assets/icon.png" alt="SnapSense" width="140" height="140" />
  </a>
</p>

<h1 align="center">SnapSense</h1>

<p align="center">
  <strong>Tray screenshot tool with instant Groq AI analysis, text OCR extraction, and Google Lens integration — built with Electron.</strong>
</p>

<p align="center">
  <a href="https://github.com/shalikabharti21/SnapSense/releases/latest">
    <img src="https://img.shields.io/github/v/release/shalikabharti21/SnapSense?color=blue&style=flat-square" alt="Latest Release" />
  </a>
  <a href="https://github.com/shalikabharti21/SnapSense/blob/main/package.json">
    <img src="https://img.shields.io/badge/Electron-33.2.0-47848F?style=flat-square&logo=electron" alt="Electron Version" />
  </a>
  <a href="https://groq.com">
    <img src="https://img.shields.io/badge/AI-Groq%20Vision-f55036?style=flat-square" alt="Groq AI Powered" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/shalikabharti21/SnapSense/releases/latest">Download latest release</a>
  &nbsp;·&nbsp;
  <a href="#quick-start-development">Quick Start</a>
  &nbsp;·&nbsp;
  <a href="#building-installers">Build Installer</a>
</p>

---

## ⚡ Features

- 📸 **Global Desktop Snipping** — Press `Win + Alt + S` anytime to freeze your desktop and snip any on-screen region.
- 🧠 **Groq AI Vision & Chat** — Analyze snippets with Groq's high-speed AI for explanations, bug fixes, translation, or custom prompts.
- 📝 **OCR Text Extraction** — Instantly extract raw text from screenshots directly to your clipboard.
- 🔍 **Google Lens Integration** — Seamless visual search routing for quick identification.
- 💻 **System Tray Workflow** — Runs quietly in the background on Windows with minimal system footprint.

---

## 📋 Requirements

- **Windows 10 / 11** (x64) for running executable builds.
- **Node.js 18+** for local development and build scripts.
- A **Groq API key** ([Groq Console](https://console.groq.com/)) for live AI responses (not required in **Test** mode).

---

## 🚀 Quick Start (Development)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shalikabharti21/SnapSense.git
   cd SnapSense
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file in the root directory:
   ```env
   GROQ_KEY=your_groq_api_key_here
   ```

4. **Run the App in Dev Mode:**
   ```bash
   npm run dev
   ```

The app will start in the Windows system tray. Press **`Win + Alt + S`** or click the tray icon to capture a region!

---

## 🔑 Groq Key Configuration: Local vs Package Builds

Release installers can **embed** a Groq key so end users don't need to configure API keys. This is handled by `scripts/bake-key-for-dist.js` prior to any packaging.

### Local Development & Testing

Key lookup sequence:
1. `GROQ_KEY` environment variable.
2. `.env` file in root (`GROQ_KEY`, `GROQ_API_KEY`, or `Grog_API`).

Command-line local build without `.env`:
```powershell
$env:GROQ_KEY="gsk_your_key_here"; npm run dist:win:local
```

> ⚠️ *.env is included in `.gitignore` — do not push API keys to GitHub.*

### GitHub Actions CI/CD Releases

Automated builds trigger on **tag pushes** via `.github/workflows/release.yml`.

To enable CI builds on your repo:
1. Navigate to your GitHub repository **Settings** → **Secrets and variables** → **Actions**.
2. Click **New repository secret**.
3. Set **Name:** `GROQ_KEY` and **Value:** your Groq API key.
4. Push a tag (e.g. `v0.1.3`):
   ```bash
   git tag v0.1.3
   git push origin v0.1.3
   ```

---

## 📦 Building Installers

| Command | Target Output (under `dist/`) |
|---------|--------------------------------|
| `npm run dist:win` | Windows NSIS Setup Installer (`SnapSense-Setup-<version>.exe`) |
| `npm run dist:win:local` | Windows Installer (skips uploading to GitHub releases) |
| `npm run pack` | Unpacked executable folder for fast local testing |

---

## 📁 Project Architecture

| Path | Description |
|------|-------------|
| `src/main.js` | Main process: Tray management, global shortcuts, IPC window control |
| `src/panel/` | Interactive response overlay (AI output, OCR, Lens actions) |
| `src/capture/` | Full-screen transparent overlay for snippet selection |
| `scripts/bake-key-for-dist.js` | Injects encrypted/baked Groq key for standalone distribution |
| `scripts/prune-release-artifacts.js` | Cleans up non-essential build outputs before release tagging |
| `frontend/` | Marketing landing page built with React + Vite |

---

## 📄 License

Copyright © SnapSense. All rights reserved.

