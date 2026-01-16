/**
 * UI Module
 * Handles all UI updates and DOM manipulations
 */

class UIManager {
    constructor() {
        this.elements = {
            setupSection: document.getElementById('setupSection'),
            countdownDisplay: document.getElementById('countdownDisplay'),
            progressBar: document.getElementById('progressBar'),
            progressFill: document.getElementById('progressFill'),
            buttonGroup: document.getElementById('buttonGroup'),
            message: document.getElementById('message'),
            minutesDisplay: document.getElementById('minutes'),
            secondsDisplay: document.getElementById('seconds'),
            minutesInput: document.getElementById('minutesInput'),
            secondsInput: document.getElementById('secondsInput')
        };
    }

    /**
     * Show countdown display and hide setup
     */
    showCountdown() {
        this.elements.setupSection.classList.add('hidden');
        this.elements.countdownDisplay.classList.remove('hidden');
        this.elements.progressBar.classList.remove('hidden');
        this.elements.buttonGroup.classList.remove('hidden');
    }

    /**
     * Show setup and hide countdown
     */
    showSetup() {
        this.elements.setupSection.classList.remove('hidden');
        this.elements.countdownDisplay.classList.add('hidden');
        this.elements.progressBar.classList.add('hidden');
        this.elements.buttonGroup.classList.add('hidden');
        this.elements.message.classList.remove('show');
    }

    /**
     * Update time display
     * @param {number} minutes - Minutes to display
     * @param {number} seconds - Seconds to display
     */
    updateTime(minutes, seconds) {
        this.elements.minutesDisplay.textContent = String(minutes).padStart(2, '0');
        this.elements.secondsDisplay.textContent = String(seconds).padStart(2, '0');
    }

    /**
     * Update progress bar
     * @param {number} percentage - Progress percentage (0-100)
     */
    updateProgress(percentage) {
        this.elements.progressFill.style.width = percentage + '%';
    }

    /**
     * Reset progress bar
     */
    resetProgress() {
        this.elements.progressFill.style.width = '0%';
    }

    /**
     * Animate seconds number
     */
    animateSeconds() {
        this.elements.secondsDisplay.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.elements.secondsDisplay.style.transform = 'scale(1)';
        }, 200);
    }

    /**
     * Apply warning style to seconds
     * @param {boolean} warning - Whether to show warning style
     */
    setWarningStyle(warning) {
        this.elements.secondsDisplay.style.color = warning ? '#FF6B6B' : '#333';
    }

    /**
     * Show completion message
     * @param {string} text - Message text to display
     */
    showMessage(text) {
        this.elements.message.textContent = text;
        this.elements.message.classList.add('show');
    }

    /**
     * Get input values
     * @returns {{minutes: number, seconds: number}}
     */
    getInputValues() {
        return {
            minutes: parseInt(this.elements.minutesInput.value) || 0,
            seconds: parseInt(this.elements.secondsInput.value) || 0
        };
    }

    /**
     * Create background stars
     */
    createStars() {
        const starsContainer = document.getElementById('stars');
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            starsContainer.appendChild(star);
        }
    }
}

export default new UIManager();
