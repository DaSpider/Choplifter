# Choplifter
Web ports of the classic Apple II game

The original file was generated in the Gemini App for Android (free) with a single prompt, provided with the original Apple II dsk file.

Additional prompts fixed small bugs, inconsistencies, improved controls and visuals. 

Creation link: https://share.gemini.google/EvM8itq9oFqW

Play live: https://daspider.github.io/Choplifter/

## Rescue Flight (Revamped edition)

Open index.html or open the Revamped HTML directly. Keep the audio folder beside the game. A local copy runs offline. The Remake edition retains its original rules and controls.

- Press Space or Enter to start. Press again to skip the pilot sequence.
- Fly with the arrows. Tap the opposite direction to reverse or hold it to turn. A cycles the aim through the front position. Hold Space or S to fire.
- Fly east past the fuel depot and lighthouse to explore the coast. The blue radar strip marks open water. Descend to hover above the waves, then climb above the cliff before returning west. The wreck is scenery. Repairs and unloading are available only at the fenced base.
- Fly west to open four compounds and rescue eight people from each. Hover low and steady to lower the ladder for one passenger at a time. Land to board a group.
- The first enemy projectile damages the helicopter. A second destroys it. Stay landed at the base for two seconds to repair. Mines and hard crashes still destroy the aircraft. A direct fighter collision sends it spinning down. The pilot parachutes out and the aircraft explodes on impact, costing one helicopter and any passengers aboard.
- Fly right to the fenced base and land past the gate to unload. Shooting either marked fuel tank ends the mission.
- H tests the siren at base. M toggles audio, P pauses and MUSIC enables the optional score. Open Sound Lab to audition the effects separately.

Radio calls are limited to takeoff clearance, a full cabin and incoming fighters. The first storm rolls in about 48 seconds into flight. Thunder follows each lightning strike after a short delay. The browser's reduced motion setting disables lightning flashes.

As night falls, the helicopter searchlight illuminates the rescue area. Look for navigation lights and sweeping beams at the base.

### Local checks

Use Node.js 20 or newer. Browser checks need Playwright and its Chromium build.

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node audio/test.cjs
node audio/browser.cjs
node controls.test.cjs
node terrain.test.cjs
```
