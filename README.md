# Private Note Summarizer 🛡️

A privacy-focused Chrome Extension that uses the built-in **Gemini Nano** model to summarize text directly on your device. Zero data leaves your computer.

## 🚀 Prerequisites

To use this extension, you must be using **Google Chrome Canary** (or Dev channel) version 127 or higher.

You must enable the following flags in `chrome://flags`:
1.  **Prompt API for Gemini Nano**: `Enabled`
2.  **Enables optimization guide on device**: `Enabled BypassPerfRequirement`

After enabling these flags, restart Chrome.

## 📦 Installation

1.  Open Chrome and go to `chrome://extensions`.
2.  Enable **Developer mode** in the top right corner.
3.  Click **Load unpacked**.
4.  Select this folder (`c:\GitHub\chrome-extension-ai`).
5.  The extension icon should appear in your toolbar!

## 🎮 How to Use

1.  Click the extension icon.
2.  Wait for the "AI Ready" badge (it might take a moment to download the model the first time).
3.  Paste any text into the box.
4.  Click **Summarize**.

## 🛠️ Troubleshooting

-   **"Model not available"**: Make sure you have the correct flags enabled and are using Chrome Canary.
-   **"Downloading Model..."**: Chrome is downloading the Gemini Nano model in the background. This can take a few minutes. Check `chrome://components` and look for "Optimization Guide On Device Model" to see the status.
