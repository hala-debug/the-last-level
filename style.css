
:root {
    --ink: #1b1030;
    --gold: #ffcf4a;
    --mint: #5eead4;
    --paper: #fff7e0;
}

* {
    box-sizing: border-box;
}

html, body {
    margin: 0;
    height: 100%;
    background: var(--ink);
    font-family: Tahoma, "Segoe UI", Arial, sans-serif;
    color: var(--paper);
}

body {
    display: flex;
    align-items: center;
    justify-content: center;
}

#wrap {
    position: relative;
    width: min(100vw, calc(100vh * 1.875));
    aspect-ratio: 960 / 512;
    overflow: hidden;
}

#c {
    width: 100%;
    height: 100%;
    display: block;
    image-rendering: pixelated;
    transition: filter 1.2s;
}

#hud {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 6px 12px;
    background: #1b1030cc;
    border-bottom: 3px solid var(--gold);
    font-size: clamp(11px, 1.7vw, 18px);
}

#bar {
    display: flex;
    gap: 4px;
}

#bar i {
    width: clamp(14px, 2.4vw, 26px);
    height: clamp(14px, 2.4vw, 26px);
    background: #3a2a5e;
    border: 2px solid #000;
    transform: rotate(45deg) scale(.8);
}

#bar i.on {
    background: var(--gold);
    box-shadow: 0 0 10px var(--gold);
}

#obj {
    flex: 1;
}

#tm {
    font-family: monospace;
    color: var(--mint);
}

#box {
    position: absolute;
    right: 3%;
    left: 3%;
    bottom: 3%;
    padding: 14px 20px;
    background: var(--ink);
    border: 4px solid var(--gold);
    box-shadow: 0 0 0 4px #000;
    font-size: clamp(14px, 2.5vw, 28px);
    line-height: 1.7;
}

#box b {
    color: var(--gold);
}

#box p {
    margin: 4px 0 8px;
}

#op button {
    display: block;
    width: 100%;
    margin: 6px 0;
    padding: 8px 14px;
    text-align: right;
    font: inherit;
    color: var(--paper);
    background: #3a2a5e;
    border: 3px solid var(--mint);
    cursor: pointer;
}

#op button:hover,
#op button:focus-visible {
    background: var(--mint);
    color: var(--ink);
    outline: none;
}

#op button.bad {
    background: #7f1d1d;
    border-color: #f87171;
}

#box small {
    color: var(--mint);
    font-size: .6em;
}

#title {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 8px;
    background: radial-gradient(circle at 50% 40%, #3b1f6e, #120a22);
    padding: 20px;
}

#title h1 {
    margin: 0;
    font-family: "Courier New", monospace;
    font-size: clamp(30px, 7vw, 84px);
    letter-spacing: .08em;
    color: var(--gold);
    text-shadow: 4px 4px 0 #b4530a, 8px 8px 0 #000;
}

#title h2 {
    margin: 0;
    font-size: clamp(16px, 3vw, 34px);
}

#title p {
    font-size: clamp(12px, 1.8vw, 20px);
    line-height: 2;
    color: #cbb8ff;
}

#go {
    font: inherit;
    font-size: clamp(16px, 2.6vw, 28px);
    padding: 10px 30px;
    background: var(--gold);
    color: var(--ink);
    border: 4px solid #000;
    box-shadow: 6px 6px 0 #b4530a;
    cursor: pointer;
}

#go:hover {
    transform: translate(2px, 2px);
}

@media (prefers-reduced-motion: reduce) {
    #c {
        transition: none;
    }
}
