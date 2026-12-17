# Beat the Clock — isolated receiver only

Run `node app/scripts/build-audio-test.mjs` and `node app/scripts/check-audio-test.mjs` from the repository root after installing locked dependencies. Only the audio modules are compiled. The build checks the known stable Stage 3 files against SHA-256 pins before changing any audio call sites. It writes `app/dist-cast-diagnostic/audio-test/`, never the live receiver.

## Physical test (not automated)

1. Host **only** the `audio-test/` folder at a new HTTPS path on the permitted Pages origin, e.g. `https://alfredrandle6-dotcom.github.io/fgn-cast-diagnostic/audio-test/index.html`. Keep its relative `assets/` directory. Do not replace any existing Pages files. The path must be accessible to the TV without login. Opening the HTML in a browser is not a Cast test.
2. In the Cast console, record the previous receiver URL for the **diagnostic registration 29CA6EED**. Use only that registration's receiver URL for the isolated path; leave both IDs and the production registration untouched. Verify the diagnostic device is registered if required. Start a fresh session after the URL change propagates.
3. In Android Chrome, using the same browser and origin as the signed-in host, open `https://playfgn.com/cast-diagnostic-production.html?appId=29CA6EED`. Check that the page shows **29CA6EED** before connecting. Choose the test room and TV. Verify the lobby QR code opens the correct room, then join two players.
4. Enable both host audio controls. Leave the wheel silent; play out the full first timer including the last five seconds and the result. Run at least ten rounds, including pause/resume, an early pass, a 60-second round, and a return to the lobby. Check for clean music and cues, a working next round, and continuous TV updates without re-pairing. Note the first affected second, phase, and whether the board still updates if anything fails.
5. End the test session and restore the prior diagnostic receiver URL. Do not promote this build without a physical pass.
