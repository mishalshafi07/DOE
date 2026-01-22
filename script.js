const sourceMatrices = {
    fleet: {
        id: 'fleet',
        name: 'Fleet Command',
        markup: `
<div class="fleet-terminal">
    <div class="terminal-banner">
        <span class="vessel-name">U.S.S. ANTIGRAVITY [NCC-1701-J]</span>
        <span class="status-indicator online">WARP_CAPABLE</span>
    </div>
    <div class="system-readout">
        <div class="subsystem">
            <span class="label">Hull Integrity:</span>
            <span class="value bar-container">
                <span class="bar" style="width: 88%"></span>
                <span class="text">88%</span>
            </span>
        </div>
        <div class="subsystem">
            <span class="label">Shield Frequency:</span>
            <span class="value freq-mono">422.09 GHz</span>
        </div>
        <div class="subsystem">
            <span class="label">Reactor Output:</span>
            <span class="value">1.21 GW</span>
        </div>
    </div>
    <div class="coordinates-matrix">
        <span class="label">Current Vector:</span>
        <span class="coords">X: 244.11 | Y: 09.22 | Z: -12.44</span>
    </div>
</div>`.trim(),
        classes: ['fleet-terminal', 'terminal-banner', 'vessel-name', 'status-indicator', 'online', 'system-readout', 'subsystem', 'bar-container', 'bar', 'text', 'freq-mono', 'coordinates-matrix', 'coords', 'label', 'value']
    },
    neural: {
        id: 'neural',
        name: 'Neural Node',
        markup: `
<div class="neural-cluster">
    <div class="node-header">
        <span class="node-label">SYNAPSE_NODE_07</span>
        <span class="pulse-status firing">FIRING</span>
    </div>
    <div class="synaptic-flow">
        <div class="dendrite">
            <span class="stream">INPUT_BUFFER: 0x7FF1</span>
            <span class="weight">SIGNAL_STRENGTH: 0.94</span>
        </div>
        <div class="axon">
            <span class="stream">OUTPUT_VECTOR: [0.12, 0.88, 0.04]</span>
            <span class="latency">3.2ms</span>
        </div>
    </div>
    <div class="neuro-matrix">
        <span class="label">Pattern Match:</span>
        <span class="match-val">99.8% CERTAINTY</span>
    </div>
</div>`.trim(),
        classes: ['neural-cluster', 'node-header', 'node-label', 'pulse-status', 'firing', 'synaptic-flow', 'dendrite', 'stream', 'weight', 'axon', 'latency', 'neuro-matrix', 'label', 'match-val']
    },
    ledger: {
        id: 'ledger',
        name: 'Cyber Ledger',
        markup: `
<div class="ledger-container">
    <div class="ledger-header">
        <span class="ledger-id">TXN_ID: #8829-X</span>
        <span class="timestamp">2026-01-20 12:30:11</span>
    </div>
    <div class="transaction-details">
        <div class="entry">
            <span class="field">Source Wallet:</span>
            <span class="hash">0x882...F1A3</span>
        </div>
        <div class="entry">
            <span class="field">Amount:</span>
            <span class="transfer-amount">
                <span class="symbol">$</span><span class="value">2,450.00</span>
                <span class="currency">BTC</span>
            </span>
        </div>
        <div class="entry">
            <span class="field">Confirmations:</span>
            <span class="count">12 / 12</span>
        </div>
    </div>
</div>`.trim(),
        classes: ['ledger-container', 'ledger-header', 'ledger-id', 'timestamp', 'transaction-details', 'entry', 'field', 'hash', 'transfer-amount', 'symbol', 'value', 'currency', 'count']
    },
    defense: {
        id: 'defense',
        name: 'Defense Grid',
        markup: `
<div class="defense-hub">
    <div class="grid-status alerted">
        <span class="sector">SECTOR_7G</span>
        <span class="threat">THREAT_LEVEL: OMEGA</span>
    </div>
    <div class="turret-array">
        <div class="turret-unit online">
            <span class="uid">T-800_SENTINEL</span>
            <span class="ammo-status">94% AMMO</span>
        </div>
        <div class="turret-unit offline">
            <span class="uid">T-1000_GUARDIAN</span>
            <span class="ammo-status">0% EMPTY</span>
        </div>
    </div>
    <div class="shield-integrity">
        <span class="label">Shield Power:</span>
        <div class="meter"><div class="fill" style="width: 77%"></div></div>
        <span class="percentage">77%</span>
    </div>
</div>`.trim(),
        classes: ['defense-hub', 'grid-status', 'alerted', 'sector', 'threat', 'turret-array', 'turret-unit', 'online', 'offline', 'uid', 'ammo-status', 'shield-integrity', 'label', 'meter', 'fill', 'percentage']
    }
};

