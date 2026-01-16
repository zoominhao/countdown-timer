/**
 * Timer Module
 * Handles countdown timer logic
 */

import audioManager from './audio.js';
import particleManager from './particles.js';
import uiManager from './ui.js';

class Timer {
    constructor() {
        this.totalSeconds = 0;
        this.remainingSeconds = 0;
        this.timerInterval = null;
        this.isPaused = false;
    }

    /**
     * Start the countdown timer
     * @param {number} minutes - Minutes to count down
     * @param {number} seconds - Seconds to count down
     * @returns {boolean} - Whether the timer started successfully
     */
    start(minutes, seconds) {
        this.totalSeconds = minutes * 60 + seconds;

        if (this.totalSeconds <= 0) {
            alert('Please enter a valid time!');
            return false;
        }

        this.remainingSeconds = this.totalSeconds;
        this.isPaused = false;

        // Clear existing interval
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        // Start countdown
        this.timerInterval = setInterval(() => this.tick(), 1000);
        this.updateDisplay();

        return true;
    }

    /**
     * Timer tick (called every second)
     */
    tick() {
        if (this.isPaused) return;

        if (this.remainingSeconds <= 0) {
            this.complete();
            return;
        }

        this.remainingSeconds--;
        this.updateDisplay();
    }

    /**
     * Update display and play sounds
     */
    updateDisplay() {
        const minutes = Math.floor(this.remainingSeconds / 60);
        const seconds = this.remainingSeconds % 60;

        // Update UI
        uiManager.updateTime(minutes, seconds);
        uiManager.animateSeconds();

        // Update progress bar
        const progress = ((this.totalSeconds - this.remainingSeconds) / this.totalSeconds) * 100;
        uiManager.updateProgress(progress);

        // Play sounds and apply warning style
        if (this.remainingSeconds <= 10 && this.remainingSeconds > 0) {
            uiManager.setWarningStyle(true);
            audioManager.playWarning();
        } else {
            uiManager.setWarningStyle(false);
            if (this.remainingSeconds > 0) {
                audioManager.playTick();
            }
        }
    }

    /**
     * Timer completion
     */
    complete() {
        clearInterval(this.timerInterval);

        // Show victory message
        uiManager.showMessage('🏆 VICTORY! BATTLE COMPLETED! 🏆');

        // Play victory sound
        audioManager.playVictory();

        // Create particle effects
        particleManager.createAll();
    }

    /**
     * Reset the timer
     */
    reset() {
        clearInterval(this.timerInterval);
        this.isPaused = false;
        this.totalSeconds = 0;
        this.remainingSeconds = 0;

        // Reset UI
        uiManager.resetProgress();
        uiManager.showSetup();
    }

    /**
     * Pause/Resume the timer
     */
    togglePause() {
        this.isPaused = !this.isPaused;
        return this.isPaused;
    }
}

export default new Timer();
