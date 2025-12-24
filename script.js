// DOM Elements
const time = document.getElementById('time');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const lapBtn = document.getElementById('lap');
const resetBtn = document.getElementById('reset');
const lapsList = document.getElementById('laps-list');

// Timer State
let msec = 0;
let sec = 0;
let min = 0;
let timeId = null;
let isRunning = false;
let laps = [];

/**
 * Formats time values with leading zeros
 * @param {number} value - The time value to format
 * @returns {string} - Formatted string with leading zero if needed
 */
const formatTime = (value) => {
    return value < 10 ? '0' + value : value;
};

/**
 * Formats the complete time string
 * @returns {string} - Formatted time string (MM : SS : MS)
 */
const getTimeString = () => {
    return `${formatTime(min)} : ${formatTime(sec)} : ${formatTime(msec)}`;
};

/**
 * Updates the time display with animation
 * Updates individual span elements to prevent wrapping
 */
const updateDisplay = () => {
    minutesEl.textContent = formatTime(min);
    secondsEl.textContent = formatTime(sec);
    millisecondsEl.textContent = formatTime(msec);
    
    // Add subtle animation
    time.classList.add('updating');
    setTimeout(() => {
        time.classList.remove('updating');
    }, 100);
};

/**
 * Main timer function that increments time
 */
const displayTime = () => {
    msec++;
    if (msec === 100) {
        msec = 0;
        sec++;
        if (sec === 60) {
            sec = 0;
            min++;
        }
    }
    updateDisplay();
};

/**
 * Enables/disables buttons based on timer state
 */
const updateButtonStates = () => {
    startBtn.disabled = isRunning;
    stopBtn.disabled = !isRunning;
    lapBtn.disabled = !isRunning;
};

/**
 * Records a lap time
 */
const recordLap = () => {
    if (!isRunning) return;
    
    const lapTime = {
        min: min,
        sec: sec,
        msec: msec,
        totalMs: min * 60000 + sec * 1000 + msec
    };
    
    laps.push(lapTime);
    renderLaps();
};

/**
 * Renders all laps in the list with highlighting
 */
const renderLaps = () => {
    lapsList.innerHTML = '';
    
    if (laps.length === 0) return;
    
    // Find fastest and slowest laps
    let fastestIndex = 0;
    let slowestIndex = 0;
    
    if (laps.length > 1) {
        for (let i = 1; i < laps.length; i++) {
            if (laps[i].totalMs < laps[fastestIndex].totalMs) {
                fastestIndex = i;
            }
            if (laps[i].totalMs > laps[slowestIndex].totalMs) {
                slowestIndex = i;
            }
        }
    }
    
    // Render each lap
    laps.forEach((lap, index) => {
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        
        // Add highlighting classes
        if (laps.length > 1) {
            if (index === fastestIndex) {
                lapItem.classList.add('fastest');
            }
            if (index === slowestIndex) {
                lapItem.classList.add('slowest');
            }
        }
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'lap-number';
        lapNumber.textContent = `Lap ${index + 1}`;
        
        const lapTime = document.createElement('span');
        lapTime.className = 'lap-time';
        lapTime.textContent = `${formatTime(lap.min)} : ${formatTime(lap.sec)} : ${formatTime(lap.msec)}`;
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        lapsList.appendChild(lapItem);
    });
    
    // Scroll to bottom to show latest lap
    lapsList.scrollTop = lapsList.scrollHeight;
};

/**
 * Starts the timer
 */
const startTimer = () => {
    // Prevent multiple intervals
    if (isRunning || timeId !== null) {
        return;
    }
    
    isRunning = true;
    updateButtonStates();
    timeId = setInterval(displayTime, 10);
};

/**
 * Stops the timer
 */
const stopTimer = () => {
    if (!isRunning) {
        return;
    }
    
    isRunning = false;
    if (timeId !== null) {
        clearInterval(timeId);
        timeId = null;
    }
    updateButtonStates();
};

/**
 * Resets the timer and clears all laps
 */
const resetTimer = () => {
    stopTimer();
    msec = 0;
    sec = 0;
    min = 0;
    laps = [];
    updateDisplay();
    lapsList.innerHTML = '';
    updateButtonStates();
};

// Event Listeners
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);

// Initialize button states
updateButtonStates();

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
    // Prevent default if spacebar is pressed (to avoid page scroll)
    if (e.code === 'Space') {
        e.preventDefault();
    }
    
    // Spacebar to start/stop
    if (e.code === 'Space' && !e.repeat) {
        if (isRunning) {
            stopTimer();
        } else {
            startTimer();
        }
    }
    
    // 'L' key for lap
    if (e.code === 'KeyL' && isRunning) {
        recordLap();
    }
    
    // 'R' key for reset
    if (e.code === 'KeyR' && !isRunning) {
        resetTimer();
    }
});
