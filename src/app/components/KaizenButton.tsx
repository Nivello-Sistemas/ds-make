import { ReactNode, ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "neutral"
  | "destructive";

export type ButtonSize = "lg" | "md" | "sm";

export type ButtonIconPosition = "none" | "leading" | "trailing" | "only";

export interface KaizenButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconPosition?: ButtonIconPosition;
  icon?: ReactNode;
  loading?: boolean;
  children?: ReactNode;
  fullWidth?: boolean;
}

// ─── Token Maps ──────────────────────────────────────────────────────────────

const SIZE_MAP: Record<
  ButtonSize,
  { height: string; paddingX: string; paddingXIcon: string; fontSize: string; lineHeight: string; gap: string; iconSize: number }
> = {
  lg: {
    height: "48px",          // kz-1200
    paddingX: "24px",        // kz-600
    paddingXIcon: "16px",    // kz-400
    fontSize: "16px",        // text-kz-16
    lineHeight: "24px",
    gap: "8px",              // kz-200
    iconSize: 20,
  },
  md: {
    height: "40px",          // kz-1000
    paddingX: "20px",        // kz-500
    paddingXIcon: "12px",    // kz-300
    fontSize: "14px",        // text-kz-14
    lineHeight: "20px",
    gap: "8px",              // kz-200
    iconSize: 16,
  },
  sm: {
    height: "32px",          // kz-800
    paddingX: "16px",        // kz-400
    paddingXIcon: "8px",     // kz-200
    fontSize: "12px",        // text-kz-12
    lineHeight: "16px",
    gap: "6px",              // kz-150
    iconSize: 14,
  },
};

const VARIANT_STYLES: Record<
  ButtonVariant,
  {
    base: string;
    hover: string;
    active: string;
    disabled: string;
    border?: string;
  }
> = {
  primary: {
    base: "bg-[#ED1A57] text-white",
    hover: "hover:bg-[#C70F43]",
    active: "active:bg-[#980B38]",
    disabled: "disabled:bg-[#FDA1BB] disabled:text-white/70",
  },
  secondary: {
    base: "bg-transparent text-[#ED1A57] border border-[#ED1A57]",
    hover: "hover:bg-[#FEF0F4]",
    active: "active:bg-[#FEC8D8]",
    disabled: "disabled:border-[#FDA1BB] disabled:text-[#FDA1BB]",
  },
  tertiary: {
    base: "bg-transparent text-[#ED1A57]",
    hover: "hover:bg-[#FEF0F4]",
    active: "active:bg-[#FEC8D8]",
    disabled: "disabled:text-[#FDA1BB]",
  },
  neutral: {
    base: "bg-[#ECEBF0] text-[#1E1E1F]",
    hover: "hover:bg-[#C9C8CC]",
    active: "active:bg-[#B0AFB2]",
    disabled: "disabled:bg-[#ECEBF0] disabled:text-[#B0AFB2]",
  },
  destructive: {
    base: "bg-[#EA5757] text-white",
    hover: "hover:bg-[#CF3030]",
    active: "active:bg-[#A31F1F]",
    disabled: "disabled:bg-[#FAA3A3] disabled:text-white/70",
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export function KaizenButton({
  variant = "primary",
  size = "md",
  iconPosition = "none",
  icon,
  loading = false,
  children,
  fullWidth = false,
  disabled,
  className = "",
  style,
  ...props
}: KaizenButtonProps) {
  const s = SIZE_MAP[size];
  const v = VARIANT_STYLES[variant];

  const isIconOnly = iconPosition === "only";
  const hasLeading = iconPosition === "leading";
  const hasTrailing = iconPosition === "trailing";

  const isDisabled = disabled || loading;

  const iconNode = loading ? (
    <Loader2
      size={s.iconSize}
      className="animate-spin shrink-0"
    />
  ) : icon ? (
    <span className="shrink-0 flex items-center justify-center" style={{ width: s.iconSize, height: s.iconSize }}>
      {icon}
    </span>
  ) : null;

  return (
    <button
      disabled={isDisabled}
      className={[
        // Layout
        "inline-flex items-center justify-center shrink-0",
        fullWidth ? "w-full" : "",
        // Typography — Nunito Sans
        "font-['Nunito_Sans',sans-serif] font-semibold",
        // Shape — rounded-kz-200 = 8px
        "rounded-[8px]",
        // Transitions
        "transition-colors duration-150 cursor-pointer",
        "disabled:pointer-events-none disabled:cursor-not-allowed",
        // Variant
        v.base,
        v.hover,
        v.active,
        v.disabled,
        // Focus ring
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "destructive"
          ? "focus-visible:ring-[#EA5757]"
          : "focus-visible:ring-[#ED1A57]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        height: s.height,
        // Icon-only → square
        width: isIconOnly ? s.height : undefined,
        // Padding
        paddingLeft: isIconOnly ? "0" : hasLeading ? s.paddingXIcon : s.paddingX,
        paddingRight: isIconOnly ? "0" : hasTrailing ? s.paddingXIcon : s.paddingX,
        gap: s.gap,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        ...style,
      }}
      {...props}
    >
      {/* Leading icon */}
      {(hasLeading || isIconOnly || loading) && iconNode}

      {/* Label */}
      {!isIconOnly && children && (
        <span className="whitespace-nowrap">{children}</span>
      )}

      {/* Trailing icon */}
      {hasTrailing && !loading && iconNode}
    </button>
  );
}
