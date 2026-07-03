/**
 * Sameer OS v3.0 - Production-grade Core Script Engine
 * Implements high-fidelity terminal interactions, customized themes, audio synthesis,
 * embedded games, and complete layout commands with Vanilla JS.
 */

// ==========================================================================
// 1. DATA STORES: SKILLS, PROJECTS, QUOTES & JOKES
// ==========================================================================

const SKILLS_DATA = [
    { name: "Java", level: 90 }, { name: "Python", level: 85 },
    { name: "JavaScript", level: 88 }, { name: "HTML", level: 95 },
    { name: "CSS", level: 92 }, { name: "React", level: 80 },
    { name: "Node.js", level: 78 }, { name: "Express", level: 82 },
    { name: "Flask", level: 75 }, { name: "MongoDB", level: 80 },
    { name: "MySQL", level: 85 }, { name: "TensorFlow", level: 70 },
    { name: "Machine Learning", level: 75 }, { name: "Git", level: 88 },
    { name: "GitHub", level: 90 }
];

const PROJECTS_DATA = [
    {
        id: 1,
        title: "Gadget Advisor",
        desc: "Advanced automated data processing pipeline providing cross-platform component performance analysis and hardware verification metrics.",
        tech: ["Python", "Data Analytics", "Scikit-Learn"],
        github: "https://github.com",
        live: "https://google.com"
    },
    {
        id: 2,
        title: "AI Traffic Monitoring",
        desc: "Real-time edge-optimized computer vision infrastructure built to parse high-density stream video traffic and calculate vehicle load factors.",
        tech: ["TensorFlow", "OpenCV", "Python"],
        github: "https://github.com",
        live: "https://google.com"
    },
    {
        id: 3,
        title: "Satellite Image Segmentation",
        desc: "Distributed deep convolutional neural network architectures optimized on Google Colab clusters to generate semantic masks of environmental topography.",
        tech: ["PyTorch", "UNet", "Hadoop Ecosystem"],
        github: "https://github.com",
        live: "https://google.com"
    },
    {
        id: 4,
        title: "Wanderlust",
        desc: "Dynamic comprehensive client-server mapping database application featuring custom cluster markers and state persistence.",
        tech: ["JavaScript", "Node.js", "MongoDB"],
        github: "https://github.com",
        live: "https://google.com"
    }
];

const QUOTES_DATA = [
    "Talk is cheap. Show me the code. — Linus Torvalds",
    "Programs must be written for people to read, and only incidentally for machines to execute. — Abelson & Sussman",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. — Martin Fowler",
    "First, solve the problem. Then, write the code. — John Johnson",
    "Experience is the name everyone gives to their mistakes. — Oscar Wilde",
    "Simplicity is the soul of efficiency. — Austin Freeman",
    "Code is like humor. When you have to explain it, it’s bad. — Cory House",
    "Before software can be reusable it first has to be usable. — Ralph Johnson",
    "Make it work, make it right, make it fast. — Kent Beck",
    "Fix the cause, not the symptom. — Steve Maguire",
    "Strive for simplicity with clarity. — Unknown",
    "The best way to predict the future is to invent it. — Alan Kay",
    "Most good programmers do programming not because they expect to get paid, but because it is fun to learn. — Linus Torvalds",
    "Software is a great combination between artistry and engineering. — Bill Gates",
    "There are only two hard things in Computer Science: cache invalidation and naming things. — Phil Karlton",
    "Complexity is the enemy of execution. — Unknown",
    "Computers are good at following instructions, but not at reading your mind. — Donald Knuth",
    "Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away. — Antoine de Saint-Exupéry",
    "Testing leads to failure, and failure leads to understanding. — MythBusters",
    "Walking on water and developing software from a specification are easy if both are frozen. — Edward V. Berard",
    "Debugging is twice as hard as writing the code in the first place. — Brian Kernighan",
    "Good code is its own best documentation. — Steve McConnell",
    "Software and cathedrals are much the same — first we build them, then we pray. — Sam Redwine",
    "Computer science is no more about computers than astronomy is about telescopes. — Edsger W. Dijkstra",
    "If you automate a mess, you get an automated mess. — Rod Michael",
    "Optimism is an occupational hazard of programming: feedback is the treatment. — Kent Beck",
    "The function of a good software engineer is to create abstractions that simplify execution. — Unknown",
    "Simplicity is prerequisite for reliability. — Edsger W. Dijkstra",
    "Efficiency is intelligent laziness. — Unknown",
    "A primary long-term engineer metric is structural integrity, not feature velocity. — Unknown"
];

