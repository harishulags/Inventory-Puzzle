/* Lightweight Web Audio synthesizer for crisp adventure-puzzle feedback */
(function () {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, gainPeak, slideTo, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const Sound = {
    unlock() {
      ensureContext();
    },
    isMuted() {
      return muted;
    },
    setMuted(next) {
      muted = Boolean(next);
    },
    pickup() {
      tone(520, 0.09, "triangle", 0.12, 740, 0);
      tone(780, 0.14, "sine", 0.11, 980, 0.06);
    },
    select() {
      tone(440, 0.05, "sine", 0.07, 520, 0);
    },
    solve() {
      // Bright "aha!" arpeggio
      tone(523.25, 0.14, "triangle", 0.12, null, 0);
      tone(659.25, 0.14, "triangle", 0.12, null, 0.08);
      tone(783.99, 0.18, "triangle", 0.13, null, 0.16);
      tone(1046.5, 0.34, "sine", 0.14, null, 0.24);
    },
    quack() {
      tone(340, 0.11, "sawtooth", 0.08, 210, 0);
      tone(300, 0.14, "sawtooth", 0.07, 175, 0.12);
    },
    wrong() {
      tone(220, 0.12, "square", 0.06, 155, 0);
      tone(160, 0.16, "square", 0.05, 110, 0.09);
    },
    hit() {
      tone(150, 0.18, "sawtooth", 0.13, 62, 0);
      tone(95, 0.22, "triangle", 0.12, 48, 0.04);
    },
    gateOpen() {
      tone(293.66, 0.18, "triangle", 0.11, 329.63, 0);
      tone(440, 0.22, "triangle", 0.11, 523.25, 0.12);
      tone(587.33, 0.36, "sine", 0.12, 783.99, 0.25);
    },
    win() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
      const times = [0, 0.09, 0.18, 0.28, 0.42, 0.52];
      notes.forEach((n, i) => {
        tone(n, i === notes.length - 1 ? 0.55 : 0.18, "triangle", 0.12, null, times[i]);
      });
    },
    lose() {
      tone(330, 0.22, "sawtooth", 0.08, 260, 0);
      tone(246.94, 0.24, "sawtooth", 0.08, 196, 0.18);
      tone(164.81, 0.45, "triangle", 0.1, 120, 0.38);
    },
    hint() {
      tone(660, 0.12, "sine", 0.08, 880, 0);
      tone(880, 0.18, "sine", 0.08, 1100, 0.1);
    },
    tick() {
      tone(880, 0.04, "sine", 0.05, 720, 0);
    }
  };

  window.GameAudio = Sound;
})();
