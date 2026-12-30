/* ==========================================================================
   [1] PROJECT DATA STORE
========================================================================== */
const PROJECTS = {
    cpu: {
        title: "8-Bit Custom CPU Design from Scratch",
        eyebrow: "FLAGSHIP STUDY · VERILOG RTL & PHYSICAL DESIGN TARGET",
        summary: "Building a complete 8-bit processor from the ground up in Verilog HDL—from truth tables, Boolean algebra, and K-map simplification to a custom ISA, ALU, register file, control sequencer, and RTL-to-GDSII physical flow target.",
        flow: ["Boolean & K-Maps", "Custom ISA", "ALU + RegFile", "Control Sequencer", "Testbench Waveforms", "RTL → GDSII Flow"],
        obj: "Architect a clean, synthesizable 8-bit CPU without pre-built IP cores, verify every instruction cycle via testbenches, and prepare it for automated place-and-route (APR) closure.",
        role: "Derived truth tables, minimized combinational logic via K-maps, authored modular Verilog RTL blocks (ALU, PC, IR, Control Unit), and wrote verification testbenches.",
        parts: "Verilog HDL, 8-bit Datapath, K-Map ALU, Program Counter, Instruction Register, Sequencer, Simulation Waveforms.",
        challenge: "Avoiding bus contention, unintended latches, and multi-cycle timing races across shared data/address paths.",
        test: "Simulated instruction execution vectors (ADD, SUB, AND, XOR, JMP) and analyzed cycle-by-cycle waveform transitions.",
        next: "Run synthesis, floorplanning, power grid generation, CTS, routing, and Setup/Hold STA closure toward clean GDSII.",
        repo: "https://github.com/KrishnaLabs"
    },
    pcb: {
        title: "ESP32-C3 4-Layer Multi-Sensor PCB",
        eyebrow: "STUDY 02 · MULTI-LAYER PHYSICAL PCB CAD",
        summary: "Custom 4-layer Sig-GND-PWR-Sig PCB around the Espressif ESP32-C3 integrating multi-sensor interfaces, clean power regulation, and fabrication-ready Gerbers.",
        flow: ["USB / 5V Input", "3.3V Regulator", "ESP32-C3 Core", "GND Reference Plane", "Sensor I/O", "DRC Clean Gerbers"],
        obj: "Consolidate MCU, power regulation, and I2C/SPI sensor buses onto a compact, low-noise 4-layer board optimized for signal integrity and manufacturability.",
        role: "Executed schematic capture, footprint assignment, 4-layer routing, ERC/DRC compliance checks, and Gerber/BOM export.",
        parts: "ESP32-C3, 3.3V LDO, decoupling capacitors, KiCad EDA, EasyEDA, 4-layer stackup.",
        challenge: "Preserving continuous ground return paths under fast traces while respecting RF antenna keep-out rules.",
        test: "Verified netlist connectivity, electrical rules (ERC), design rules (DRC), and Gerber layer inspection.",
        next: "Fabricate prototype PCB, assemble SMD parts, and probe rail ripple on an oscilloscope.",
        repo: "https://github.com/KrishnaLabs"
    },
    drone: {
        title: "Autonomous Surveillance Drone (FPV)",
        eyebrow: "STUDY 03 · NIDAR PR1 NATIONAL FINALIST",
        summary: "FPV-enabled autonomous quadcopter built for the NIDAR Drone Competition (MeitY & Drone Federation of India) integrating GPS, flight controller, BLDC/ESCs, and telemetry.",
        flow: ["GPS + IMU", "Flight Controller", "4x BLDC ESCs", "Propulsion", "FPV & Telemetry"],
        obj: "Deliver reliable autonomous waypoint flight with live FPV downlink and field-tested PID stability.",
        role: "Integrated flight controller, GPS, ESCs, and wireless modules; ran calibration and iterative outdoor flight tuning.",
        parts: "Flight Controller, GPS module, BLDC motors, ESCs, FPV camera/VTX, LiPo power distribution.",
        challenge: "Isolating frame vibrations corrupting IMU sensor attitude estimation during hover.",
        test: "Bench thrust checks, failsafe RTL verification, hover stabilization, and outdoor mission trials.",
        next: "Integrate onboard edge vision inference for autonomous target tracking.",
        repo: "https://github.com/KrishnaLabs"
    },
    vtol: {
        title: "Hybrid VTOL Quadplane UAV",
        eyebrow: "STUDY 04 · HYBRID UAV SYSTEMS",
        summary: "Vertical Take-Off and Landing (VTOL) fixed-wing quadplane combining quad-rotor hover lift with aerodynamic forward-flight efficiency.",
        flow: ["Flight Controller", "VTOL Mixer", "4x Lift Motors", "Pusher + Servos", "Telemetry"],
        obj: "Achieve runway-free vertical takeoff and efficient fixed-wing cruise.",
        role: "Engineered embedded power distribution, motor/ESC integration, and airframe avionics assembly.",
        parts: "Composite/foam airframe, 4x BLDC lift motors, 40A ESCs, Pixhawk controller, telemetry.",
        challenge: "Balancing center of gravity across hover and forward-flight aerodynamic loads.",
        test: "Hover stabilization tests, static thrust validation, and telemetry link checks.",
        next: "Execute full hover-to-cruise forward transition flight trials.",
        repo: "https://github.com/KrishnaLabs"
    },
    rcplane: {
        title: "RC Aircraft — F-22 Raptor Model",
        eyebrow: "STUDY 05 · FIXED-WING AERODYNAMICS & RF",
        summary: "Custom-fabricated fixed-wing RC aircraft modeled after the F-22 Raptor with embedded electronic control and 2.4GHz RF remote operation.",
        flow: ["2.4GHz Tx", "RF Receiver", "Elevon Servos", "BLDC Pusher", "Airframe"],
        obj: "Build a lightweight, responsive fixed-wing airframe with clean aerodynamic stability.",
        role: "Designed airframe geometry, integrated servos/ESC/receiver, and ran multiple test flights to refine CG and control throws.",
        parts: "Foam airframe, brushless pusher motor, ESC, micro servos, 2.4GHz RF link.",
        challenge: "Keeping structural mass low while maintaining wing rigidity during high-speed turns.",
        test: "Hand-launch glide tests, CG balancing, and outdoor RF flight validation.",
        next: "Add an onboard gyro stabilizer for turbulent crosswind handling.",
        repo: "https://github.com/KrishnaLabs"
    },
    gesture: {
        title: "Gesture Controlled Car (ESP32 & NRF24L01)",
        eyebrow: "STUDY 06 · EMBEDDED WIRELESS HARDWARE",
        summary: "Hand-gesture driven wireless vehicle linking a wearable tilt-sensor glove over 2.4GHz NRF24L01 transceivers to an ESP32/Arduino chassis.",
        flow: ["Tilt Sensor", "Arduino Nano", "NRF24L01 Tx", "2.4GHz Link", "ESP32 + Motors"],
        obj: "Control a 4-wheel robot intuitively via hand gestures with minimal wireless packet latency.",
        role: "Built both transmitter and receiver hardware boards and authored embedded C++ control firmware.",
        parts: "ESP32, Arduino Nano, NRF24L01 modules, accelerometer/tilt sensor, motor driver.",
        challenge: "Filtering noisy accelerometer tilt readings and handling wireless failsafe drops.",
        test: "Verified directional packet mapping, stop-failsafe behavior, and indoor wireless range.",
        next: "Add proportional PWM speed control mapped to tilt angle.",
        repo: "https://github.com/KrishnaLabs"
    }
};

/* ==========================================================================
   [2] SOFT AMBIENT CURSOR & LIVE IST CLOCK
========================================================================== */
function initSoftCursor() {
    const aura = document.getElementById("cursor-aura");
    const dot = document.getElementById("cursor-dot-soft");
    if (!aura || window.matchMedia("(hover: none)").matches) return;
    let mx = -300, my = -300, rx = -300, ry = -300, dx = -300, dy = -300;
    window.addEventListener("pointermove", e => {
        mx = e.clientX;
        my = e.clientY;
        aura.style.opacity = "1";
        if (dot) dot.style.opacity = "1";
    }, { passive: true });
    function tick() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        dx += (mx - dx) * 0.28;
        dy += (my - dy) * 0.28;
        aura.style.left = rx + "px";
        aura.style.top = ry + "px";
        if (dot) {
            dot.style.left = dx + "px";
            dot.style.top = dy + "px";
        }
        requestAnimationFrame(tick);
    }
    tick();
}

function updateClock() {
    const tEl = document.getElementById("clk-time");
    if (!tEl) return;
    tEl.textContent = new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
    }).toUpperCase() + " IST";
}
setInterval(updateClock, 1000);
updateClock();

/* ==========================================================================
   [3] SCROLL-MORPHING CHIP ROUTING BACKDROP + ANIMATED SIGNAL PULSES
========================================================================== */
const STAGE_STATE = {
    isLight: false,
    snowOn: true,
    manualExplode: false,
    mouseX: 0.5,
    mouseY: 0.5
};

