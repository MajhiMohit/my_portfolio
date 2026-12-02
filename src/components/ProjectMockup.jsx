export default function ProjectMockup({ project }) {
  const { mockupType, mockupMeta, title } = project;

  if (mockupType === 'microservices') {
    return (
      <div className="rounded-panel border border-border bg-surface-elevated p-4">
        <svg
          viewBox="0 0 540 160"
          className="h-auto w-full"
          role="img"
          aria-label="Microservices diagram: Client to API Gateway 8000 to Book Service 8083 to PostgreSQL, linked to Eureka 8761"
        >
          <line x1="94" y1="54" x2="134" y2="54" stroke="#00ff9c" strokeWidth="2" strokeOpacity="0.7" />
          <line x1="258" y1="54" x2="298" y2="54" stroke="#00ff9c" strokeWidth="2" strokeOpacity="0.7" />
          <line x1="422" y1="54" x2="448" y2="54" stroke="#00e5ff" strokeWidth="2" strokeOpacity="0.75" />

          <path
            d="M196 82 V128 H222 M320 128 H360 V82"
            fill="none"
            stroke="#00ff9c"
            strokeWidth="1.75"
            strokeDasharray="4 3"
            strokeOpacity="0.65"
          />

          <rect x="8" y="32" width="86" height="44" rx="7" fill="#0b0f14" stroke="rgba(0, 255, 156, 0.5)" strokeWidth="1.5" />
          <text x="51" y="59" textAnchor="middle" fill="#eaf5ee" className="font-mono text-[12px] font-medium">
            Client
          </text>

          <rect x="134" y="26" width="124" height="56" rx="7" fill="#0b0f14" stroke="#00ff9c" strokeWidth="1.5" />
          <text x="196" y="51" textAnchor="middle" fill="#00ff9c" className="font-mono text-[12px] font-semibold">
            API Gateway
          </text>
          <text x="196" y="69" textAnchor="middle" fill="#b4c7bb" className="font-mono text-[11px]">
            :8000
          </text>

          <rect x="298" y="26" width="124" height="56" rx="7" fill="#0b0f14" stroke="rgba(0, 255, 156, 0.5)" strokeWidth="1.5" />
          <text x="360" y="51" textAnchor="middle" fill="#eaf5ee" className="font-mono text-[12px] font-semibold">
            Book Service
          </text>
          <text x="360" y="69" textAnchor="middle" fill="#b4c7bb" className="font-mono text-[11px]">
            :8083
          </text>

          <rect x="448" y="32" width="84" height="44" rx="7" fill="#0b0f14" stroke="#00e5ff" strokeOpacity="0.75" strokeWidth="1.5" />
          <text x="490" y="59" textAnchor="middle" fill="#00e5ff" className="font-mono text-[12px] font-semibold">
            PgSQL
          </text>

          <rect x="222" y="108" width="118" height="40" rx="7" fill="#0b0f14" stroke="#00ff9c" strokeOpacity="0.75" strokeWidth="1.5" />
          <text x="281" y="133" textAnchor="middle" fill="#00ff9c" className="font-mono text-[12px] font-medium">
            Eureka :8761
          </text>
        </svg>
      </div>
    );
  }

  if (mockupType === 'terminal') {
    return (
      <div className="rounded-panel border border-border bg-surface-elevated p-4 font-mono text-[13px] leading-relaxed">
        <div className="truncate text-matrix">$ {mockupMeta?.command}</div>
        <ul className="mt-2.5 space-y-1.5 text-muted">
          {(mockupMeta?.lines || []).map((line) => (
            <li key={line} className="truncate">
              <span className="text-matrix">+</span> {line}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="rounded-panel border border-border bg-surface-elevated p-4">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5 font-mono text-xs tracking-[0.04em] text-muted">
        <span className="truncate text-cyber">{mockupMeta?.url || title}</span>
        <span className="shrink-0 text-matrix">[HTTPS]</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="h-9 rounded border border-border bg-surface p-2">
          <div className="h-1.5 w-8 rounded bg-matrix/70" />
          <div className="mt-1.5 h-1.5 w-11 rounded bg-border" />
        </div>
        <div className="h-9 rounded border border-border bg-surface p-2">
          <div className="h-1.5 w-9 rounded bg-cyber/70" />
          <div className="mt-1.5 h-1.5 w-8 rounded bg-border" />
        </div>
        <div className="h-9 rounded border border-border bg-surface p-2">
          <div className="h-1.5 w-7 rounded bg-matrix/55" />
          <div className="mt-1.5 h-1.5 w-10 rounded bg-border" />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {(mockupMeta?.chips || []).map((chip) => (
          <span
            key={chip}
            className="font-mono text-xs tracking-[0.04em] text-muted"
          >
            [{chip}]
          </span>
        ))}
      </div>
    </div>
  );
}
