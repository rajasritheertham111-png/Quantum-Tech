document.addEventListener("DOMContentLoaded", () => {
    // Reveal Elements on Scroll using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Slight offset so it reveals slightly before the bottom
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Tab Switching Logic for Programming Section
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Find matching content and show it
            const targetId = btn.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // End of Tab logic
});

// Gate Accordion Logic (Global scope so onclick can access it)
function toggleGate(gateId, btnElement) {
    const details = document.getElementById(gateId);

    if (details.classList.contains('open')) {
        details.classList.remove('open');
        btnElement.textContent = "Open Gate Operations";
    } else {
        details.classList.add('open');
        btnElement.textContent = "Close Operations";
    }
}

// Quantum Password Generator Logic
function updateLengthDisplay(val) {
    document.getElementById('length-val').textContent = val;
}

function generateQuantumPassword() {
    const length = document.getElementById('pwd-length').value;
    const incUpper = document.getElementById('inc-uppercase').checked;
    const incNumbers = document.getElementById('inc-numbers').checked;
    const incSymbols = document.getElementById('inc-symbols').checked;

    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let chars = lower;
    if (incUpper) chars += upper;
    if (incNumbers) chars += numbers;
    if (incSymbols) chars += symbols;

    let password = '';

    // Simulating quantum randomness using crypto API (which provides cryptographically strong random values)
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
        password += chars[array[i] % chars.length];
    }

    const display = document.getElementById('quantum-password');
    display.value = password;
    display.style.color = '#00e5ff'; // Flash cyan to indicate new generation
    setTimeout(() => { display.style.color = 'var(--primary)'; }, 300);
}

function copyPassword() {
    const pwdInput = document.getElementById('quantum-password');
    if (!pwdInput.value) return;

    pwdInput.select();
    pwdInput.setSelectionRange(0, 99999); /* For mobile devices */

    navigator.clipboard.writeText(pwdInput.value).then(() => {
        const btn = document.getElementById('copy-btn');
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('success');

        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('success');
        }, 2000);
    });
}

// Quantum Entanglement Simulator Logic
let isEntangled = false;
let isMeasured = false;

function entangleQubits() {
    if (isMeasured) return;

    isEntangled = true;

    // Update UI Elements
    document.getElementById('entangle-link').classList.add('active');
    document.getElementById('sim-status').innerHTML = "<strong>Status:</strong> Qubits are now entangled in a Bell State. Measuring one will instantly collapse the other.";

    // Add superposition animation to spheres
    document.querySelector('#qubit-a .sphere').classList.add('superposition');
    document.querySelector('#qubit-b .sphere').classList.add('superposition');

    // Enable measure buttons
    document.getElementById('measure-a').disabled = false;
    document.getElementById('measure-b').disabled = false;

    // Swap buttons
    document.getElementById('entangle-btn').style.display = 'none';
    document.getElementById('reset-sim-btn').style.display = 'block';
    document.getElementById('reset-sim-btn').disabled = false;
}

function measureQubit(measuredQubit) {
    if (!isEntangled || isMeasured) return;
    isMeasured = true;

    // Simulate quantum probability (50/50 chance of UP or DOWN)
    const result = Math.random() > 0.5 ? 'UP' : 'DOWN';
    const stateClass = result === 'UP' ? 'measured-up' : 'measured-down';
    const symbol = result === 'UP' ? '↑' : '↓';

    // Apply exact same state to BOTH qubits due to entanglement
    const sphereA = document.querySelector('#qubit-a .sphere');
    const sphereB = document.querySelector('#qubit-b .sphere');

    // Remove superposition
    sphereA.classList.remove('superposition');
    sphereB.classList.remove('superposition');

    // Apply measured state
    sphereA.classList.add(stateClass);
    sphereB.classList.add(stateClass);

    document.getElementById('state-a').textContent = symbol;
    document.getElementById('state-b').textContent = symbol;

    // Update status and visual links
    document.getElementById('entangle-link').classList.remove('active');
    document.getElementById('entangle-link').classList.add('measured');

    document.getElementById('measure-a').disabled = true;
    document.getElementById('measure-b').disabled = true;

    document.getElementById('sim-status').innerHTML = `<strong>Status:</strong> Qubit ${measuredQubit} measured as ${result}. Therefore, the other Qubit instantly collapsed to ${result} as well!`;
}

