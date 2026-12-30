(() => {
    const { useState, useEffect, useRef, useMemo } = React;
    const html = htm.bind(React.createElement);

    const PROJECTS = [
        { id: "cpu", tag: "VERILOG RTL · 2026", title: "8-Bit Custom CPU from Scratch", desc: "K-Map ALU, Program Counter, Register File & Control FSM targeting RTL-to-GDSII.", img: "../images/8BITCPUJPG.jpg" },
        { id: "pcb", tag: "4-LAYER KICAD · 2026", title: "ESP32-C3 Multi-Sensor PCB", desc: "Sig-GND-PWR-Sig stackup with RF keep-out rules & DRC-clean Gerbers.", img: "../images/PCBDESIGNPROJECT.webp" },
        { id: "drone", tag: "NIDAR FINALIST · 2025", title: "Autonomous Surveillance Drone", desc: "FPV autonomous quadcopter with GPS waypoint mission & field PID tuning.", img: "../images/AUTONOMUSDRONEPNG.png" }
    ];

    function ThreeDieHeatmap({ mode }) {
        const mountRef = useRef(null);

        useEffect(() => {
            const host = mountRef.current;
            if (!host || !window.THREE) return;
            const THREE = window.THREE;
            const w = host.clientWidth || 520;
            const h = 290;
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
            camera.position.set(4.5, 4.2, 5.2);
            camera.lookAt(0, 0, 0);

            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(w, h);
            host.innerHTML = "";
            host.appendChild(renderer.domElement);

            scene.add(new THREE.AmbientLight(0xffffff, 0.75));
            const dl = new THREE.DirectionalLight(0x38bdf8, 1.1);
            dl.position.set(4, 7, 5);
            scene.add(dl);

            const die = new THREE.Group();
            scene.add(die);

            const base = new THREE.Mesh(
                new THREE.BoxGeometry(4.4, 0.22, 4.4),
                new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.6 })
            );
            die.add(base);

            for (let x = 0; x < 6; x++) {
                for (let z = 0; z < 6; z++) {
                    const val = ((x * 7 + z * 13) % 10) / 10;
                    const col = mode === "thermal"
                        ? (val > 0.6 ? 0xef4444 : val > 0.3 ? 0xf59e0b : 0x22d3ee)
                        : mode === "cts"
                            ? ((x === 2 || z === 3) ? 0x22d3ee : 0x1e293b)
                            : (val > 0.5 ? 0xa855f7 : 0x0ea5e9);
                    const bh = 0.14 + val * 0.28;
                    const cell = new THREE.Mesh(
                        new THREE.BoxGeometry(0.55, bh, 0.55),
                        new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.85 })
                    );
                    cell.position.set((x - 2.5) * 0.68, 0.11 + bh / 2, (z - 2.5) * 0.68);
                    die.add(cell);
                }
            }

            let rafId = 0;
            const animate = () => {
                die.rotation.y += 0.007;
                renderer.render(scene, camera);
                rafId = requestAnimationFrame(animate);
            };
            animate();
            return () => cancelAnimationFrame(rafId);
        }, [mode]);

        return html`<div ref=${mountRef} className="w-full h-[290px] rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950/70"></div>`;
    }

    function KMapMinimizer() {
        const [cells, setCells] = useState([0, 1, 1, 0, 0, 0, 1, 1]);
        const cols = ["00", "01", "11", "10"];
        const mintermNames = ["A'B'C'", "A'B'C", "A'BC", "A'BC'", "AB'C'", "AB'C", "ABC", "ABC'"];

        const toggle = (idx) => {
            setCells(prev => prev.map((v, i) => (i === idx ? 1 - v : v)));
        };

        const expr = useMemo(() => {
            const ones = cells.map((v, i) => (v === 1 ? mintermNames[i] : null)).filter(Boolean);
            return ones.length === 0 ? "0" : ones.length === 8 ? "1" : ones.join(" + ");
        }, [cells]);

        return html`
            <div className="p-5 rounded-2xl border border-slate-700/60 bg-slate-900/70 backdrop-blur">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                        <span className="font-mono text-xs text-cyan-400">NEW // REACT 18 K-MAP SOLVER</span>
                        <h3 className="font-display text-lg font-bold">3-Variable Karnaugh Map (8-Bit CPU Logic)</h3>
                    </div>
                    <button onClick=${() => setCells([0, 0, 0, 0, 0, 0, 0, 0])} className="px-3 py-1 rounded-lg border border-slate-700 text-xs font-mono hover:border-cyan-400">Clear</button>
                </div>
                <div className="grid grid-cols-5 gap-2 max-w-md font-mono text-xs text-center mb-4">
                    <div className="py-2 text-slate-400">A \\ BC</div>
                    ${cols.map(c => html`<div key=${c} className="py-2 text-amber-400 font-semibold">${c}</div>`)}
                    ${[0, 1].map(row => html`
                        <${React.Fragment} key=${row}>
                            <div className="py-3 text-amber-400 font-semibold">A=${row}</div>
                            ${[0, 1, 2, 3].map(col => {
                                const idx = row * 4 + col;
                                const on = cells[idx] === 1;
                                return html`
                                    <button key=${idx} onClick=${() => toggle(idx)} className=${`py-3 rounded-lg border font-bold transition ${on ? "bg-cyan-400/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]" : "bg-slate-950/60 border-slate-700 text-slate-400"}`}>
                                        ${cells[idx]}
                                    </button>
                                `;
                            })}
                        <//>
                    `)}
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-emerald-400">
                    SOP F(A,B,C) = ${expr}
                </div>
            </div>
        `;
    }

    function App() {
        const [dieMode, setDieMode] = useState("density");

        return html`
            <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,#0f1f3d,#050811_65%)] px-4 py-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    <header className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur">
                        <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]"></span>
                            <span className="font-display font-bold tracking-wide">KRISHNA VERMA</span>
                            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/30">REACT 18 + TAILWIND + THREE.JS</span>
                        </div>
                        <a href="../index.html" className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold text-sm">
                            ← Back to Main Portfolio
                        </a>
                    </header>

                    <section className="grid lg:grid-cols-2 gap-6 items-center">
                        <div className="space-y-4">
                            <span className="font-mono text-xs text-amber-400 tracking-widest">OPTION B // REACT SILICON WORKBENCH</span>
                            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
                                Physical Design &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-violet-400">RTL-to-GDSII</span> Lab.
                            </h1>
                            <p className="text-slate-300 text-sm sm:text-base">
                                B.Tech ECE ’27 (PSIT Kanpur) · Hardware &amp; IoT at <strong>Tackle Studios (College Startup)</strong> · <strong>ChipCraft VLSI (PW)</strong> · <strong>NIDAR PR1 Finalist</strong>.
                            </p>
                            <div className="flex flex-wrap gap-2 font-mono text-xs">
                                <span className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900">Verilog HDL</span>
                                <span className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900">APR &amp; STA</span>
                                <span className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900">KiCad 4-Layer PCB</span>
                                <span className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900">React 18</span>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl border border-slate-700/60 bg-slate-900/70 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-xs text-cyan-400">3D DIE FLOORPLAN HEATMAP (THREE.JS)</span>
                                <div className="flex gap-1.5 font-mono text-xs">
                                    ${["density", "cts", "thermal"].map(m => html`
                                        <button key=${m} onClick=${() => setDieMode(m)} className=${`px-2.5 py-1 rounded-lg border uppercase ${dieMode === m ? "border-cyan-400 bg-cyan-400/15 text-cyan-300" : "border-slate-700 text-slate-400"}`}>
                                            ${m}
                                        </button>
                                    `)}
                                </div>
                            </div>
                            <${ThreeDieHeatmap} mode=${dieMode} />
                        </div>
                    </section>

                    <${KMapMinimizer} />

                    <section className="grid md:grid-cols-3 gap-5">
                        ${PROJECTS.map(p => html`
                            <article key=${p.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden hover:border-cyan-400/50 transition">
                                <img src=${p.img} alt=${p.title} className="w-full h-44 object-cover border-b border-slate-800" />
                                <div className="p-4 space-y-1.5">
                                    <span className="font-mono text-[11px] text-cyan-400">${p.tag}</span>
                                    <h3 className="font-display font-bold text-lg">${p.title}</h3>
                                    <p className="text-slate-400 text-xs">${p.desc}</p>
                                </div>
                            </article>
                        `)}
                    </section>
                </div>
            </div>
        `;
    }

    ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
})();
