export default function Lamp({ level = 'lemah' }) {
    return (
        <div className={`lamp-scene lamp-${level}`}>
            <div className="lamp-glow" />
            <svg viewBox="0 0 200 380" className="lamp-svg" aria-hidden="true">
                <defs>
                    <linearGradient id="shadeGrad" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#2c2650" />
                        <stop offset="0.5" stopColor="#6d64a8" />
                        <stop offset="1" stopColor="#2c2650" />
                    </linearGradient>
                    <linearGradient id="poleGrad" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#7d76a8" />
                        <stop offset="0.5" stopColor="#e2def5" />
                        <stop offset="1" stopColor="#7d76a8" />
                    </linearGradient>
                    <linearGradient id="coneGrad" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#fff3b0" stopOpacity="0.5" />
                        <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Cahaya ke bawah */}
                <g className="lit">
                    <path d="M72 140 L128 140 L200 370 L0 370 Z" fill="url(#coneGrad)" />
                </g>

                {/* Bohlam: abu-abu saat mati */}
                <ellipse cx="100" cy="132" rx="15" ry="17" className="bulb-off" />
                {/* Bohlam menyala */}
                <ellipse cx="100" cy="132" rx="15" ry="17" className="lit bulb-on" />

                {/* Tiang panjang */}
                <rect x="95" y="133" width="10" height="190" rx="5" fill="url(#poleGrad)" />

                {/* Pegangan */}
                <rect x="78" y="196" width="44" height="12" rx="6" className="handle" />

                {/* Dudukan */}
                <ellipse cx="100" cy="326" rx="58" ry="12" className="base" />

                {/* Penutup lampu (shade) */}
                <path d="M80 40 L120 40 L162 124 L38 124 Z" fill="url(#shadeGrad)" />
                <ellipse cx="100" cy="40" rx="20" ry="5" className="shade-top" />
                <ellipse cx="100" cy="124" rx="62" ry="9" className="shade-bottom" />
            </svg>
        </div>
    );
}