function initRoutingBackdrop() {
    const photos = [
        document.getElementById("bg-p0"),
        document.getElementById("bg-p1"),
        document.getElementById("bg-p2")
    ];
    const canvas = document.getElementById("routing-pulse-canvas");
    const odCards = document.querySelectorAll(".od-card");

    function updateScrollScene() {
        const sy = window.scrollY;
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, sy / docH));

        const hudFill = document.getElementById("scroll-hud-fill");
        const hudLabel = document.getElementById("scroll-hud-label");
        if (hudFill) hudFill.style.height = Math.round(p * 100) + "%";
        if (hudLabel) {
            const stages = ["HERO", "RTL→GDS", "EXP", "PROJECTS", "SIM LAB", "CODE VIZ", "EDA 3D", "SKILLS", "CERTS", "CONTACT"];
            hudLabel.textContent = stages[Math.min(stages.length - 1, Math.floor(p * stages.length))];
        }

        const activePhoto = p < 0.3 ? 0 : p < 0.65 ? 1 : 2;
        photos.forEach((img, idx) => {
            if (img) img.classList.toggle("active", idx === activePhoto);
        });

        const odEl = document.getElementById("odyssey");
        if (odEl && odCards.length) {
            const top = odEl.offsetTop - window.innerHeight * 0.45;
            const h = Math.max(1, odEl.offsetHeight);
            const odP = Math.min(1, Math.max(0, (sy - top) / h));
            const sIdx = Math.min(3, Math.floor(odP * 4));
            odCards.forEach((c, idx) => c.classList.toggle("active", sy >= top && idx === sIdx));
        }
    }

    window.addEventListener("scroll", updateScrollScene, { passive: true });
    updateScrollScene();

    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const EDA_COLORS = [
        [0, 229, 255],   // M1 Cyan
        [255, 59, 92],   // M2 Crimson
        [34, 197, 94],   // M3 Emerald
        [250, 204, 21],  // M4 Gold
        [59, 130, 246],  // M5 Cobalt
        [168, 85, 247]   // M6 Violet
    ];

    const pulses = Array.from({ length: 28 }, (_, i) => ({
        t: Math.random(),
        speed: 0.0022 + Math.random() * 0.0028,
        lane: i % 12,
        quad: i % 4,
        col: EDA_COLORS[i % EDA_COLORS.length]
    }));

    const flakes = Array.from({ length: 58 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 2.0,
        vy: 0.00042 + Math.random() * 0.0008,
        sway: Math.random() * Math.PI * 2
    }));

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    function drawVia(x, y, r, col, alpha) {
        ctx.strokeStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawSatelliteIC(cx, cy, w, h, pins, alpha) {
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 1.15})`;
        ctx.lineWidth = 1.3;
        ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha * 0.85})`;
        ctx.strokeRect(cx - w * 0.34, cy - h * 0.34, w * 0.68, h * 0.68);
        for (let i = 0; i < pins; i++) {
            const px = cx - w * 0.36 + (i / Math.max(1, pins - 1)) * w * 0.72;
            const col = EDA_COLORS[i % EDA_COLORS.length];
            ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha * 1.4})`;
            ctx.fillRect(px - 2.5, cy - h / 2 - 6, 5, 6);
            ctx.fillRect(px - 2.5, cy + h / 2, 5, 6);
        }
    }

    let tickT = 0;
    function drawPulses() {
        if (!document.hidden) {
            tickT += 0.015;
            const W = canvas.width, H = canvas.height;
            ctx.clearRect(0, 0, W, H);
            const traceAlpha = STAGE_STATE.isLight ? 0.13 : 0.24;
            const pulseAlpha = STAGE_STATE.isLight ? 0.55 : 0.9;

            // Central BGA Package & Silicon Die Coordinates (with gentle mouse parallax)
            const ox = (STAGE_STATE.mouseX - 0.5) * 18;
            const oy = (STAGE_STATE.mouseY - 0.5) * 14;
            const bx = W * 0.60 + ox;
            const by = H * 0.48 + oy;
            const pkg = Math.min(W, H) * 0.27;
            const half = pkg / 2;

            // BGA Package Outer + Inner Silicon Die Frames
            ctx.strokeStyle = `rgba(0, 229, 255, ${traceAlpha * 1.25})`;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(bx - half, by - half, pkg, pkg);
            ctx.strokeStyle = `rgba(168, 85, 247, ${traceAlpha * 1.1})`;
            ctx.strokeRect(bx - half * 0.62, by - half * 0.62, pkg * 0.62, pkg * 0.62);

            // 10x10 Color-Coded BGA Ball Matrix
            const gridN = 10;
            const padSpan = pkg * 0.82;
            for (let gx = 0; gx < gridN; gx++) {
                for (let gy = 0; gy < gridN; gy++) {
                    if (gx > 2 && gx < 7 && gy > 2 && gy < 7) continue; // Inner die cavity
                    const px = bx - padSpan / 2 + (gx / (gridN - 1)) * padSpan;
                    const py = by - padSpan / 2 + (gy / (gridN - 1)) * padSpan;
                    const col = EDA_COLORS[(gx + gy) % EDA_COLORS.length];
                    ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${traceAlpha * 1.45})`;
                    ctx.beginPath();
                    ctx.arc(px, py, 2.2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // 4-Quadrant Multi-Layer 45-deg BGA Escape Routing + Bus Channels
            const lanes = 12;
            for (let i = 0; i < lanes; i++) {
                const col = EDA_COLORS[i % EDA_COLORS.length];
                const t = (i / (lanes - 1)) - 0.5;
                const spread = t * pkg * 0.85;
                const fanOut = 48 + Math.abs(t) * 80;
                ctx.strokeStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${traceAlpha})`;
                ctx.lineWidth = 1.25;

                // Left Escape Bus
                ctx.beginPath();
                ctx.moveTo(bx - half, by + spread);
                ctx.lineTo(bx - half - fanOut, by + spread + t * 140);
                ctx.lineTo(0, by + spread + t * 140);
                ctx.stroke();
                drawVia(bx - half - fanOut, by + spread + t * 140, 3, col, traceAlpha * 1.4);

                // Right Escape Bus
                ctx.beginPath();
                ctx.moveTo(bx + half, by + spread);
                ctx.lineTo(bx + half + fanOut, by + spread + t * 140);
                ctx.lineTo(W, by + spread + t * 140);
                ctx.stroke();
                drawVia(bx + half + fanOut, by + spread + t * 140, 3, col, traceAlpha * 1.4);

                // Top Escape Bus
                ctx.beginPath();
                ctx.moveTo(bx + spread, by - half);
                ctx.lineTo(bx + spread + t * 150, by - half - fanOut);
                ctx.lineTo(bx + spread + t * 150, 0);
                ctx.stroke();

                // Bottom Escape Bus
                ctx.beginPath();
                ctx.moveTo(bx + spread, by + half);
                ctx.lineTo(bx + spread + t * 150, by + half + fanOut);
                ctx.lineTo(bx + spread + t * 150, H);
                ctx.stroke();
            }

            // Satellite QFN / SRAM ICs on Left Flank
            drawSatelliteIC(W * 0.14 + ox * 0.6, H * 0.24 + oy * 0.6, 86, 62, 6, traceAlpha);
            drawSatelliteIC(W * 0.18 + ox * 0.6, H * 0.78 + oy * 0.6, 98, 68, 7, traceAlpha);

            // Animated Multi-Color Data Packets Riding Escape Buses
            pulses.forEach(p => {
                p.t = (p.t + p.speed) % 1;
                const [r, g, b] = p.col;
                const t = (p.lane / (lanes - 1)) - 0.5;
                const spread = t * pkg * 0.85;
                const fanOut = 48 + Math.abs(t) * 80;
                let px = bx, py = by;
                if (p.quad === 0) {
                    const ex = bx - half - p.t * (bx - half);
                    px = ex;
                    py = ex > bx - half - fanOut ? by + spread + ((bx - half - ex) / fanOut) * (t * 140) : by + spread + t * 140;
                } else if (p.quad === 1) {
                    const ex = bx + half + p.t * (W - (bx + half));
                    px = ex;
                    py = ex < bx + half + fanOut ? by + spread + ((ex - (bx + half)) / fanOut) * (t * 140) : by + spread + t * 140;
                } else if (p.quad === 2) {
                    const ey = by - half - p.t * (by - half);
                    py = ey;
                    px = ey > by - half - fanOut ? bx + spread + ((by - half - ey) / fanOut) * (t * 150) : bx + spread + t * 150;
                } else {
                    const ey = by + half + p.t * (H - (by + half));
                    py = ey;
                    px = ey < by + half + fanOut ? bx + spread + ((ey - (by + half)) / fanOut) * (t * 150) : bx + spread + t * 150;
                }
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${pulseAlpha})`;
                ctx.beginPath();
                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                ctx.fill();
            });

            // Subtle Winter Snowfall
            if (STAGE_STATE.snowOn) {
                ctx.fillStyle = STAGE_STATE.isLight ? "rgba(59, 130, 246, 0.25)" : "rgba(226, 242, 255, 0.42)";
                flakes.forEach(f => {
                    f.y = (f.y + f.vy) % 1.02;
                    f.x = (f.x + Math.sin(tickT + f.sway) * 0.00025 + 1) % 1;
                    ctx.beginPath();
                    ctx.arc(f.x * W, f.y * H, f.r, 0, Math.PI * 2);
                    ctx.fill();
                });
            }
        }
        requestAnimationFrame(drawPulses);
    }
    drawPulses();
}

/* ==========================================================================
   [4] ELECTRONICS SIMULATION LAB, CIRCUIT GAME & VLSI QUIZ
========================================================================== */
const simStage = document.getElementById("sim-stage");

const GAME_LEVELS = [
    { expr: "(A AND B) XOR C", fn: ([a, b, c]) => (a & b) ^ c, target: 1, hint: "Set A=1, B=1, C=0 or A=0, C=1" },
    { expr: "NOT(A OR B) AND (C AND D)", fn: ([a, b, c, d]) => (1 - (a | b)) & (c & d), target: 1, hint: "Left branch needs A=0, B=0; right branch needs C=1, D=1" },
    { expr: "(A XOR B) AND (C XOR D)", fn: ([a, b, c, d]) => (a ^ b) & (c ^ d), target: 1, hint: "Make both input pairs unequal!" },
    { expr: "MUX2(in0=A, in1=B, sel=C) NAND D", fn: ([a, b, c, d]) => 1 - ((c ? b : a) & d), target: 0, hint: "To make NAND=0, both MUX output and D must be 1" }
];

