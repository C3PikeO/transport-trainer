# Notes for Claude

- Owner: Mitchell. Study app for the Transport Manager CPC. Keep answers condensed. Light, clean style.
- Edit the source in `src/`, then run `python3 src/build.py`. It rebuilds `index.html` (a single file). Never edit `index.html` by hand.
- Deploy = commit + push to `main` (GitHub C3PikeO/transport-trainer). GitHub Pages serves it. No accounts, no Supabase, no paid hosting.
- Lessons: `src/lessons.js` + `src/lessons2.js` (`LES`). Paragraphs support `**bold**`. Lesson summaries: `src/summary.js` (`SUM`); unit summary sheets: `learnSheet()`.
- Explainer videos: `src/video.js` (`VID`). Each scene has a visual spec `v` and narration `n`. Currently voiced by the phone's built-in speech.
  Next step: pre-render each scene's narration with Kokoro TTS (British voice, e.g. bm_george or bf_emma), save small MP3s (e.g. `audio/<topic>/<n>.mp3`) and have the player use them, falling back to device speech. Then write explainers for every topic (36).
- Facts are UK rules as of Dec 2026. Verify anything new against GOV.UK/DVSA before adding.
- Check layout at 390x844 in headless Chrome before pushing.