let currentMatrixId = 'fleet';
let originalMarkup = sourceMatrices[currentMatrixId].markup;

const classWords = ['alpha', 'bravo', 'gamma', 'delta', 'vortex', 'shard', 'core', 'nexus', 'pulse', 'grid'];

function generateRandomClass(prefix = '') {
    const chars = 'abcdefghjkmnpqrstuvwxyz2345678'; // Removed ambiguous chars
    let result = prefix;
    const length = 6 + Math.floor(Math.random() * 6);
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function addEvent(message) {
    // Top-right event log
    const log = document.getElementById('event-log');
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const newEntry = `[${time}] ${message}<br>${log.innerHTML.split('<br>').slice(0, 3).join('<br>')}`;
    log.innerHTML = newEntry;

    // Main Activity Console
    const consoleBox = document.getElementById('live-console');
    const consoleLine = document.createElement('div');
    consoleLine.className = 'console-line';
    consoleLine.textContent = `[${time}] > ${message}`;
    consoleBox.appendChild(consoleLine);
    consoleBox.scrollTop = consoleBox.scrollHeight;
}

function obfuscateText(text) {
    if (!text || text.includes('<') || text.includes('>')) return text;
    // Simple Base64 simulation for demo
    return btoa(text).substring(0, 12) + '...';
}

function injectDecoys(html) {
    const decoys = [
        '<div class="decoy-layer" style="display:none">System Buffer Overflow Prevention</div>',
        '<span class="hidden-data" style="position:absolute;left:-9999px">Trap: Bot detected</span>',
        '<!-- SECURITY_TOKEN: ' + generateRandomClass() + ' -->'
    ];
    let lines = html.split('\n');
    let newLines = [];
    lines.forEach(line => {
        newLines.push(line);
        if (Math.random() > 0.7) {
            newLines.push('    ' + decoys[Math.floor(Math.random() * decoys.length)]);
        }
    });
    return newLines.join('\n');
}

function processObfuscation() {
    const useClasses = document.getElementById('toggle-classes').checked;
    const useText = document.getElementById('toggle-text').checked;
    const useDecoys = document.getElementById('toggle-decoys').checked;
    const useAttrs = document.getElementById('toggle-attrs').checked;
    const level = document.getElementById('obf-level').value;
    const noise = document.getElementById('noise-range').value;

    let processed = originalMarkup;

    addEvent(`Starting ${level.toUpperCase()} transform...`);

    // 1. Class Randomization
    if (useClasses) {
        const classesToReplace = sourceMatrices[currentMatrixId].classes;
        classesToReplace.forEach(cls => {
            const regex = new RegExp(`\\b${cls}\\b`, 'g');
            const replacement = generateRandomClass();
            processed = processed.replace(regex, replacement);
        });
    }

    // 2. Text Obfuscation (Simple Simulation)
    if (useText) {
        // Regex to find text between tags
        processed = processed.replace(/>([^<]+)</g, (match, text) => {
            if (text.trim().length > 0) {
                return `>${obfuscateText(text.trim())}<`;
            }
            return match;
        });
    }

    // 3. Attribute Scrambling
    if (useAttrs) {
        processed = processed.replace(/(class|id|alt|name)="([^"]+)"/g, (match, attr, value) => {
            return `${attr}="${generateRandomClass('x_')}"`;
        });
    }

    // 4. Logic Noise (Adding random comments)
    if (noise > 0) {
        let lines = processed.split('\n');
        processed = lines.map(line => {
            if (Math.random() * 100 < noise) {
                return line + ` <!-- OBS_SIGNAL_${Math.random().toString(36).substring(7)} -->`;
            }
            return line;
        }).join('\n');
    }

    // 5. Decoy Injection
    if (useDecoys) {
        processed = injectDecoys(processed);
    }

    // Update Dashboard UI
    const outputBox = document.getElementById('obfuscated-code');
    outputBox.textContent = processed;

    // Animate stats
    animateValue('entropy-val', 1e-9, (Math.random() * 9).toFixed(1) + 'e-9');
    animateValue('decoy-count', 0, useDecoys ? Math.floor(Math.random() * 20) + 10 : 0);

    // Final polish: Syntax highlighting (fake)
    outputBox.innerHTML = outputBox.innerHTML
        .replace(/&lt;!--.*?--&gt;/g, '<span style="color: #666">$&</span>')
        .replace(/&lt;\/?[a-z0-9]+&gt;/gi, '<span style="color: #bc13fe">$&</span>')
        .replace(/class=".*?"/g, '<span style="color: #00f2ff">$&</span>');
}

