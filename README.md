# ⚔️ Countdown Timer - Supercell Style

A stunning countdown timer inspired by Supercell games (Clash Royale, Clash of Clans, Brawl Stars) with particle effects, audio feedback, and character animations.

![Supercell Style](assets/images/Splash.PNG)

## 🎮 Features

- ⚔️ **Supercell Game Design** - Vibrant colors, 3D buttons, game-like UI
- 💣 **Character Animation** - Skeleton throws bomb when countdown ends
- 🎆 **Particle Effects** - Confetti, fireworks, and rising particles
- 🔊 **Victory Audio** - Triumphant fanfare (3x loop)
- 📊 **Progress Bar** - Visual countdown progress
- ⚠️ **Warning System** - Last 10 seconds highlight (no sound)
- 📱 **Responsive** - Works on all devices
- ⌨️ **Keyboard Shortcuts** - Enter to start, Space to pause

## 🚀 Quick Start

1. **Open** - Double-click `index.html`
2. **Set Time** - Enter minutes and seconds (e.g., 05:00)
3. **Start** - Click "🚀 Start Battle" or press **Enter**
4. **Enjoy** - Watch the skeleton throw a bomb when time's up! 💣

## 📁 Project Structure

```
countdown-timer/
├── index.html              # Main page
├── css/
│   └── styles.css         # All styles & animations
├── js/
│   └── main.js            # All logic (bundled)
├── assets/
│   └── images/            # Backgrounds & characters
└── README.md
```

## 🏗️ Architecture

**Single Responsibility Principle** with modular design:

- **Audio Manager** - Victory sound effects (Web Audio API)
- **Particle Manager** - Confetti, fireworks, rising particles
- **UI Manager** - DOM updates, display control
- **Timer** - Countdown logic, state management
- **App Controller** - Event handling, coordination

## ⌨️ Controls

| Key | Action |
|-----|--------|
| **Enter** | Start countdown |
| **Space** | Pause/Resume |

## 🎨 Customization

### Change Colors
Edit `css/styles.css`:
```css
body {
    background-image: url('../assets/images/Splash.PNG');
}
```

### Adjust Victory Sound
Edit `js/main.js` - modify `playVictory()`:
```javascript
for (let repeat = 0; repeat < 3; repeat++) {  // Change loop count
```

### Modify Particles
Edit `js/main.js` - in `particleManager`:
```javascript
for (let i = 0; i < 50; i++) {  // Change particle count
```

## 🌟 Supercell Elements

- 👑 Crown & Gems (Clash Royale decorations)
- 💀 Skeleton Character (animated)
- 💣 Bomb Throwing Animation
- 🏆 Battle Complete Message
- ⭐ Golden Text Effects
- 🎯 Progress Indicator

## 🔧 Technologies

- **HTML5** - Structure
- **CSS3** - Animations (keyframes, transforms)
- **JavaScript ES6** - Logic
- **Web Audio API** - Sound synthesis
- **SVG** - Character graphics

## 📱 Browser Support

✅ Chrome 60+ | Firefox 55+ | Safari 11+ | Edge 79+

## 💡 Usage Examples

**Study Timer** - 25 min Pomodoro
**Game Timer** - 3 min battle rounds
**Cooking** - 5 min noodles
**Workout** - HIIT intervals

## 🎯 Development

### Run Locally
```bash
# Option 1: Direct open
open index.html

# Option 2: Local server (recommended)
python -m http.server 8000
# or
npx http-server
```

### File Organization
- `js/main.js` - All modules bundled for easy deployment
- `js/app.js, timer.js, ui.js, audio.js, particles.js` - Modular source (for development)

## 📝 Notes

- No build process required
- Works offline
- Pure vanilla JavaScript (no frameworks)
- Fully self-contained

## 🙏 Credits

Inspired by **Supercell** games:
- Clash Royale
- Clash of Clans
- Brawl Stars
- Boom Beach

---

**Ready for battle? ⚔️💣🏆**