const JOKES_DATA = [
    "Why do programmers wear glasses? Because they can't C#.",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
    "There are 10 types of people in the world: those who understand binary, and those who don't.",
    "Why did the programmer quit his job? Because he didn't get arrays.",
    "['hip', 'hip'] (hop!)",
    "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'",
    "Why do Java developers wear glasses? Because they don't C#.",
    "To understand what recursion is, you must first understand what recursion is.",
    "What is a programmer's favorite hangout place? Foo Bar.",
    "Why did the database administrator leave the restaurant? There were too many tables.",
    "How do you check if a webpage is secure? Check for bugs.",
    "What do you call an optimized JavaScript developer? A script wizard.",
    "Why was the server sweating? It had too many hot updates.",
    "What is an AI's favorite snack? Microchips.",
    "Why was the CSS developer unhappy? Lack of margin in life.",
    "Why do computers love network switches? For the routing options.",
    "Why did the developer go broke? Because he used up all his cache.",
    "What do loops and racetracks have in common? Condition statements.",
    "Why was the developer constantly tired? Too many async processes.",
    "What do Git branches and trees have in common? Merging operations.",
    "Why did the variable go to therapy? It lost its identity context.",
    "What is a front-end developer's primary directive? Keep the DOM responsive.",
    "Why did the function refuse to compile? It lacked proper closure.",
    "How do structural engineers debug code? One layer at a time.",
    "Why do machine learning modules hate tight spaces? Overfitting tendencies.",
    "What do you call a group of 8 bugs? A nibble of issues.",
    "Why are programming paradigms like religions? Everyone thinks theirs is the absolute path.",
    "Why do developers prefer dark mode? Because light attracts bugs.",
    "What happens when a script breaks down? It throws a major fit.",
    "Why did the developer code in his sleep? He wanted to execute his dreams."
];

// ==========================================================================
// 2. STATE MANAGEMENT & DOM INITIALIZATION
// ==========================================================================

const state = {
    audioEnabled: false,
    commandHistory: [],
    historyIndex: -1,
    matrixActive: false,
    activeGame: null,
    visitorCount: 1337 // Static baseline counter simulation
};

// DOM References
const terminalBody = document.getElementById('terminalBody');
const terminalOutput = document.getElementById('terminalOutput');
const bootSequence = document.getElementById('bootSequence');
const promptRow = document.getElementById('promptRow');
const terminalInput = document.getElementById('terminalInput');
const suggestionBox = document.getElementById('suggestionBox');
const liveClock = document.getElementById('liveClock');
const audioToggle = document.getElementById('audioToggle');
const fullscreenToggle = document.getElementById('fullscreenToggle');
const matrixCanvas = document.getElementById('matrixCanvas');

// Fully complete command list mapping
const COMMANDS = [
    'help', 'about', 'skills', 'projects', 'education', 'experience', 'resume', 
    'contact', 'github', 'linkedin', 'leetcode', 'gadgetadvisor', 'whoami', 
    'pwd', 'date', 'time', 'clear', 'theme green', 'theme blue', 'theme amber', 
    'theme purple', 'theme white', 'banner', 'coffee', 'joke', 'quote', 'secret', 
    'matrix', 'hack nasa', 'hack google', 'hack microsoft', 'profile', 
    'download resume', 'open 1', 'open 2', 'open 3', 'open 4', 'weather', 'fact'
];

// ==========================================================================
// 3. SYNTHESIZED SOUND CONTROLLER (LIGHTWEIGHT AUDIO API)
// ==========================================================================

let audioCtx = null;
function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playTone(freq, type, duration, volume) {
    if (!state.audioEnabled) return;
    try {
        initAudio();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) { console.error("Audio playback error: ", e); }
}

