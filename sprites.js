/* Procedural 2D Canvas sprite renderer for items, player, props, blockers, and backgrounds */
(function () {
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawItem(ctx, id, x, y, scale = 1, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    switch (id) {
      case "duck": {
        // Rubber Duck
        ctx.fillStyle = "#f9c823";
        ctx.strokeStyle = "#8a5a00";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-1, 6, 13, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tail
        ctx.beginPath();
        ctx.moveTo(-12, 3);
        ctx.lineTo(-17, -4);
        ctx.lineTo(-7, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Head
        ctx.beginPath();
        ctx.arc(7, -6, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Wing highlight
        ctx.fillStyle = "#ffe26a";
        ctx.beginPath();
        ctx.ellipse(-2, 6, 6.5, 4, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // Beak
        ctx.fillStyle = "#ee6a1f";
        ctx.beginPath();
        ctx.ellipse(15.5, -5, 4.5, 2.7, 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#7a3006";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Eye
        ctx.fillStyle = "#1c1c1c";
        ctx.beginPath();
        ctx.arc(9.5, -8, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(10.1, -8.6, 0.7, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case "pan": {
        // Shiny Cast-Iron Frying Pan (polished reflective surface!)
        ctx.strokeStyle = "#2b3036";
        ctx.lineWidth = 2;
        // Handle
        ctx.fillStyle = "#3f464e";
        ctx.save();
        ctx.rotate(-0.55);
        drawRoundedRect(ctx, 8, -3, 14, 6, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#1c2227";
        ctx.beginPath();
        ctx.arc(18.5, 0, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Rim
        ctx.fillStyle = "#48515c";
        ctx.beginPath();
        ctx.arc(-3, 2, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Reflective metallic inner surface
        const grad = ctx.createLinearGradient(-12, -8, 8, 12);
        grad.addColorStop(0, "#eef7ff");
        grad.addColorStop(0.45, "#98a9b8");
        grad.addColorStop(1, "#515f6c");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(-3, 2, 9.5, 0, Math.PI * 2);
        ctx.fill();

        // Sparkle
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-7, -2);
        ctx.lineTo(-4, -5);
        ctx.moveTo(-8, -1);
        ctx.lineTo(-7, 2);
        ctx.stroke();
        break;
      }

      case "feather": {
        // Giant Tickle Feather
        ctx.save();
        ctx.rotate(-0.55);
        ctx.fillStyle = "#56d6c4";
        ctx.strokeStyle = "#165c52";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.quadraticCurveTo(-2, -12, 15, -2);
        ctx.quadraticCurveTo(2, 10, -14, 0);
        ctx.fill();
        ctx.stroke();

        // Tip accent
        ctx.fillStyle = "#fff1b8";
        ctx.beginPath();
        ctx.ellipse(9, -1, 5.5, 3, -0.1, 0, Math.PI * 2);
        ctx.fill();

        // Quill shaft
        ctx.strokeStyle = "#f9f3e3";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-18, 1);
        ctx.quadraticCurveTo(-1, -1, 13, -2);
        ctx.stroke();

        // Notches
        ctx.strokeStyle = "#1e7a6d";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-3, -6);
        ctx.lineTo(-1, -2);
        ctx.moveTo(4, -6);
        ctx.lineTo(5, -2);
        ctx.stroke();
        ctx.restore();
        break;
      }

      case "banana": {
        // Golden Banana Peel
        ctx.strokeStyle = "#7a5300";
        ctx.lineWidth = 1.8;

        // Back peel flap
        ctx.fillStyle = "#e3a91a";
        ctx.beginPath();
        ctx.moveTo(-2, -8);
        ctx.quadraticCurveTo(10, -2, 15, 10);
        ctx.quadraticCurveTo(6, 12, 1, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Left flap
        ctx.fillStyle = "#ffd646";
        ctx.beginPath();
        ctx.moveTo(-1, -9);
        ctx.quadraticCurveTo(-13, 0, -16, 11);
        ctx.quadraticCurveTo(-7, 13, -2, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Middle flap
        ctx.fillStyle = "#ffe570";
        ctx.beginPath();
        ctx.moveTo(-2, -8);
        ctx.quadraticCurveTo(2, 4, 4, 13);
        ctx.quadraticCurveTo(-2, 14, -4, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Stem
        ctx.fillStyle = "#6e4b1f";
        ctx.fillRect(-3.5, -13, 5, 6);
        break;
      }

      case "balloon": {
        // Glossy Coral Party Balloon
        ctx.strokeStyle = "#f2e5ce";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 7);
        ctx.bezierCurveTo(-5, 12, 5, 15, -1, 19);
        ctx.stroke();

        ctx.fillStyle = "#ef5a5a";
        ctx.strokeStyle = "#871f1f";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(0, -4, 10.5, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Knot
        ctx.fillStyle = "#d93d3d";
        ctx.beginPath();
        ctx.moveTo(-3, 9);
        ctx.lineTo(3, 9);
        ctx.lineTo(0, 6);
        ctx.closePath();
        ctx.fill();

        // Gloss highlight
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.ellipse(-4, -8, 2.5, 4.8, 0.45, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case "spoon": {
        // Gleaming Silver Spoon (makeshift pry bar!)
        ctx.save();
        ctx.rotate(-0.6);
        const grad = ctx.createLinearGradient(-15, -5, 15, 5);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.5, "#b7c6d4");
        grad.addColorStop(1, "#7b8c9c");
        ctx.fillStyle = grad;
        ctx.strokeStyle = "#364452";
        ctx.lineWidth = 1.8;

        // Handle
        drawRoundedRect(ctx, -16, -2.5, 22, 5, 2.5);
        ctx.fill();
        ctx.stroke();

        // Bowl
        ctx.beginPath();
        ctx.ellipse(10, 0, 8.5, 5.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#eaf2f8";
        ctx.beginPath();
        ctx.ellipse(11, -1.5, 4.5, 2, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        break;
      }

      case "ice": {
        // Frosty Translucent Ice Cube
        const grad = ctx.createLinearGradient(-12, -12, 12, 12);
        grad.addColorStop(0, "#e6fbff");
        grad.addColorStop(0.5, "#74d8f2");
        grad.addColorStop(1, "#3598c4");
        ctx.fillStyle = grad;
        ctx.strokeStyle = "#1b5f80";
        ctx.lineWidth = 1.9;
        drawRoundedRect(ctx, -12, -11, 24, 22, 5);
        ctx.fill();
        ctx.stroke();

        // Inner facet lines
        ctx.strokeStyle = "rgba(255,255,255,0.75)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-8, -5);
        ctx.lineTo(-2, -8);
        ctx.lineTo(5, -3);
        ctx.moveTo(-7, 4);
        ctx.lineTo(2, 7);
        ctx.stroke();

        // Little frost sparkle
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(6, -6, 2.1, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
    }

    ctx.restore();
  }

  function renderItemToCanvas(canvas, id) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawItem(ctx, id, canvas.width / 2, canvas.height / 2 + 1, 0.92, 0);
  }

  function drawPlayer(ctx, player, selectedItemId, time) {
    const moving = Math.hypot(player.vx, player.vy) > 5;
    const bob = moving ? Math.sin(time * 14) * 3 : Math.sin(time * 3) * 1.2;
    const invulnFlash = player.invuln > 0 && Math.floor(time * 16) % 2 === 0;

    ctx.save();
    ctx.translate(player.x, player.y);

    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 18, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (invulnFlash) ctx.globalAlpha = 0.5;

    // Feet
    const footSwing = moving ? Math.sin(time * 14) * 5 : 0;
    ctx.fillStyle = "#4b3526";
    ctx.beginPath();
    ctx.ellipse(-7, 15 + footSwing * 0.4, 5.5, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(7, 15 - footSwing * 0.4, 5.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Backpack
    const side = player.facingX >= 0 ? -1 : 1;
    ctx.fillStyle = "#a35b32";
    ctx.strokeStyle = "#4d2712";
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, side * 12 - 6, -4 + bob, 12, 16, 4);
    ctx.fill();
    ctx.stroke();

    // Body / Explorer Coat
    ctx.fillStyle = "#2d7f84";
    ctx.strokeStyle = "#123d40";
    ctx.lineWidth = 2.2;
    drawRoundedRect(ctx, -12, -5 + bob, 24, 19, 8);
    ctx.fill();
    ctx.stroke();

    // Brass belt buckle
    ctx.fillStyle = "#593b27";
    ctx.fillRect(-12, 5 + bob, 24, 4);
    ctx.fillStyle = "#f2b441";
    ctx.fillRect(-3.5, 4.5 + bob, 7, 5);

    // Flowing scarf
    ctx.fillStyle = "#e85d4a";
    ctx.beginPath();
    ctx.moveTo(side * 5, -4 + bob);
    ctx.quadraticCurveTo(
      side * 16,
      -2 + bob + Math.sin(time * 10) * 3,
      side * 22,
      4 + bob + Math.cos(time * 8) * 3
    );
    ctx.lineTo(side * 18, 9 + bob);
    ctx.quadraticCurveTo(side * 10, 3 + bob, side * 4, 1 + bob);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = "#fbd4b4";
    ctx.strokeStyle = "#6e442c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -14 + bob, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Explorer Hat
    ctx.fillStyle = "#6b472a";
    ctx.strokeStyle = "#3a2413";
    ctx.beginPath();
    ctx.ellipse(0, -21 + bob, 16, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -22 + bob, 9.5, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    // Hat band
    ctx.fillStyle = "#f2b441";
    ctx.fillRect(-9.2, -23.5 + bob, 18.4, 3);

    // Eyes
    const lookX = player.facingX * 2.5;
    const lookY = player.facingY * 1.2;
    ctx.fillStyle = "#1d272e";
    ctx.beginPath();
    ctx.arc(-4 + lookX, -13 + bob + lookY, 2, 0, Math.PI * 2);
    ctx.arc(4 + lookX, -13 + bob + lookY, 2, 0, Math.PI * 2);
    ctx.fill();

    // Rosy cheeks
    ctx.fillStyle = "rgba(238,108,90,0.4)";
    ctx.beginPath();
    ctx.arc(-7 + lookX * 0.5, -10 + bob, 2.4, 0, Math.PI * 2);
    ctx.arc(7 + lookX * 0.5, -10 + bob, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Equipped Item floating near hand so selection is unmistakably readable!
    if (selectedItemId) {
      const holdX = (player.facingX >= 0 ? 18 : -18);
      const holdY = -2 + bob + Math.sin(time * 5) * 2;
      ctx.fillStyle = "rgba(255, 240, 179, 0.35)";
      ctx.beginPath();
      ctx.arc(holdX, holdY, 15, 0, Math.PI * 2);
      ctx.fill();
      drawItem(ctx, selectedItemId, holdX, holdY, 0.68, Math.sin(time * 4) * 0.12);
    }

    ctx.restore();
  }

  function drawHotspot(ctx, h, time, isNearby, isHinted) {
    ctx.save();
    ctx.translate(h.x, h.y);

    // Ground highlight ring
    if (!h.solved && (isNearby || isHinted)) {
      const pulse = 1 + Math.sin(time * (isHinted ? 8 : 5)) * 0.08;
      ctx.save();
      ctx.strokeStyle = isHinted ? "#ffd166" : "#4ee3c8";
      ctx.lineWidth = isHinted ? 4 : 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 10, (h.radius + 8) * pulse, (h.radius * 0.62 + 6) * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    switch (h.id) {
      case "steam_vent": {
        // Brass pipe & pressure gauge
        ctx.fillStyle = "rgba(0,0,0,0.22)";
        ctx.beginPath();
        ctx.ellipse(0, 22, 34, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Floor mount
        ctx.fillStyle = "#5c6d75";
        ctx.strokeStyle = "#263238";
        ctx.lineWidth = 2.4;
        drawRoundedRect(ctx, -30, 8, 60, 16, 6);
        ctx.fill();
        ctx.stroke();

        // Brass pipe column
        const pGrad = ctx.createLinearGradient(-16, 0, 16, 0);
        pGrad.addColorStop(0, "#9e6b21");
        pGrad.addColorStop(0.5, "#f0bd59");
        pGrad.addColorStop(1, "#784d12");
        ctx.fillStyle = pGrad;
        drawRoundedRect(ctx, -16, -24, 32, 34, 4);
        ctx.fill();
        ctx.stroke();

        // Top nozzle flange
        drawRoundedRect(ctx, -22, -30, 44, 10, 4);
        ctx.fill();
        ctx.stroke();

        // Gauge
        ctx.fillStyle = "#f9f1df";
        ctx.beginPath();
        ctx.arc(0, -5, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gauge needle
        const needleAngle = h.solved ? -0.6 : -2.2 + Math.sin(time * 16) * 0.25;
        ctx.strokeStyle = h.solved ? "#249e4f" : "#d94330";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.lineTo(Math.cos(needleAngle) * 8, -5 + Math.sin(needleAngle) * 8);
        ctx.stroke();

        if (!h.solved) {
          // Hissing steam puffs!
          for (let i = 0; i < 4; i++) {
            const p = ((time * 1.4 + i * 0.25) % 1);
            ctx.fillStyle = `rgba(255,255,255,${(1 - p) * 0.72})`;
            ctx.beginPath();
            ctx.arc(Math.sin(time * 6 + i) * 10, -34 - p * 38, 7 + p * 12, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          // Duck stuffed tightly in the nozzle — hilarious & unmistakable!
          drawItem(ctx, "duck", 0, -36 + Math.sin(time * 6) * 1.5, 0.92, 0.08);
          ctx.fillStyle = "#6cc97d";
          ctx.font = "bold 12px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("QUACK!", 0, -60 + Math.sin(time * 5) * 3);
        }
        break;
      }

      case "sunbeam_spot": {
        // Golden sunlit floor pedestal that needs a reflector
        const beamGlow = ctx.createRadialGradient(0, 6, 4, 0, 6, 46);
        beamGlow.addColorStop(0, "rgba(255, 232, 120, 0.78)");
        beamGlow.addColorStop(1, "rgba(255, 224, 90, 0)");
        ctx.fillStyle = beamGlow;
        ctx.beginPath();
        ctx.ellipse(0, 6, 46, 28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pedestal
        ctx.fillStyle = "#d9cbb0";
        ctx.strokeStyle = "#6f6048";
        ctx.lineWidth = 2.2;
        drawRoundedRect(ctx, -22, 2, 44, 18, 6);
        ctx.fill();
        ctx.stroke();

        // Slanted skylight beam from upper-left
        ctx.save();
        ctx.fillStyle = "rgba(255, 240, 145, 0.22)";
        ctx.beginPath();
        ctx.moveTo(-140, -190);
        ctx.lineTo(-90, -190);
        ctx.lineTo(28, 8);
        ctx.lineTo(-28, 8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        if (!h.solved) {
          // Empty angled mount cradle
          ctx.strokeStyle = "#7b694f";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-12, 2);
          ctx.lineTo(-4, -14);
          ctx.moveTo(12, 2);
          ctx.lineTo(8, -14);
          ctx.stroke();
        } else {
          // Frying pan propped at 45°, bouncing sunbeam toward Solar Crystal!
          drawItem(ctx, "pan", 2, -16, 1.05, -0.45);
          // Reflected bright beam to the upper-right gate sensor (world-space relative)
          const tx = 835 - h.x;
          const ty = 95 - h.y;
          ctx.save();
          ctx.strokeStyle = "rgba(255, 240, 122, 0.9)";
          ctx.lineWidth = 9 + Math.sin(time * 8) * 2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(4, -16);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(4, -16);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.restore();
        }
        break;
      }

      case "gargoyle_gate": {
        // Gate floor pressure switch
        ctx.fillStyle = h.solved ? "#5cc976" : "#b85c4b";
        ctx.strokeStyle = "#2b3036";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 14, 28, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Sleepy stone gargoyle slides off the button when tickled!
        const offsetX = h.solved ? -58 : 0;
        const wiggle = !h.solved ? Math.sin(time * 2.5) * 1.5 : 0;
        ctx.save();
        ctx.translate(offsetX, wiggle);

        // Wings
        ctx.fillStyle = "#7c858c";
        ctx.strokeStyle = "#3a4046";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-14, -8);
        ctx.lineTo(-30, -24);
        ctx.lineTo(-22, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(14, -8);
        ctx.lineTo(30, -24);
        ctx.lineTo(22, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Stone body
        ctx.fillStyle = "#929ca3";
        drawRoundedRect(ctx, -19, -20, 38, 34, 12);
        ctx.fill();
        ctx.stroke();

        // Cute stone nose
        ctx.fillStyle = "#b0babf";
        ctx.beginPath();
        ctx.ellipse(0, -10, 8, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (!h.solved) {
          // Closed sleepy eyes + Zzz
          ctx.strokeStyle = "#2b3036";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-11, -15);
          ctx.lineTo(-5, -13);
          ctx.moveTo(11, -15);
          ctx.lineTo(5, -13);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 13px Segoe UI, sans-serif";
          ctx.fillText("Z", 18, -28 - ((time * 12) % 14));
        } else {
          // Dizzy happy eyes after massive sneeze!
          ctx.strokeStyle = "#2b3036";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(-8, -14, 3, 0, Math.PI * 2);
          ctx.arc(8, -14, 3, 0, Math.PI * 2);
          ctx.stroke();
          drawItem(ctx, "feather", 24, -18, 0.72, 0.35);
          ctx.fillStyle = "#6cc97d";
          ctx.font = "bold 12px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("ACHHOO!", 0, -34);
        }
        ctx.restore();
        break;
      }

      case "heavy_crate": {
        // Steel track + green switch on the right
        ctx.fillStyle = "#293944";
        ctx.fillRect(-38, 10, 128, 10);
        ctx.fillStyle = h.solved ? "#5cc976" : "#d95b4c";
        ctx.strokeStyle = "#19242b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(66, 15, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Heavy Vault Crate slides onto switch when banana peel greases its roller!
        const crateX = h.solved ? 66 : 0;
        if (h.solved) {
          drawItem(ctx, "banana", -4, 15, 0.85, 0.15);
        }
        ctx.save();
        ctx.translate(crateX, 0);
        ctx.fillStyle = "#5c6c78";
        ctx.strokeStyle = "#232e36";
        ctx.lineWidth = 2.6;
        drawRoundedRect(ctx, -26, -24, 52, 38, 6);
        ctx.fill();
        ctx.stroke();

        // Cross straps & rivets
        ctx.strokeStyle = "#8a9ca8";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-20, -18);
        ctx.lineTo(20, 8);
        ctx.moveTo(20, -18);
        ctx.lineTo(-20, 8);
        ctx.stroke();

        // Rollers
        ctx.fillStyle = "#d9a036";
        ctx.beginPath();
        ctx.arc(-15, 14, 5, 0, Math.PI * 2);
        ctx.arc(15, 14, 5, 0, Math.PI * 2);
        ctx.fill();

        if (!h.solved) {
          ctx.fillStyle = "#ffe08a";
          ctx.font = "bold 10px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("STUCK!", 0, -29);
        }
        ctx.restore();
        break;
      }

      case "floor_fan": {
        // Overhead alarm laser beam
        ctx.save();
        ctx.strokeStyle = h.solved ? "rgba(108,201,125,0.35)" : "rgba(255,82,82,0.85)";
        ctx.lineWidth = 4;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(-36, -54);
        ctx.lineTo(h.solved ? -6 : 36, -54);
        ctx.stroke();
        ctx.restore();

        // Sensor emitter post
        ctx.fillStyle = "#3f4f5c";
        ctx.fillRect(-40, -64, 10, 24);
        ctx.fillStyle = h.solved ? "#6cc97d" : "#ff5c5c";
        ctx.beginPath();
        ctx.arc(-30, -54, 4, 0, Math.PI * 2);
        ctx.fill();

        // Brass floor updraft vent
        ctx.fillStyle = "#485863";
        ctx.strokeStyle = "#1f2a32";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, 12, 30, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spinning fan blades inside
        ctx.save();
        ctx.translate(0, 12);
        ctx.scale(1, 0.45);
        ctx.rotate(time * 9);
        ctx.fillStyle = "#c9963b";
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.fillRect(-4, -22, 8, 22);
        }
        ctx.restore();

        // Rising draft lines
        ctx.strokeStyle = "rgba(170, 242, 255, 0.55)";
        ctx.lineWidth = 2;
        for (let i = -1; i <= 1; i++) {
          const lift = (time * 55 + (i + 1) * 18) % 52;
          ctx.beginPath();
          ctx.moveTo(i * 12, 4 - lift);
          ctx.lineTo(i * 12, -10 - lift);
          ctx.stroke();
        }

        if (h.solved) {
          drawItem(ctx, "balloon", 0, -48 + Math.sin(time * 7) * 2.5, 1.05, Math.sin(time * 4) * 0.08);
          ctx.fillStyle = "#6cc97d";
          ctx.font = "bold 11px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("BLOCKED!", 0, -76);
        }
        break;
      }

      case "gear_box": {
        // Jammed clockwork gear box
        ctx.fillStyle = "#3f4c56";
        ctx.strokeStyle = "#1a242b";
        ctx.lineWidth = 2.4;
        drawRoundedRect(ctx, -30, -24, 60, 44, 8);
        ctx.fill();
        ctx.stroke();

        // Gears
        const gAngle = h.solved ? time * 3.5 : Math.sin(time * 12) * 0.05;
        ctx.save();
        ctx.translate(-9, -2);
        ctx.rotate(gAngle);
        drawGear(ctx, 15, 8, h.solved ? "#f2b441" : "#9c7244", "#473018");
        ctx.restore();

        ctx.save();
        ctx.translate(14, 6);
        ctx.rotate(-gAngle * 1.3 + 0.3);
        drawGear(ctx, 10, 6, h.solved ? "#3dc4b0" : "#7e6b58", "#2d251e");
        ctx.restore();

        if (!h.solved) {
          ctx.fillStyle = "#ff8573";
          ctx.font = "bold 10px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("JAMMED!", 0, -30);
        } else {
          drawItem(ctx, "spoon", -22, -22, 0.85, 0.45);
          ctx.fillStyle = "#6cc97d";
          ctx.font = "bold 11px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("PRYED!", 0, -30);
        }
        break;
      }

      case "thermal_pad": {
        // Overheating glowing red thermal lock pad -> cooled by ice cube!
        const pulse = h.solved ? 0 : (Math.sin(time * 8) * 0.5 + 0.5);
        ctx.fillStyle = h.solved ? "#2e5c70" : "#5c332d";
        ctx.strokeStyle = "#1d262b";
        ctx.lineWidth = 2.4;
        drawRoundedRect(ctx, -30, -14, 60, 32, 10);
        ctx.fill();
        ctx.stroke();

        // Core plate
        ctx.fillStyle = h.solved
          ? "#72e0ff"
          : `rgba(255, ${Math.round(80 + pulse * 80)}, 50, 0.95)`;
        drawRoundedRect(ctx, -20, -6, 40, 16, 6);
        ctx.fill();

        if (!h.solved) {
          // Heat shimmer lines
          ctx.strokeStyle = "rgba(255, 160, 90, 0.7)";
          ctx.lineWidth = 2.2;
          for (let i = -1; i <= 1; i++) {
            const off = (time * 32 + i * 10) % 24;
            ctx.beginPath();
            ctx.moveTo(i * 11, -14 - off);
            ctx.quadraticCurveTo(i * 11 + 5, -20 - off, i * 11, -26 - off);
            ctx.stroke();
          }
          ctx.fillStyle = "#ff9a73";
          ctx.font = "bold 10px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("OVERHEAT!", 0, -40);
        } else {
          drawItem(ctx, "ice", 0, -12, 0.92, 0.12);
          ctx.fillStyle = "#9aefff";
          ctx.font = "bold 11px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("COOLED!", 0, -34);
        }
        break;
      }
    }

    // Floating status badge label beneath prop
    if (!h.solved) {
      ctx.fillStyle = "rgba(15, 27, 34, 0.82)";
      const label = h.label;
      ctx.font = "bold 11px Segoe UI, sans-serif";
      const tw = ctx.measureText(label).width + 14;
      drawRoundedRect(ctx, -tw / 2, 26, tw, 20, 6);
      ctx.fill();
      ctx.fillStyle = isNearby ? "#4ee3c8" : "#f4e8c9";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 0, 36);
    } else {
      ctx.fillStyle = "#1d5736";
      drawRoundedRect(ctx, -28, 26, 56, 18, 6);
      ctx.fill();
      ctx.fillStyle = "#c8ffd8";
      ctx.font = "bold 10px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SOLVED ✓", 0, 35);
    }

    ctx.restore();
  }

  function drawGear(ctx, radius, teeth, fill, stroke) {
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      const step = (Math.PI * 2) / teeth;
      const rIn = radius - 3;
      const rOut = radius + 3;
      if (i === 0) ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
      ctx.lineTo(Math.cos(a + step * 0.15) * rOut, Math.sin(a + step * 0.15) * rOut);
      ctx.lineTo(Math.cos(a + step * 0.5) * rOut, Math.sin(a + step * 0.5) * rOut);
      ctx.lineTo(Math.cos(a + step * 0.65) * rIn, Math.sin(a + step * 0.65) * rIn);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#263238";
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBlocker(ctx, b, time) {
    // Draw patrol rail track first
    ctx.save();
    ctx.strokeStyle = "rgba(255, 209, 102, 0.25)";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(b.ax, b.ay);
    ctx.lineTo(b.bx, b.by);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 110, 90, 0.48)";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(b.ax, b.ay);
    ctx.lineTo(b.bx, b.by);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(b.x, b.y);

    // Ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.beginPath();
    ctx.ellipse(0, b.radius * 0.72, b.radius * 0.95, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (b.kind === "drone") {
      // Clockwork brass patrol wheel-bot
      const spin = time * 6;
      ctx.save();
      ctx.rotate(spin);
      drawGear(ctx, b.radius - 2, 10, "#c78532", "#4a2a0b");
      ctx.restore();

      ctx.fillStyle = "#33424c";
      ctx.strokeStyle = "#182126";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, b.radius - 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing danger eye/beacon
      const glow = 0.65 + Math.sin(time * 12) * 0.35;
      ctx.fillStyle = `rgba(255, 92, 82, ${glow})`;
      ctx.beginPath();
      ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff1e0";
      ctx.beginPath();
      ctx.arc(-2, -2, 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Sweeping hazard bumper bar
      const hw = b.w / 2;
      const hh = b.h / 2;
      ctx.fillStyle = "#d95043";
      ctx.strokeStyle = "#4d1711";
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, -hw, -hh, b.w, b.h, 8);
      ctx.fill();
      ctx.stroke();

      // Warning diagonal stripes
      ctx.save();
      drawRoundedRect(ctx, -hw + 2, -hh + 2, b.w - 4, b.h - 4, 6);
      ctx.clip();
      ctx.fillStyle = "#ffd166";
      for (let x = -b.w; x < b.w * 2; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x - 6, -hh);
        ctx.lineTo(x + 6, -hh);
        ctx.lineTo(x - 8, hh);
        ctx.lineTo(x - 20, hh);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // End caps
      ctx.fillStyle = "#2b3842";
      ctx.beginPath();
      ctx.arc(-hw + 4, 0, 6, 0, Math.PI * 2);
      ctx.arc(hw - 4, 0, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawExitGate(ctx, gate, isOpen, time, theme) {
    ctx.save();
    ctx.translate(gate.x, gate.y);

    // Stone / brass arch
    ctx.fillStyle = theme === "courtyard" ? "#8e8573" : "#44545e";
    ctx.strokeStyle = theme === "courtyard" ? "#4e473b" : "#1d272e";
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, -46, -42, 92, 62, 18);
    ctx.fill();
    ctx.stroke();

    // Inner doorway
    if (isOpen) {
      const glow = ctx.createRadialGradient(0, -8, 6, 0, -8, 48);
      glow.addColorStop(0, "#fff4b8");
      glow.addColorStop(0.6, "#58e09b");
      glow.addColorStop(1, "#1e6e48");
      ctx.fillStyle = glow;
      drawRoundedRect(ctx, -34, -30, 68, 48, 12);
      ctx.fill();

      // Animated exit arrow chevron
      const bounce = Math.sin(time * 6) * 4;
      ctx.fillStyle = "#18422b";
      ctx.font = "bold 12px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("EXIT ▲", 0, -8 + bounce);
    } else {
      ctx.fillStyle = "#263138";
      drawRoundedRect(ctx, -34, -30, 68, 48, 12);
      ctx.fill();
      // Iron bars
      ctx.strokeStyle = "#6c7c87";
      ctx.lineWidth = 4;
      for (let x = -22; x <= 22; x += 14.5) {
        ctx.beginPath();
        ctx.moveTo(x, -30);
        ctx.lineTo(x, 18);
        ctx.stroke();
      }
      ctx.fillStyle = "#e3a94b";
      ctx.font = "bold 10px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("LOCKED", 0, 29);
    }

    // Seal indicator lights above gate
    const total = gate.totalSeals || 3;
    const solved = gate.solvedSeals || 0;
    const gap = 18;
    const startX = -((total - 1) * gap) / 2;
    for (let i = 0; i < total; i++) {
      ctx.fillStyle = i < solved ? "#64f09b" : "#3a2d2d";
      ctx.strokeStyle = "#1a2228";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(startX + i * gap, -36, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawBackground(ctx, level, time, width, height) {
    if (level.theme === "courtyard") {
      // Warm sunlit courtyard flagstones
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#cfe3c8");
      bg.addColorStop(0.22, "#e8dec2");
      bg.addColorStop(1, "#d9cca8");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle tiled courtyard stones
      ctx.strokeStyle = "rgba(130, 114, 86, 0.22)";
      ctx.lineWidth = 1.5;
      for (let y = 70; y < height; y += 54) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
        const offset = ((y / 54) % 2) * 40;
        for (let x = offset; x < width; x += 80) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + 54);
          ctx.stroke();
        }
      }

      // Soft decorative courtyard wall border
      ctx.fillStyle = "#8a9978";
      ctx.fillRect(0, 0, width, 62);
      ctx.fillStyle = "#b5a689";
      ctx.fillRect(0, 56, width, 16);

      // Solar lock crystal on upper right wall (connects visually to Frying Pan puzzle!)
      const solarSolved = level.hotspots.some((h) => h.id === "sunbeam_spot" && h.solved);
      ctx.save();
      ctx.translate(835, 95);
      ctx.fillStyle = "#5c5345";
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = solarSolved ? "#fff275" : "#4f6d7a";
      ctx.strokeStyle = solarSolved ? "#f2b441" : "#283840";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(12, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-12, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#33424a";
      ctx.font = "bold 9px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SOLAR", 0, 29);
      ctx.restore();

      // Corner shrubs / terracotta planters
      const plants = [
        [44, 90], [916, 90], [46, 495], [914, 495]
      ];
      plants.forEach(([px, py]) => {
        ctx.fillStyle = "#4d8a55";
        ctx.beginPath();
        ctx.arc(px, py, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#6db06e";
        ctx.beginPath();
        ctx.arc(px - 6, py - 6, 15, 0, Math.PI * 2);
        ctx.fill();
      });

      // Gentle floating sunlit motes
      ctx.fillStyle = "rgba(255, 250, 210, 0.55)";
      for (let i = 0; i < 14; i++) {
        const mx = (i * 97 + time * 14) % width;
        const my = 90 + ((i * 61 + Math.sin(time + i) * 18) % (height - 130));
        ctx.beginPath();
        ctx.arc(mx, my, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Clockwork Vault theme (Level 2)
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#1c2d38");
      bg.addColorStop(1, "#263b47");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Slow giant brass background gears under floor glass
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.translate(210, 270);
      ctx.rotate(time * 0.2);
      drawGear(ctx, 110, 14, "#f2b441", "#b07a1a");
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.translate(760, 290);
      ctx.rotate(-time * 0.16);
      drawGear(ctx, 130, 16, "#3dc4b0", "#1e6e63");
      ctx.restore();

      // Vault metal grid floor
      ctx.strokeStyle = "rgba(130, 175, 196, 0.13)";
      ctx.lineWidth = 1.5;
      for (let y = 70; y < height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let x = 0; x < width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 68);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Top steel vault wall
      ctx.fillStyle = "#16232c";
      ctx.fillRect(0, 0, width, 66);
      ctx.fillStyle = "#3e5968";
      ctx.fillRect(0, 62, width, 8);

      // Hazard corner plates
      ctx.fillStyle = "#344954";
      ctx.fillRect(0, 66, 18, height - 66);
      ctx.fillRect(width - 18, 66, 18, height - 66);
      ctx.fillRect(0, height - 18, width, 18);
    }

    // Draw interior decorative walls/pillars
    level.obstacles.forEach((o) => {
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      drawRoundedRect(ctx, o.x + 5, o.y + 8, o.w, o.h, 10);
      ctx.fill();

      if (level.theme === "courtyard") {
        ctx.fillStyle = "#b8a98e";
        ctx.strokeStyle = "#6e624c";
      } else {
        ctx.fillStyle = "#3e5360";
        ctx.strokeStyle = "#1a262e";
      }
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, o.x, o.y, o.w, o.h, 10);
      ctx.fill();
      ctx.stroke();

      // Top bevel highlight
      ctx.fillStyle = level.theme === "courtyard" ? "rgba(255,250,235,0.45)" : "rgba(180,220,240,0.18)";
      drawRoundedRect(ctx, o.x + 5, o.y + 4, o.w - 10, Math.min(10, o.h * 0.3), 5);
      ctx.fill();
      ctx.restore();
    });
  }

  window.GameSprites = {
    drawItem,
    renderItemToCanvas,
    drawPlayer,
    drawHotspot,
    drawBlocker,
    drawExitGate,
    drawBackground
  };
})();
