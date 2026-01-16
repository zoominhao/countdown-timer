/**
 * Main Application Module
 * Coordinates all modules and handles user interactions
 */

import timer from './timer.js';
import uiManager from './ui.js';

class App {
    constructor() {
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupEventListeners();
        uiManager.createStars();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Start button
        const startButton = document.getElementById('startButton');
        startButton.addEventListener('click', () => this.handleStart());

        // Reset button
        const resetButton = document.getElementById('resetButton');
        resetButton.addEventListener('click', () => this.handleReset());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    /**
     * Handle start button click
     */
    handleStart() {
        const { minutes, seconds } = uiManager.getInputValues();

        if (timer.start(minutes, seconds)) {
            uiManager.showCountdown();
        }
    }

    /**
     * Handle reset button click
     */
    handleReset() {
        timer.reset();
    }

    /**
     * Handle keyboard shortcuts
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyboard(e) {
        const setupSection = document.getElementById('setupSection');
        const countdownDisplay = document.getElementById('countdownDisplay');

        // Enter key to start
        if (e.key === 'Enter' && !setupSection.classList.contains('hidden')) {
            this.handleStart();
        }

        // Space key to pause (if implemented)
        if (e.key === ' ' && !countdownDisplay.classList.contains('hidden')) {
            e.preventDefault();
            const isPaused = timer.togglePause();
            // Could add UI feedback for pause state here
            console.log(isPaused ? 'Paused' : 'Resumed');
        }
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new App());
} else {
    new App();
}