const sound = {
    type: () => playTone(800, 'square', 0.03, 0.05),
    success: () => {
        playTone(523.25, 'sine', 0.1, 0.1);
        setTimeout(() => playTone(659.25, 'sine', 0.15, 0.1), 100);
    },
    error: () => {
        playTone(180, 'sawtooth', 0.3, 0.15);
    },
    boot: () => {
        playTone(261.63, 'sine', 0.2, 0.1);
        setTimeout(() => playTone(392.00, 'sine', 0.2, 0.1), 150);
        setTimeout(() => playTone(523.25, 'sine', 0.4, 0.15), 300);
    }
};

// ==========================================================================
// 4. UTILITIES, CLOCK, AND AUTO-SUGGESTION SYSTEM
// ==========================================================================

function updateClock() {
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// Auto focus management wrapper
function focusInput() {
    if (!state.matrixActive) terminalInput.focus();
}
window.addEventListener('click', focusInput);

// Keyboard handling for inline tab auto-suggestions
terminalInput.addEventListener('input', () => {
    const val = terminalInput.value.trim().toLowerCase();
    if (!val) {
        suggestionBox.textContent = "";
        return;
    }
    const match = COMMANDS.find(c => c.startsWith(val));
    if (match && match !== val) {
        suggestionBox.textContent = val + match.substring(val.length);
    } else {
        suggestionBox.textContent = "";
    }
});

// ==========================================================================
// 5. ENGINE BOOT SEQUENCE SCRIPTING
// ==========================================================================

const BOOT_LINES = [
    { text: "Booting Sameer OS v3.0...", delay: 100 },
    { text: "Loading Core Linux Kernel architecture modules...", delay: 200 },
    { text: "████████████████████ 100% Loaded.", delay: 300 },
    { text: "Initializing High-Performance Computational AI Infrastructure Engine...", delay: 150 },
    { text: "Establishing secure sockets to GitHub repositories...", delay: 200 },
    { text: "Fetching deployment indexes, metrics, and project configurations...", delay: 150 },
    { text: "Systems Check: OPTIMAL.", delay: 100 },
    { text: "Welcome Visitor. Authenticated as guest@sameer.iit.", delay: 200 },
    { text: "Type 'help' inside the prompt block to view available commands.", delay: 100 }
];

async function runBootSequence() {
    sound.boot();
    for (const line of BOOT_LINES) {
        const lineEl = document.createElement('p');
        lineEl.className = "muted-text";
        bootSequence.appendChild(lineEl);
        
        // Asynchronous structural typing effect simulation
        for (let i = 0; i < line.text.length; i++) {
            lineEl.textContent += line.text[i];
            if (state.audioEnabled && i % 3 === 0) sound.type();
            await new Promise(r => setTimeout(r, 12));
        }
        await new Promise(r => setTimeout(r, line.delay));
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
    
    // Smooth disclosure transition of interactive shell interface
    setTimeout(() => {
        promptRow.classList.remove('hidden');
        focusInput();
    }, 300);
}

// ==========================================================================
// 6. CORE COMMAND CONTROLLER & STRUCTURAL RENDERERS
// ==========================================================================

function printOutput(htmlContent, isError = false) {
    const outputLine = document.createElement('div');
    outputLine.className = isError ? "error-text" : "";
    outputLine.innerHTML = htmlContent;
    terminalOutput.appendChild(outputLine);
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

function clearTerminal() {
    terminalOutput.innerHTML = "";
    bootSequence.innerHTML = "";
    suggestionBox.textContent = "";
}

function handleCommand(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    // Save state history values
    if (cmd.length > 0) {
        state.commandHistory.push(cmdRaw);
        state.historyIndex = state.commandHistory.length;
    }

    // Direct echo of execution query context line parameters
    printOutput(`<p><span class="muted-text">sameer@iit:~$</span> <span class="accent-text">${cmdRaw}</span></p>`);

    if (state.activeGame) {
        printOutput("Terminating active minigame sub-process context pipeline.", true);
        state.activeGame = null;
    }

    // Complete Switch Router Matrix evaluation
    if (cmd === 'help') {
        renderHelp();
    } else if (cmd === 'about' || cmd === 'profile') {
        renderAbout();
    } else if (cmd === 'skills') {
        renderSkills();
    } else if (cmd === 'projects') {
        renderProjects();
    } else if (cmd === 'education') {
        printOutput(`
            <p class="accent-text">### EDUCATION MATRIX</p>
            <p><strong>Indian Institute of Technology (IIT)</strong></p>
            <p class="muted-text">Bachelor in Computer Science and Data Analytics Engineering Portfolio track</p>
            <p class="muted-text">Key Specializations: Machine Learning Architectures, Distributed Micro-kernels, Big Data Pipeline Computations.</p>
        `);
    } else if (cmd === 'experience') {
        printOutput(`
            <p class="accent-text">### PROFESSIONAL EXPERIENCE HISTORY</p>
            <p><strong>Open Source System Contributor & Data Analyst Architecture Track</strong></p>
            <p class="muted-text">Engineered optimization paradigms using Python pipelines, implemented custom state machines, and fine-tuned predictive machine learning configurations.</p>
        `);
    } else if (cmd === 'resume' || cmd === 'download resume') {
        printOutput("<p class='success-text'>Initializing modern background system resume extraction download pipeline...</p>");
        // Simulated deployment payload extraction file action triggers
        const link = document.createElement('a');
        link.href = '#';
        link.download = 'Sameer_IIT_Resume.pdf';
        printOutput("<p class='muted-text'>File system intercept completed successfully. [Simulated Download Triggered]</p>");
    } else if (cmd === 'contact') {
        renderContact();
    } else if (cmd === 'github') {
        printOutput("<p>Routing securely to <a href='https://github.com/samreaver' target='_blank' class='accent-text'>GitHub Profile Portal</a>...</p>");
    } else if (cmd === 'linkedin') {
        printOutput("<p>Routing securely to <a href='https://linkedin.com/samreaver' target='_blank' class='accent-text'>LinkedIn Network System</a>...</p>");
    } else if (cmd === 'leetcode') {
        printOutput("<p>Routing securely to <a href='https://leetcode.com/u/Samreaver/' target='_blank' class='accent-text'>LeetCode Competitive Engineering Matrix</a>...</p>");
    } else if (cmd === 'gadgetadvisor') {
        printOutput("<p>Loading project target module specifications... Opening <a href='https://gadgetadvisor.onrender.com/' target='_blank' class='accent-text'>Gadget Advisor Pipeline</a></p>");
    } else if (cmd === 'whoami') {
        printOutput(`<p class="accent-text">guest@sameer.iit.net | Node: ${navigator.platform} | Network Status: SECURE</p>`);
    } else if (cmd === 'pwd') {
        printOutput("<p class='muted-text'>/usr/sameer/home/portfolio_v3.0</p>");
    } else if (cmd === 'date') {
        printOutput(`<p>${new Date().toDateString()}</p>`);
    } else if (cmd === 'time') {
        printOutput(`<p>${new Date().toLocaleTimeString()}</p>`);
    } else if (cmd === 'clear') {
        clearTerminal();
    } else if (cmd.startsWith('theme ')) {
        const targetTheme = cmd.split(' ')[1];
        setTheme(targetTheme);
    } else if (cmd === 'banner') {
        renderBanner();
    } else if (cmd === 'coffee') {
        renderCoffee();
    } else if (cmd === 'joke') {
        const rJ = JOKES_DATA[Math.floor(Math.random() * JOKES_DATA.length)];
        printOutput(`<p class="warn-text">⚡ ${rJ}</p>`);
    } else if (cmd === 'quote') {
        const rQ = QUOTES_DATA[Math.floor(Math.random() * QUOTES_DATA.length)];
        printOutput(`<p class="muted-text" style="font-style: italic;">" ${rQ} "</p>`);
    } else if (cmd === 'secret') {
        printOutput(`
            <p class="success-text">🎉 Congratulations! You have intercepted and decrypted the structural hidden developer mode layer.</p>
            <p class="muted-text">Sameer OS Platform Architecture Core Version 3.0.0. Engineered exclusively using premium Vanilla JavaScript, CSS variables, and HTML5 canvas engines.</p>
        `);
    } else if (cmd === 'matrix') {
        startMatrixRain();
    } else if (cmd.startsWith('hack ')) {
        const target = cmdRaw.substring(5);
        runFakeHacking(target);
    } else if (cmd.startsWith('open ')) {
        const pId = parseInt(cmd.split(' ')[1]);
        const proj = PROJECTS_DATA.find(p => p.id === pId);
        if (proj) {
            printOutput(`<p class='success-text'>Opening Live System Preview links for ${proj.title}...</p>`);
            window.open(proj.live, '_blank');
        } else {
            printOutput("<p class='error-text'>Error: Project index payload mapping node validation failed. Provide integer arguments [1-4].</p>", true);
        }
    } else if (cmd === 'weather') {
        printOutput(`
            <p class="accent-text">### METEOROLOGICAL TELEMETRY LAYER</p>
            <p>Location: Muzaffarpur, Bihar, India | Condition: Ambient Digital Architecture Operations</p>
            <p class="muted-text">Temperature Sensors reading: 28°C | Status Indicators: CALM</p>
        `);
    } else if (cmd === 'fact') {
        const structuralFacts = [
            "The first computer bug was a real physical moth trapped inside a Harvard Mark II relay system in 1947.",
            "The total complexity architecture lines of space shuttle code contained fewer files than an ordinary modern web browser base compilation.",
            "Git architecture nodes utilize cryptographic SHA-1 hashes to securely verify structural block data states across distributed networks.",
            "Vanilla JavaScript execution processing inside high-end V8 runtime environments can run millions of operations per millisecond."
        ];
        printOutput(`<p class="accent-text">💡 System Fact Engine: ${structuralFacts[Math.floor(Math.random() * structuralFacts.length)]}</p>`);
    } else {
        printOutput(`<p class="error-text">Command terminal intercept error: Reference token command "${cmdRaw}" not found. Type 'help' to review system structural routes.</p>`, true);
        sound.error();
    }
}

// ==========================================================================
// 7. COMPONENT SUB-RENDERERS (MARKDOWN GENERATION PATTERNS)
// ==========================================================================

function renderBanner() {
    printOutput(`<pre class="ascii-art accent-text">
███████╗ █████╗ ███╗   ███╗███████╗███████╗██████╗      ██████╗ ███████╗
██╔════╝██╔══██╗████╗ ████║██╔════╝██╔════╝██╔══██╗    ██╔═══██╗██╔════╝
███████╗███████║██╔████╔██║█████╗  █████╗  ██████╔╝    ██║   ██║███████╗
╚════██║██╔══██║██║╚██╔╝██║██╔══╝  ██╔══╝  ██╔══██╗    ██║   ██║╚════██║
███████║██║  ██║██║ ╚═╝ ██║███████╗███████╗██║  ██║    ╚██████╔╝███████║
╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚══════╝╚═╝  ╚═╝     ╚═════╝ ╚══════╝
    </pre>
    <p class="muted-text" style="text-align:center;">--- Sameer OS Premium Interactive Command Terminal Engine v3.0 ---</p>
    `);
}

function renderHelp() {
    printOutput(`
        <p class="accent-text">### SYSTEM CAPABILITIES COMMAND DIRECTORY</p>
        <div class="help-grid">
            <div class="help-item"><span>about / profile</span><span class="muted-text">Developer Profile</span></div>
            <div class="help-item"><span>skills</span><span class="muted-text">Interactive Matrix</span></div>
            <div class="help-item"><span>projects</span><span class="muted-text">View Portfolios</span></div>
            <div class="help-item"><span>open [1-4]</span><span class="muted-text">Launch Live System</span></div>
            <div class="help-item"><span>education</span><span class="muted-text">Academic Matrix</span></div>
            <div class="help-item"><span>experience</span><span class="muted-text">Work Telemetry</span></div>
            <div class="help-item"><span>resume</span><span class="muted-text">Extract Profile PDF</span></div>
            <div class="help-item"><span>contact</span><span class="muted-text">Social Hub Routes</span></div>
            <div class="help-item"><span>matrix</span><span class="muted-text">Launch Matrix Mode</span></div>
            <div class="help-item"><span>hack [target]</span><span class="muted-text">Entertainment Hack</span></div>
            <div class="help-item"><span>theme [color]</span><span class="muted-text">green/blue/amber/purple/white</span></div>
            <div class="help-item"><span>joke / quote</span><span class="muted-text">Database Snippets</span></div>
            <div class="help-item"><span>weather / fact</span><span class="muted-text">Real-time Telemetry</span></div>
            <div class="help-item"><span>clear</span><span class="muted-text">Wipe Console Logs</span></div>
        </div>
    `);
}

function renderAbout() {
    printOutput(`
        <div class="about-grid">
            <p><strong>Name Identity Reference:</strong> Sameer</p>
            <p><strong>Institutional Location:</strong> IIT (Indian Institute of Technology)</p>
            <p><strong>Primary Core Focus:</strong> Full-Stack Software Engineering, Machine Learning Pipelines, Algorithms</p>
            <p><strong>Career Objective Status:</strong> Developing secure, highly-scalable, production-quality systems that balance engineering clean code parameters with intuitive interactive design layouts.</p>
        </div>
    `);
}

function renderSkills() {
    let html = `<p class="accent-text">### TECHNICAL CAPABILITIES INTERACTIVE PROGRESS MATRIX</p><div class="skill-matrix">`;
    SKILLS_DATA.forEach(s => {
        html += `
            <div class="skill-row">
                <div class="skill-meta"><span>${s.name}</span><span class="muted-text">${s.level}%</span></div>
                <div class="progress-track"><div class="progress-bar" data-level="${s.level}%"></div></div>
            </div>
        `;
    });
    html += `</div>`;
    printOutput(html);

    // Trigger progressive engineering transition widths post architecture injection
    setTimeout(() => {
        const bars = terminalOutput.querySelectorAll('.progress-bar');
        bars.forEach(b => {
            b.style.width = b.getAttribute('data-level');
        });
    }, 50);
}

function renderProjects() {
    let html = `<p class="accent-text">### CAPSTONE SOFTWARE INFRASTRUCTURE TARGETS</p><div class="projects-wrapper">`;
    PROJECTS_DATA.forEach(p => {
        let tagsHtml = p.tech.map(t => `<span class="tag">${t}</span>`).join('');
        html += `
            <div class="project-card">
                <h3>[0${p.id}] ${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
                <div class="project-tags">${tagsHtml}</div>
                <div class="project-links">
                    <a href="${p.github}" target="_blank" class="btn-link btn-secondary">Source Code</a>
                    <a href="${p.live}" target="_blank" class="btn-link">Live System</a>
                </div>
            </div>
        `;
    });
    html += `</div><p class="muted-text">Pro-Tip Shortcut Hint: Enter command query line "open 1" to immediately deploy and launch system target [01].</p>`;
    printOutput(html);
}

function renderContact() {
    printOutput(`
        <p class="accent-text">### COMMUNICATIONS DATA PACKET ROUTING INTERFACES</p>
        <p>📧 Email Secure Relay: <a href="mailto:sameer@iit.example.com" class="accent-text">sk0013017@gmail.com</a></p>
        <p>🐙 GitHub Main Repository: <a href="https://github.com/samreaver" target="_blank" class="accent-text">github.com/samreaver</a></p>
        <p>💼 LinkedIn System Context: <a href="https://linkedin.com/samreaver" target="_blank" class="accent-text">linkedin.com/in/samreaver</a></p>
        <p>📸 Instagram Network node: <a href="https://instagram.com" target="_blank" class="accent-text">@sameer.xiv</a></p>
    `);
}

function renderCoffee() {
    printOutput(`<pre class="ascii-art accent-text">
    (  )   (   )
     ) (   ) )
    ___________
   |           |    
   |   COFFEE  |___ 
   |           |   |
   |           |___|
    \\_________/ 
    </pre>
    <p class="muted-text">Engineered optimization fuel configuration parameters loaded completely.</p>`);
}

function setTheme(themeName) {
    const validThemes = ['green', 'blue', 'amber', 'purple', 'white'];
    if (!validThemes.includes(themeName)) {
        printOutput("<p class='error-text'>Error Theme Engine Exception: Selection not matching schema. Choose between green, blue, amber, purple, or white.</p>", true);
        return;
    }
    document.body.className = '';
    document.body.classList.add(`theme-${themeName}`);
    printOutput(`<p class="success-text">Theme parameters reassigned to system setting: [theme-${themeName.toUpperCase()}]</p>`);
}

// ==========================================================================
// 8. FAKE ENTERTAINMENT HACKING ALGORITHMS
// ==========================================================================

async function runFakeHacking(targetName) {
    const steps = [
        `Initializing structural protocol intercept arrays towards node: ${targetName || 'GLOBAL'}`,
        "Scanning target network port configurations & perimeter routing parameters...",
        "Bypassing cryptographic access controls and perimeter network wrappers...",
        "Injecting multi-threaded polymorphic system payloads into execution stacks...",
        "Validating structural system operational overrides... STATUS: ACCESS DENIED",
        "🚨 Severe Security Exception: Counter-measures deployed. Operations Blocked. Mission Failed."
    ];

    terminalInput.disabled = true;
    for (const step of steps) {
        printOutput(`<span class="muted-text">[+] ${step}</span>`);
        if (state.audioEnabled) sound.error();
        await new Promise(r => setTimeout(r, 600));
    }
    terminalInput.disabled = false;
    focusInput();
}

// ==========================================================================
// 9. HIGH-PERFORMANCE FULLSCREEN MATRIX CANVAS ENGINE
// ==========================================================================

let matrixInterval = null;
function startMatrixRain() {
    state.matrixActive = true;
    matrixCanvas.style.display = 'block';
    
    const ctx = matrixCanvas.getContext('2d');
    const resizeCanvas = () => {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const katakana = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const alphabet = katakana.split('');

    const fontSize = 16;
    const columns = matrixCanvas.width / fontSize;
    const rainDrops = Array.from({ length: columns }).fill(1);

    const draw = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

        // Track custom theme properties configuration variables for matching the rain dynamic colors
        const themeAccentColor = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#00FF88';
        ctx.fillStyle = themeAccentColor;
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet[Math.floor(Math.random() * alphabet.length)];
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            if (rainDrops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    };

    matrixInterval = setInterval(draw, 30);
    printOutput("<p class='warn-text'>Matrix Sub-System Initialized. PRESS 'ESC' KEY CONTEXT TO EXIT FULLSCREEN MONITOR LAYER.</p>");
}

function stopMatrixRain() {
    if (!state.matrixActive) return;
    state.matrixActive = false;
    clearInterval(matrixInterval);
    matrixCanvas.style.display = 'none';
    clearTerminal();
    renderBanner();
    printOutput("<p class='success-text'>System execution focus normalized. Main interactive shell interface recovered.</p>");
}

// ==========================================================================
// 10. SYSTEM TELEMETRY EVENT INTERCEPT HANDLERS & INITIALIZATION
// ==========================================================================

// Global Terminal Command Input Router
terminalInput.addEventListener('keydown', (e) => {
    if (state.matrixActive && e.key === 'Escape') {
        stopMatrixRain();
        return;
    }

    if (e.key === 'Enter') {
        const inputVal = terminalInput.value;
        suggestionBox.textContent = "";
        terminalInput.value = "";
        handleCommand(inputVal);
        if (state.audioEnabled) sound.success();
    } 
    else if (e.key === 'Tab') {
        e.preventDefault();
        const val = terminalInput.value.trim().toLowerCase();
        const match = COMMANDS.find(c => c.startsWith(val));
        if (match) {
            terminalInput.value = match;
            suggestionBox.textContent = "";
        }
    } 
    else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (state.commandHistory.length > 0 && state.historyIndex > 0) {
            state.historyIndex--;
            terminalInput.value = state.commandHistory[state.historyIndex];
            suggestionBox.textContent = "";
        }
    } 
    else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (state.commandHistory.length > 0 && state.historyIndex < state.commandHistory.length - 1) {
            state.historyIndex++;
            terminalInput.value = state.commandHistory[state.historyIndex];
            suggestionBox.textContent = "";
        } else {
            state.historyIndex = state.commandHistory.length;
            terminalInput.value = "";
            suggestionBox.textContent = "";
        }
    }
});

// Window Control Action Handlers
audioToggle.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    if (state.audioEnabled) {
        audioToggle.textContent = "🔊";
        audioToggle.title = "Audio Active";
        initAudio();
        sound.success();
    } else {
        audioToggle.textContent = "🔈";
        audioToggle.title = "Audio Muted";
    }
});

fullscreenToggle.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            printOutput(`<p class="error-text">Fullscreen authorization failed: ${err.message}</p>`, true);
        });
    } else {
        document.exitFullscreen();
    }
});

// Escape key binding globally for safety escape fallback loops
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.matrixActive) {
        stopMatrixRain();
    }
});

// Application Lifecycle Bootstrap Initialization
window.addEventListener('DOMContentLoaded', () => {
    renderBanner();
    runBootSequence();
});