# ⏱️ Stopwatch Timer

A modern, responsive stopwatch timer application built with pure HTML, CSS, and vanilla JavaScript. Features a clean, professional UI with lap recording, visual highlighting, and smooth animations.

![Stopwatch Timer](https://img.shields.io/badge/Status-Complete-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Table of Contents

- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Project Structure](#-project-structure)
- [Features Breakdown](#-features-breakdown)
- [Browser Compatibility](#-browser-compatibility)
- [Screenshots](#-screenshots)

## ✨ Features

### Core Functionality
- ⏱️ **Precise Timing**: Tracks minutes, seconds, and milliseconds (100ms precision)
- ▶️ **Start/Stop Controls**: Start and pause the timer with dedicated buttons
- 🔄 **Reset Function**: Reset timer to 00:00:00 and clear all recorded laps
- 📝 **Lap Recording**: Record multiple lap times while the timer is running
- 🎯 **Smart Button States**: Buttons automatically enable/disable based on timer state

### UI/UX Enhancements
- 🎨 **Modern Card Design**: Centered card container with rounded corners and soft shadows
- 🌈 **Gradient Background**: Beautiful purple gradient background
- 🔤 **Digital Font Display**: Monospace font with tabular numbers for consistent alignment
- 🎭 **Color-Coded Buttons**:
  - 🟢 **Start** - Green
  - 🔴 **Stop** - Red
  - 🔵 **Lap** - Blue
  - 🟡 **Reset** - Yellow
- ✨ **Smooth Animations**: Hover effects, active states, and subtle timer update animations
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop devices

### Advanced Features
- 🏆 **Lap Highlighting**: 
  - Fastest lap highlighted in green
  - Slowest lap highlighted in red
- 📜 **Scrollable Lap List**: View all recorded laps in a scrollable container
- ⌨️ **Keyboard Shortcuts**: Full keyboard support for all functions
- ♿ **Accessibility**: Focus states, high contrast, and proper button states
- 🛡️ **Error Prevention**: Prevents multiple intervals from running simultaneously

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox, gradients, animations, and responsive design
- **Vanilla JavaScript**: Pure JavaScript (ES6+) with no external dependencies

## 🚀 Getting Started

### Prerequisites

No prerequisites required! This is a pure client-side application that runs directly in your web browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. That's it! No build process or dependencies needed.

```bash
# If using Git
git clone <repository-url>
cd stopwatch-timer

# Simply open index.html in your browser
```

## 📖 Usage

### Basic Operations

1. **Start Timer**: Click the green "Start" button or press `Spacebar`
2. **Stop Timer**: Click the red "Stop" button or press `Spacebar` again
3. **Record Lap**: Click the blue "Lap" button or press `L` key while timer is running
4. **Reset Timer**: Click the yellow "Reset" button or press `R` key (when stopped)

### Timer Display

The timer displays time in the format: **MM : SS : MS**
- **MM**: Minutes (00-59)
- **SS**: Seconds (00-59)
- **MS**: Milliseconds (00-99)

The display uses:
- Monospace font for consistent character width
- Tabular numbers to prevent layout shifts
- Flexbox layout to ensure everything stays on one line
- No wrapping at any screen size

### Lap Recording

- Laps can only be recorded while the timer is running
- Each lap shows its number and recorded time
- The fastest lap is highlighted in green
- The slowest lap is highlighted in red
- All laps are cleared when you reset the timer

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Spacebar` | Start/Stop timer |
| `L` | Record lap (while running) |
| `R` | Reset timer (when stopped) |

## 📁 Project Structure

```
stopwatch-timer/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # Timer logic and functionality
├── README.md           # Project documentation
└── favicon.png         # Browser tab icon (if present)
```

## 🎯 Features Breakdown

### Timer Logic
- **Precision**: Updates every 10ms (100 times per second)
- **State Management**: Tracks running state to prevent multiple intervals
- **Time Calculation**: Properly handles minute, second, and millisecond rollovers

### Button States
- **Start**: Disabled when timer is running
- **Stop**: Disabled when timer is not running
- **Lap**: Disabled when timer is not running
- **Reset**: Always enabled (but only resets when timer is stopped)

### Lap System
- Records current time when lap button is clicked
- Calculates total milliseconds for comparison
- Automatically identifies fastest and slowest laps
- Displays laps in chronological order
- Scrollable list for many laps

### Responsive Design
- **Desktop**: Full-size display with optimal spacing
- **Tablet**: Adjusted font sizes and padding
- **Mobile**: Compact layout with touch-friendly buttons
- **Breakpoints**: 600px and 400px for optimal mobile experience

## 🌐 Browser Compatibility

This application works on all modern browsers:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

**Note**: Uses modern CSS features (Flexbox, CSS Grid, gradients) that may not work in very old browsers (IE11 and below).

## 📸 Screenshots

### Desktop View
- Centered card design with gradient background
- Large, readable timer display
- Color-coded action buttons
- Scrollable lap list

### Mobile View
- Responsive layout adapts to small screens
- Touch-friendly button sizes
- Optimized font sizes
- Maintains single-line timer display

## 🎓 Project Details

This project was built as a final project submission, demonstrating:
- Clean, maintainable code structure
- Modern web development practices
- Responsive design principles
- User experience considerations
- Accessibility features
- Professional UI/UX design

## 📝 Code Quality

- **Well-commented**: All functions include JSDoc-style comments
- **Modular**: Organized functions for maintainability
- **Error Prevention**: Guards against common issues (multiple intervals, invalid states)
- **Performance**: Efficient DOM updates and event handling
- **Accessibility**: Keyboard navigation and focus states

## 🔧 Customization

The application is easy to customize:

- **Colors**: Modify button colors in `style.css` (`.btn-start`, `.btn-stop`, etc.)
- **Fonts**: Change the timer font in `.time-display` CSS
- **Timing**: Adjust update interval in `script.js` (currently 10ms)
- **Layout**: Modify card width, padding, and spacing in CSS

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created as part of ELEC3-Aira Final Project.

---

**Enjoy using the Stopwatch Timer!** ⏱️✨

