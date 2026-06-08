@import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@400;600;700&family=JetBrains+Mono:wght@400;600&family=Orbitron:wght@400;700;900&display=swap');
@import "tailwindcss";

@theme {
  --color-cyan: #00f2ff;
  --color-navy: #1a2a40;
  --color-dark-bg: #050a10;
  --color-green: #00FF88;
  --color-gold: #FFD700;
  --color-pink: #FF4ECD;
  --color-red: #FF4455;
  --color-orange: #FF9500;
  --color-purple: #9B5DE5;

  --font-exo: "Exo 2", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --font-orbitron: "Orbitron", sans-serif;
}

body {
  background-color: var(--color-dark-bg);
  color: white;
  font-family: var(--font-exo);
  overflow: hidden; /* App container handles scrolling */
}

/* Scrollbar styling */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: rgba(0, 242, 255, 0.05); }
::-webkit-scrollbar-thumb {
  background: rgba(0, 242, 255, 0.3);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover { background: rgba(0, 242, 255, 0.5); }

/* Syntax highlighting classes */
.kw { color: #569cd6; } /* code-keyword */
.cls { color: #4ec9b0; } 
.str { color: #ce9178; } /* code-string */
.num { color: #b5cea8; }
.cm { color: #6a9955; font-style: italic; } /* code-comment */
.fn { color: #dcdcaa; }
.ct { color: #d4d4d4; }

/* Blanks */
.blank-input {
  background: rgba(0, 242, 255, 0.08);
  border: 1px dashed rgba(0, 242, 255, 0.5);
  border-radius: 4px;
  color: #00f2ff;
  font-family: var(--font-mono);
  font-size: 14px;
  padding: 4px 8px;
  margin: 0 4px;
  outline: none;
  transition: all 0.2s ease;
  min-width: 60px;
}
.blank-input:focus {
  border-color: #00f2ff;
  background: rgba(0, 242, 255, 0.15);
  box-shadow: 0 0 10px rgba(0, 242, 255, 0.4);
}
.blank-input:disabled {
  border-color: #00FF88;
  color: #00FF88;
  background: rgba(0, 255, 136, 0.15);
}
.blank-input.err {
  border-color: #FF4455;
  color: #FF4455;
  background: rgba(255, 68, 85, 0.15);
  box-shadow: 0 0 10px rgba(255, 68, 85, 0.4);
}

.text-shadow-glow {
  text-shadow: 0 0 20px rgba(0, 242, 255, 0.4);
}