function resetSimulator() {
    isEntangled = false;
    isMeasured = false;

    const sphereA = document.querySelector('#qubit-a .sphere');
    const sphereB = document.querySelector('#qubit-b .sphere');

    // Clean up classes
    sphereA.className = 'sphere';
    sphereB.className = 'sphere';

    document.getElementById('state-a').textContent = '?';
    document.getElementById('state-b').textContent = '?';

    const link = document.getElementById('entangle-link');
    link.className = 'entanglement-link';

    document.getElementById('measure-a').disabled = true;
    document.getElementById('measure-b').disabled = true;

    document.getElementById('entangle-btn').style.display = 'block';
    document.getElementById('reset-sim-btn').style.display = 'none';

    document.getElementById('sim-status').innerHTML = '<strong>Status:</strong> Qubits are independent. Click "Entangle" to link their fates.';
}

// Quantum Harmonic Music Generator
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Base frequencies for notes (4th Octave)
const noteFrequencies = {
    'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
    'E': 329.63, 'F': 349.23, 'F#': 369.99, 'G': 392.00,
    'G#': 415.30, 'A': 440.00, 'A#': 466.16, 'B': 493.88
};

const scaleIntervals = {
    'major': [0, 2, 4, 5, 7, 9, 11], // Ionian
    'minor': [0, 2, 3, 5, 7, 8, 10], // Aeolian
    'pentatonic': [0, 3, 5, 7, 10]   // Minor Pentatonic
};

const notesList = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function getScaleNotes(root, scaleType) {
    const rootIndex = notesList.indexOf(root);
    const intervals = scaleIntervals[scaleType];
    return intervals.map(interval => notesList[(rootIndex + interval) % 12]);
}

function playTone(frequency, startTime, duration) {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine'; // Smooth tone
    oscillator.frequency.value = frequency;

    // Envelope for a softer fade out (like a synth pad)
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.1);
    gainNode.gain.setValueAtTime(0.3, startTime + duration - 0.5);
    gainNode.gain.linearRampToValueAtTime(0, startTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
}

function playChord(rootNote, scaleType, startTime, duration) {
    let chordNotes;

    // Construct simple triads based on scale
    const rootIndex = notesList.indexOf(rootNote);
    if (scaleType === 'major') {
        // Major triad: Root, Major 3rd (4 semitones), Perfect 5th (7 semitones)
        chordNotes = [notesList[rootIndex], notesList[(rootIndex + 4) % 12], notesList[(rootIndex + 7) % 12]];
    } else {
        // Minor triad: Root, Minor 3rd (3 semitones), Perfect 5th (7 semitones) - applied to minor and pentatonic for simplicity
        chordNotes = [notesList[rootIndex], notesList[(rootIndex + 3) % 12], notesList[(rootIndex + 7) % 12]];
    }

    chordNotes.forEach(noteName => {
        let freq = noteFrequencies[noteName];
        // If the note wrapped past B, pitch it up an octave
        if (notesList.indexOf(noteName) < rootIndex) freq *= 2;
        playTone(freq, startTime, duration);
    });
}

function generateAndPlayQuantumMusic() {
    // Resume context if suspended (browser auto-play policy)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const root = document.getElementById('music-root').value;
    const scale = document.getElementById('music-scale').value;
    const btn = document.getElementById('generate-music-btn');
    const display = document.getElementById('chord-display');
    const wavesContainer = document.getElementById('audio-waves');

    btn.disabled = true;
    btn.textContent = 'Composing...';
    wavesContainer.innerHTML = ''; // Clear old waves

    // Create wave bars
    for (let i = 0; i < 8; i++) {
        const bar = document.createElement('div');
        bar.className = 'wave-bar';
        wavesContainer.appendChild(bar);
    }

    const availableNotes = getScaleNotes(root, scale);
    const numChords = 4; // Length of progression
    const chordDuration = 1.5; // seconds
    let progression = [];

    // Simulate quantum randomness
    const randomBuffer = new Uint32Array(numChords);
    window.crypto.getRandomValues(randomBuffer);

    for (let i = 0; i < numChords; i++) {
        // Pick a random note from the scale to act as the root of the chord
        const randomNoteIndex = randomBuffer[i] % availableNotes.length;
        progression.push(availableNotes[randomNoteIndex]);
    }

    let now = audioCtx.currentTime;

    // Play the sequence
    progression.forEach((chordRoot, index) => {
        const timeOffset = index * chordDuration;

        // Schedule Audio
        // Determine whether this specific chord in the scale should sound major or minor based on root and scale
        // For simplicity, we'll force the first chord to match the scale type, and random mix others slightly based on scale rules
        let chordType = scale === 'major' ? 'major' : 'minor';
        // A very simplified diatonic rule for major scale: ii, iii, vi are minor.
        if (scale === 'major') {
            const diatoncMajors = [availableNotes[0], availableNotes[3], availableNotes[4]];
            if (!diatoncMajors.includes(chordRoot)) chordType = 'minor';
        }

        playChord(chordRoot, chordType, now + timeOffset, chordDuration);

        // Schedule UI Update using timeouts
        setTimeout(() => {
            display.textContent = `${chordRoot} ${chordType === 'minor' ? 'min' : 'Maj'}`;
            // Animate waves randomly during this chord
            const bars = document.querySelectorAll('.wave-bar');
            bars.forEach(bar => {
                bar.style.height = `${Math.random() * 80 + 20}px`;
            });
        }, timeOffset * 1000);
    });

    // Reset UI after progression finishes
    setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Generate & Play Progression';
        display.textContent = 'Progression Complete';
        const bars = document.querySelectorAll('.wave-bar');
        bars.forEach(bar => {
            bar.style.height = `10px`;
        });
    }, numChords * chordDuration * 1000);
}