const QUIZ_DATA = [
    { q: "In Static Timing Analysis (STA), what does a negative Setup Slack (WNS < 0) indicate?", opts: ["Data arrives too late before the capture clock edge", "Data arrives too early after launch", "Clock skew is zero", "Power ring IR drop is too low"], ans: 0, exp: "Setup violation occurs when Data Arrival Time exceeds Required Time (T_clk + Skew - T_setup)." },
    { q: "Which Physical Design stage builds a balanced H-Tree to minimize skew across flip-flops?", opts: ["Floorplanning", "Clock Tree Synthesis (CTS)", "Logic Synthesis", "LVS Verification"], ans: 1, exp: "CTS inserts symmetric clock buffers/inverters so every register clock pin sees balanced latency." },
    { q: "In Verilog RTL, which assignment operator is recommended for sequential posedge flip-flops?", opts: ["Blocking (=)", "Non-blocking (<=)", "Continuous assign", "Force/Release"], ans: 1, exp: "Non-blocking (<=) prevents race conditions across clocked sequential registers." },
    { q: "What does LVS (Layout Versus Schematic) verify during signoff?", opts: ["Minimum metal spacing rules", "Layout netlist matches the schematic/gate netlist", "Maximum clock frequency", "Thermal IR drop"], ans: 1, exp: "DRC checks geometric design rules, while LVS confirms electrical connectivity matches the source netlist." },
    { q: "Why are macro keep-out halos added during Floorplanning?", opts: ["To reserve routing tracks and avoid congestion around SRAM/macros", "To increase clock skew", "To remove VDD power rings", "To shrink die area below 100%"], ans: 0, exp: "Halos keep standard cells away from macro pins so detailed routing has clean access." },
    { q: "What is the time constant τ of an RC circuit with R = 2 kΩ and C = 100 µF?", opts: ["20 ms", "200 ms", "2.0 s", "0.2 µs"], ans: 1, exp: "τ = R × C = 2,000 Ω × 100×10⁻⁶ F = 0.2 s = 200 ms." }
];

const SIM_TOOLS = [
    {
        mount(el) {
            el.innerHTML = `
                <div class="lab-split">
                    <div class="scope-screen">
                        <div class="scope-bar"><span>RC TRANSIENT RESPONSE // Vc(t)</span><span id="rc-tau">τ = 100 ms</span></div>
                        <svg viewBox="0 0 600 280" class="scope-svg" id="rc-svg"></svg>
                        <div class="scope-bar"><span id="rc-v63">At 1τ (63.2%): 3.16 V</span><span id="rc-5tau">Full Charge (5τ): 500 ms</span></div>
                    </div>
                    <div class="lab-controls">
                        <label class="lab-range"><span>Supply Voltage (Vin)</span><output id="o-vin">5.0 V</output><input type="range" id="rc-vin" min="1" max="12" value="5" step="0.5"></label>
                        <label class="lab-range"><span>Resistance (R)</span><output id="o-r">1.0 kΩ</output><input type="range" id="rc-r" min="100" max="5000" value="1000" step="100"></label>
                        <label class="lab-range"><span>Capacitance (C)</span><output id="o-c">100 µF</output><input type="range" id="rc-c" min="10" max="470" value="100" step="10"></label>
                        <div class="code-block" id="rc-eq"></div>
                    </div>
                </div>`;
            function draw() {
                const vin = +el.querySelector("#rc-vin").value;
                const r = +el.querySelector("#rc-r").value;
                const cUf = +el.querySelector("#rc-c").value;
                const tauMs = r * (cUf * 1e-6) * 1000;
                el.querySelector("#o-vin").textContent = vin.toFixed(1) + " V";
                el.querySelector("#o-r").textContent = (r >= 1000 ? (r / 1000).toFixed(1) + " kΩ" : r + " Ω");
                el.querySelector("#o-c").textContent = cUf + " µF";
                el.querySelector("#rc-tau").textContent = `τ = ${tauMs.toFixed(1)} ms`;
                el.querySelector("#rc-v63").textContent = `At 1τ (63.2%): ${(vin * 0.632).toFixed(2)} V`;
                el.querySelector("#rc-5tau").textContent = `Settled (5τ): ${Math.round(tauMs * 5)} ms`;
                el.querySelector("#rc-eq").textContent = `Vc(t) = Vin · (1 - e^(-t / RC))\nI_max = Vin / R = ${((vin / r) * 1000).toFixed(2)} mA`;

                let path = "";
                for (let i = 0; i <= 100; i++) {
                    const frac = i / 100;
                    const tOverTau = frac * 5;
                    const vFrac = 1 - Math.exp(-tOverTau);
                    const x = 40 + frac * 530;
                    const y = 240 - (vFrac * (vin / 12)) * 200;
                    path += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
                }
                el.querySelector("#rc-svg").innerHTML = `
                    <g stroke="rgba(148,163,184,0.12)" stroke-width="1">${Array.from({ length: 6 }, (_, i) => `<path d="M${40 + i * 106} 20v220"/>`).join("")}<path d="M40 240H570M40 40H570"/></g>
                    <path d="${path}" fill="none" stroke="#38bdf8" stroke-width="3"/>
                    <text x="45" y="34" fill="#94a3b8" font-size="11">12V</text>
                    <text x="45" y="256" fill="#94a3b8" font-size="11">0V</text>
                    <text x="530" y="256" fill="#38bdf8" font-size="11">5τ</text>`;
            }
            el.querySelectorAll("input").forEach(i => i.oninput = draw);
            draw();
        }
    },
    {
        mount(el) {
            let lvl = 0, score = 0, moves = 0, sw = [0, 0, 0, 0];
            function render() {
                const g = GAME_LEVELS[lvl];
                const out = g.fn(sw);
                const won = out === g.target;
                el.innerHTML = `
                    <div class="game-board">
                        <div class="gate-diagram">
                            <div class="game-stat-row">
                                <span>LEVEL ${lvl + 1} / ${GAME_LEVELS.length}</span>
                                <span>MOVES: ${moves}</span>
                                <span style="color:#34d399;">SCORE: ${score}</span>
                            </div>
                            <div class="code-block" style="margin-bottom:14px;">CIRCUIT: Y = ${g.expr}\nTARGET : Y = ${g.target}</div>
                            <div class="logic-io">
                                <span>CURRENT OUTPUT:</span>
                                <span class="bit-out ${won ? "high" : ""}" style="font-size:1rem;">Y = <strong>${out}</strong> ${won ? "✓ CRACKED!" : "✗"}</span>
                            </div>
                            <p class="mono-dim" style="margin-top:10px;">Hint: ${g.hint}</p>
                        </div>
                        <div>
                            <p style="font-size:0.9rem;margin-bottom:10px;">Toggle input switches to match Target <strong>Y = ${g.target}</strong>:</p>
                            <div class="switch-grid">
                                ${["A", "B", "C", "D"].slice(0, lvl === 0 ? 3 : 4).map((lbl, i) => `
                                    <button type="button" class="bit-btn" data-sw="${i}" aria-pressed="${sw[i] === 1}">Switch ${lbl} = <strong>${sw[i]}</strong></button>
                                `).join("")}
                            </div>
                            ${won ? `<button type="button" id="next-lvl-btn" class="btn-solid" style="width:100%;margin-top:8px;">${lvl < GAME_LEVELS.length - 1 ? "Next Level →" : "Restart Challenge ↻"}</button>` : ""}
                        </div>
                    </div>`;
                el.querySelectorAll("[data-sw]").forEach(btn => {
                    btn.onclick = () => {
                        sw[+btn.dataset.sw] ^= 1;
                        moves++;
                        if (g.fn(sw) === g.target) score += 25;
                        render();
                    };
                });
                const nextBtn = el.querySelector("#next-lvl-btn");
                if (nextBtn) {
                    nextBtn.onclick = () => {
                        lvl = (lvl + 1) % GAME_LEVELS.length;
                        sw = [0, 0, 0, 0];
                        if (lvl === 0) { score = 0; moves = 0; }
                        render();
                    };
                }
            }
            render();
        }
    },
    {
        mount(el) {
            let qi = 0, qScore = 0, answered = false;
            function render() {
                if (qi >= QUIZ_DATA.length) {
                    el.innerHTML = `
                        <div class="quiz-wrap">
                            <span class="kicker">QUIZ COMPLETE</span>
                            <h3>You scored ${qScore} / ${QUIZ_DATA.length}</h3>
                            <p style="margin:10px 0 20px;">Great job testing your Physical Design, STA, Verilog, and Circuits knowledge.</p>
                            <button type="button" id="quiz-retry" class="btn-solid">Retake Quiz ↻</button>
                        </div>`;
                    el.querySelector("#quiz-retry").onclick = () => { qi = 0; qScore = 0; answered = false; render(); };
                    return;
                }
                const item = QUIZ_DATA[qi];
                el.innerHTML = `
                    <div class="quiz-wrap">
                        <div class="game-stat-row"><span>QUESTION ${qi + 1} / ${QUIZ_DATA.length}</span><span style="color:var(--mint);">SCORE: ${qScore}</span></div>
                        <div class="quiz-q">${item.q}</div>
                        <div class="quiz-opts">${item.opts.map((o, i) => `<button type="button" class="quiz-opt" data-qo="${i}">${o}</button>`).join("")}</div>
                        <div class="quiz-exp" id="q-exp"></div>
                        <button type="button" id="q-next" class="btn-solid" hidden>Next Question →</button>
                    </div>`;
                el.querySelectorAll("[data-qo]").forEach(btn => {
                    btn.onclick = () => {
                        if (answered) return;
                        answered = true;
                        const pick = +btn.dataset.qo;
                        if (pick === item.ans) { qScore++; btn.classList.add("correct"); }
                        else {
                            btn.classList.add("wrong");
                            el.querySelector(`[data-qo="${item.ans}"]`).classList.add("correct");
                        }
                        el.querySelectorAll("[data-qo]").forEach(b => b.disabled = true);
                        el.querySelector("#q-exp").textContent = item.exp;
                        el.querySelector("#q-next").hidden = false;
                    };
                });
                el.querySelector("#q-next").onclick = () => { qi++; answered = false; render(); };
            }
            render();
        }
    }
];

function openSimTab(idx) {
    document.querySelectorAll(".sim-tab").forEach((t, i) => t.setAttribute("aria-pressed", String(i === idx)));
    SIM_TOOLS[idx].mount(simStage);
}

/* ==========================================================================
   [4B] PROGRAMMING TEST & ALGORITHM VISUALIZER
========================================================================== */
const codeStage = document.getElementById("code-stage");

