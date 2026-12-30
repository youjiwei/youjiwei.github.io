/**
 * Architectural CAD / Cross-Section SVG Blueprint Visuals
 * Matches museum-monograph dark drafting aesthetic (#141414 + #D4A843 gold + #A61C24 seal crimson)
 */
export type CadVariant =
  | "signage"
  | "lightbox"
  | "wall"
  | "vitrine"
  | "phygital"
  | "standard"
  | "showroom"
  | "totem";

interface Props {
  variant: CadVariant;
  sku: string;
  specLabel: string;
  className?: string;
}

export default function MaterialCadDiagram({ variant, sku, specLabel, className = "" }: Props) {
  return (
    <div
      className={`relative w-full h-full bg-[#141414] overflow-hidden select-none flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 480 280"
        className="w-full h-full"
        role="img"
        aria-label={`${sku} 工程节点剖面图`}
      >
        <defs>
          <pattern id={`grid-${sku}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="480" height="280" fill={`url(#grid-${sku})`} />

        {/* Corner framing ticks */}
        <path
          d="M 16 28 L 16 16 L 28 16 M 452 16 L 464 16 L 464 28 M 16 252 L 16 264 L 28 264 M 452 264 L 464 264 L 464 252"
          fill="none"
          stroke="rgba(212,168,67,0.45)"
          strokeWidth="1"
        />

        {variant === "signage" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <polygon points="145,195 240,70 335,195 295,195 240,122 185,195" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="4 4" />
            <polygon points="155,180 240,68 325,180 289,180 240,115 191,180" fill="rgba(212,168,67,0.08)" stroke="#D4A843" strokeWidth="1.6" />
            <polygon points="165,165 240,66 315,165 283,165 240,108 197,165" fill="rgba(166,28,36,0.16)" stroke="#A61C24" strokeWidth="1.5" />
            <line x1="240" y1="66" x2="368" y2="66" stroke="rgba(212,168,67,0.6)" strokeWidth="0.9" />
            <circle cx="240" cy="66" r="3" fill="#A61C24" />
            <line x1="325" y1="180" x2="388" y2="180" stroke="rgba(255,255,255,0.4)" strokeWidth="0.9" />
            <text x="374" y="69" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">PMMA 20mm</text>
            <text x="392" y="183" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="IBM Plex Mono, monospace">304 SS</text>
          </g>
        )}

        {variant === "lightbox" && (
          <g>
            <rect x="92" y="72" width="296" height="136" rx="2" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <rect x="108" y="84" width="264" height="112" fill="rgba(212,168,67,0.07)" stroke="#D4A843" strokeWidth="1.4" />
            {[124, 152, 180, 208, 236, 264, 292, 320, 348].map((x) => (
              <g key={x}>
                <line x1={x} y1="90" x2={x} y2="190" stroke="rgba(212,168,67,0.35)" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx={x} cy="116" r="2.2" fill="#D4A843" />
                <circle cx={x} cy="164" r="2.2" fill="#D4A843" />
              </g>
            ))}
            <line x1="92" y1="224" x2="388" y2="224" stroke="#A61C24" strokeWidth="1" />
            <line x1="92" y1="218" x2="92" y2="230" stroke="#A61C24" strokeWidth="1" />
            <line x1="388" y1="218" x2="388" y2="230" stroke="#A61C24" strokeWidth="1" />
            <text x="172" y="238" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">UNIFORMITY ≥ 95% · Ra≥95</text>
          </g>
        )}

        {variant === "wall" && (
          <g>
            <rect x="104" y="82" width="128" height="128" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.1" />
            <rect x="158" y="68" width="128" height="128" fill="rgba(212,168,67,0.07)" stroke="#D4A843" strokeWidth="1.3" />
            <rect x="212" y="54" width="128" height="128" fill="rgba(166,28,36,0.12)" stroke="#A61C24" strokeWidth="1.5" />
            <line x1="226" y1="78" x2="326" y2="78" stroke="rgba(255,255,255,0.35)" strokeWidth="0.9" />
            <line x1="226" y1="96" x2="306" y2="96" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
            <text x="226" y="168" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">MATTE · B1 · E0</text>
          </g>
        )}

        {variant === "vitrine" && (
          <g>
            <rect x="135" y="56" width="210" height="126" fill="rgba(255,255,255,0.04)" stroke="#D4A843" strokeWidth="1.5" />
            <rect x="145" y="66" width="190" height="106" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.9" strokeDasharray="3 3" />
            <rect x="125" y="182" width="230" height="36" fill="rgba(166,28,36,0.15)" stroke="#A61C24" strokeWidth="1.4" />
            <line x1="155" y1="182" x2="185" y2="218" stroke="rgba(212,168,67,0.5)" strokeWidth="1" />
            <line x1="325" y1="182" x2="295" y2="218" stroke="rgba(212,168,67,0.5)" strokeWidth="1" />
            <circle cx="240" cy="118" r="24" fill="none" stroke="rgba(212,168,67,0.65)" strokeWidth="1.2" />
            <line x1="240" y1="56" x2="240" y2="94" stroke="#A61C24" strokeWidth="1" strokeDasharray="2 3" />
            <text x="146" y="204" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">AIRTIGHT SEAL · LOW-IRON</text>
          </g>
        )}

        {variant === "phygital" && (
          <g>
            <path d="M 96 196 A 144 128 0 0 1 384 196" fill="rgba(212,168,67,0.06)" stroke="#D4A843" strokeWidth="1.8" />
            <path d="M 124 196 A 116 102 0 0 1 356 196" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M 156 196 A 84 72 0 0 1 324 196" fill="none" stroke="#A61C24" strokeWidth="1.3" />
            <line x1="80" y1="196" x2="400" y2="196" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
            <circle cx="240" cy="196" r="6" fill="#A61C24" />
            <circle cx="240" cy="196" r="18" fill="none" stroke="rgba(166,28,36,0.5)" strokeWidth="1" />
            <text x="166" y="222" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">360° LED DOME · SYNC &lt;16ms</text>
          </g>
        )}

        {variant === "standard" && (
          <g>
            <polygon points="240,48 318,82 318,154 240,214 162,154 162,82" fill="rgba(212,168,67,0.07)" stroke="#D4A843" strokeWidth="1.6" />
            <polygon points="240,66 302,94 302,146 240,194 178,146 178,94" fill="none" stroke="#A61C24" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d="M 216 128 L 234 146 L 268 106" fill="none" stroke="#D4A843" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="156" y="238" fill="rgba(255,255,255,0.72)" fontSize="9" fontFamily="IBM Plex Mono, monospace">GB 50016 · GB 50017 · GB 50763</text>
          </g>
        )}

        {variant === "showroom" && (
          <g>
            <rect x="78" y="64" width="324" height="148" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
            <rect x="104" y="88" width="110" height="84" fill="rgba(212,168,67,0.08)" stroke="#D4A843" strokeWidth="1.4" />
            <rect x="234" y="88" width="64" height="84" fill="rgba(166,28,36,0.14)" stroke="#A61C24" strokeWidth="1.4" />
            <rect x="314" y="88" width="64" height="84" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
            <line x1="104" y1="194" x2="378" y2="194" stroke="#D4A843" strokeWidth="1" strokeDasharray="2 4" />
            <text x="104" y="232" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">MODULAR MAGNETIC WALL · B1</text>
          </g>
        )}

        {variant === "totem" && (
          <g>
            <rect x="212" y="38" width="56" height="156" fill="rgba(212,168,67,0.09)" stroke="#D4A843" strokeWidth="1.6" />
            <line x1="226" y1="58" x2="254" y2="58" stroke="#A61C24" strokeWidth="2.5" />
            <line x1="226" y1="74" x2="248" y2="74" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
            <line x1="90" y1="194" x2="390" y2="194" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
            <rect x="178" y="194" width="124" height="38" fill="rgba(166,28,36,0.16)" stroke="#A61C24" strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="296" y1="38" x2="296" y2="194" stroke="rgba(212,168,67,0.5)" strokeWidth="0.9" />
            <text x="304" y="118" fill="#D4A843" fontSize="9" fontFamily="IBM Plex Mono, monospace">H 6–18m</text>
            <text x="186" y="217" fill="rgba(255,255,255,0.75)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">ANCHOR FOOTING 20Y</text>
          </g>
        )}
      </svg>

      {/* Top-left SKU + bottom-right Spec overlay */}
      <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 border border-white/15 font-mono-tech text-[10px] font-medium text-[#D4A843] tracking-wider">
        {sku}
      </div>
      <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 border border-white/10 font-mono-tech text-[10px] text-white/75">
        {specLabel}
      </div>
    </div>
  );
}