// --- GROVER's ALGORITHM GAME ---
const NUM_ITEMS = 64;
let targetItemIndex = -1;
let groverInterval = null;

function initGroverGrid() {
    const grid = document.getElementById('grover-grid');
    if (!grid) return;
    grid.innerHTML = '';
    targetItemIndex = Math.floor(Math.random() * NUM_ITEMS);

    for (let i = 0; i < NUM_ITEMS; i++) {
        const item = document.createElement('div');
        item.className = 'grid-item';
        item.id = `grid-item-${i}`;
        item.textContent = i === targetItemIndex ? '🎯' : '❌';
        grid.appendChild(item);
    }

    document.getElementById('search-steps').textContent = 'Steps taken: 0';
    document.getElementById('search-status').textContent = 'Status: Grid Initialized';

    document.getElementById('classical-search-btn').disabled = false;
    document.getElementById('quantum-search-btn').disabled = false;
}

function resetGroverGame() {
    if (groverInterval) clearInterval(groverInterval);
    initGroverGrid();
}

function startClassicalSearch() {
    if (groverInterval) clearInterval(groverInterval);
    document.getElementById('classical-search-btn').disabled = true;
    document.getElementById('quantum-search-btn').disabled = true;

    // Clear previous states
    document.querySelectorAll('.grid-item').forEach(el => el.className = 'grid-item');

    let currentIndex = 0;
    const statusEl = document.getElementById('search-status');
    const stepsEl = document.getElementById('search-steps');

    statusEl.textContent = 'Status: Classical Linear Search (Checking one by one)...';

    groverInterval = setInterval(() => {
        if (currentIndex > 0) {
            document.getElementById(`grid-item-${currentIndex - 1}`).classList.remove('searching');
        }

        const currentItem = document.getElementById(`grid-item-${currentIndex}`);
        currentItem.classList.add('searching');
        stepsEl.textContent = `Steps taken: ${currentIndex + 1}`;

        if (currentIndex === targetItemIndex) {
            clearInterval(groverInterval);
            currentItem.classList.remove('searching');
            currentItem.classList.add('found');
            statusEl.innerHTML = `<strong>Status: Found target in ${currentIndex + 1} steps. (O(N))</strong>`;
        } else {
            currentIndex++;
        }
    }, 50); // Fast interval for illustration
}

