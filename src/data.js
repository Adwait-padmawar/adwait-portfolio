/* PORTFOLIO_DATA — every word on the site lives here.
   Edit this file, or use [ EDIT ARCHIVE ] in the browser and export. */
window.PORTFOLIO_DATA = {
  identity: {
    name: "ADWAIT.",
    headline: "NOT BUILT TO FIT ONE BOX. BUILT TO EXPLORE.",
    subhead: "An evolving interactive archive of systems engineering, hardware architecture, quantitative finance, visual art, sound, and athletic discipline.",
    showEditButton: true
  },

  room: [
    { id: "systems", title: "Systems & Quantitative Workstation", wing: "Software & Systems Engineering", target: "stack", text: "Two monitors: terminal streams on one, latency curves and a risk matrix on the other. Where concurrency, networks and numbers meet.", tags: "C++ · Python · Linux · TCP/IP" },
    { id: "hardware", title: "Electronics & Hardware Workbench", wing: "Electronics & Embedded Stack", target: "electronics", text: "Oscilloscope, microcontroller rig, copper traces and an LED matrix. Firmware meets the physical world here.", tags: "STM32 · ESP32 · CAN · SPI · I2C" },
    { id: "art", title: "Kalakaar Easel & Drafting Table", wing: "Art & Visual Design", target: "art", text: "Charcoal canvas, graphic tablet and type studies under a gallery spotlight.", tags: "Charcoal · Graphite · Poster · Motion" },
    { id: "music", title: "Synthesizer & Grand Piano", wing: "Music & Sound", target: "music", text: "Black keys, a chrome sculpture that moves with the sound, and a playable harmonic deck.", tags: "Piano · Synthesis · Soundscapes" },
    { id: "sports", title: "Court & Trophy Corner", wing: "Sports & Performance", target: "sports", text: "A shuttlecock, a football and a chronograph. Discipline, measured.", tags: "Badminton · Football · 5 AM" },
    { id: "finance", title: "Strategy & Market Ledger", wing: "Finance & Quantitative Strategy", target: "finance", text: "A glass and chrome table showing market depth and portfolio geometry.", tags: "VaR · CVaR · Backtesting · Microstructure" },
    { id: "internships", title: "Server Rack & Telecom Terminal", wing: "Internships & Industry", target: "internships", text: "Fiber patch leads, rack units and a live terminal. Two internship domains, one rack.", tags: "BSNL · Telecom · Embedded Firmware" },
    { id: "projects", title: "Prototype Shelf & Blueprint Table", wing: "Projects & Prototypes", target: "projects", text: "Five builds on the shelf. Select one to light it up.", tags: "Vault · Analytics · Relays · Matrix · Oximeter" }
  ],

  software: [
    { group: "Languages", items: [
      { name: "C", note: "Close to the metal, with nothing hidden. Every byte and pointer is a decision I have to own." },
      { name: "C++", note: "Zero-overhead control over memory, threads, and deterministic execution where every microsecond is accounted for." },
      { name: "Python", note: "The fastest path from a question to a measured answer. Prototype the idea, then decide what deserves to be rewritten." },
      { name: "SQL", note: "Say what you want, then read the query plan to learn what you actually asked for." },
      { name: "JavaScript / TypeScript", note: "Interfaces that answer the hand. Types keep the promises the runtime will not." },
      { name: "MATLAB", note: "Think in matrices: model, simulate and plot a system before building it." },
      { name: "Verilog", note: "Not instructions but wires. Everything happens at once unless the clock says otherwise." },
      { name: "VHDL", note: "Strict, explicit hardware description. Verbose on purpose, so ambiguity has nowhere to hide." },
      { name: "MicroPython", note: "A REPL on the chip. Probe a sensor in minutes, harden the firmware later." }
    ]},
    { group: "Systems, Backend & Networking", items: [
      { name: "Multithreading & Concurrency", note: "Share less, synchronise deliberately, and assume the worst interleaving will happen." },
      { name: "Linux", note: "The workbench under everything: processes, sockets and file descriptors in plain sight." },
      { name: "Git", note: "Small commits as an engineering diary. Every change reversible, every decision traceable." },
      { name: "TCP/IP", note: "Reliability built on an unreliable wire. Know the handshake before blaming the application." },
      { name: "MPLS-IP", note: "Label the path once, switch it fast, and engineer where traffic flows." },
      { name: "OTN", note: "Wrapping client signals into optical containers with forward error correction built in." },
      { name: "SDH", note: "Clockwork multiplexing: a strict frame every 125 microseconds." },
      { name: "Network Topologies", note: "Ring, mesh, star. Each is a bet about which failure you can survive." },
      { name: "Distributed State & Low-Latency Design", note: "Decide where truth lives, then count every hop between it and the decision." }
    ]},
    { group: "Quantitative & Data", items: [
      { name: "NumPy", note: "Vectorise the thought. Loops move down into C where they belong." },
      { name: "Pandas", note: "Turning untidy time series into aligned, honest tables." },
      { name: "SciPy", note: "Translating stochastic market chaos into mathematical optimisation and risk-bounded portfolios." },
      { name: "Matplotlib", note: "If the plot cannot be explained, the model is not understood yet." },
      { name: "Power BI", note: "A live model behind the numbers, so a dashboard can be questioned and not only admired." },
      { name: "Tableau", note: "Explore first, decorate last. Let the outliers introduce themselves." },
      { name: "Excel", note: "The universal scratchpad for assumptions, sensitivities and sanity checks." }
    ]},
    { group: "Creative & Web", items: [
      { name: "React", note: "The interface as a function of state. Change the data and the surface follows." },
      { name: "Next.js", note: "Render where it is cheapest: at build, at the edge, or in the hand." },
      { name: "Tailwind CSS", note: "A design system typed directly into the markup, with constraints that keep it consistent." },
      { name: "Three.js", note: "Light, material and camera as code. Depth that earns its frame budget." },
      { name: "Framer Motion", note: "Motion with mass and springs, used to explain change." },
      { name: "Figma", note: "Argue about layout while it is still cheap to be wrong." },
      { name: "Adobe Photoshop", note: "Tonal control to the pixel: curves, masks and patient retouching." },
      { name: "Krita", note: "A charcoal stick with undo. Brush engines for studies and illustration." },
      { name: "AutoCAD", note: "Dimensions before decoration. If it cannot be drawn to scale, it cannot be built." }
    ]}
  ],

  electronics: [
    { group: "Compute", items: [
      { name: "ESP32", note: "Deterministic real-time firmware bridging physical interrupts with wireless telemetry.", pins: "I2C SDA 21 · SCL 22 | VSPI MOSI 23 · MISO 19 · SCK 18 · CS 5 | UART0 TX 1 · RX 3" },
      { name: "STM32", note: "Timers, DMA and interrupt priorities arranged so the CPU only wakes for what matters.", pins: "F103: I2C1 SCL PB6 · SDA PB7 | SPI1 SCK PA5 · MISO PA6 · MOSI PA7 | USART1 TX PA9 · RX PA10" },
      { name: "ESP8266", note: "A small, stubborn Wi-Fi node: one job, reported reliably.", pins: "NodeMCU: SDA D2 (GPIO4) · SCL D1 (GPIO5) | SPI MOSI 13 · MISO 12 · SCK 14" },
      { name: "Arduino Uno", note: "The reference bench. Prove the circuit before optimising the silicon.", pins: "I2C SDA A4 · SCL A5 | SPI SS 10 · MOSI 11 · MISO 12 · SCK 13 | UART RX 0 · TX 1" },
      { name: "Arduino Nano", note: "The Uno's logic folded small enough to live inside the object.", pins: "I2C SDA A4 · SCL A5 | SPI SS 10 · MOSI 11 · MISO 12 · SCK 13" },
      { name: "Arduino Mega 2560", note: "When the project runs out of pins and serial ports before it runs out of ideas.", pins: "I2C SDA 20 · SCL 21 | SPI MISO 50 · MOSI 51 · SCK 52 · SS 53 | 4× hardware UART" }
    ]},
    { group: "Buses & Telemetry", items: [
      { name: "CAN Bus", note: "Differential, arbitrated and tough. The most urgent identifier wins without corrupting a bit.", pins: "Controller → transceiver → CANH / CANL | 120 Ω at both ends" },
      { name: "SPI", note: "A clocked shift register in two directions. Short traces, high speed, no ceremony.", pins: "SCK · MOSI · MISO · CS per device" },
      { name: "I2C", note: "Orchestrating many devices over two wires, each answering only to its own address.", pins: "SDA · SCL | open-drain with pull-up resistors" },
      { name: "UART", note: "No shared clock, only an agreed baud rate. The first thing I open when something is silent.", pins: "TX → RX · RX ← TX · GND shared" },
      { name: "Wi-Fi / Wireless Telemetry", note: "Getting the measurement off the board and somewhere it can be watched.", pins: "2.4 GHz 802.11 b/g/n on ESP modules" }
    ]},
    { group: "Sense, Act & Display", items: [
      { name: "MAX30100 Pulse / SpO2", note: "Red and infrared light, a moving finger, and the filtering needed to find a heartbeat in it.", pins: "I2C 0x57 · VIN · GND · SCL · SDA · INT" },
      { name: "8×8 WS2812B Matrix", note: "Sixty-four addressable pixels on one data line, timed to the fraction of a microsecond.", pins: "5 V · GND · DIN → DOUT | 24 bits per pixel at 800 kHz" },
      { name: "32-Channel Relay Array", note: "Logic-level intent switching real loads, with isolation and flyback respected.", pins: "IN1–IN32 · logic GND · separate coil supply" },
      { name: "SSD1306 OLED", note: "A small black instrument face where only the lit pixels speak.", pins: "I2C 0x3C typical · 128×64 · VCC · GND · SCL · SDA" },
      { name: "16×2 I2C LCD", note: "Thirty-two characters. Enough to tell the truth about a system.", pins: "PCF8574 backpack · 0x27 or 0x3F" },
      { name: "4×4 Matrix Keypad", note: "Sixteen keys from eight pins: scan the rows, read the columns, debounce honestly.", pins: "R1–R4 · C1–C4" },
      { name: "DSN-VC288 Volt / Amp Meter", note: "The bench's conscience: what the supply is really doing.", pins: "0–100 V · 10 A | thick leads carry current, thin leads power and sense" }
    ]},
    { group: "Telecom & Carrier Infrastructure", items: [
      { name: "Optical Fiber & Submarine Cables", note: "Light carrying continents' worth of traffic, with loss budgets and repair plans behind every span.", pins: "1310 / 1550 nm windows" },
      { name: "Tejas TJ1400", note: "Carrier transport hardware where provisioning and protection switching are everyday vocabulary.", pins: "Tejas Networks transport platform" },
      { name: "Nokia Optical Systems", note: "Wavelengths as infrastructure: multiplex, amplify, monitor.", pins: "Optical transport layer" },
      { name: "Netman 6000", note: "The network seen as a whole: alarms, provisioning and fault isolation from one console.", pins: "Network management layer" },
      { name: "CPAN / MAAN Architecture", note: "Aggregating many access links into a resilient metro core.", pins: "Access → aggregation → core" }
    ]}
  ],

  art: [
    { title: "Charcoal Portrait — Plate I", category: "Charcoal", medium: "Charcoal on paper", dimensions: "Add size", notes: "Placeholder plate. Upload your portrait in the archive editor.", image: "" },
    { title: "Graphite Study — Plate II", category: "Graphite", medium: "Graphite on paper", dimensions: "Add size", notes: "Placeholder plate. Add what you were studying: light, form or texture.", image: "" },
    { title: "Digital Illustration — Plate III", category: "Digital", medium: "Krita", dimensions: "Add pixel size", notes: "Placeholder plate. Add the brief and the process.", image: "" },
    { title: "Poster Typography — Plate IV", category: "Poster", medium: "Photoshop / Figma", dimensions: "Add format", notes: "Placeholder plate. Add the event or idea the poster served.", image: "" },
    { title: "Motion Experiment — Plate V", category: "Motion", medium: "2D motion", dimensions: "Add frame size", notes: "Placeholder plate. Upload a GIF or a key frame.", image: "" },
    { title: "Charcoal Portrait — Plate VI", category: "Charcoal", medium: "Charcoal on paper", dimensions: "Add size", notes: "Placeholder plate.", image: "" }
  ],

  sports: {
    statement: "Two sports, one habit: turn up before the excuses do.",
    disciplines: [
      { title: "Competitive Badminton", cadence: "Add weekly cadence", text: "Reaction, footwork and the discipline of the next point. Add level, events and role." },
      { title: "5 AM Football", cadence: "Dawn sessions", text: "Endurance built before the day begins. Add distance, frequency and position." },
      { title: "Mental Resilience", cadence: "Every session", text: "Losing a rally and playing the next one clean. Add the routine that keeps you steady." }
    ],
    benchmarks: [
      { label: "5 km run", value: "—" }, { label: "Training days / week", value: "—" },
      { label: "Longest streak", value: "—" }, { label: "Best tournament finish", value: "—" }
    ]
  },

  music: [
    { title: "Piano Performance — add piece", context: "Venue or occasion · year", link: "" },
    { title: "Original sketch — add title", context: "Synth or piano · year", link: "" },
    { title: "Curated soundscape — add playlist", context: "What it is for", link: "" }
  ],

  projects: [
    { title: "Automated Component Organizing Vault", category: "Hardware & Embedded", year: "Year", template: true, image: "",
      problem: "Keep electronic components sorted and quick to retrieve without searching drawer by drawer.",
      architecture: "Draft outline: component request → controller → actuated or indicated storage slot. Add your controller, mechanism and your part in it.",
      process: "Add how you prototyped the mechanism, what jammed or failed, and what you changed.",
      results: "Add measured results against a stated baseline.",
      tags: "Embedded, Automation", live: "", github: "" },
    { title: "Portfolio Optimization & Risk Analytics Engine", category: "Systems & FinTech", year: "Year", template: true, image: "",
      problem: "Allocate capital across assets while keeping tail risk visible and bounded.",
      architecture: "Draft outline: price data → returns and covariance → optimiser → VaR / CVaR report. Add what you built and the libraries you used.",
      process: "Add the data window, constraints and validation method.",
      results: "Add measured results against a stated baseline.",
      tags: "Python, NumPy, SciPy, Pandas", live: "", github: "" },
    { title: "32-Channel Wi-Fi Relay System", category: "Hardware & Embedded", year: "Year", template: true, image: "",
      problem: "Switch up to 32 loads remotely from a single wireless controller.",
      architecture: "Draft outline: Wi-Fi command → microcontroller → output expansion → 32-channel relay array. Add your board, expander and interface.",
      process: "Add how you handled power, isolation, boot-time states and lost connections.",
      results: "Add measured results against a stated baseline.",
      tags: "Wi-Fi, 32-Channel Relay, Firmware", live: "", github: "" },
    { title: "8x8 RGB LED Matrix", category: "Hardware & Embedded", year: "Year", template: true, image: "",
      problem: "Drive 64 addressable pixels with clean animation from a microcontroller.",
      architecture: "Draft outline: frame buffer → timed single-wire output → WS2812B matrix. Add your microcontroller and input method.",
      process: "Add notes on timing, power budget and the animation model.",
      results: "Add measured results against a stated baseline.",
      tags: "WS2812B, Firmware", live: "", github: "" },
    { title: "Biomedical Pulse Oximeter", category: "Hardware & Embedded", year: "Year", template: true, image: "",
      problem: "Read pulse rate and blood-oxygen level on a small prototype. A learning build, not a certified medical device.",
      architecture: "Draft outline: optical sensor over I2C → filtering → on-device display. Add your sensor, controller and display.",
      process: "Add sampling, filtering and motion-noise handling.",
      results: "Add measured results against a stated baseline.",
      tags: "I2C, Optical Sensing, Biomedical", live: "", github: "" }
  ],

  internships: [
    { domain: "Telecom & Network Engineering", organisation: "BSNL", period: "Add dates",
      summary: "Carrier transport and access infrastructure, from the fiber up to the labelled path.",
      areas: "Optical fiber, SDH, OTN, MPLS-IP, Tejas systems, Nokia systems",
      work: "Add what you observed, configured or tested, and on which equipment.",
      outcome: "Add a report, certificate or result." },
    { domain: "Embedded Systems & Firmware Development", organisation: "Add organisation", period: "Add dates",
      summary: "Firmware close to the hardware: buses, sensors and switched loads.",
      areas: "Microcontroller architecture, CAN, SPI, I2C, Sensor automation, Relay automation",
      work: "Add the boards you programmed and the features you owned.",
      outcome: "Add a working build, certificate or result." }
  ],

  leadership: [
    { period: "Year – Year", role: "Add leadership role", organisation: "Organisation or committee", text: "What you were responsible for and how large the team was.", outcome: "Measured outcome: attendance, budget, turnaround, people trained." },
    { period: "Year", role: "Festival / event organisation", organisation: "Event name", text: "What you planned, negotiated and delivered.", outcome: "Measured outcome." },
    { period: "Year", role: "Initiative launched", organisation: "Initiative name", text: "The gap you noticed and what you started.", outcome: "What still runs today." }
  ],

  achievements: [
    { title: "Add hackathon or engineering milestone", date: "2026-01", category: "Engineering & Hackathon", description: "Event, your result and what you built.", image: "" },
    { title: "Add national-level sports achievement", date: "2025-01", category: "National Sports", description: "Championship, category and finish.", image: "" },
    { title: "Add creative or cultural honour", date: "2024-01", category: "Creative & Cultural", description: "Award, organiser and the work recognised.", image: "" }
  ],

  about: {
    philosophy: "A circuit and a portrait both punish the careless line. I work between them on purpose: engineering keeps the art honest, and art keeps the engineering human.",
    background: "Add your background: where you study or work, where you are based, and what you are building now.",
    capabilities: ["Systems and embedded engineering", "Quantitative modelling and data", "Visual design and drawing", "Leading teams and events"],
    frontiers: ["Add something you are learning", "Add a second frontier"]
  },

  contact: {
    email: "", github: "", linkedin: "", instagram: "",
    formEndpoint: ""
  }
};
