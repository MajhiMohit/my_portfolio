import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const FOCUS_TEXT = 'full-stack | ai-ml | cloud | cybersecurity | linux';

export default function HeroSystemVisual() {
  const reducedMotion = useReducedMotionSafe();
  const [step, setStep] = useState(reducedMotion ? 4 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setStep(4);
      return;
    }

    const timers = [
      window.setTimeout(() => setStep(1), 180),
      window.setTimeout(() => setStep(2), 520),
      window.setTimeout(() => setStep(3), 860),
      window.setTimeout(() => setStep(4), 1200),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reducedMotion]);

  return (
    <div className="terminal-glass relative overflow-hidden rounded-card border border-[rgba(0,255,156,0.35)] p-5 shadow-terminal-glow sm:p-6">
      {/* Terminal window header */}
      <div className="mb-5 flex items-center justify-between border-b border-[rgba(0,255,156,0.35)] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff3b5c]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffb800]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00ff9c]" />
          <span className="ml-2 font-mono text-[13px] tracking-[0.04em] text-[#b4c7bb]">
            ~/sys/network-map
          </span>
        </div>
        <span className="font-mono text-[13px] tracking-[0.04em] text-[#b4c7bb]">
          [online]
        </span>
      </div>

      {/* Typing terminal */}
      <div className="min-h-[144px] space-y-2.5 font-mono text-[15px] leading-relaxed">
        {step >= 1 && (
          <div>
            <span className="text-[#00ff9c]">$ </span>
            <span className="text-[#eaf5ee]">whoami</span>
          </div>
        )}
        {step >= 2 && (
          <div className="font-semibold text-[#00ff9c]">mohit-majhi</div>
        )}
        {step >= 3 && (
          <div className="pt-1">
            <span className="text-[#00ff9c]">$ </span>
            <span className="text-[#eaf5ee]">cat focus.txt</span>
          </div>
        )}
        {step >= 4 ? (
          <div className="text-[#b4c7bb]">{FOCUS_TEXT}</div>
        ) : (
          <span aria-hidden="true" className="cursor-block" />
        )}
        {step >= 4 && (
          <div className="pt-1 text-[#00ff9c]">
            $ <span className="cursor-block" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Network / Security Diagram */}
      <div className="mt-5 rounded-panel border border-[rgba(0,255,156,0.35)] bg-[#0b0f14] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#9fb5a8]">
            NETWORK TOPOLOGY
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.04em] text-[#00ff9c]">
            <Lock
              className="h-3.5 w-3.5"
              style={!reducedMotion ? { filter: 'drop-shadow(0 0 6px rgba(0, 255, 156, 0.75))' } : undefined}
              aria-hidden="true"
            />
            Gateway Guard
          </span>
        </div>

        <svg
          viewBox="0 0 560 132"
          className="h-auto w-full"
          role="img"
          aria-label="Network security diagram: Client to API Gateway with security shield to Services and DB"
        >
          <defs>
            <filter id="pulseGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Continuous path for SVG animateMotion */}
          <path
            id="network-flow-path"
            d="M 98 68 L 466 68"
            fill="none"
            stroke="none"
          />

          {/* Green network lines (2px) */}
          <line x1="98" y1="68" x2="146" y2="68" stroke="#00ff9c" strokeOpacity="0.65" strokeWidth="2" />
          <line x1="276" y1="68" x2="324" y2="68" stroke="#00ff9c" strokeOpacity="0.65" strokeWidth="2" />
          <line x1="432" y1="68" x2="466" y2="68" stroke="#00ff9c" strokeOpacity="0.65" strokeWidth="2" />

          {/* Staggered traveling pulses via SVG animateMotion */}
          {!reducedMotion && (
            <>
              <circle r="4.5" fill="#00ff9c" filter="url(#pulseGlow)">
                <animateMotion dur="2.6s" repeatCount="indefinite" begin="0s">
                  <mpath href="#network-flow-path" />
                </animateMotion>
              </circle>
              <circle r="4" fill="#00e5ff" filter="url(#pulseGlow)">
                <animateMotion dur="2.6s" repeatCount="indefinite" begin="1.3s">
                  <mpath href="#network-flow-path" />
                </animateMotion>
              </circle>
            </>
          )}

          {/* Client (90x48) */}
          <rect x="8" y="44" width="90" height="48" rx="8" fill="#101720" stroke="rgba(0, 255, 156, 0.5)" strokeWidth="1.5" />
          <text x="53" y="73" textAnchor="middle" fill="#eaf5ee" className="font-mono text-[13px] font-medium">
            Client
          </text>

          {/* API Gateway + glowing shield motif (130x60) */}
          <rect x="146" y="38" width="130" height="60" rx="8" fill="#101720" stroke="#00ff9c" strokeWidth="1.75" />
          <text x="211" y="64" textAnchor="middle" fill="#00ff9c" className="font-mono text-[13px] font-semibold">
            API Gateway
          </text>
          <text x="211" y="83" textAnchor="middle" fill="#b4c7bb" className="font-mono text-[11px]">
            [auth / route]
          </text>
          <circle
            cx="268"
            cy="32"
            r="12"
            fill="#05070a"
            stroke="#00ff9c"
            strokeWidth="1.5"
            style={!reducedMotion ? { filter: 'drop-shadow(0 0 6px rgba(0, 255, 156, 0.8))' } : undefined}
          />
          <path
            d="M268 25.5 L273.2 27.8 V32.2 C273.2 35.2 271 37.6 268 38.6 C265 37.6 262.8 35.2 262.8 32.2 V27.8 Z"
            fill="none"
            stroke="#00ff9c"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Services (108x48) */}
          <rect x="324" y="44" width="108" height="48" rx="8" fill="#101720" stroke="rgba(0, 255, 156, 0.5)" strokeWidth="1.5" />
          <text x="378" y="73" textAnchor="middle" fill="#eaf5ee" className="font-mono text-[13px] font-medium">
            Services
          </text>

          {/* DB (86x48) */}
          <rect x="466" y="44" width="86" height="48" rx="8" fill="#101720" stroke="#00e5ff" strokeOpacity="0.8" strokeWidth="1.5" />
          <text x="509" y="73" textAnchor="middle" fill="#00e5ff" className="font-mono text-[13px] font-semibold">
            DB
          </text>
        </svg>
      </div>
    </div>
  );
}