const CODE_TOOLS = [
    {
        mount(el) {
            const tests = [
                { name: "TC1: Clear + Set [5:3]=101, Toggle B0", input: 0x00, expected: 0x29 },
                { name: "TC2: All-Ones Register (0xFF)", input: 0xFF, expected: 0xEE },
                { name: "TC3: Mixed Control Word (0xA2)", input: 0xA2, expected: 0xAB },
                { name: "TC4: Active Status Word (0x49)", input: 0x49, expected: 0x68 }
            ];
            let active = 0, ran = false, customVal = null;
            const transform = v => ((v & ~0x38) | 0x28) ^ 0x01;

            function render() {
                const tc = tests[active];
                const inVal = customVal !== null ? customVal : tc.input;
                const out = transform(inVal);
                const bitsIn = Array.from({ length: 8 }, (_, i) => (inVal >> (7 - i)) & 1);
                const bitsOut = Array.from({ length: 8 }, (_, i) => (out >> (7 - i)) & 1);

                el.innerHTML = `
                    <div class="code-viz-head">
                        <div>
                            <strong style="font-size:0.98rem;">Challenge 01 · Embedded C Register Masking</strong>
                            <p class="mono-dim" style="margin-top:4px;">Task: Set bits [5:3] = 101 and toggle bit [0] without altering other bits.</p>
                        </div>
                        <div class="code-viz-actions">
                            <input type="text" id="c1-hex" class="code-custom-input" placeholder="0xA2" value="0x${inVal.toString(16).toUpperCase().padStart(2, "0")}" title="Enter Hex (e.g. 0x5A)">
                            <button type="button" class="code-btn-step" id="c1-apply">Test Hex</button>
                            <button type="button" class="code-btn-run" id="c1-run"><i class="fa-solid fa-play"></i> Run All Tests (4)</button>
                        </div>
                    </div>
                    <div class="lab-split">
                        <div>
                            <div class="code-block">uint8_t update_ctrl_reg(uint8_t reg) {\n  reg = (reg & ~(0x07 &lt;&lt; 3)); // Clear [5:3]\n  reg |= (0x05 &lt;&lt; 3);        // Set [5:3] = 101\n  reg ^= 0x01;               // Toggle bit 0\n  return reg;\n}</div>
                            <div class="test-case-list">
                                ${tests.map((t, i) => {
                                    const res = transform(t.input);
                                    const ok = res === t.expected;
                                    return `<div class="test-case-row ${i === active ? "active" : ""}" data-tc="${i}"><span>${t.name}</span><span class="${ran ? (ok ? "badge-pass" : "badge-fail") : "mono-dim"}">${ran ? (ok ? "PASS" : "FAIL") : "READY"}</span></div>`;
                                }).join("")}
                            </div>
                        </div>
                        <div class="reg-bank">
                            <div>
                                <div class="reg-row-label"><span>INPUT REG_IN</span><span>0x${inVal.toString(16).toUpperCase().padStart(2, "0")} (${inVal})</span></div>
                                <div class="reg-bits">${bitsIn.map((b, i) => `<div class="reg-bit ${b ? "on" : ""}">${b}<small>B${7 - i}</small></div>`).join("")}</div>
                            </div>
                            <div>
                                <div class="reg-row-label"><span>OUTPUT REG_OUT</span><span>0x${out.toString(16).toUpperCase().padStart(2, "0")} (${out})</span></div>
                                <div class="reg-bits">${bitsOut.map((b, i) => `<div class="reg-bit ${b ? "on" : ""} ${b !== bitsIn[i] ? "changed" : ""}">${b}<small>B${7 - i}</small></div>`).join("")}</div>
                            </div>
                            <div class="code-block" style="margin-top:4px;">Trace: 0x${inVal.toString(16).toUpperCase().padStart(2, "0")} &amp; ~0x38 = 0x${(inVal & ~0x38).toString(16).toUpperCase().padStart(2, "0")}\n     | 0x28 ^ 0x01 = 0x${out.toString(16).toUpperCase().padStart(2, "0")} ${customVal === null ? `(Expected: 0x${tc.expected.toString(16).toUpperCase().padStart(2, "0")}) ✓` : "(Custom Hex Verified) ✓"}</div>
                        </div>
                    </div>`;
                el.querySelector("#c1-run").onclick = () => { customVal = null; ran = true; render(); };
                el.querySelector("#c1-apply").onclick = () => {
                    const parsed = parseInt(el.querySelector("#c1-hex").value.trim(), 16);
                    if (!Number.isNaN(parsed)) { customVal = parsed & 0xFF; render(); }
                };
                el.querySelectorAll(".test-case-row").forEach(r => { r.onclick = () => { customVal = null; active = +r.dataset.tc; render(); }; });
            }
            render();
        }
    },
    {
        mount(el) {
            const stream = "10110111011";
            const states = ["S0", "S1 (1)", "S2 (10)", "S3 (101)", "S4 (1011!)"];
            let step = 0, timer = null;

            function evalStream(n) {
                let s = 0, hits = 0;
                const hist = [];
                for (let i = 0; i < n; i++) {
                    const b = stream[i];
                    if (s === 0) s = b === "1" ? 1 : 0;
                    else if (s === 1) s = b === "0" ? 2 : 1;
                    else if (s === 2) s = b === "1" ? 3 : 0;
                    else if (s === 3) s = b === "1" ? 4 : 2;
                    else s = b === "1" ? 1 : 2;
                    if (s === 4) hits++;
                    hist.push({ i, b, s });
                }
                return { s, hits, hist };
            }

            function render() {
                const { s, hits } = evalStream(step);
                const coords = [[55, 110], [160, 110], [270, 110], [385, 110], [500, 110]];
                el.innerHTML = `
                    <div class="code-viz-head">
                        <div>
                            <strong style="font-size:0.98rem;">Challenge 02 · Verilog Overlapping FSM (1011 Detector)</strong>
                            <p class="mono-dim" style="margin-top:4px;">Current State: ${states[s]} · Detections: ${hits} · Step ${step}/${stream.length}</p>
                        </div>
                        <div class="code-viz-actions">
                            <button type="button" class="code-btn-run" id="fsm-play"><i class="fa-solid fa-play"></i> Auto-Play</button>
                            <button type="button" class="code-btn-step" id="fsm-step">Step +1</button>
                            <button type="button" class="code-btn-step" id="fsm-reset">Reset</button>
                        </div>
                    </div>
                    <div class="bit-stream">
                        ${stream.split("").map((b, idx) => `<div class="bit-cell ${idx === step - 1 ? "active" : ""}">${b}</div>`).join("")}
                    </div>
                    <div class="scope-screen">
                        <div class="scope-bar"><span>STATE GRAPH // S0 → S1 → S2 → S3 → S4 (DETECT)</span><span>${s === 4 ? "OUT = 1 (MATCH)" : "OUT = 0"}</span></div>
                        <svg viewBox="0 0 560 210" class="scope-svg">
                            <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/></marker></defs>
                            ${[0, 1, 2, 3].map(i => `<line x1="${coords[i][0] + 28}" y1="110" x2="${coords[i + 1][0] - 28}" y2="110" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr)"/>`).join("")}
                            <path d="M 500 82 Q 330 22 165 82" fill="none" stroke="rgba(168,85,247,0.55)" stroke-width="1.6" stroke-dasharray="4 4" marker-end="url(#arr)"/>
                            ${coords.map(([cx, cy], i) => `
                                <g>
                                    <circle cx="${cx}" cy="${cy}" r="26" fill="${s === i ? (i === 4 ? "rgba(34,197,94,0.28)" : "rgba(0,229,255,0.24)") : "rgba(15,23,42,0.85)"}" stroke="${s === i ? (i === 4 ? "#22c55e" : "#00e5ff") : "#475569"}" stroke-width="${s === i ? 3 : 1.5}"/>
                                    <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="JetBrains Mono">${i === 4 ? "S4✓" : "S" + i}</text>
                                </g>`).join("")}
                        </svg>
                    </div>`;
                el.querySelector("#fsm-step").onclick = () => { if (step < stream.length) step++; else step = 0; render(); };
                el.querySelector("#fsm-reset").onclick = () => { clearInterval(timer); timer = null; step = 0; render(); };
                el.querySelector("#fsm-play").onclick = () => {
                    clearInterval(timer);
                    step = 0;
                    render();
                    timer = setInterval(() => {
                        if (step >= stream.length) { clearInterval(timer); timer = null; return; }
                        step++;
                        render();
                    }, 550);
                };
            }
            render();
        }
    },
    {
        mount(el) {
            const arr = [12, 24, 38, 45, 59, 72, 84, 96, 108, 125];
            let target = 84, lo = 0, hi = arr.length - 1, mid = Math.floor((lo + hi) / 2), foundIdx = -1, done = false;

            function resetState(newTarget = target) {
                target = newTarget; lo = 0; hi = arr.length - 1;
                mid = Math.floor((lo + hi) / 2); foundIdx = -1; done = false;
            }

            function stepSearch() {
                if (done) return;
                mid = Math.floor((lo + hi) / 2);
                if (arr[mid] === target) { foundIdx = mid; done = true; }
                else if (arr[mid] < target) { lo = mid + 1; }
                else { hi = mid - 1; }
                if (lo > hi && !done) done = true;
            }

            function render() {
                el.innerHTML = `
                    <div class="code-viz-head">
                        <div>
                            <strong style="font-size:0.98rem;">Challenge 03 · Binary Search on Sorted Delay Bins (O(log N))</strong>
                            <p class="mono-dim" style="margin-top:4px;">Target: ${target} ps · L=${lo} · MID=${mid} (${arr[mid]} ps) · R=${hi} ${foundIdx >= 0 ? "· FOUND AT INDEX " + foundIdx + " ✓" : ""}</p>
                        </div>
                        <div class="code-viz-actions">
                            <select id="bs-target" class="code-btn-step">${arr.map(v => `<option value="${v}" ${v === target ? "selected" : ""}>Find ${v} ps</option>`).join("")}</select>
                            <button type="button" class="code-btn-run" id="bs-step"><i class="fa-solid fa-forward-step"></i> Step</button>
                            <button type="button" class="code-btn-step" id="bs-reset">Reset</button>
                        </div>
                    </div>
                    <div class="dsa-bars">
                        ${arr.map((v, i) => {
                            const h = Math.round((v / 130) * 135) + 18;
                            const cls = i === foundIdx ? "found" : i === mid && !done ? "mid" : (i < lo || i > hi) ? "dim" : "";
                            return `<div class="dsa-bar ${cls}" style="height:${h}px;"><span>${v}</span></div>`;
                        }).join("")}
                    </div>
                    <div class="code-block" style="margin-top:14px;">int binary_search(int a[], int n, int target) {\n  int lo = 0, hi = n - 1;\n  while (lo &lt;= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] &lt; target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}</div>`;
                el.querySelector("#bs-target").onchange = e => { resetState(+e.target.value); render(); };
                el.querySelector("#bs-step").onclick = () => { stepSearch(); render(); };
                el.querySelector("#bs-reset").onclick = () => { resetState(target); render(); };
            }
            render();
        }
    }
];

function openCodeTab(idx) {
    document.querySelectorAll(".code-tab").forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    if (codeStage && CODE_TOOLS[idx]) CODE_TOOLS[idx].mount(codeStage);
}

/* ==========================================================================
   [5] EDA & PHYSICAL DESIGN STUDIO (3 TOOLS)
========================================================================== */
const APR_STAGES = [
    { name: "01 · Floorplan Init", tag: "init_floorplan", cmd: "initialize_floorplan -site unithd -core_utilization 0.68 -aspect_ratio 1.0", logs: ["[INFO] Reading Verilog RTL netlist: cpu_8bit_top.v", "[INFO] Core utilization: 68.0% | Die Area: 420um x 420um", "[INFO] Placed 2x Register File macros with 12um halo keep-out"] },
    { name: "02 · Power Distribution (PDN)", tag: "gen_pdn", cmd: "add_pdn_ring -nets {VDD VSS} -layers {met4 met5} -widths 4.0", logs: ["[INFO] Creating concentric VDD/VSS power rings on Metal 4 & Metal 5", "[INFO] Static IR Drop check: Max drop 1.72% of VDD (PASS)", "[INFO] Electromigration density check clean"] },
    { name: "03 · Placement & Optimization", tag: "place_opt", cmd: "global_placement -density 0.70 -timing_driven ; detailed_placement", logs: ["[INFO] Timing-driven global placement for 8-Bit CPU datapath + ALU", "[INFO] Legalized 1,840 standard cells | Overflow: 0.0% (CLEAN)"] },
    { name: "04 · Clock Tree Synthesis (CTS)", tag: "clock_opt", cmd: "clock_tree_synthesis -root_buf clkbuf_16 -sink_clustering_enable", logs: ["[INFO] Synthesizing balanced H-Tree clock topology from clk_root", "[INFO] Max Clock Latency: 0.44 ns | Global Skew: 34 ps (PASS)"] },
    { name: "05 · Routing, STA & GDSII", tag: "route_signoff", cmd: "detailed_route ; report_checks -path_delay min_max ; write_gds", logs: ["[INFO] Detailed Manhattan routing completed across Metal 1–5", "[INFO] Setup WNS: +0.78 ns | Hold WNS: +0.29 ns (TIMING MET)", "[DONE] Streamed out DRC/LVS clean GDSII: cpu_8bit_top.gds"] }
];

const studioStage = document.getElementById("studio-stage");
const STUDIO_TOOLS = [
    {
        mount(el) {
            el.innerHTML = `
                <div class="lab-split">
                    <div class="terminal-box">
                        <div class="term-head"><span>OPENLANE / APR FLOW CONSOLE</span><span id="apr-tag">init_floorplan</span></div>
                        <div id="apr-cmd" class="term-cmd" style="margin-bottom:14px;"></div>
                        <div id="apr-logs"></div>
                    </div>
                    <div class="apr-stage-list">
                        ${APR_STAGES.map((s, i) => `<button type="button" class="apr-btn" data-apr="${i}" aria-pressed="${i === 0}"><span>${s.name}</span><small>${s.tag}</small></button>`).join("")}
                    </div>
                </div>`;
            function selectApr(i) {
                const s = APR_STAGES[i];
                el.querySelectorAll(".apr-btn").forEach((b, idx) => b.setAttribute("aria-pressed", String(idx === i)));
                el.querySelector("#apr-tag").textContent = s.tag;
                el.querySelector("#apr-cmd").textContent = "$ " + s.cmd;
                el.querySelector("#apr-logs").innerHTML = s.logs.map(l => `<div style="margin-bottom:8px;">${l}</div>`).join("");
            }
            el.querySelectorAll(".apr-btn").forEach(b => { b.onclick = () => selectApr(+b.dataset.apr); });
            selectApr(0);
        }
    },
    {
        mount(el) {
            el.innerHTML = `
                <div class="lab-split">
                    <div class="scope-screen">
                        <div class="scope-bar"><span>STA CRITICAL PATH // FF1 → COMB → FF2</span><span id="sta-fmax">Fmax: 250 MHz</span></div>
                        <svg viewBox="0 0 600 300" class="scope-svg" id="sta-svg"></svg>
                        <div class="scope-bar"><span id="sta-setup">Setup Slack (WNS): +0.85 ns</span><span id="sta-hold">Hold Slack: +0.35 ns</span></div>
                    </div>
                    <div class="lab-controls">
                        <label class="lab-range"><span>Clock Period (T_clk)</span><output id="o-tclk">4.00 ns</output><input type="range" id="s-tclk" min="2.0" max="8.0" value="4.0" step="0.1"></label>
                        <label class="lab-range"><span>Comb. Logic Delay (T_comb)</span><output id="o-comb">2.60 ns</output><input type="range" id="s-comb" min="0.6" max="5.5" value="2.6" step="0.1"></label>
                        <label class="lab-range"><span>Clock Skew (T_skew)</span><output id="o-skew">+0.15 ns</output><input type="range" id="s-skew" min="-0.5" max="0.8" value="0.15" step="0.05"></label>
                        <div class="code-block" id="sta-eq"></div>
                    </div>
                </div>`;
            function update() {
                const tClk = +el.querySelector("#s-tclk").value, tComb = +el.querySelector("#s-comb").value, tSkew = +el.querySelector("#s-skew").value;
                const tCq = 0.35, tSetup = 0.30, tHold = 0.20, arrival = tCq + tComb, required = tClk + tSkew - tSetup;
                const setupSlack = required - arrival, holdSlack = (tCq + Math.min(tComb, 0.7)) - (tHold + tSkew);
                const fmax = 1000 / Math.max(0.5, tCq + tComb + tSetup - tSkew);

                el.querySelector("#o-tclk").textContent = tClk.toFixed(2) + " ns";
                el.querySelector("#o-comb").textContent = tComb.toFixed(2) + " ns";
                el.querySelector("#o-skew").textContent = (tSkew >= 0 ? "+" : "") + tSkew.toFixed(2) + " ns";
                el.querySelector("#sta-fmax").textContent = `Fmax: ${Math.round(fmax)} MHz`;

                const sEl = el.querySelector("#sta-setup"), hEl = el.querySelector("#sta-hold");
                sEl.textContent = `Setup Slack (WNS): ${setupSlack >= 0 ? "+" : ""}${setupSlack.toFixed(2)} ns`;
                sEl.style.color = setupSlack >= 0 ? "#34d399" : "#fb7185";
                hEl.textContent = `Hold Slack: ${holdSlack >= 0 ? "+" : ""}${holdSlack.toFixed(2)} ns`;
                hEl.style.color = holdSlack >= 0 ? "#38bdf8" : "#fb7185";
                el.querySelector("#sta-eq").textContent = `Arrival  = ${arrival.toFixed(2)} ns\nRequired = ${required.toFixed(2)} ns\nStatus   : ${setupSlack >= 0 && holdSlack >= 0 ? "TIMING MET (CLEAN)" : "VIOLATION — BUFFER / RESIZE"}`;

                const pxPerNs = 56, x0 = 60, xCap = x0 + tClk * pxPerNs, xArr = x0 + arrival * pxPerNs, xReq = x0 + required * pxPerNs;
                el.querySelector("#sta-svg").innerHTML = `
                    <g stroke="rgba(255,255,255,0.06)" stroke-width="1">${Array.from({ length: 10 }, (_, i) => `<path d="M${x0 + i * pxPerNs} 20v250"/>`).join("")}</g>
                    <text x="12" y="75" fill="#94a3b8" font-size="11">CLK</text>
                    <path d="M20 90 H${x0} V45 H${x0 + tClk * 0.5 * pxPerNs} V90 H${xCap} V45 H580" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
                    <text x="12" y="165" fill="#94a3b8" font-size="11">DATA</text>
                    <path d="M20 180 H${x0 + tCq * pxPerNs} L${Math.min(570, xArr)} 145 H580" fill="none" stroke="${setupSlack >= 0 ? "#fb923c" : "#fb7185"}" stroke-width="2.5"/>
                    <line x1="${Math.min(570, xArr)}" y1="125" x2="${Math.min(570, xArr)}" y2="250" stroke="${setupSlack >= 0 ? "#34d399" : "#fb7185"}" stroke-dasharray="4 4"/>
                    <line x1="${Math.min(570, xReq)}" y1="45" x2="${Math.min(570, xReq)}" y2="250" stroke="#a855f7" stroke-dasharray="4 4"/>
                    <text x="${Math.min(460, xArr + 6)}" y="242" fill="${setupSlack >= 0 ? "#34d399" : "#fb7185"}" font-size="11">ARR ${arrival.toFixed(2)}ns</text>
                    <text x="${Math.min(460, xReq + 6)}" y="220" fill="#c084fc" font-size="11">REQ ${required.toFixed(2)}ns</text>`;
            }
            el.querySelectorAll("input").forEach(i => i.oninput = update);
            update();
        }
    },
    {
        mount(el) {
            const modules = {
                "8-Bit CPU ALU (Add/And)": { code: `module cpu_alu_slice(input a, b, op, output y, cout);\n  assign y    = op ? (a & b) : (a ^ b);\n  assign cout = op ? 1'b0    : (a & b);\nendmodule`, inputs: ["A_BIT", "B_BIT", "OP (0=ADD,1=AND)"], eval: ([a, b, op]) => ({ Y: op ? (a & b) : (a ^ b), Cout: op ? 0 : (a & b) }) },
                "Full Adder RTL": { code: `module full_adder(input a, b, cin, output s, cout);\n  assign s    = a ^ b ^ cin;\n  assign cout = (a & b) | ((a ^ b) & cin);\nendmodule`, inputs: ["A", "B", "Cin"], eval: ([a, b, c]) => ({ S: a ^ b ^ c, Cout: (a & b) | ((a ^ b) & c) }) },
                "2:1 Multiplexer": { code: `module mux2to1(input a, b, sel, output y);\n  assign y = sel ? b : a;\nendmodule`, inputs: ["A", "B", "Sel"], eval: ([a, b, s]) => ({ Y: s ? b : a }) }
            };
            el.innerHTML = `
                <div class="lab-split">
                    <div>
                        <div class="logic-io"><label class="lab-select">Verilog Module <select id="lg-mod">${Object.keys(modules).map(m => `<option>${m}</option>`).join("")}</select></label></div>
                        <div class="logic-io"><div id="lg-ins" style="display:flex;gap:8px;flex-wrap:wrap;"></div><span style="color:var(--accent);">→</span><div id="lg-outs" style="display:flex;gap:8px;flex-wrap:wrap;"></div></div>
                        <div class="scope-screen"><div class="scope-bar"><span>RTL WAVEFORM TRACE</span><span>LIVE TESTBENCH</span></div><div id="lg-wave"></div></div>
                    </div>
                    <div class="lab-controls"><span class="mono-dim">SYNTHESIZABLE VERILOG RTL</span><pre id="lg-code" class="code-block"></pre></div>
                </div>`;
            let bits = [0, 0, 0], history = [];
            const sel = el.querySelector("#lg-mod");
            function render() {
                const mod = modules[sel.value], vals = bits.slice(0, mod.inputs.length), outs = mod.eval(vals), outKeys = Object.keys(outs);
                history.push([...vals, ...outKeys.map(k => outs[k])]);
                history = history.slice(-10);
                el.querySelector("#lg-code").textContent = mod.code;
                el.querySelector("#lg-ins").innerHTML = mod.inputs.map((name, i) => `<button type="button" class="bit-btn" data-b="${i}" aria-pressed="${vals[i] === 1}">${name} = <strong>${vals[i]}</strong></button>`).join("");
                el.querySelector("#lg-outs").innerHTML = outKeys.map(k => `<span class="bit-out ${outs[k] ? "high" : ""}">${k} = <strong>${outs[k]}</strong></span>`).join("");
                const labels = [...mod.inputs, ...outKeys];
                el.querySelector("#lg-wave").innerHTML = `<svg viewBox="0 0 420 ${labels.length * 34}" class="scope-svg">${labels.map((lbl, idx) => {
                    const isOut = idx >= mod.inputs.length;
                    let path = `M82 ${26 - history[0][idx] * 18}`;
                    history.forEach((row, step) => { const y = 26 - row[idx] * 18; path += `V${y}H${82 + (step + 1) * 32}`; });
                    return `<g transform="translate(0 ${idx * 34})"><text x="4" y="21" fill="#94a3b8" font-size="11">${lbl.slice(0, 10)}</text><path d="${path}" fill="none" stroke="${isOut ? "#38bdf8" : "#fb923c"}" stroke-width="2"/></g>`;
                }).join("")}</svg>`;
                el.querySelectorAll("[data-b]").forEach(btn => { btn.onclick = () => { bits[+btn.dataset.b] ^= 1; render(); }; });
            }
            sel.onchange = () => { bits = [0, 0, 0]; history = []; render(); };
            render();
        }
    },
    {
        mount(el) {
            el.innerHTML = `
                <div class="lab-split">
                    <div>
                        <div class="gds-3d-wrap" id="gds-canvas-host"></div>
                        <div class="gds-layer-pills" id="gds-pills"></div>
                    </div>
                    <div class="lab-controls">
                        <strong style="font-size:0.98rem;">3D GDSII Multi-Layer Silicon Stack</strong>
                        <p class="mono-dim" style="margin-top:4px;">Drag to rotate 360° · Toggle metal layers &amp; explode stack vertically.</p>
                        <label class="lab-range"><span>Stack Explode Gap</span><output id="gds-gap-o">0.55</output><input type="range" id="gds-gap" min="0.15" max="1.35" step="0.05" value="0.55"></label>
                        <button type="button" class="code-btn-run" id="gds-spin" aria-pressed="true"><i class="fa-solid fa-rotate"></i> Toggle Auto-Rotate</button>
                        <div class="code-block">Layers: Silicon Substrate → Poly/Active → M1 (Cyan) → M2 (Crimson) → M3 (Emerald) → M4/PDN (Gold/Violet)</div>
                    </div>
                </div>`;
            const host = el.querySelector("#gds-canvas-host");
            const layersMeta = [
                { name: "Substrate", color: 0x1e293b, h: 0.25, w: 4.8, d: 4.8 },
                { name: "Poly / Gate", color: 0xfacc15, h: 0.08, w: 3.6, d: 3.6 },
                { name: "M1 Cyan", color: 0x00e5ff, h: 0.09, w: 3.9, d: 3.9 },
                { name: "M2 Crimson", color: 0xff3b5c, h: 0.09, w: 4.1, d: 4.1 },
                { name: "M3 Emerald", color: 0x22c55e, h: 0.10, w: 4.3, d: 4.3 },
                { name: "M4/M5 PDN", color: 0xa855f7, h: 0.14, w: 4.6, d: 4.6 }
            ];
            if (!window.THREE) {
                host.innerHTML = `<p class="mono-dim" style="padding:24px;">WebGL Three.js loading... switch tab to retry.</p>`;
                return;
            }
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(42, Math.max(1, host.clientWidth) / 320, 0.1, 100);
            camera.position.set(5.5, 4.4, 6.2);
            camera.lookAt(0, 0.6, 0);
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(Math.max(300, host.clientWidth), 320);
            host.appendChild(renderer.domElement);

            scene.add(new THREE.AmbientLight(0xffffff, 0.7));
            const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
            dirLight.position.set(5, 8, 6);
            scene.add(dirLight);

            const group = new THREE.Group();
            scene.add(group);
            const meshes = layersMeta.map((lm, idx) => {
                const geo = new THREE.BoxGeometry(lm.w, lm.h, lm.d);
                const mat = new THREE.MeshStandardMaterial({ color: lm.color, transparent: idx > 0, opacity: idx === 0 ? 0.95 : 0.72, roughness: 0.35, metalness: 0.4 });
                const m = new THREE.Mesh(geo, mat);
                const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: lm.color }));
                m.add(edges);
                group.add(m);
                return m;
            });

            let gap = 0.55, autoSpin = true, drag = false, px = 0, py = 0;
            function layoutLayers() {
                meshes.forEach((m, i) => { m.position.y = (i - 2.5) * gap; });
            }
            layoutLayers();

            el.querySelector("#gds-pills").innerHTML = layersMeta.map((lm, i) => `<button type="button" class="gds-pill" data-l="${i}" aria-pressed="true">${lm.name}</button>`).join("");
            el.querySelectorAll(".gds-pill").forEach(b => {
                b.onclick = () => {
                    const idx = +b.dataset.l;
                    meshes[idx].visible = !meshes[idx].visible;
                    b.setAttribute("aria-pressed", String(meshes[idx].visible));
                };
            });
            el.querySelector("#gds-gap").oninput = e => {
                gap = +e.target.value;
                el.querySelector("#gds-gap-o").textContent = gap.toFixed(2);
                layoutLayers();
            };
            el.querySelector("#gds-spin").onclick = e => {
                autoSpin = !autoSpin;
                e.currentTarget.setAttribute("aria-pressed", String(autoSpin));
            };
            host.onpointerdown = e => { drag = true; px = e.clientX; py = e.clientY; };
            window.addEventListener("pointerup", () => { drag = false; });
            host.onpointermove = e => {
                if (!drag) return;
                group.rotation.y += (e.clientX - px) * 0.01;
                group.rotation.x = Math.max(-0.8, Math.min(0.8, group.rotation.x + (e.clientY - py) * 0.01));
                px = e.clientX; py = e.clientY;
            };
            (function anim() {
                if (!document.body.contains(renderer.domElement)) return;
                if (autoSpin && !drag) group.rotation.y += 0.006;
                renderer.render(scene, camera);
                requestAnimationFrame(anim);
            })();
        }
    },
    {
        mount(el) {
            const trace = [
                { t: "T0", pc: "0x00", op: "LDA 0x10", alu: "0x05", z: 0 },
                { t: "T1", pc: "0x01", op: "ADD 0x11", alu: "0x0C", z: 0 },
                { t: "T2", pc: "0x02", op: "SUB 0x12", alu: "0x00", z: 1 },
                { t: "T3", pc: "0x03", op: "JZ  0x06", alu: "0x00", z: 1 },
                { t: "T4", pc: "0x06", op: "OUT ACC",  alu: "0x00", z: 1 },
                { t: "T5", pc: "0x07", op: "HLT",      alu: "0x00", z: 1 }
            ];
            let cur = 1;
            function render() {
                const row = trace[cur];
                el.innerHTML = `
                    <div class="code-viz-head">
                        <div>
                            <strong style="font-size:0.98rem;">GTKWave-Style 8-Bit CPU Instruction Trace</strong>
                            <p class="mono-dim" style="margin-top:4px;">Cycle ${row.t} · PC=${row.pc} · Instruction=${row.op} · ALU_OUT=${row.alu} · ZERO=${row.z}</p>
                        </div>
                        <div class="code-viz-actions">
                            ${trace.map((r, i) => `<button type="button" class="code-btn-step" data-cy="${i}" style="${i === cur ? "border-color:#00e5ff;color:#00e5ff;" : ""}">${r.t}</button>`).join("")}
                        </div>
                    </div>
                    <div class="scope-screen">
                        <div class="scope-bar"><span>VCD WAVEFORM // CPU_8BIT_TOP</span><span>CLK = 100 MHz</span></div>
                        <svg viewBox="0 0 600 185" class="scope-svg">
                            <rect x="${90 + cur * 82}" y="12" width="80" height="162" fill="rgba(0,229,255,0.09)" stroke="#00e5ff" stroke-dasharray="3 3"/>
                            <text x="10" y="38" fill="#94a3b8" font-size="11">CLK</text>
                            <path d="M90 42 ${trace.map((_, i) => `V22 H${90 + i * 82 + 41} V42 H${90 + (i + 1) * 82}`).join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2"/>
                            <text x="10" y="82" fill="#94a3b8" font-size="11">PC[7:0]</text>
                            ${trace.map((r, i) => `<rect x="${92 + i * 82}" y="64" width="76" height="26" rx="4" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="${130 + i * 82}" y="81" text-anchor="middle" fill="#e2e8f0" font-size="10">${r.pc}</text>`).join("")}
                            <text x="10" y="122" fill="#94a3b8" font-size="11">OPCODE</text>
                            ${trace.map((r, i) => `<rect x="${92 + i * 82}" y="104" width="76" height="26" rx="4" fill="rgba(250,204,21,0.14)" stroke="#facc15"/><text x="${130 + i * 82}" y="121" text-anchor="middle" fill="#fde047" font-size="10">${r.op}</text>`).join("")}
                            <text x="10" y="160" fill="#94a3b8" font-size="11">ZERO_F</text>
                            <path d="M90 164 ${trace.map((r, i) => `V${r.z ? 144 : 164} H${90 + (i + 1) * 82}`).join(" ")}" fill="none" stroke="#22c55e" stroke-width="2.2"/>
                        </svg>
                    </div>`;
                el.querySelectorAll("[data-cy]").forEach(b => { b.onclick = () => { cur = +b.dataset.cy; render(); }; });
            }
            render();
        }
    }
];

function openStudioTool(idx) {
    document.querySelectorAll(".studio-tab").forEach((t, i) => t.setAttribute("aria-pressed", String(i === idx)));
    STUDIO_TOOLS[idx].mount(studioStage);
}

/* ==========================================================================
   [6] MODALS & RESUME VIEWER
========================================================================== */
function openProjectCase(id) {
    const p = PROJECTS[id];
    if (!p) return;
    document.getElementById("case-eyebrow").textContent = p.eyebrow;
    document.getElementById("case-title").textContent = p.title;
    document.getElementById("case-summary").textContent = p.summary;
    document.getElementById("case-flow").innerHTML = p.flow.map((n, i) => `<span class="flow-node">${n}</span>${i < p.flow.length - 1 ? '<span class="flow-arrow">→</span>' : ""}`).join("");
    document.getElementById("case-obj").textContent = p.obj;
    document.getElementById("case-role").textContent = p.role;
    document.getElementById("case-parts").textContent = p.parts;
    document.getElementById("case-challenge").textContent = p.challenge;
    document.getElementById("case-test").textContent = p.test;
    document.getElementById("case-next").textContent = p.next;
    document.getElementById("case-repo").href = p.repo;
    document.getElementById("case-modal").classList.add("open");
}

window.openResumePreview = function(e) {
    if (e) e.preventDefault();
    closeModals();
    const path = "certificates/kvresume.pdf";
    document.getElementById("c-modal-title").textContent = "Krishna Verma — Resume (PDF)";
    document.getElementById("c-modal-iframe").src = path;
    document.getElementById("c-modal-open").href = path;
    document.getElementById("cert-modal").classList.add("open");
};

window.openResumeModal = function(e) {
    if (e) e.preventDefault();
    document.getElementById("resume-modal").classList.add("open");
};

window.closeModals = function() {
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
    const iframe = document.getElementById("c-modal-iframe");
    if (iframe) iframe.src = "";
};

/* ==========================================================================
   [6A] INTERACTIVE 7-NODE SKILLS MAP
========================================================================== */
const SKILLS_MAP = [
    { code: "VLSI // 01", title: "Physical Design & RTL→GDSII", tools: "RTL Synthesis, Floorplanning, Power Rings, Placement, CTS, Routing, STA, DRC/LVS", work: "Targeting Physical Design / APR and Process Integration—taking Verilog RTL blocks toward DRC/LVS clean silicon layouts.", next: "OpenLane / commercial PnR ASIC flow closure on the 8-Bit CPU RTL.", projects: ["cpu"] },
    { code: "ARCH // 02", title: "RTL Architecture & Verilog", tools: "Verilog HDL, Boolean Algebra, K-Maps, FSMs, Custom ISA, ALU & Datapath, Testbenches", work: "Designing a complete 8-bit CPU from scratch in Verilog HDL starting from truth tables and K-map simplified logic.", next: "Pipelined datapath upgrades & parameterized RTL verification.", projects: ["cpu"] },
    { code: "PCB // 03", title: "Multi-Layer Physical PCB CAD", tools: "KiCad EDA, EasyEDA, Altium Designer Basics, 4-Layer Stackups, ERC/DRC, Gerber/BOM", work: "Designed a custom 4-layer ESP32-C3 multi-sensor PCB with continuous ground planes, RF keep-outs, and DRC-clean Gerbers.", next: "High-speed controlled-impedance routing & prototype bring-up.", projects: ["pcb"] },
    { code: "MCU // 04", title: "Embedded Microcontrollers & IoT", tools: "ESP32, ESP32-C3, Arduino Nano, Raspberry Pi, I2C/SPI/UART, Datasheet Analysis", work: "Built wireless gesture-controlled Tx/Rx hardware and evaluated silicon/component datasheets at Tackle Studios.", next: "Bare-metal C++ peripheral drivers and RTOS scheduling.", projects: ["pcb", "gesture"] },
    { code: "UAV // 05", title: "UAV Avionics & RF Links", tools: "Pixhawk, GPS, BLDC Motors, 40A ESCs, FPV, NRF24L01 2.4GHz, PID Tuning", work: "NIDAR PR1 National Finalist autonomous drone, Hybrid VTOL quadplane, and F-22 Raptor RC aircraft.", next: "Autonomous VTOL transition & onboard edge telemetry.", projects: ["drone", "vtol", "rcplane"] },
    { code: "TOOLS // 06", title: "C++, Python, Linux & MATLAB", tools: "C / C++, Python, Ubuntu Linux, MATLAB, Fusion 360, VS Code, Git & GitHub", work: "Firmware development, Linux tooling, Python scripts, 3D airframe CAD, and waveform verification.", next: "TCL/Python automation scripts for synthesis and STA reporting.", projects: ["cpu", "gesture"] },
    { code: "EXP // 07", title: "Industry & National Competitions", tools: "Tackle Studios (Jul 2025–Feb 2026), NIDAR Finalist, SIH 2025, 17 Verified Certs", work: "Jr Project Associate in IoT & Embedded Systems at Tackle Studios plus national-level autonomous hardware builds.", next: "Starting a full-time/internship role in Semiconductor Physical Design or Process Engineering.", projects: ["drone", "pcb"] }
];

function selectSkill(idx) {
    const s = SKILLS_MAP[idx];
    if (!s) return;
    document.querySelectorAll(".ic-node").forEach((n, i) => n.setAttribute("aria-pressed", String(i === idx)));
    document.querySelectorAll(".die-board g").forEach((g, i) => g.classList.toggle("active", idx === 0 || idx === i + 1));
    const insp = document.getElementById("skill-inspector");
    if (insp) {
        insp.innerHTML = `
            <small>${s.code}</small>
            <h3>${s.title}</h3>
            <dl>
                <dt>Tools &amp; Platforms</dt><dd>${s.tools}</dd>
                <dt>Hands-On Application</dt><dd>${s.work}</dd>
                <dt>Next Engineering Focus</dt><dd>${s.next}</dd>
            </dl>
            <div class="skill-proj-links">
                ${s.projects.map(id => `<button type="button" data-project-id="${id}">${PROJECTS[id].title} ↗</button>`).join("")}
            </div>`;
    }
}

/* ==========================================================================
   [6B] HERO 5-LAYER MACRO EXPLODING CHIP & INTERACTIVE PINS
========================================================================== */
function initHeroMacroChip() {
    const macro = document.getElementById("hero-macro");
    const hero = document.getElementById("home");
    const expBtn = document.getElementById("hero-explode-btn");
    const ann = document.getElementById("annotation");
    if (!macro || !hero) return;

    // Scroll & Toggle Driven Photorealistic Exploded View Transition
    let manual = false;
    function updateSpread() {
        const exploded = manual || (window.innerWidth > 1040 && window.scrollY > 36);
        macro.classList.toggle("separate", exploded);
        if (expBtn) {
            expBtn.setAttribute("aria-pressed", String(exploded));
            expBtn.querySelector("span").textContent = exploded ? "Reassemble" : "Exploded View";
        }
    }
    window.addEventListener("scroll", updateSpread, { passive: true });
    if (expBtn) {
        expBtn.addEventListener("click", () => {
            manual = !manual;
            STAGE_STATE.manualExplode = manual;
            updateSpread();
        });
    }
    updateSpread();

    // Subtle 3D Mouse Tilt on Macro Stage
    hero.addEventListener("pointermove", e => {
        if (e.pointerType !== "mouse" || window.innerWidth <= 1040) return;
        const r = macro.getBoundingClientRect();
        const kx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ky = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        macro.style.transform = `perspective(1400px) rotateX(${-ky * 4}deg) rotateY(${kx * 4}deg) translate(${kx * 10}px, ${ky * 10}px)`;
    });
    hero.addEventListener("pointerleave", () => { macro.style.transform = ""; });

    // Interactive Hardware Pins
    const pinInfo = [
        ["Silicon Die & Architecture", "8-bit custom CPU in Verilog HDL with K-map simplified ALU, registers & RTL-to-GDSII flow target.", "cpu", "Inspect 8-Bit CPU →"],
        ["Contacts & 4-Layer PCB", "ESP32-C3 4-layer Sig-GND-PWR-Sig PCB in KiCad with clean return paths & DRC-verified Gerbers.", "pcb", "Inspect 4-Layer PCB →"],
        ["Avionics & Autonomous Systems", "NIDAR PR1 National Finalist autonomous UAV and hybrid VTOL quadplane hardware.", "drone", "Inspect NIDAR UAV →"]
    ];
    document.querySelectorAll(".pin").forEach((pin, idx) => {
        pin.addEventListener("click", () => {
            const wasOpen = pin.getAttribute("aria-expanded") === "true";
            document.querySelectorAll(".pin").forEach(p => p.setAttribute("aria-expanded", "false"));
            if (wasOpen) { ann.hidden = true; return; }
            pin.setAttribute("aria-expanded", "true");
            const [title, desc, pid, cta] = pinInfo[idx];
            ann.hidden = false;
            ann.innerHTML = `<button type="button" class="ann-close" aria-label="Close">&times;</button><strong>${title}</strong><p>${desc}</p><button type="button" data-project-id="${pid}">${cta}</button>`;
            ann.querySelector(".ann-close").onclick = () => { ann.hidden = true; pin.setAttribute("aria-expanded", "false"); };
        });
    });
}

/* ==========================================================================
   [7] BOOTSTRAP & EVENT WIRING
========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initSoftCursor();
    initHeroMacroChip();
    initRoutingBackdrop();

    if (window.Lenis) {
        try {
            const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
            function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
            requestAnimationFrame(raf);
        } catch (_) {}
    }

    window.addEventListener("pointermove", e => {
        STAGE_STATE.mouseX = e.clientX / Math.max(1, window.innerWidth);
        STAGE_STATE.mouseY = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    // Snowfall Toggle
    const snowBtn = document.getElementById("snow-fx-btn");
    if (snowBtn) {
        snowBtn.addEventListener("click", () => {
            STAGE_STATE.snowOn = !STAGE_STATE.snowOn;
            snowBtn.setAttribute("aria-pressed", String(STAGE_STATE.snowOn));
        });
    }

    // Day / Night Theme Toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            STAGE_STATE.isLight = !STAGE_STATE.isLight;
            document.documentElement.setAttribute("data-theme", STAGE_STATE.isLight ? "light" : "dark");
            themeBtn.setAttribute("aria-pressed", String(STAGE_STATE.isLight));
            themeBtn.innerHTML = STAGE_STATE.isLight
                ? '<i class="fa-solid fa-moon"></i><span>Night</span>'
                : '<i class="fa-solid fa-sun"></i><span>Day</span>';
        });
    }

    document.querySelectorAll(".sim-tab").forEach(tab => tab.addEventListener("click", () => openSimTab(+tab.dataset.sim)));
    openSimTab(0);

    document.querySelectorAll(".code-tab").forEach(tab => tab.addEventListener("click", () => openCodeTab(+tab.dataset.code)));
    openCodeTab(0);

    document.querySelectorAll(".studio-tab").forEach(tab => tab.addEventListener("click", () => openStudioTool(+tab.dataset.tool)));
    openStudioTool(0);

    document.querySelectorAll(".ic-node").forEach(node => node.addEventListener("click", () => selectSkill(+node.dataset.skill)));
    selectSkill(0);

    document.addEventListener("click", e => {
        const projTrigger = e.target.closest("[data-project-id]");
        if (projTrigger) openProjectCase(projTrigger.dataset.projectId);
        if (e.target.classList.contains("modal-backdrop")) closeModals();
    });

    const recruiterBtn = document.getElementById("recruiter-toggle");
    const immersiveView = document.getElementById("immersive-view");
    const recruiterView = document.getElementById("recruiter-view");
    recruiterBtn.addEventListener("click", () => {
        const isRecruiter = !recruiterView.hidden;
        recruiterView.hidden = isRecruiter;
        immersiveView.hidden = !isRecruiter;
        recruiterBtn.classList.toggle("active", !isRecruiter);
        recruiterBtn.querySelector("span").textContent = isRecruiter ? "Recruiter CV" : "3D Portfolio";
        window.scrollTo({ top: 0, behavior: "instant" });
    });

    const cmdModal = document.getElementById("cmd-modal");
    const cmdInput = document.getElementById("cmd-input");
    const cmdResults = document.getElementById("cmd-results");
    const CMD_ITEMS = [
        { label: "Top-Down 3D Silicon Journey", tag: "3D FLOW", action: () => document.getElementById("odyssey").scrollIntoView() },
        { label: "Electronics Sim Lab, Game & Quiz", tag: "SIM LAB", action: () => document.getElementById("sim-lab").scrollIntoView() },
        { label: "Programming Test & Algorithm Visualizer", tag: "CODE VIZ", action: () => document.getElementById("code-lab").scrollIntoView() },
        { label: "Tackle Studios & PSIT Education", tag: "RESUME", action: () => document.getElementById("experience").scrollIntoView() },
        ...Object.entries(PROJECTS).map(([id, p]) => ({ label: p.title, tag: "PROJECT", action: () => openProjectCase(id) })),
        { label: "EDA & Physical Design Studio", tag: "STUDIO", action: () => document.getElementById("studio").scrollIntoView() },
        { label: "Verified Certifications (17)", tag: "CERTS", action: () => document.getElementById("credentials").scrollIntoView() },
        { label: "Preview Resume PDF", tag: "PDF", action: () => openResumePreview() }
    ];
    function renderCmd(q = "") {
        const list = CMD_ITEMS.filter(item => item.label.toLowerCase().includes(q.toLowerCase()));
        cmdResults.innerHTML = list.map((item, idx) => `<button type="button" data-cmd="${idx}"><span>${item.label}</span><small>${item.tag}</small></button>`).join("") || `<p class="mono-dim" style="padding:12px 0;">No matches</p>`;
        cmdResults.querySelectorAll("button").forEach((b, i) => { b.onclick = () => { closeModals(); list[i].action(); }; });
    }
    document.getElementById("cmd-open-btn").addEventListener("click", () => { cmdModal.classList.add("open"); cmdInput.value = ""; renderCmd(); cmdInput.focus(); });
    cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));
    window.addEventListener("keydown", e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            cmdModal.classList.toggle("open");
            if (cmdModal.classList.contains("open")) { cmdInput.value = ""; renderCmd(); cmdInput.focus(); }
        } else if (e.key === "Escape") closeModals();
    });

    document.querySelectorAll(".p-filter").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".p-filter").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const f = btn.dataset.filter;
            document.querySelectorAll(".proj-trigger").forEach(c => {
                c.style.display = (f === "all" || c.dataset.category === f) ? (c.classList.contains("flagship-card") ? "grid" : "flex") : "none";
            });
        });
    });
    document.querySelectorAll(".c-filter").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".c-filter").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const f = btn.dataset.filter;
            document.querySelectorAll(".cert-card").forEach(c => { c.style.display = (f === "all" || c.dataset.category === f) ? "flex" : "none"; });
        });
    });

    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
        mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText("krishnav9219@gmail.com");
                copyBtn.querySelector("span").textContent = "Copied!";
                setTimeout(() => (copyBtn.querySelector("span").textContent = "Copy"), 1800);
            } catch (_) {}
        });
    }

    const QA_ANSWERS = {
        vlsi: "Targeting Physical Design (APR) & Process Engineering because I love turning RTL logic into DRC/LVS-clean GDSII silicon — backed by my 8-bit Verilog CPU, 4-layer KiCad PCB, and Physics Wallah ChipCraft VLSI training.",
        cpu: "8-Bit Custom CPU designed from first principles in Verilog HDL: K-map minimized ALU, Program Counter, Register File, Instruction Decoder, and Control FSM, with RTL-to-GDSII synthesis & STA as the active milestone.",
        tackle: "Hardware / Embedded Intern at Tackle Studios (Aug–Nov 2025): built ESP32/Arduino hardware prototypes, sensor calibration pipelines, wireless RF telemetry, and field-tested embedded firmware."
    };
    const qaBox = document.getElementById("qa-answer");
    document.querySelectorAll(".qa-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            const key = chip.dataset.qa;
            const wasActive = chip.getAttribute("aria-pressed") === "true";
            document.querySelectorAll(".qa-chip").forEach(c => c.setAttribute("aria-pressed", "false"));
            if (wasActive) { qaBox.hidden = true; return; }
            chip.setAttribute("aria-pressed", "true");
            qaBox.hidden = false;
            qaBox.textContent = QA_ANSWERS[key] || "";
        });
    });

    if (window.pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
    const certCards = document.querySelectorAll(".cert-card");
    const certObs = new IntersectionObserver((entries, o) => {
        entries.forEach(async entry => {
            if (!entry.isIntersecting) return;
            const card = entry.target;
            o.unobserve(card);
            if (!window.pdfjsLib) return;
            const file = card.dataset.pdf;
            const canvas = card.querySelector(".pdf-preview-canvas");
            const path = `certificates/${encodeURIComponent(file)}`;
            try {
                const pdf = await pdfjsLib.getDocument(path).promise;
                const page = await pdf.getPage(1);
                const vp = page.getViewport({ scale: 0.6 });
                canvas.width = vp.width;
                canvas.height = vp.height;
                await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
                card.dataset.resolvedPdf = path;
            } catch (_) {}
        });
    }, { rootMargin: "220px" });

    certCards.forEach(card => {
        certObs.observe(card);
        card.addEventListener("click", () => {
            const path = card.dataset.resolvedPdf || `certificates/${encodeURIComponent(card.dataset.pdf)}`;
            document.getElementById("c-modal-title").textContent = card.dataset.title;
            document.getElementById("c-modal-iframe").src = path;
            document.getElementById("c-modal-open").href = path;
            document.getElementById("cert-modal").classList.add("open");
        });
    });

    const RESUME_URL = "https://drive.google.com/uc?export=download&id=12qxpsWOHtsJAukhj21Xw6J3fBD2HXhyR";
    function wireForm(formId, statusId, btnId, onSuccess) {
        const form = document.getElementById(formId), status = document.getElementById(statusId), btn = document.getElementById(btnId);
        if (!form) return;
        form.addEventListener("submit", async e => {
            e.preventDefault();
            const orig = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            status.className = "form-status";
            status.textContent = "";
            try {
                const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
                if (!res.ok) throw new Error();
                status.className = "form-status success";
                form.reset();
                onSuccess(status);
            } catch (_) {
                status.className = "form-status error";
                status.textContent = "Network issue—please email krishnav9219@gmail.com directly.";
            } finally {
                btn.disabled = false;
                btn.innerHTML = orig;
            }
        });
    }
    wireForm("contact-form", "contact-status", "contact-submit-btn", s => { s.textContent = "Message transmitted successfully!"; });
    wireForm("resume-form", "resume-status", "resume-submit-btn", s => {
        s.textContent = "Request logged! Opening resume...";
        window.open(RESUME_URL, "_blank", "noopener,noreferrer");
        setTimeout(() => { closeModals(); s.textContent = ""; }, 1400);
    });
});
