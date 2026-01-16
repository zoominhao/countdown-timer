/**
 * Countdown Timer - Bundled Version
 * All modules combined for direct file opening
 */

// ==========================================
// Audio Manager
// ==========================================
const audioManager = {
    audioContext: null,

    init() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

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
    },

    playExplosion() {
        this.init();
        const now = this.audioContext.currentTime;

        // LOUD, crisp explosion sound
        // Initial impact - very loud sharp attack
        this.playNote(200, now, 0.9, 0.08);
        this.playNote(150, now, 0.8, 0.08);
        this.playNote(100, now, 0.7, 0.1);
        
        // High frequency crack - louder
        this.playNote(1500, now + 0.02, 0.7, 0.06);
        this.playNote(2000, now + 0.02, 0.6, 0.06);
        this.playNote(2500, now + 0.02, 0.5, 0.06);
        
        // Mid boom - stronger
        this.playNote(300, now + 0.05, 0.8, 0.12);
        this.playNote(250, now + 0.05, 0.7, 0.12);
        
        // Bass rumble - powerful
        this.playNote(80, now + 0.08, 0.6, 0.2);
        this.playNote(120, now + 0.1, 0.5, 0.2);
    }
};

// ==========================================
// Particle Manager
// ==========================================
const particleManager = {
    colors: ['#FFD700', '#FF6B6B', '#4CAF50', '#2196F3', '#FF00FF', '#00FFFF'],

    createAll() {
        this.createConfetti();
        this.createFireworks();
        this.createRisingParticles();
    },

    createConfetti() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.backgroundColor = this.colors[Math.floor(Math.random() * this.colors.length)];
                confetti.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                document.body.appendChild(confetti);

                setTimeout(() => confetti.remove(), 4000);
            }, i * 30);
        }
    },

    createFireworks() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createSingleFirework();
            }, i * 300);
        }
    },

    createSingleFirework() {
        const x = 20 + Math.random() * 60;
        const y = 20 + Math.random() * 40;

        for (let i = 0; i < 30; i++) {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = x + '%';
            firework.style.top = y + '%';
            firework.style.backgroundColor = this.colors[Math.floor(Math.random() * this.colors.length)];

            const angle = (Math.PI * 2 * i) / 30;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;

            firework.style.setProperty('--tx', `translate(${tx}px, ${ty}px)`);
            firework.style.animation = `fireworkExplode ${0.8 + Math.random() * 0.4}s ease-out forwards`;

            document.body.appendChild(firework);
            setTimeout(() => firework.remove(), 1500);
        }
    },

    createRisingParticles() {
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = (30 + Math.random() * 40) + '%';
                particle.style.bottom = '0';
                particle.style.backgroundColor = this.colors[Math.floor(Math.random() * this.colors.length)];
                particle.style.animation = `particleRise ${1.5 + Math.random()}s ease-out forwards`;
                particle.style.animationDelay = Math.random() * 0.3 + 's';
                document.body.appendChild(particle);

                setTimeout(() => particle.remove(), 2500);
            }, i * 50);
        }
    }
};

// ==========================================
// UI Manager
// ==========================================
const uiManager = {
    elements: null,

    init() {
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
    },

    showCountdown() {
        this.elements.setupSection.classList.add('hidden');
        this.elements.countdownDisplay.classList.remove('hidden');
        this.elements.progressBar.classList.remove('hidden');
        this.elements.buttonGroup.classList.remove('hidden');
    },

    showSetup() {
        this.elements.setupSection.classList.remove('hidden');
        this.elements.countdownDisplay.classList.add('hidden');
        this.elements.progressBar.classList.add('hidden');
        this.elements.buttonGroup.classList.add('hidden');
        this.elements.message.classList.remove('show');
    },

    updateTime(minutes, seconds) {
        this.elements.minutesDisplay.textContent = String(minutes).padStart(2, '0');
        this.elements.secondsDisplay.textContent = String(seconds).padStart(2, '0');
    },

    updateProgress(percentage) {
        this.elements.progressFill.style.width = percentage + '%';
    },

    resetProgress() {
        this.elements.progressFill.style.width = '0%';
    },

    animateSeconds() {
        this.elements.secondsDisplay.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.elements.secondsDisplay.style.transform = 'scale(1)';
        }, 200);
    },

    setWarningStyle(warning) {
        this.elements.secondsDisplay.style.color = warning ? '#FF6B6B' : '#333';
    },

    showMessage(text) {
        this.elements.message.textContent = text;
        this.elements.message.classList.add('show');
    },

    getInputValues() {
        return {
            minutes: parseInt(this.elements.minutesInput.value) || 0,
            seconds: parseInt(this.elements.secondsInput.value) || 0
        };
    },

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
};

