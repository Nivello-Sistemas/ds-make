import svgPaths from "../../imports/svg-gghreiwikk";

// ─── Types ────────────────────────────────────────────────────────────────────
export type FooterStatus = "operational" | "degraded" | "down";

export interface AppFooterProps {
  /** Versão exibida no badge. Default: "v2.1.0" */
  version?: string;
  /** Texto de copyright. Default: "© 2026 Club Pass. Todos os direitos reservados." */
  copyright?: string;
  /** Estado do sistema. Default: "operational" */
  status?: FooterStatus;
  /** Label do status. Se omitido, usa o texto padrão de cada estado. */
  statusLabel?: string;
}

// ─── Status config ─────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<FooterStatus, { color: string; label: string }> = {
  operational: { color: "#50ae47", label: "Todos os sistemas operacionais" },
  degraded:    { color: "#f59e0b", label: "Desempenho degradado em alguns serviços" },
  down:        { color: "#ED1A57", label: "Interrupção detectada — equipe em ação" },
};

// ─── Logo ─────────────────────────────────────────────────────────────────────
function YberaPassLogo() {
  return (
    <svg
      className="block"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 120 14"
      style={{ width: 120, height: 14 }}
    >
      <g id="ybera pass">
        <g id="Logo Ybera Club">
          <path d={svgPaths.p1b760af0} fill="#1E1E1F" />
          <path clipRule="evenodd" d={svgPaths.p28ef2780} fill="#1E1E1F" fillRule="evenodd" />
          <path d={svgPaths.p12195100} fill="#1E1E1F" />
          <path d={svgPaths.p108ad500} fill="#1E1E1F" />
          <path d={svgPaths.p16eb570}  fill="#1E1E1F" />
        </g>
        <g id="Pass">
          <path d={svgPaths.p918f400}  fill="#ED1A57" />
          <path d={svgPaths.p2be83800} fill="#ED1A57" />
          <path d={svgPaths.p22681200} fill="#ED1A57" />
          <path d={svgPaths.p1bfdfa00} fill="#ED1A57" />
        </g>
      </g>
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export function AppFooter({
  version    = "v2.1.0",
  copyright  = "© 2026 Club Pass. Todos os direitos reservados.",
  status     = "operational",
  statusLabel,
}: AppFooterProps) {
  const { color, label } = STATUS_CONFIG[status];
  const displayLabel = statusLabel ?? label;

  return (
    <div
      className="bg-white relative w-full flex flex-col"
      style={{ borderTop: "1px solid #c9c8cc" }}
    >
      {/* ── Top row: logo + copyright + version ── */}
      <div className="flex items-center justify-between px-6" style={{ height: 58 }}>
        {/* Left: logo + divider + copyright */}
        <div className="flex items-center gap-3">
          <YberaPassLogo />
          <div className="w-px bg-[#c9c8cc]" style={{ height: 16 }} />
          <p
            className="text-[#b0afb2] text-[12px] leading-[18px]"
            style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 400, whiteSpace: "nowrap" }}
          >
            {copyright}
          </p>
        </div>

        {/* Right: version badge */}
        <div
          className="flex items-center gap-1 px-2 rounded-full"
          style={{ height: 19, background: "#ecebf0" }}
        >
          <span
            className="text-[#b0afb2] text-[10px] leading-[15px]"
            style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 400 }}
          >
            Versão:
          </span>
          <span
            className="text-[#1e1e1f] text-[10px] leading-[15px]"
            style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600 }}
          >
            {version}
          </span>
        </div>
      </div>

      {/* ── Bottom row: status ── */}
      <div
        className="flex items-center px-6"
        style={{ height: 32, borderTop: "1px solid #c9c8cc" }}
      >
        <div className="flex items-center gap-[6px]">
          {/* Status dot */}
          <div
            className="shrink-0 rounded-full"
            style={{ width: 6, height: 6, background: color, opacity: status === "operational" ? 0.51 : 1 }}
          />
          <p
            className="text-[#b0afb2] text-[10px] leading-[15px]"
            style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 400 }}
          >
            {displayLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
