import { Howl } from 'howler';

class AudioManager {
  private sounds: {
    correct?: Howl;
    wrong?: Howl;
    beep?: Howl;
    countdown?: Howl;
    success?: Howl;
  } = {};

  private isMuted = false;

  constructor() {
    this.initializeSounds();
  }

  private initializeSounds() {
    // Correct answer sound - ascending tone
    this.sounds.correct = new Howl({
      src: ['data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=='],
      autoplay: false,
      html5: true,
      pool: 2,
    });

    // Wrong answer sound - descending tone
    this.sounds.wrong = new Howl({
      src: ['data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=='],
      autoplay: false,
      html5: true,
      pool: 2,
    });

    // Timer beep
    this.sounds.beep = new Howl({
      src: ['data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=='],
      autoplay: false,
      html5: true,
      volume: 0.3,
    });

    // Countdown
    this.sounds.countdown = new Howl({
      src: ['data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=='],
      autoplay: false,
      html5: true,
    });

    // Success - celebratory tone
    this.sounds.success = new Howl({
      src: ['data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=='],
      autoplay: false,
      html5: true,
    });
  }

  private playOscillator(
    frequency: number,
    duration: number,
    type: 'sine' | 'square' = 'sine'
  ) {
    if (this.isMuted) return;

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.error('Audio error:', error);
    }
  }

  playCorrect() {
    if (this.isMuted) return;
    this.playOscillator(800, 0.2);
    this.playOscillator(1200, 0.2, 'square');
  }

  playWrong() {
    if (this.isMuted) return;
    this.playOscillator(400, 0.3);
    this.playOscillator(300, 0.3);
  }

  playBeep() {
    if (this.isMuted) return;
    this.playOscillator(1000, 0.1);
  }

  playCountdown() {
    if (this.isMuted) return;
    this.playOscillator(523.25, 0.1); // C note
  }

  playSuccess() {
    if (this.isMuted) return;
    // Three ascending notes
    this.playOscillator(523.25, 0.15); // C
    setTimeout(() => this.playOscillator(659.25, 0.15), 150); // E
    setTimeout(() => this.playOscillator(783.99, 0.3), 300); // G
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  isSoundMuted(): boolean {
    return this.isMuted;
  }
}

export const audioManager = new AudioManager();