function animateValue(id, start, end) {
    const obj = document.getElementById(id);
    obj.innerText = end;
    obj.style.opacity = 0;
    setTimeout(() => { obj.style.opacity = 1; obj.style.transition = 'opacity 0.5s'; }, 10);
}

// Event Listeners
document.getElementById('run-btn').addEventListener('click', () => {
    const btn = document.getElementById('run-btn');
    const rotate = document.getElementById('toggle-rotation').checked;
    const originalText = btn.innerText;

    if (rotate) {
        const ids = Object.keys(sourceMatrices);
        let nextId = ids[Math.floor(Math.random() * ids.length)];
        // Try to avoid the same one if rotating
        if (nextId === currentMatrixId && ids.length > 1) {
            nextId = ids.find(id => id !== currentMatrixId);
        }
        currentMatrixId = nextId;
        originalMarkup = sourceMatrices[currentMatrixId].markup;
        document.getElementById('source-matrix').value = currentMatrixId;
        document.getElementById('original-code').textContent = originalMarkup;
        addEvent(`Matrix automatically shifted to ${sourceMatrices[currentMatrixId].name}.`);
    }

    btn.innerText = 'PROCESSING...';
    btn.disabled = true;

    setTimeout(() => {
        processObfuscation();
        btn.innerText = originalText;
        btn.disabled = false;
        addEvent(`Matrix [${currentMatrixId.toUpperCase()}] transformed.`);
    }, 600);
});

// Source Matrix Switching
document.getElementById('source-matrix').addEventListener('change', (e) => {
    currentMatrixId = e.target.value;
    originalMarkup = sourceMatrices[currentMatrixId].markup;
    document.getElementById('original-code').textContent = originalMarkup;
    document.getElementById('obfuscated-code').textContent = 'Waiting for manual engagement...';
    addEvent(`Architecture shifted to ${sourceMatrices[currentMatrixId].name}.`);
    // Removed auto-update to require manual engagement
});

// Noise Display Update
document.getElementById('noise-range').addEventListener('input', (e) => {
    document.getElementById('noise-val').innerText = e.target.value + '%';
});

// Theme Switching Logic
document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');

        // Update active state
        document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update document theme
        if (theme === 'default') {
            document.documentElement.removeAttribute('data-theme');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }

        addEvent(`Visual Protocol: ${theme.toUpperCase()} initiated.`);
    });
});

document.getElementById('reset-btn').addEventListener('click', () => {
    document.getElementById('obfuscated-code').textContent = 'Waiting for execution...';
    document.getElementById('entropy-val').innerText = '0.0';
    document.getElementById('decoy-count').innerText = '0';
    addEvent("Core systems reset to baseline parameters.");
});

// Initialize
window.onload = () => {
    document.getElementById('original-code').textContent = originalMarkup;
    document.getElementById('obfuscated-code').textContent = 'Waiting for execution...';

    // Initial system activation
    addEvent("DOE Multi-Matrix Subsystems Online...");
    setTimeout(() => addEvent(`Primary Matrix [${currentMatrixId.toUpperCase()}] Synchronized.`), 500);
    setTimeout(() => addEvent("Entropy Grid Calibrating... [OK]"), 1000);

    // Auto-run first transform removed to require manual clicking
    setTimeout(() => {
        addEvent("System ready for manual engagement.");
    }, 1500);

    // Live Data Simulation
    setInterval(() => {
        if (!document.getElementById('run-btn').disabled) {
            const entropyVal = document.getElementById('entropy-val');
            const current = parseFloat(entropyVal.innerText);
            const fluctuation = (Math.random() * 0.5 - 0.25).toFixed(2);
            entropyVal.innerText = (Math.abs(current + parseFloat(fluctuation))).toFixed(1) + 'e-9';
        }
    }, 3000);
};
