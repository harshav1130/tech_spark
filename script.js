
// --- THE DATABASE: 100 COMPUTER WORDS ---
const techWordsRaw = [
    "Algorithm", "Binary", "Cache", "Cookie", "Compiler", "Database", "Encryption", "Firewall", "Gigabyte", "Hardware",
    "Internet", "Java", "Kernel", "Linux", "Malware", "Network", "Output", "Pixel", "Python", "Router",
    "Server", "Software", "Trojan", "Unix", "Virus", "Windows", "Zip", "Array", "Boolean", "Class",
    "Debug", "Else", "Float", "Git", "HTML", "Integer", "JSON", "Loop", "Method", "Null",
    "Object", "Pointer", "Queue", "Recursion", "Stack", "Token", "Variable", "While", "XML", "Yield",
    "Android", "Bios", "Cloud", "Docker", "Email", "Floppy", "GPU", "HDMI", "Intel", "Joystick",
    "Keyboard", "Laptop", "Mouse", "Nvidia", "OLED", "Printer", "QWERTY", "RAM", "SSD", "Tablet",
    "USB", "VGA", "Wifi", "Xerox", "YouTube", "Zoom", "API", "Backend", "CSS", "DevOps",
    "Ethernet", "Frontend", "GUI", "HTTP", "IP_Addr", "JavaScript", "Kubernetes", "Localhost", "Modem", "NodeJS",
    "OpenSrc", "Phishing", "Query", "React", "SQL", "TCP/IP", "URL", "VPN", "Web", "XSS"
];

// State Management
let availableWords = [...techWordsRaw];
let calledWords = [];
let isSpinning = false;

// DOM Elements
const wordDisplay = document.getElementById('current-word-display');
const spinBtn = document.getElementById('spin-btn');
const calledListContainer = document.getElementById('called-list-container');
const remainingCountDisplay = document.getElementById('remaining-count');

// Sound Effects (Optional: You need actual mp3 files for this to work)
// const tickSound = new Audio('tick.mp3');
// const winSound = new Audio('win.mp3');

function spinTheWheel() {
    if (isSpinning || availableWords.length === 0) return;

    isSpinning = true;
    spinBtn.disabled = true;
    spinBtn.innerText = "SCANNING...";
    wordDisplay.classList.add('spinning-text');

    let animationDuration = 2500; // 2.5 seconds spin time
    let intervalTime = 70; // how fast words flicker

    // 1. The Jackpot Animation Loop
    let spinInterval = setInterval(() => {
        const randomPreviewIndex = Math.floor(Math.random() * availableWords.length);
        wordDisplay.innerText = availableWords[randomPreviewIndex].toUpperCase();
        // tickSound.play(); // Uncomment if you have sound
    }, intervalTime);

    // 2. Stopping the animation and picking the real word
    setTimeout(() => {
        clearInterval(spinInterval);
        finalizeWord();
    }, animationDuration);
}

function finalizeWord() {
    // Pick a random word from the remaining list
    const randomIndex = Math.floor(Math.random() * availableWords.length);
    const chosenWord = availableWords[randomIndex];

    // Remove from available, add to called
    availableWords.splice(randomIndex, 1);
    calledWords.push(chosenWord);

    // Update Display
    wordDisplay.classList.remove('spinning-text');
    wordDisplay.innerText = chosenWord.toUpperCase();
    // winSound.play(); // Uncomment if you have sound
    
    // Reset Button
    spinBtn.disabled = false;
    spinBtn.innerText = "GENERATE WORD";
    isSpinning = false;
    remainingCountDisplay.innerText = availableWords.length;

    updateHistoryBoard();

    if (availableWords.length === 0) {
        spinBtn.disabled = true;
        spinBtn.innerText = "GAME OVER";
        wordDisplay.innerText = "SYSTEM HALTED";
    }
}

function updateHistoryBoard() {
    // Clear current list
    calledListContainer.innerHTML = '';

    // Re-populate backwards so newest is first
    [...calledWords].reverse().forEach((word, index) => {
        const token = document.createElement('div');
        token.classList.add('called-token');
        token.innerText = word;
        // Add 'latest' class to the very first item in reversed list
        if (index === 0) {
            token.classList.add('latest');
        }
        calledListContainer.appendChild(token);
    });
}

// Initial setup
remainingCountDisplay.innerText = availableWords.length;
