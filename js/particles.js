/**
 * Particles Module
 * Handles all particle effects (confetti, fireworks, rising particles)
 */

class ParticleManager {
    constructor() {
        this.colors = ['#FFD700', '#FF6B6B', '#4CAF50', '#2196F3', '#FF00FF', '#00FFFF'];
    }

    /**
     * Create all particle effects
     */
    createAll() {
        this.createConfetti();
        this.createFireworks();
        this.createRisingParticles();
    }

    /**
     * Create confetti falling from top
     */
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
    }

    /**
     * Create firework explosions
     */
    createFireworks() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createSingleFirework();
            }, i * 300);
        }
    }

    /**
     * Create a single firework explosion
     */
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
    }

    /**
     * Create rising particles from bottom
     */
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
}

export default new ParticleManager();
