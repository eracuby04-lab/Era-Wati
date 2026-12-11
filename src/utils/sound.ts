class GameAudio {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(value: boolean) {
    this.enabled = value;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playClick() {
    this.playTone(540, 0.06, 'triangle', 0.08);
  }

  public playCorrect(streak = 1) {
    const pitchBoost = Math.min(streak - 1, 5) * 35;
    this.playTone(523.25 + pitchBoost, 0.12, 'triangle', 0.12, 0);
    this.playTone(659.25 + pitchBoost, 0.18, 'triangle', 0.14, 0.08);
  }

  public playComboMilestone() {
    this.playTone(523.25, 0.1, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.1, 'triangle', 0.12, 0.07);
    this.playTone(783.99, 0.12, 'triangle', 0.13, 0.14);
    this.playTone(1046.5, 0.24, 'triangle', 0.15, 0.22);
  }

  public playWrong() {
    this.playTone(260, 0.14, 'sawtooth', 0.06, 0);
    this.playTone(210, 0.2, 'sawtooth', 0.06, 0.1);
  }

  public playCoin() {
    this.playTone(987.77, 0.08, 'sine', 0.1, 0);
    this.playTone(1318.51, 0.16, 'sine', 0.12, 0.06);
  }

  public playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.36 : 0.13, 'triangle', 0.14, idx * 0.11);
    });
  }
}

export const gameAudio = new GameAudio();
