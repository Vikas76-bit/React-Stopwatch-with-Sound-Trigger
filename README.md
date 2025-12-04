# ⏱️ React Stopwatch with Sound Trigger

A modern, feature-rich stopwatch application built with React that plays a sound alert when reaching a customizable target time. Features a stunning dark-themed UI with glassmorphism effects and smooth animations.

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### Core Functionality
- ⏱️ **Accurate Timer** - Displays elapsed time in MM:SS format
- ▶️ **Start/Stop Controls** - Smooth state management with disabled states
- 🔔 **Sound Trigger** - Plays a pleasant beep sound at target time using Web Audio API
- ↻ **Reset Function** - Instantly reset timer to 00:00
- ⚙️ **Custom Time Input** - Set your own target time for sound alerts

### Technical Highlights
- 🎯 **React Hooks** - Leverages `useState` and `useEffect` for state management
- 🔊 **Web Audio API** - Generates dual-tone beep sounds without external files
- 🧹 **Proper Cleanup** - useEffect cleanup prevents memory leaks
- 📱 **Responsive Design** - Works seamlessly on mobile and desktop

### Premium UI/UX
- 🎨 **Glassmorphism** - Modern frosted glass effect with backdrop blur
- 🌈 **Gradient Accents** - Beautiful cyan-to-purple color scheme
- ✨ **Micro-animations** - Smooth transitions and hover effects
- 🌙 **Dark Theme** - Professional dark mode design
- 💫 **Visual Feedback** - Container pulses when sound triggers
- 📊 **Status Indicator** - Live running/stopped state display

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Vikas76-bit/React-Stopwatch-with-Sound-Trigger.git
cd React-Stopwatch-with-Sound-Trigger
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎮 Usage

1. **Start Timer**: Click the "▶ Start" button to begin counting
2. **Stop Timer**: Click the "⏸ Stop" button to pause
3. **Reset Timer**: Click the "↻ Reset" button to return to 00:00
4. **Set Custom Alert**: Enter desired seconds in the "Trigger at" input field
5. **Sound Alert**: When the timer reaches your target time, you'll hear a beep and see a visual pulse effect

## 🛠️ Built With

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties and animations
- **Web Audio API** - Sound generation
- **Google Fonts** - Inter & JetBrains Mono typography

## 📁 Project Structure

```
React-Stopwatch-with-Sound-Trigger/
├── src/
│   ├── App.jsx          # Main stopwatch component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles and design system
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # Project documentation
```

## 🎯 Key Implementation Details

### State Management
```javascript
const [seconds, setSeconds] = useState(0);        // Timer value
const [isRunning, setIsRunning] = useState(false); // Running state
const [targetTime, setTargetTime] = useState(10);  // Alert trigger time
const [hasTriggered, setHasTriggered] = useState(false); // Alert state
```

### Timer Logic (useEffect)
```javascript
useEffect(() => {
  let interval = null;
  if (isRunning) {
    interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);
  }
  return () => clearInterval(interval); // Cleanup
}, [isRunning]);
```

### Sound Trigger (useEffect)
```javascript
useEffect(() => {
  if (seconds === targetTime && isRunning && !hasTriggered) {
    playSound(); // Web Audio API
    setHasTriggered(true);
  }
}, [seconds, targetTime, isRunning, hasTriggered]);
```

## 🎨 Design System

The application uses a carefully crafted design system with:
- **Color Palette**: Dark theme with cyan and purple accents
- **Typography**: Inter for UI, JetBrains Mono for timer
- **Animations**: Smooth transitions, pulses, and glow effects
- **Glassmorphism**: Backdrop blur and transparency layers

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Features Showcase

- ✅ Display elapsed seconds
- ✅ Start and Stop buttons
- ✅ Sound trigger at customizable time
- ✅ useEffect for timer and cleanup
- ✅ Reset functionality (Bonus)
- ✅ Custom time input (Bonus)
- ✅ Premium UI with animations
- ✅ Responsive design
- ✅ Status indicator
- ✅ Visual feedback on sound trigger

## 👨‍💻 Developer

**Vikas Babu**

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing library
- Vite team for the blazing-fast build tool
- Google Fonts for beautiful typography

---

⭐ If you found this project helpful, please give it a star!
