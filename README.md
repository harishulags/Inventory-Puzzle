# Inventory Puzzle (Adventure G0641)

Single-screen 2D HTML5 Canvas & JavaScript adventure-puzzle game built around one core mechanic: **use collected objects in unexpected environmental contexts**.

## How to Play
1. Open [index.html](index.html) directly in any modern web browser (no build step or external assets required).
2. Move with **WASD / Arrow Keys**, or **click anywhere** on the canvas to walk.
3. Items auto-collect on contact and appear in the **Inventory** dock. Select items with **1–4**, **Q/Tab**, or by clicking a slot.
4. Walk near a puzzle spot and press **E / Space** (or click the spot directly) to use the equipped object.
5. Solve every unexpected-use puzzle to unlock the green **EXIT** gate, then walk through it!
6. Press **H** (or click **Hint**) for a clue, and **R** (or click **Restart**) to restart the current level.

## Levels
- **Level 1 — Sunlit Courtyard (Training, No Time Limit)**
  - Rubber Duck → Seal the **Leaky Steam Pipe**
  - Frying Pan → Reflect sunlight into the **SOLAR** lock crystal
  - Giant Feather → Tickle the **Sleepy Gargoyle** off the gate switch
- **Level 2 — Clockwork Vault (Escalation, 90s Timer + Moving Blockers)**
  - Dodge two patrolling clockwork drones and a sweeping center barrier (`-5s` & `-1` stability on contact).
  - Banana Peel → Slide the **Stuck Vault Crate** onto its switch
  - Party Balloon → Float into the **Updraft Alarm Vent** to block the laser
  - Silver Spoon → Pry loose the **Jammed Gear Box**
  - Ice Cube → Cool down the **Overheat Lock Pad**

## Project Structure
- `index.html` — Single-screen layout, HUD bar, overlays, and inventory dock
- `styles.css` — Theme styling, responsive layout, and HUD animations
- `src/audio.js` — Synthesized Web Audio sound effects with mute toggle
- `src/sprites.js` — Procedural 2D Canvas sprites for items, explorer, props, blockers, and backgrounds
- `src/levels.js` — Level 1 and Level 2 layout, items, puzzles, hints, and moving blocker definitions
- `src/game.js` — Main loop, sprite collision, inventory logic, scoring/timer HUD, and win/lose states
- git add .
git commit -m "Initial commit - Create Inventory Puzzle 2D game project"
git push

git add .
git commit -m "Add basic game scene and project structure"
git push

git add .
git commit -m "Create player character and movement controls"
git push

git add .
git commit -m "Implement player movement and collision detection"
git push

git add .
git commit -m "Design game environment and background"
git push

git add .
git commit -m "Implement item pickup and drop functionality"

git add .
git commit -m "Document future enhancements and project scope"

git add .
git commit -m "Add inventory system interface"
git push

git add .
git commit -m "Implement item collection functionality"
git push

git add .
git commit -m "Create inventory slots and item storage"
git push

git add .
git commit -m "Add item pickup and drop mechanics"
git push

git add .
git commit -m "Implement drag and drop functionality"
git push

git add .
git commit -m "Add puzzle objects and interactive elements"
git push

git add .
git commit -m "Implement item-based puzzle solving logic"
git push

git add .
git commit -m "Add item selection and usage functionality"
git push

git add .
git commit -m "Design game UI and navigation buttons"
git push

git add .
git commit -m "Add game instructions and player guidance"
git push

git add .
git commit -m "Add developer details - 
Dharshini T,
MSc Data Science"

git add .
git commit -m "Add thank you page and acknowledge contributors"




