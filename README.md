# Punjabi Everyday — version 1.0

Mobile-first static Progressive Web App. 97 original recall cards, eight grammar/vocabulary modules, five guided conversations (25 turns), review scheduling, self-rating, optional Punjabi TTS and temporary microphone recording, local progress, export/import, and real-world milestones. No paid API or build step.

## Publish on GitHub Pages
1. Create a public repository named `punjabi-everyday` on GitHub (free account is enough).
2. Extract this ZIP. Upload the **contents** of the folder, so `index.html`, `manifest.webmanifest`, `sw.js`, and icons are at the root of the repository. Commit to `main`.
3. Open Settings > Pages > Build and deployment. Select Deploy from a branch, `main`, `/ (root)`, then Save.
4. Once Pages shows the published URL, open it in Chrome on Android. Open the Chrome menu > Add to home screen / Install app (the wording varies). The first visit needs internet.
5. After loading successfully, open it in airplane mode to verify the offline cache on your device.

## Run locally
Open `index.html` for a basic preview, or serve the folder with `python -m http.server 8000` and visit `http://localhost:8000`. Install/offline and microphone access generally require HTTPS or localhost. Browser-based audio depends on a supported Punjabi voice; it is not bundled. The microphone records locally and does not transcribe or automatically assess pronunciation. The model answers are examples, not the only accepted forms. Review ratings are self-assessed. Conversations are scripted, not live AI.

## Privacy
GitHub Free Pages uses a public repository. Do not put personal names, secrets, API keys, or progress exports into it. The app has no analytics or backend. Progress lives in localStorage in the current browser/origin and does not sync; export it regularly. Device speech synthesis may be handled by the operating system or browser service. Temporary microphone recordings are not sent by the app.

## Development
All curriculum and logic are in `index.html` for easy maintenance. Add modules, cards, and scenarios using unique IDs. Preserve existing card IDs when updating content so saved progress remains valid. Bump the cache version in `sw.js` when publishing changes. To add genuinely adaptive live conversation, use a separate secure backend (never expose API keys in static JavaScript). Native-speaker review and high-quality recorded audio are recommended for later versions.
