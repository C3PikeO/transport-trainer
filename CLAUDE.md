# Notes for Claude

- Owner: Mitchell. Study app for the Transport Manager CPC. Keep answers condensed. Light, clean style.
- Edit the source in `src/`, then run `python3 src/build.py`. It rebuilds `index.html` (a single file). Never edit `index.html` by hand.
- Deploy = commit + push to `main` (GitHub C3PikeO/transport-trainer). GitHub Pages serves it. No accounts, no Supabase, no paid hosting.
- Lessons: `src/lessons.js` + `src/lessons2.js` (`LES`). Paragraphs support `**bold**`. Lesson summaries: `src/summary.js` (`SUM`); unit summary sheets: `learnSheet()`.
- Explainer videos: `src/video.js` (`VID`). Each scene: `t` template, `h` heading, `b` narration (one sentence per beat); every visual element carries the beat index it appears on, so visuals never run ahead of the voice. The stage auto-zooms to fit small screens. Templates: title, weigh/tow (drawn lorries via vVeh), age, cpc, stack, hours, track, list, quiz (pauses for an answer; feedback narration `f`), end, stats, vs, icons, day, week, calc, hbars, bridge, flow (+ vdata2 ones).
  Voice: pre-rendered Kokoro TTS (voice bf_emma, British female; Mitchell chose Emma over Daniel) in `audio/<topic>/<scene>.mp3`; sentence timings in `src/vaudio.js` (`VAUD`, generated). Falls back to phone speech if no audio.
  To (re)voice: `pip install kokoro-onnx soundfile`; download kokoro-v1.0.onnx + voices-v1.0.bin (github thewh1teagle/kokoro-onnx releases, model-files-v1.0) into tools/tts/ (don't commit them);
  `node tools/tts/exp.js` (writes narr.json), then `python3 tools/tts/gen.py <topic...>` (speed 0.9, 0.6 s between sentences; also renders quiz feedback as `<n>f.mp3`), then `python3 src/build.py`.
  Unit 2 data + extra templates (bands, steps, speed, axle, plates, classes) live in `src/vdata2.js`.
  Done so far: Unit 1 (lic drv hours breaks weekly wt gb tacho) and Unit 2 (olic mgr road wts reg dg enf spec ins). Next: Unit 3 (intl cost carr border env data). Checks: python3 tools/tts/check.py (sync), screenshots at 390x844 and 375x667. Vary the correct quiz option position.
- Game: Transport Boss in `src/game.js` (route #practise/boss; promo cards on Today and Practise). 12-week haulage sim: jobs board (hidden rule checks in gIssues), inbox dilemmas (GD, real rules, verdict g/o/b), TM desk = hands-on task screens in `src/game2.js` (defect report triage, tacho chart analysis with real infringement logic incl. 15+30 split, driver card/VU downloads with no-card driving report, DVLA licence record + D4 renewal, Driver CPC record, PMI sheet review vs 50/25/16% brakes, 1 mm tread, 10-year steer tyres, annual test booking). Missed problems go into G.hid and DVSA can find them at roadside stops. Grow (lease/hire/ADR/intl/variation). Save in localStorage tt_boss. Balance sim: /tmp style node harness (good bot ~40-60k score; grade cut-offs GGR).
- Facts are UK rules as of Dec 2026. Verify anything new against GOV.UK/DVSA before adding.
- Check layout at 390x844 in headless Chrome before pushing.
