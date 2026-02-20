# Night Visit: Golden Tower

Night Visit: Golden Tower is a 3-minute mobile-friendly web game where you guard a timid boy through a dark, twisting mountain road, survive sudden graves and wild-cat shrieks, and sprint to the glowing summit.

## Core Features
- Single-road, high-pressure run designed for ~3 minutes per session.
- One main resource: `Courage`.
- Event-driven fear attacks: graves and wild cats with hit feedback.
- Skill counterplay:
  - `Cover Eyes` counters graves.
  - `Soothe` counters wild cats.
- Online leaderboard is enabled by default.
- Built-in looped BGM with on/off toggle and volume slider.
- English-first UI with manual Chinese/English switch.

## Controls
Touch controls:
- Hold `Left` / `Right` to dodge and reduce damage.
- Hold `Boost` to gain speed and push progress.
- Tap `Cover Eyes` for grave events.
- Tap `Soothe` for wild-cat events.

Keyboard fallback:
- `A` / `Left Arrow`: Move left
- `D` / `Right Arrow`: Move right
- `W` / `Shift`: Boost
- `E`: Cover Eyes
- `F`: Soothe

## Win / Fail Rules
- Win: reach the Golden Tower summit.
- Fail: courage drops to zero and collapse continues.
- Ranking metric: best summit time (lower is better).

## Leaderboard Note
The game remains playable even if leaderboard connectivity is unstable in some regions.  
If the API is reachable, run results are uploaded automatically after finishing.

## Play
- Local: open `index.html` in a browser.
- Public (GitHub Pages): `https://<github-username>.github.io/night-tower-web/`

## Deploy to GitHub Pages
1. Create a new public repository: `night-tower-web`.
2. Push this web-only project as the repository root.
3. Open `Settings` -> `Pages`.
4. Under **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
5. Wait for deployment and open:
   - `https://<github-username>.github.io/night-tower-web/`

## Install to Home Screen
- iOS Safari: Share -> `Add to Home Screen`
- Android Chrome: Menu -> `Install app` or `Add to Home screen`

## More Details
See `GAME_GUIDE.md` for full gameplay and troubleshooting.