// ==========================================
// Timer
// ==========================================
const timer = {
    totalSeconds: 0,
    remainingSeconds: 0,
    timerInterval: null,
    isPaused: false,
    startTime: null,
    pausedTime: 0,

    start(minutes, seconds) {
        this.totalSeconds = minutes * 60 + seconds;

        if (this.totalSeconds <= 0) {
            alert('Please enter a valid time!');
            return false;
        }

        this.remainingSeconds = this.totalSeconds;
        this.isPaused = false;
        this.startTime = Date.now();
        this.pausedTime = 0;

        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        this.timerInterval = setInterval(() => this.tick(), 100);
        this.updateDisplay();

        return true;
    },

    tick() {
        if (this.isPaused) return;

        // Calculate remaining time based on actual elapsed time
        const elapsed = Math.floor((Date.now() - this.startTime - this.pausedTime) / 1000);
        this.remainingSeconds = this.totalSeconds - elapsed;

        if (this.remainingSeconds <= 0) {
            this.remainingSeconds = 0;
            this.complete();
            return;
        }

        this.updateDisplay();
    },

    updateDisplay() {
        const minutes = Math.floor(this.remainingSeconds / 60);
        const seconds = this.remainingSeconds % 60;

        uiManager.updateTime(minutes, seconds);
        uiManager.animateSeconds();

        const progress = ((this.totalSeconds - this.remainingSeconds) / this.totalSeconds) * 100;
        uiManager.updateProgress(progress);

        // Only show warning style, no sound effects during countdown
        if (this.remainingSeconds <= 10 && this.remainingSeconds > 0) {
            uiManager.setWarningStyle(true);
        } else {
            uiManager.setWarningStyle(false);
        }
    },

    complete() {
        clearInterval(this.timerInterval);

        // Skeleton throws 3 bombs
        this.throwBomb();

        // Show message and particles after first explosion
        setTimeout(() => {
            uiManager.showMessage('⚔️ BATTLE COMPLETE! ⚔️');
            particleManager.createAll();
        }, 1200);
    },

    throwBomb() {
        const skeleton = document.getElementById('skeletonChar');
        
        // Predefined explosion positions (different locations)
        const positions = [
            { left: 30, top: 25 },  // Top left area
            { left: 70, top: 30 },  // Top right area
            { left: 50, top: 45 },  // Center
            { left: 25, top: 60 },  // Bottom left
            { left: 65, top: 55 },  // Bottom right
            { left: 45, top: 35 }   // Center-top
        ];

        // Throw 6 bombs rapidly
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                // Skeleton throwing animation
                skeleton.classList.add('throwing');
                
                // Create bomb element for this throw
                const bomb = document.createElement('div');
                bomb.className = 'bomb-projectile';
                
                // Set bomb target position using CSS variables
                bomb.style.setProperty('--target-x', positions[i].left + '%');
                bomb.style.setProperty('--target-y', positions[i].top + '%');
                
                document.body.appendChild(bomb);
                
                // Start bomb animation
                setTimeout(() => {
                    bomb.classList.add('flying');
                }, 10);
                
                // Explosion at target position
                setTimeout(() => {
                    audioManager.playExplosion();
                    this.createExplosionEffect(positions[i].left, positions[i].top);
                    bomb.remove();
                }, 350);

                // Reset skeleton animation
                setTimeout(() => {
                    skeleton.classList.remove('throwing');
                }, 400);
                
            }, i * 400); // Ultra fast rhythm - 0.4 seconds between each bomb
        }
    },

    createExplosionEffect(left, top) {
        const explosion = document.createElement('div');
        explosion.className = 'explosion-effect';
        
        explosion.style.left = left + '%';
        explosion.style.top = top + '%';
        document.body.appendChild(explosion);

        setTimeout(() => explosion.remove(), 800);
    },

    reset() {
        clearInterval(this.timerInterval);
        this.isPaused = false;
        this.totalSeconds = 0;
        this.remainingSeconds = 0;
        this.startTime = null;
        this.pausedTime = 0;
        uiManager.resetProgress();
        uiManager.showSetup();
    },

    togglePause() {
        this.isPaused = !this.isPaused;
        return this.isPaused;
    }
};

// ==========================================
// Application
// ==========================================
const app = {
    init() {
        uiManager.init();
        this.setupEventListeners();
        uiManager.createStars();
    },

    setupEventListeners() {
        const startButton = document.getElementById('startButton');
        startButton.addEventListener('click', () => this.handleStart());

        const resetButton = document.getElementById('resetButton');
        resetButton.addEventListener('click', () => this.handleReset());

        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    },

    handleStart() {
        const { minutes, seconds } = uiManager.getInputValues();

        if (timer.start(minutes, seconds)) {
            uiManager.showCountdown();
        }
    },

    handleReset() {
        timer.reset();
    },

    handleKeyboard(e) {
        const setupSection = document.getElementById('setupSection');
        const countdownDisplay = document.getElementById('countdownDisplay');

        if (e.key === 'Enter' && !setupSection.classList.contains('hidden')) {
            this.handleStart();
        }

        if (e.key === ' ' && !countdownDisplay.classList.contains('hidden')) {
            e.preventDefault();
            timer.togglePause();
        }
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}