function startQuantumSearch() {
    if (groverInterval) clearInterval(groverInterval);
    document.getElementById('classical-search-btn').disabled = true;
    document.getElementById('quantum-search-btn').disabled = true;

    // Clear previous states
    document.querySelectorAll('.grid-item').forEach(el => el.className = 'grid-item');

    const statusEl = document.getElementById('search-status');
    const stepsEl = document.getElementById('search-steps');

    statusEl.textContent = 'Status: Quantum Search (Amplitude Amplification)...';

    // Grover's normally takes approx pi/4 * sqrt(N) steps. For N=64, sqrt(N)=8.
    const quantumSteps = Math.floor((Math.PI / 4) * Math.sqrt(NUM_ITEMS));
    let currentStep = 0;

    groverInterval = setInterval(() => {
        // Visual effect: highlight multiple random boxes to simulate superposition
        document.querySelectorAll('.grid-item').forEach(el => el.classList.remove('quantum-searching'));

        for (let j = 0; j < 10; j++) {
            const r = Math.floor(Math.random() * NUM_ITEMS);
            document.getElementById(`grid-item-${r}`).classList.add('quantum-searching');
        }

        currentStep++;
        stepsEl.textContent = `Steps taken: ${currentStep}`;

        if (currentStep >= quantumSteps) {
            clearInterval(groverInterval);
            document.querySelectorAll('.grid-item').forEach(el => el.classList.remove('quantum-searching'));

            const targetEl = document.getElementById(`grid-item-${targetItemIndex}`);
            targetEl.classList.add('found');
            statusEl.innerHTML = `<strong>Status: Found target in ${currentStep} steps! (O(√N))</strong>`;
        }
    }, 400); // Slower interval to show "iterations"
}

// --- SHOR'S ALGORITHM DEMO ---

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function runShorsAlgorithm() {
    const nInput = document.getElementById('shor-input').value;
    const N = parseInt(nInput);
    const statusEl = document.getElementById('shor-status-text');
    const graphEl = document.getElementById('shor-graph');
    const resultsEl = document.getElementById('shor-results');

    if (isNaN(N) || N < 4) {
        statusEl.textContent = "Please enter a valid number >= 4.";
        return;
    }

    if (N % 2 === 0) {
        statusEl.textContent = `Number ${N} is even. Trivial factor: 2.`;
        return;
    }

    resultsEl.style.display = 'none';
    graphEl.innerHTML = '';

    // Pick a random 'a' coprime to N
    let a = 2;
    let g = gcd(a, N);
    while (g !== 1) {
        a++;
        g = gcd(a, N);
        if (a >= N - 1) break; // Safety
    }

    if (g !== 1) {
        statusEl.textContent = `Lucky guess! Factor is ${g}.`;
        return;
    }

    statusEl.innerHTML = `Step 1: Picked random <strong>a = ${a}</strong> (coprime to ${N}).<br>Step 2: Finding period <em>r</em> of f(x) = ${a}^x mod ${N}`;

    // Calculate f(x) for x = 0 to 20 to find period and plot
    const sequence = [];
    let r = -1;
    for (let x = 0; x <= 20; x++) {
        // Safe power mod for small numbers
        let val = BigInt(a) ** BigInt(x) % BigInt(N);
        val = Number(val);
        sequence.push(val);

        if (x > 0 && val === 1 && r === -1) {
            r = x; // Found the period!
        }
    }

    // Draw graph
    let maxVal = Math.max(...sequence);
    sequence.forEach((val, index) => {
        const bar = document.createElement('div');
        bar.className = 'shor-bar';
        const heightPct = (val / maxVal) * 100;
        bar.style.height = `${Math.max(10, heightPct)}%`;

        // Add label
        const lbl = document.createElement('span');
        lbl.textContent = val;
        bar.appendChild(lbl);

        graphEl.appendChild(bar);
    });

    // Animate graph to highlight period
    const bars = document.querySelectorAll('.shor-bar');
    let highlightIndex = 0;
    const animInterval = setInterval(() => {
        bars.forEach(b => b.classList.remove('active'));

        // Highlight current and previous multiple of r
        if (bars[highlightIndex]) bars[highlightIndex].classList.add('active');
        if (r !== -1 && highlightIndex - r >= 0) {
            bars[highlightIndex - r].classList.add('active');
        }

        highlightIndex++;
        if (highlightIndex >= bars.length) {
            clearInterval(animInterval); // done animating

            // Show results
            if (r === -1 || r % 2 !== 0) {
                statusEl.innerHTML += `<br><strong>Failed!</strong> Period ${r === -1 ? 'not found in range' : 'is odd'}. Algorithm would retry.`;
            } else {
                const p1 = Math.pow(a, r / 2) - 1;
                const p2 = Math.pow(a, r / 2) + 1;
                const factor1 = gcd(p1, N);
                const factor2 = gcd(p2, N);

                document.getElementById('shor-r').textContent = r;
                document.getElementById('shor-factors').textContent = `${factor1} and ${factor2}`;
                resultsEl.style.display = 'block';
                statusEl.innerHTML += `<br>Step 3: Calculate factors from period.`;
            }
        }
    }, 150);
}

// Ensure initGroverGrid runs after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initGroverGrid();
});
