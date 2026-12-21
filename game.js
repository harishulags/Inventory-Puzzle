/* Core game loop, sprite collision, inventory puzzle logic, and HUD state tracking */
(function () {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  // HUD DOM refs
  const elLevelName = document.getElementById("hud-level-name");
  const elPuzzles = document.getElementById("hud-puzzles");
  const elScore = document.getElementById("hud-score");
  const elTimerCard = document.getElementById("hud-timer-card");
  const elTimerLabel = document.getElementById("hud-timer-label");
  const elTimer = document.getElementById("hud-timer");
  const elHpCard = document.getElementById("hud-hp-card");
  const elHp = document.getElementById("hud-hp");
  const elInventory = document.getElementById("inventory-slots");
  const elStatusMsg = document.getElementById("status-message");
  const elStatusTag = document.getElementById("status-tag");

  const overlayStart = document.getElementById("overlay-start");
  const overlayResult = document.getElementById("overlay-result");
  const elResultBadge = document.getElementById("result-badge");
  const elResultTitle = document.getElementById("result-title");
  const elResultDesc = document.getElementById("result-desc");
  const elResultScore = document.getElementById("result-score");
  const elResultTime = document.getElementById("result-time");
  const elResultUses = document.getElementById("result-uses");
  const btnResultPrimary = document.getElementById("btn-result-primary");
  const btnResultSecondary = document.getElementById("btn-result-secondary");

  const btnHint = document.getElementById("btn-hint");
  const btnMute = document.getElementById("btn-mute");
  const btnRestart = document.getElementById("btn-restart");
  const btnPickL1 = document.getElementById("btn-pick-l1");
  const btnPickL2 = document.getElementById("btn-pick-l2");

  // Input state
  const keys = Object.create(null);

  // Game state
  let mode = "title"; // "title" | "playing" | "level_win" | "game_win" | "lose"
  let levelIndex = 0;
  let level = null;
  let player = null;
  let inventory = []; // [{ id, name, used }]
  let selectedSlot = -1;
  let score = 0;
  let totalUses = 0;
  let levelScoreBase = 0;
  let elapsed = 0;
  let timeRemaining = null;
  let lastWholeSec = -1;
  let hitsLeft = 3;
  let gateOpen = false;
  let hintedHotspotId = null;
  let hintTimer = 0;
  let screenShake = 0;
  let walkTarget = null; // { x, y, interactId? }
  let particles = [];
  let popups = [];
  let globalTime = 0;
  let lastFrame = 0;

  function drawPillPath(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const rad = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function setStatus(text, tone = "", tag = "Objective") {
    elStatusTag.textContent = tag;
    elStatusMsg.textContent = text;
    elStatusMsg.className = "status-message" + (tone ? " " + tone : "");
  }

  function addPopup(x, y, text, color = "#fff6b8", life = 1.25) {
    popups.push({ x, y, text, color, life, maxLife: life, vy: -34 });
  }

  function burstParticles(x, y, color, count = 16, speed = 115) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.75) * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        size: 3 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85
      });
    }
  }

  function loadLevel(idx, keepCumulativeScore = false) {
    levelIndex = idx;
    level = window.GameLevels.getLevel(idx);
    if (!keepCumulativeScore) {
      score = 0;
      totalUses = 0;
    }
    levelScoreBase = score;

    player = {
      x: level.spawn.x,
      y: level.spawn.y,
      vx: 0,
      vy: 0,
      radius: 16,
      speed: level.isTraining ? 215 : 235,
      facingX: 0,
      facingY: -1,
      invuln: 0
    };

    inventory = [];
    selectedSlot = -1;
    elapsed = 0;
    timeRemaining = level.timeLimit;
    lastWholeSec = level.timeLimit !== null ? Math.ceil(level.timeLimit) : -1;
    hitsLeft = level.maxHits;
    gateOpen = false;
    hintedHotspotId = null;
    hintTimer = 0;
    screenShake = 0;
    walkTarget = null;
    particles = [];
    popups = [];

    // Initialize moving blockers positions
    level.blockers.forEach((b) => {
      b.t = b.phase || 0;
      b.dir = 1;
      b.x = b.ax + (b.bx - b.ax) * b.t;
      b.y = b.ay + (b.by - b.ay) * b.t;
      b.len = Math.max(1, Math.hypot(b.bx - b.ax, b.by - b.ay));
    });

    btnPickL1.classList.toggle("active", idx === 0);
    btnPickL2.classList.toggle("active", idx === 1);

    setStatus(level.introMessage, "", level.isTraining ? "Training" : "Vault Alert");
    renderInventoryHUD();
    updateHUD();
  }

  function startGame(idx) {
    window.GameAudio.unlock();
    overlayStart.classList.remove("visible");
    overlayResult.classList.remove("visible");
    loadLevel(idx, false);
    mode = "playing";
  }

  function restartLevel() {
    window.GameAudio.unlock();
    overlayResult.classList.remove("visible");
    score = levelScoreBase;
    loadLevel(levelIndex, true);
    mode = "playing";
  }

  function nextLevel() {
    window.GameAudio.unlock();
    overlayResult.classList.remove("visible");
    if (levelIndex + 1 < window.GameLevels.count) {
      loadLevel(levelIndex + 1, true);
      mode = "playing";
    } else {
      startGame(0);
    }
  }

  function getSelectedItem() {
    if (selectedSlot < 0 || selectedSlot >= inventory.length) return null;
    const item = inventory[selectedSlot];
    return item && !item.used ? item : null;
  }

  function selectSlot(idx) {
    if (idx < 0 || idx >= inventory.length) return;
    if (inventory[idx].used) return;
    selectedSlot = idx;
    window.GameAudio.select();
    renderInventoryHUD();
    setStatus(`Selected: ${inventory[idx].name}. Walk near a puzzle spot and press E / click!`, "", "Equipped");
  }

  function autoSelectNextUnused() {
    const idx = inventory.findIndex((i) => !i.used);
    selectedSlot = idx;
  }

  function renderInventoryHUD() {
    elInventory.innerHTML = "";
    const maxSlots = 4;
    for (let i = 0; i < maxSlots; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "inv-slot";
      const keySpan = document.createElement("span");
      keySpan.className = "inv-key";
      keySpan.textContent = String(i + 1);
      btn.appendChild(keySpan);

      const item = inventory[i];
      if (item) {
        btn.classList.add("filled");
        if (item.used) btn.classList.add("used");
        if (i === selectedSlot && !item.used) btn.classList.add("selected");

        const iconCanvas = document.createElement("canvas");
        iconCanvas.width = 40;
        iconCanvas.height = 40;
        window.GameSprites.renderItemToCanvas(iconCanvas, item.id);
        btn.appendChild(iconCanvas);

        const nameSpan = document.createElement("span");
        nameSpan.className = "inv-name";
        nameSpan.textContent = item.name;
        btn.appendChild(nameSpan);

        if (item.used) {
          const usedBadge = document.createElement("span");
          usedBadge.className = "inv-used-badge";
          usedBadge.textContent = "✓";
          btn.appendChild(usedBadge);
        }

        btn.addEventListener("click", () => {
          window.GameAudio.unlock();
          if (mode === "playing") selectSlot(i);
        });
        btn.title = item.used ? `${item.name} (used)` : `Equip ${item.name} (${i + 1})`;
      } else {
        const emptyLabel = document.createElement("span");
        emptyLabel.className = "inv-name";
        emptyLabel.style.opacity = "0.4";
        emptyLabel.textContent = i < level.items.length ? "Empty" : "—";
        btn.appendChild(emptyLabel);
        btn.disabled = true;
      }

      elInventory.appendChild(btn);
    }
  }

  function updateHUD() {
    if (!level) return;
    const solvedCount = level.hotspots.filter((h) => h.solved).length;
    const totalCount = level.hotspots.length;
    elLevelName.textContent = level.name;
    elPuzzles.textContent = `${solvedCount} / ${totalCount}`;
    elScore.textContent = String(score);

    if (level.isTraining) {
      elTimerLabel.textContent = "Training · No Limit";
      elTimer.textContent = formatTime(elapsed);
      elTimerCard.classList.add("training");
      elTimerCard.classList.remove("urgent");
      elHpCard.classList.add("hidden");
    } else {
      elTimerLabel.textContent = "Time Left";
      elTimer.textContent = formatTime(timeRemaining);
      elTimerCard.classList.remove("training");
      elTimerCard.classList.toggle("urgent", timeRemaining <= 20);
      elHpCard.classList.remove("hidden");
      elHp.textContent = "♥".repeat(Math.max(0, hitsLeft)) + "♡".repeat(Math.max(0, level.maxHits - hitsLeft));
    }
  }

  function pickUpItem(item) {
    if (item.collected) return;
    item.collected = true;
    inventory.push({ id: item.id, name: item.name, used: false });
    if (selectedSlot === -1 || (inventory[selectedSlot] && inventory[selectedSlot].used)) {
      selectedSlot = inventory.length - 1;
    }
    score += 50;
    window.GameAudio.pickup();
    burstParticles(item.x, item.y, "#ffe066", 14, 100);
    addPopup(item.x, item.y - 18, "+50 " + item.name, "#ffe88a", 1.15);
    setStatus(item.pickupMsg, "", "Collected");
    renderInventoryHUD();
    updateHUD();
  }

  function getNearestHotspot(maxDist = 74) {
    let best = null;
    let bestD = maxDist;
    for (const h of level.hotspots) {
      if (h.solved) continue;
      const d = Math.hypot(player.x - h.x, player.y - h.y);
      if (d <= h.radius + 36 && d < bestD) {
        best = h;
        bestD = d;
      }
    }
    return best;
  }

  function tryInteractWithHotspot(h) {
    if (!h || h.solved) return false;
    const equipped = getSelectedItem();

    if (!equipped) {
      setStatus(h.inspectMsg, "hint", h.label);
      addPopup(h.x, h.y - 26, "Need an item!", "#ffe08a", 1.0);
      return false;
    }

    if (equipped.id === h.accepts) {
      h.solved = true;
      equipped.used = true;
      score += h.score;
      totalUses += 1;
      hintedHotspotId = null;
      autoSelectNextUnused();

      if (h.id === "steam_vent") {
        window.GameAudio.quack();
        setTimeout(() => window.GameAudio.solve(), 140);
      } else {
        window.GameAudio.solve();
      }

      burstParticles(h.x, h.y - 10, "#6ef0a4", 24, 150);
      burstParticles(h.x, h.y - 10, "#ffe47a", 14, 120);
      addPopup(h.x, h.y - 38, `+${h.score} CLEVER!`, "#9af0ab", 1.45);
      setStatus(h.solvedMsg, "good", "Unexpected Match!");
      screenShake = 6;

      // Check if all puzzles solved -> unlock Exit Gate!
      const allSolved = level.hotspots.every((hs) => hs.solved);
      if (allSolved && !gateOpen) {
        gateOpen = true;
        window.GameAudio.gateOpen();
        burstParticles(level.gate.x, level.gate.y, "#74f7ad", 32, 165);
        addPopup(level.gate.x, level.gate.y + 34, "GATE UNLOCKED!", "#a6ffc9", 1.9);
        setStatus("All unexpected puzzles solved! Head up into the open EXIT gate!", "good", "Gate Open");
      }

      renderInventoryHUD();
      updateHUD();
      return true;
    }

    // Playful wrong-context feedback
    window.GameAudio.wrong();
    const funnyMsg =
      (h.wrongMsg && h.wrongMsg[equipped.id]) ||
      `The ${equipped.name} didn't quite click here. Think more unexpectedly!`;
    setStatus(funnyMsg, "warn", "Wrong Context");
    addPopup(h.x, h.y - 28, "Not quite!", "#ffb2a6", 1.0);
    screenShake = 3;
    return false;
  }

  function showHint() {
    if (mode !== "playing" || !level) return;
    window.GameAudio.unlock();
    const unsolved = level.hotspots.find((h) => !h.solved);
    if (!unsolved) {
      setStatus("Every puzzle is done — walk straight into the green EXIT gate!", "good", "Hint");
      return;
    }
    const hasNeededItem = inventory.some((i) => i.id === unsolved.accepts && !i.used);
    hintedHotspotId = unsolved.id;
    hintTimer = 5;
    window.GameAudio.hint();
    if (hasNeededItem) {
      setStatus(`Hint: ${unsolved.hint}`, "hint", "Hint");
      const slotIdx = inventory.findIndex((i) => i.id === unsolved.accepts && !i.used);
      if (slotIdx !== -1) {
        selectedSlot = slotIdx;
        renderInventoryHUD();
      }
    } else {
      const worldItem = level.items.find((i) => i.id === unsolved.accepts && !i.collected);
      if (worldItem) {
        setStatus(`Hint: First pick up the ${worldItem.name}, then inspect the ${unsolved.label}!`, "hint", "Hint");
      }
    }
  }

  function showResultOverlay(kind, title, desc, primaryLabel, secondaryLabel) {
    elResultBadge.className = "overlay-pill " + (kind === "lose" ? "lose" : "win");
    elResultBadge.textContent =
      kind === "lose" ? "RUN FAILED" : kind === "game_win" ? "ALL LEVELS CLEAR" : "LEVEL CLEAR";
    elResultTitle.textContent = title;
    elResultDesc.textContent = desc;
    elResultScore.textContent = String(score);
    elResultTime.textContent = level.isTraining ? formatTime(elapsed) : formatTime(Math.max(0, timeRemaining));
    elResultUses.textContent = String(totalUses);
    btnResultPrimary.textContent = primaryLabel;
    btnResultSecondary.textContent = secondaryLabel;
    overlayResult.classList.add("visible");
  }

  function triggerLevelWin() {
    if (mode !== "playing") return;
    let bonus = 0;
    if (!level.isTraining) {
      bonus += Math.round(timeRemaining * 10);
      if (hitsLeft === level.maxHits) bonus += 200;
    } else {
      bonus += 150;
    }
    score += bonus;
    updateHUD();
    window.GameAudio.win();

    if (levelIndex + 1 < window.GameLevels.count) {
      mode = "level_win";
      showResultOverlay(
        "level_win",
        "Courtyard Cleared!",
        `Awesome lateral thinking! Training bonus +${bonus}. Ready for Level 2 with moving blockers and a 90s clock?`,
        "Play Level 2",
        "Replay Level 1"
      );
    } else {
      mode = "game_win";
      const flawless = hitsLeft === level.maxHits ? " Flawless run!" : "";
      showResultOverlay(
        "game_win",
        "Master Inventor!",
        `You beat both levels of Inventory Puzzle! Vault bonus +${bonus}.${flawless}`,
        "Play Again",
        "Retry Level 2"
      );
    }
  }

  function triggerLose(reason) {
    if (mode !== "playing") return;
    mode = "lose";
    window.GameAudio.lose();
    showResultOverlay(
      "lose",
      reason === "timeout" ? "Time Expired!" : "Vault Lockout!",
      reason === "timeout"
        ? "The clockwork vault sealed before you escaped. Try grabbing the nearby items in a tighter loop!"
        : "Too many bumps from the moving blockers! Watch the dashed patrol rails and dash between them.",
      "Restart Level 2",
      "Back to Level 1"
    );
  }

  function resolveCircleRect(px, py, pr, rect) {
    const closestX = Math.max(rect.x, Math.min(px, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(py, rect.y + rect.h));
    const dx = px - closestX;
    const dy = py - closestY;
    const distSq = dx * dx + dy * dy;
    if (distSq < pr * pr) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.001) {
        const push = pr - dist;
        return { x: px + (dx / dist) * push, y: py + (dy / dist) * push };
      }
      return { x: px, y: py - pr };
    }
    return { x: px, y: py };
  }

  function update(dt) {
    globalTime += dt;
    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 20);
    if (hintTimer > 0) {
      hintTimer -= dt;
      if (hintTimer <= 0) hintedHotspotId = null;
    }

    // Update particles & popups even during overlays for polish
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.life -= dt;
      pop.y += pop.vy * dt;
      pop.vy *= 0.96;
      if (pop.life <= 0) popups.splice(i, 1);
    }

    if (mode !== "playing" || !level) return;

    // Timer update
    elapsed += dt;
    if (!level.isTraining) {
      timeRemaining -= dt;
      const whole = Math.ceil(timeRemaining);
      if (whole !== lastWholeSec && whole <= 10 && whole > 0) {
        window.GameAudio.tick();
      }
      lastWholeSec = whole;
      if (timeRemaining <= 0) {
        timeRemaining = 0;
        updateHUD();
        triggerLose("timeout");
        return;
      }
    }

    // Player movement (Keyboard overrides click-to-walk target)
    let ix = 0;
    let iy = 0;
    if (keys["ArrowLeft"] || keys["KeyA"]) ix -= 1;
    if (keys["ArrowRight"] || keys["KeyD"]) ix += 1;
    if (keys["ArrowUp"] || keys["KeyW"]) iy -= 1;
    if (keys["ArrowDown"] || keys["KeyS"]) iy += 1;

    if (ix !== 0 || iy !== 0) {
      walkTarget = null;
      const mag = Math.hypot(ix, iy);
      player.vx = (ix / mag) * player.speed;
      player.vy = (iy / mag) * player.speed;
      player.facingX = ix / mag;
      player.facingY = iy / mag;
    } else if (walkTarget) {
      const dx = walkTarget.x - player.x;
      const dy = walkTarget.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 8) {
        player.vx = 0;
        player.vy = 0;
        const targetInteract = walkTarget.interactId;
        walkTarget = null;
        if (targetInteract) {
          const hs = level.hotspots.find((h) => h.id === targetInteract);
          if (hs) tryInteractWithHotspot(hs);
        }
      } else {
        player.vx = (dx / dist) * player.speed;
        player.vy = (dy / dist) * player.speed;
        player.facingX = dx / dist;
        player.facingY = dy / dist;
        if (walkTarget.interactId) {
          const hs = level.hotspots.find((h) => h.id === walkTarget.interactId);
          if (hs && Math.hypot(player.x - hs.x, player.y - hs.y) <= hs.radius + 28) {
            walkTarget = null;
            player.vx = 0;
            player.vy = 0;
            tryInteractWithHotspot(hs);
          }
        }
      }
    } else {
      player.vx = 0;
      player.vy = 0;
    }

    player.x += player.vx * dt;
    player.y += player.vy * dt;

    // Bounds collision
    player.x = Math.max(level.bounds.left, Math.min(level.bounds.right, player.x));
    player.y = Math.max(level.bounds.top, Math.min(level.bounds.bottom, player.y));

    // Obstacle sprite collision resolution
    for (const obs of level.obstacles) {
      const fixed = resolveCircleRect(player.x, player.y, player.radius, obs);
      player.x = fixed.x;
      player.y = fixed.y;
    }

    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);

    // Collectible sprite collision (auto-pickup feels snappy!)
    for (const item of level.items) {
      if (item.collected) continue;
      if (Math.hypot(player.x - item.x, player.y - item.y) <= player.radius + 22) {
        pickUpItem(item);
      }
    }

    // Moving blockers update & collision (Level 2 escalation!)
    for (const b of level.blockers) {
      b.t += (b.speed / b.len) * b.dir * dt;
      if (b.t >= 1) {
        b.t = 1;
        b.dir = -1;
      } else if (b.t <= 0) {
        b.t = 0;
        b.dir = 1;
      }
      b.x = b.ax + (b.bx - b.ax) * b.t;
      b.y = b.ay + (b.by - b.ay) * b.t;

      if (player.invuln <= 0) {
        let hit = false;
        let nx = 0;
        let ny = 1;
        if (b.kind === "drone") {
          const dx = player.x - b.x;
          const dy = player.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < player.radius + b.radius) {
            hit = true;
            nx = dist > 0.01 ? dx / dist : 1;
            ny = dist > 0.01 ? dy / dist : 0;
          }
        } else {
          const rect = { x: b.x - b.w / 2, y: b.y - b.h / 2, w: b.w, h: b.h };
          const fixed = resolveCircleRect(player.x, player.y, player.radius, rect);
          if (fixed.x !== player.x || fixed.y !== player.y) {
            hit = true;
            const dx = fixed.x - player.x;
            const dy = fixed.y - player.y;
            const m = Math.max(0.01, Math.hypot(dx, dy));
            nx = dx / m;
            ny = dy / m;
          }
        }

        if (hit) {
          hitsLeft -= 1;
          timeRemaining = Math.max(0, timeRemaining - b.damageTime);
          player.invuln = 1.1;
          player.x = Math.max(level.bounds.left, Math.min(level.bounds.right, player.x + nx * 38));
          player.y = Math.max(level.bounds.top, Math.min(level.bounds.bottom, player.y + ny * 38));
          walkTarget = null;
          screenShake = 10;
          window.GameAudio.hit();
          burstParticles(player.x, player.y, "#ff7b6b", 16, 130);
          addPopup(player.x, player.y - 26, `-${b.damageTime}s! BUMP!`, "#ff9487", 1.25);
          setStatus(`Ouch! Blocker hit! -${b.damageTime}s penalty (${hitsLeft} stability left).`, "warn", "Hit!");
          if (hitsLeft <= 0) {
            updateHUD();
            triggerLose("hits");
            return;
          }
        }
      }
    }

    // Exit gate collision when unlocked
    if (gateOpen) {
      const distGate = Math.hypot(player.x - level.gate.x, player.y - (level.gate.y + 12));
      if (distGate <= level.gate.radius) {
        triggerLevelWin();
        return;
      }
    }

    updateHUD();
  }

  function render() {
    if (!level) return;
    ctx.save();
    if (screenShake > 0.2) {
      ctx.translate(
        (Math.random() - 0.5) * screenShake,
        (Math.random() - 0.5) * screenShake
      );
    }

    window.GameSprites.drawBackground(ctx, level, globalTime, W, H);

    // Exit Gate
    const solvedCount = level.hotspots.filter((h) => h.solved).length;
    window.GameSprites.drawExitGate(
      ctx,
      { ...level.gate, totalSeals: level.hotspots.length, solvedSeals: solvedCount },
      gateOpen,
      globalTime,
      level.theme
    );

    // Hotspots (sorted by y slightly feels nice)
    const nearby = mode === "playing" ? getNearestHotspot(78) : null;
    level.hotspots.forEach((h) => {
      window.GameSprites.drawHotspot(
        ctx,
        h,
        globalTime,
        nearby && nearby.id === h.id,
        hintedHotspotId === h.id
      );
    });

    // Click-to-walk subtle ring
    if (walkTarget && mode === "playing") {
      ctx.save();
      ctx.strokeStyle = "rgba(78, 227, 200, 0.7)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(walkTarget.x, walkTarget.y, 12 + Math.sin(globalTime * 10) * 2, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Collectible items on ground
    level.items.forEach((item) => {
      if (item.collected) return;
      const bob = Math.sin(globalTime * 4 + item.x * 0.05) * 4;

      // Soft glow aura
      const glow = ctx.createRadialGradient(item.x, item.y + bob, 4, item.x, item.y + bob, 28);
      glow.addColorStop(0, "rgba(255, 240, 150, 0.55)");
      glow.addColorStop(1, "rgba(255, 240, 150, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(item.x, item.y + bob, 28, 0, Math.PI * 2);
      ctx.fill();

      // Ground shadow
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.beginPath();
      ctx.ellipse(item.x, item.y + 18, 15, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      window.GameSprites.drawItem(ctx, item.id, item.x, item.y + bob, 1.0, Math.sin(globalTime * 2.5 + item.y) * 0.08);

      // Tiny item name pill
      ctx.fillStyle = "rgba(18, 30, 38, 0.8)";
      ctx.font = "bold 10px Segoe UI, sans-serif";
      const tw = ctx.measureText(item.name).width + 10;
      ctx.beginPath();
      drawPillPath(ctx, item.x - tw / 2, item.y + 22, tw, 16, 5);
      ctx.fill();
      ctx.fillStyle = "#ffe89e";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.name, item.x, item.y + 30);
    });

    // Moving blockers
    level.blockers.forEach((b) => window.GameSprites.drawBlocker(ctx, b, globalTime));

    // Player explorer
    const equipped = getSelectedItem();
    window.GameSprites.drawPlayer(ctx, player, equipped ? equipped.id : null, globalTime);

    // Nearby interaction prompt pill above player
    if (mode === "playing" && nearby) {
      const text = equipped ? `[E] Use ${equipped.name}` : `[E] Inspect`;
      ctx.save();
      ctx.font = "bold 12px Segoe UI, sans-serif";
      const tw = ctx.measureText(text).width + 16;
      const bx = player.x - tw / 2;
      const by = player.y - 54;
      ctx.fillStyle = "#172a34";
      ctx.strokeStyle = equipped ? "#f2b441" : "#3dc4b0";
      ctx.lineWidth = 2;
      ctx.beginPath();
      drawPillPath(ctx, bx, by, tw, 24, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff8dc";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, player.x, by + 12);
      ctx.restore();
    }

    // Particles
    particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Floating score / reaction popups
    popups.forEach((pop) => {
      ctx.save();
      ctx.globalAlpha = Math.min(1, (pop.life / pop.maxLife) * 1.4);
      ctx.font = "900 15px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(15, 25, 32, 0.9)";
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    });

    ctx.restore();
  }

  function loop(now) {
    if (!lastFrame) lastFrame = now;
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // Keyboard listeners
  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
    keys[e.code] = true;

    if (e.code === "KeyR" && mode !== "title") {
      restartLevel();
      return;
    }
    if (e.code === "KeyH" && mode === "playing") {
      showHint();
      return;
    }
    if (mode !== "playing") return;

    if (e.code.startsWith("Digit")) {
      const n = parseInt(e.code.slice(5), 10) - 1;
      if (n >= 0 && n < inventory.length) selectSlot(n);
      return;
    }
    if (e.code === "KeyQ" || e.code === "Tab") {
      e.preventDefault();
      const unusedIndices = inventory
        .map((it, idx) => (it.used ? -1 : idx))
        .filter((idx) => idx !== -1);
      if (unusedIndices.length > 0) {
        const curPos = unusedIndices.indexOf(selectedSlot);
        const nextIdx = unusedIndices[(curPos + 1) % unusedIndices.length];
        selectSlot(nextIdx);
      }
      return;
    }
    if (e.code === "KeyE" || e.code === "Space") {
      window.GameAudio.unlock();
      const nearby = getNearestHotspot(84);
      if (nearby) {
        tryInteractWithHotspot(nearby);
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });

  // Canvas click-to-move / click-to-interact
  canvas.addEventListener("pointerdown", (e) => {
    if (mode !== "playing") return;
    window.GameAudio.unlock();
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * W;
    const cy = ((e.clientY - rect.top) / rect.height) * H;

    // Check if user clicked on an unsolved hotspot
    const clickedHotspot = level.hotspots.find(
      (h) => !h.solved && Math.hypot(cx - h.x, cy - h.y) <= h.radius + 16
    );
    if (clickedHotspot) {
      const dist = Math.hypot(player.x - clickedHotspot.x, player.y - clickedHotspot.y);
      if (dist <= clickedHotspot.radius + 42) {
        tryInteractWithHotspot(clickedHotspot);
      } else {
        walkTarget = { x: clickedHotspot.x, y: clickedHotspot.y + 32, interactId: clickedHotspot.id };
      }
      return;
    }

    // Check if clicked open gate
    if (gateOpen && Math.hypot(cx - level.gate.x, cy - level.gate.y) <= 56) {
      walkTarget = { x: level.gate.x, y: level.gate.y + 12 };
      return;
    }

    // Otherwise walk toward click point
    walkTarget = {
      x: Math.max(level.bounds.left, Math.min(level.bounds.right, cx)),
      y: Math.max(level.bounds.top, Math.min(level.bounds.bottom, cy))
    };
  });

  // UI Button bindings
  document.getElementById("btn-start-l1").addEventListener("click", () => startGame(0));
  document.getElementById("btn-start-l2").addEventListener("click", () => startGame(1));
  btnRestart.addEventListener("click", () => {
    if (mode === "title") startGame(levelIndex);
    else restartLevel();
  });
  btnHint.addEventListener("click", showHint);
  btnMute.addEventListener("click", () => {
    const nextMuted = !window.GameAudio.isMuted();
    window.GameAudio.setMuted(nextMuted);
    btnMute.textContent = nextMuted ? "SFX: Off" : "SFX: On";
    btnMute.setAttribute("aria-pressed", String(nextMuted));
  });
  btnPickL1.addEventListener("click", () => startGame(0));
  btnPickL2.addEventListener("click", () => startGame(1));

  btnResultPrimary.addEventListener("click", () => {
    if (mode === "lose") restartLevel();
    else nextLevel();
  });
  btnResultSecondary.addEventListener("click", () => {
    if (mode === "lose") startGame(0);
    else restartLevel();
  });

  // Initialize Level 1 behind title overlay so canvas looks alive immediately!
  loadLevel(0, false);
  requestAnimationFrame(loop);
})();
