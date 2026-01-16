/**
 * Audio Module
 * Handles all sound effects using Web Audio API
 */

class AudioManager {
    constructor() {
        this.audioContext = null;
    }

    /**
     * Initialize audio context
     */
    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    /**
     * Play a single note
     * @param {number} frequency - Frequency in Hz
     * @param {number} startTime - Start time in audio context time
     * @param {number} volume - Volume (0-1)
     * @param {number} duration - Duration in seconds
     */
    playNote(frequency, startTime, volume, duration) {
        this.init();

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(volume, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    }

    /**
     * Play tick sound (normal countdown)
     */
    playTick() {
        this.init();
        const now = this.audioContext.currentTime;
        this.playNote(800, now, 0.1, 0.05);
    }

    /**
     * Play warning sound (last 10 seconds)
     */
    playWarning() {
        this.init();
        const now = this.audioContext.currentTime;
        this.playNote(600, now, 0.15, 0.1);
    }

    /**
     * Play victory fanfare (completion)
     */
    playVictory() {
        this.init();
        const now = this.audioContext.currentTime;

        // First chord (C major)
        this.playNote(523.25, now, 0.3, 0.15); // C
        this.playNote(659.25, now, 0.3, 0.15); // E
        this.playNote(783.99, now, 0.3, 0.15); // G

        // Second chord (F major)
        this.playNote(698.46, now + 0.15, 0.3, 0.15); // F
        this.playNote(880.00, now + 0.15, 0.3, 0.15); // A
        this.playNote(1046.50, now + 0.15, 0.3, 0.15); // C

        // Final chord (C major higher)
        this.playNote(1046.50, now + 0.3, 0.5, 0.4); // C
        this.playNote(1318.51, now + 0.3, 0.5, 0.4); // E
        this.playNote(1567.98, now + 0.3, 0.5, 0.4); // G
    }
}

export default new AudioManager();
