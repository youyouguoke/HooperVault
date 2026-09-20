// Shared WebAudio sound effects for HooperVault game actions.
// All effects are synthesized in-browser: no audio assets, tiny bundle.

let ctx: AudioContext | null = null;
let lastTickAt = 0;

const MUTE_KEY = "hv_sound_muted";

export function isSoundMuted(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return true;
  }
}

export function setSoundMuted(muted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    /* storage unavailable — ignore */
  }
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") {
    void ctx.resume();
  }
  return ctx;
}

interface ToneOpts {
  freq: number;
  at: number; // seconds offset from now
  dur: number;
  type?: OscillatorType;
  gain?: number;
  sweepTo?: number;
}

function tone({ freq, at, dur, type = "sine", gain = 0.1, sweepTo }: ToneOpts): void {
  const c = getCtx();
  if (!c || isSoundMuted()) return;
  const t0 = c.currentTime + at;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function throttled(minGapMs: number): boolean {
  if (typeof window === "undefined") return true;
  const now = performance.now();
  if (now - lastTickAt < minGapMs) return false;
  lastTickAt = now;
  return true;
}

/** Rapid result ticks while batch-simulating games. */
export function playGameTick(won: boolean, playoff = false): void {
  if (!throttled(playoff ? 90 : 70)) return;
  const base = playoff ? 0.09 : 0.055;
  if (won) {
    tone({ freq: 660, at: 0, dur: 0.07, type: "triangle", gain: base });
  } else {
    tone({ freq: 220, at: 0, dur: 0.09, type: "sawtooth", gain: base * 0.8, sweepTo: 160 });
  }
}

/** Skill steal: quick whoosh + rising success blip. */
export function playSteal(): void {
  tone({ freq: 900, at: 0, dur: 0.16, type: "sawtooth", gain: 0.05, sweepTo: 280 });
  tone({ freq: 660, at: 0.1, dur: 0.2, type: "triangle", gain: 0.09, sweepTo: 1320 });
  tone({ freq: 1760, at: 0.2, dur: 0.16, type: "sine", gain: 0.07 });
}

/** Draft complete: short ascending arpeggio. */
export function playDraftComplete(): void {
  tone({ freq: 523, at: 0, dur: 0.12, type: "triangle", gain: 0.09 });
  tone({ freq: 659, at: 0.11, dur: 0.12, type: "triangle", gain: 0.09 });
  tone({ freq: 784, at: 0.22, dur: 0.12, type: "triangle", gain: 0.09 });
  tone({ freq: 1047, at: 0.33, dur: 0.24, type: "triangle", gain: 0.1 });
}

/** Regular season finished: two-note whistle into playoff check. */
export function playSeasonEnd(): void {
  tone({ freq: 880, at: 0, dur: 0.14, type: "sine", gain: 0.09 });
  tone({ freq: 1175, at: 0.13, dur: 0.26, type: "sine", gain: 0.09 });
}

/** Won a playoff series (not yet champion). */
export function playSeriesWin(): void {
  tone({ freq: 523, at: 0, dur: 0.1, type: "triangle", gain: 0.09 });
  tone({ freq: 659, at: 0.09, dur: 0.1, type: "triangle", gain: 0.09 });
  tone({ freq: 784, at: 0.18, dur: 0.2, type: "triangle", gain: 0.1 });
}

/** Eliminated from the playoffs. */
export function playEliminated(): void {
  tone({ freq: 392, at: 0, dur: 0.22, type: "sine", gain: 0.09 });
  tone({ freq: 262, at: 0.2, dur: 0.4, type: "sine", gain: 0.09 });
}

/** Championship fanfare. */
export function playChampion(): void {
  const notes = [523, 659, 784, 1047, 784, 1047, 1319];
  notes.forEach((f, i) => {
    tone({ freq: f, at: i * 0.13, dur: i === notes.length - 1 ? 0.5 : 0.12, type: "triangle", gain: 0.1 });
  });
}

/** Carousel roulette tick while the team draw spins; pitch rises as it slows. */
export function playSpinTick(progress: number): void {
  if (!throttled(30)) return;
  const freq = 320 + Math.min(1, Math.max(0, progress)) * 420;
  tone({ freq, at: 0, dur: 0.04, type: "square", gain: 0.03 });
}

/** Team drawn and locked in. */
export function playTeamLand(): void {
  tone({ freq: 220, at: 0, dur: 0.12, type: "triangle", gain: 0.1 });
  tone({ freq: 440, at: 0.08, dur: 0.18, type: "triangle", gain: 0.1 });
  tone({ freq: 660, at: 0.16, dur: 0.22, type: "sine", gain: 0.08 });
}

/** Card pick confirm (player select). */
export function playPick(): void {
  tone({ freq: 880, at: 0, dur: 0.07, type: "triangle", gain: 0.08 });
  tone({ freq: 1320, at: 0.06, dur: 0.1, type: "sine", gain: 0.06 });
}
