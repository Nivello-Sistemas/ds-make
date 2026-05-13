import { ReactNode } from "react";

export type CardVariant = "default" | "outlined" | "elevated" | "primary";
export type CardSize = "sm" | "md" | "lg";

export interface CardProps {
  children?: ReactNode;
  variant?: CardVariant;
  size?: CardSize;
  title?: string;
  subtitle?: string;
  badge?: string;
  image?: string;
  footer?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Card({
  children,
  variant = "default",
  size = "md",
  title,
  subtitle,
  badge,
  image,
  footer,
  onClick,
  className = "",
}: CardProps) {
  // ─── Spacing baseado nos tokens Kaizen ───────────────────────────────────
  const spacingMap = {
    sm: { padding: "12px", gap: "8px" },   // kz-300, kz-200
    md: { padding: "16px", gap: "12px" },  // kz-400, kz-300
    lg: { padding: "24px", gap: "16px" },  // kz-600, kz-400
  };

  // ─── Variantes de estilo com tokens Kaizen ───────────────────────────────
  const variantStyles = {
    default: {
      background: "#ffffff",
      border: "1px solid rgba(5,5,5,0.1)",
      shadow: "none",
    },
    outlined: {
      background: "#ffffff",
      border: "2px solid #ECEBF0", // kz-neutral-100
      shadow: "none",
    },
    elevated: {
      background: "#ffffff",
      border: "none",
      shadow: "0 0 8px 2px rgba(5,5,5,0.1)", // Elevation 100
    },
    primary: {
      background: "#ed1a57", // kz-club-500
      border: "none",
      shadow: "0 2px 16px 4px rgba(237,26,87,0.2)", // Elevation 300 com club
    },
  };

  const styles = variantStyles[variant];
  const spacing = spacingMap[size];

  // ─── Typography baseado nos tokens Kaizen ────────────────────────────────
  const titleSizes = {
    sm: { fontSize: "16px", lineHeight: "22px" },      // text-kz-16
    md: { fontSize: "18px", lineHeight: "24px" },      // text-kz-18
    lg: { fontSize: "24px", lineHeight: "32px" },      // text-kz-24
  };

  const subtitleSizes = {
    sm: { fontSize: "12px", lineHeight: "18px" },      // text-kz-12
    md: { fontSize: "14px", lineHeight: "20px" },      // text-kz-14
    lg: { fontSize: "14px", lineHeight: "20px" },      // text-kz-14
  };

  return (
    <div
      className={`flex flex-col overflow-hidden transition-all ${
        onClick ? "cursor-pointer hover:scale-[1.02]" : ""
      } ${className}`}
      style={{
        background: styles.background,
        border: styles.border,
        boxShadow: styles.shadow,
        padding: image ? "0" : spacing.padding,
        gap: spacing.gap,
        borderRadius: "8px", // rounded-kz-200
      }}
      onClick={onClick}
    >
      {/* ── Image (se fornecida) ── */}
      {image && (
        <div className="w-full aspect-video bg-[#ECEBF0] overflow-hidden">
          <img src={image} alt={title || ""} className="w-full h-full object-cover" />
        </div>
      )}

      {/* ── Content Container (quando tem imagem, adiciona padding) ── */}
      <div
        className="flex flex-col"
        style={{
          padding: image ? spacing.padding : "0",
          gap: spacing.gap,
        }}
      >
        {/* ── Header (Title + Badge) ── */}
        {(title || badge) && (
          <div className="flex items-start justify-between gap-[8px]">
            {title && (
              <h3
                className={variant === "primary" ? "text-white" : "text-[#1E1E1F]"} // kz-neutral-900
                style={{
                  fontFamily: "Syne",
                  fontSize: titleSizes[size].fontSize,
                  lineHeight: titleSizes[size].lineHeight,
                  fontWeight: 600, // font-kz-600
                  letterSpacing: "-0.01em",
                }}
              >
                {title}
              </h3>
            )}
            {badge && (
              <span
                className="shrink-0"
                style={{
                  padding: "4px 8px", // kz-100 kz-200
                  borderRadius: "9999px", // rounded-kz-full
                  background: variant === "primary" ? "rgba(255,255,255,0.2)" : "#ed1a57", // kz-club-500
                  color: "#ffffff",
                  fontFamily: "Nunito Sans",
                  fontSize: "10px", // text-kz-10 (custom, próximo de 12)
                  lineHeight: "14px",
                  fontWeight: 700, // font-kz-700
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                {badge}
              </span>
            )}
          </div>
        )}

        {/* ── Subtitle ── */}
        {subtitle && (
          <p
            className={variant === "primary" ? "text-white/80" : "text-[#505052]"} // kz-neutral-700
            style={{
              fontFamily: "Nunito Sans",
              fontSize: subtitleSizes[size].fontSize,
              lineHeight: subtitleSizes[size].lineHeight,
              fontWeight: 400, // font-kz-400
            }}
          >
            {subtitle}
          </p>
        )}

        {/* ── Children (conteúdo customizado) ── */}
        {children && <div className={variant === "primary" ? "text-white" : ""}>{children}</div>}
      </div>

      {/* ── Footer ── */}
      {footer && (
        <div
          className="border-t"
          style={{
            borderColor: variant === "primary" ? "rgba(255,255,255,0.2)" : "rgba(5,5,5,0.1)",
            marginTop: spacing.gap,
            paddingTop: "12px", // kz-300
            paddingLeft: image ? spacing.padding : "0",
            paddingRight: image ? spacing.padding : "0",
            paddingBottom: image ? spacing.padding : "0",
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
