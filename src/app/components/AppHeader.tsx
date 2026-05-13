import svgPaths from "../../imports/svg-7uug99nqdl";

// ─── Types ────────────────────────────────────────────────────────────────────
export type ButtonState = "default" | "hover" | "active";

export interface BreadcrumbItem {
  /** Label shown in the breadcrumb */
  label: string;
  /** Optional icon for the item. First item defaults to the calendar icon from Figma. */
  icon?: React.ReactNode;
}

export interface AppHeaderProps {
  /** Breadcrumb navigation items. Defaults to [{ label: "Eventos" }, { label: "Detalhes" }] */
  breadcrumb?: BreadcrumbItem[];
  /** Notification count badge on the bell button. 0 = no badge. */
  notificationCount?: number;
  /** Visual state of the help (?) button */
  helpState?: ButtonState;
  /** Visual state of the bell button */
  bellState?: ButtonState;
  className?: string;
}

// ─── Calendar Icon (faithful to Figma) ───────────────────────────────────────
export function CalendarIcon({ color = "#929194" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      {/* Left peg */}
      <path d="M4.667 1.167V3.5" stroke={color} strokeWidth="1.167" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right peg */}
      <path d="M9.333 1.167V3.5" stroke={color} strokeWidth="1.167" strokeLinecap="round" strokeLinejoin="round" />
      {/* Calendar body */}
      <rect x="0.583" y="2.333" width="12.833" height="10.5" rx="1.167" stroke={color} strokeWidth="1.167" />
      {/* Horizontal separator */}
      <path d="M0.583 5.833H13.417" stroke={color} strokeWidth="1.167" strokeLinecap="round" />
    </svg>
  );
}

// ─── Help Icon (?  circle — from Figma SVG paths) ─────────────────────────────
export function HelpIcon({ color = "#1E1E1F" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p39ee6532} stroke={color} strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
      <path d={svgPaths.p11f26280} stroke={color} strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 11.3333H8.00667" stroke={color} strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Bell Icon (from Figma SVG paths) ─────────────────────────────────────────
export function BellIcon({ color = "#1E1E1F" }: { color?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d={svgPaths.p1a06de00} stroke={color} strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
      <path d={svgPaths.p1ce3c700} stroke={color} strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Chevron Right (from Figma) ───────────────────────────────────────────────
function ChevronRight({ color = "#929194" }: { color?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M4.5 9L7.5 6L4.5 3" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Action Button ────────────────────────────────────────────────────────────
const BTN_STYLES: Record<ButtonState, { bg: string; iconColor: string }> = {
  default: { bg: "transparent",         iconColor: "#1E1E1F" },
  hover:   { bg: "rgba(30,30,31,0.08)", iconColor: "#1E1E1F" },
  active:  { bg: "rgba(237,26,87,0.1)", iconColor: "#ED1A57" },
};

interface ActionButtonProps {
  state?: ButtonState;
  badge?: number;
  children: (color: string) => React.ReactNode;
  onClick?: () => void;
}

function ActionButton({ state = "default", badge, children, onClick }: ActionButtonProps) {
  const { bg, iconColor } = BTN_STYLES[state];
  return (
    <div
      className="relative flex items-center justify-center rounded-[10px] cursor-pointer shrink-0"
      style={{ width: 28, height: 28, background: bg }}
      onClick={onClick}
    >
      {children(iconColor)}
      {badge != null && badge > 0 && (
        <span
          className="absolute -top-1 -right-1 flex items-center justify-center rounded-full text-white"
          style={{
            minWidth: badge > 9 ? 16 : 14,
            height: badge > 9 ? 16 : 14,
            fontSize: 9,
            fontWeight: 700,
            background: "#ED1A57",
            padding: "0 3px",
            fontFamily: "'Inter', sans-serif",
            lineHeight: 1,
          }}
        >
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function AppHeader({
  breadcrumb = [{ label: "Eventos" }, { label: "Detalhes" }],
  notificationCount = 0,
  helpState = "default",
  bellState = "default",
  className = "",
}: AppHeaderProps) {
  return (
    <div
      className={`flex items-center justify-between px-5 ${className}`}
      style={{
        background: "#ecebf0",
        borderRadius: 14,
        height: 40,
      }}
    >
      {/* ── Left: Breadcrumb ── */}
      <div className="flex items-center gap-1.5 min-w-0">
        {breadcrumb.map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 min-w-0">
            {/* Separator chevron (not on first item) */}
            {i > 0 && <ChevronRight />}

            {/* Icon — only on first item */}
            {i === 0 && (
              <span className="shrink-0 flex items-center justify-center" style={{ width: 14, height: 14 }}>
                {item.icon ?? <CalendarIcon />}
              </span>
            )}

            {/* Label */}
            <span
              className="shrink-0"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 14,
                lineHeight: "20px",
                letterSpacing: "-0.015em",
                color: "#1e1e1f",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Right: Action Buttons ── */}
      <div className="flex items-center gap-2 shrink-0 ml-4">
        <ActionButton state={helpState}>
          {(color) => <HelpIcon color={color} />}
        </ActionButton>
        <ActionButton state={bellState} badge={notificationCount}>
          {(color) => <BellIcon color={color} />}
        </ActionButton>
      </div>
    </div>
  );
}
