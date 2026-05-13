import { useState } from "react";
import {
  Plus,
  Download,
  ArrowRight,
  Heart,
  Trash2,
  Bell,
  Share2,
  Settings,
  Check,
  Star,
  ChevronRight,
  X,
} from "lucide-react";
import { KaizenButton, ButtonVariant, ButtonSize } from "./KaizenButton";

// ─── Helpers ────────────────────────────────────────────────────────────────

function SectionTitle({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="text-white/80 text-sm font-semibold uppercase tracking-wider">
        {title}
      </h2>
      {badge && (
        <span className="text-[10px] uppercase tracking-widest font-semibold text-[#ED1A57] bg-[#ED1A57]/10 px-2 py-0.5 rounded-full border border-[#ED1A57]/20">
          {badge}
        </span>
      )}
    </div>
  );
}

function TokenTag({ value }: { value: string }) {
  return (
    <code
      className="text-[11px] px-[6px] py-[2px] rounded-[4px] font-mono"
      style={{ background: "#ECEBF0", color: "#050505" }}
    >
      {value}
    </code>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-6 py-5 border-b border-white/5 last:border-0">
      <div className="w-36 shrink-0">
        <span
          className="text-white/40 text-xs"
          style={{ fontFamily: "Nunito Sans" }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-center gap-4 flex-wrap">{children}</div>
    </div>
  );
}

// ─── Showcase ────────────────────────────────────────────────────────────────

export function ButtonShowcase() {
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);
  const [interactiveVariant, setInteractiveVariant] = useState<ButtonVariant>("primary");
  const [interactiveSize, setInteractiveSize] = useState<ButtonSize>("md");
  const [interactiveDisabled, setInteractiveDisabled] = useState(false);
  const [interactiveLoading, setInteractiveLoading] = useState(false);
  const [interactiveIcon, setInteractiveIcon] = useState("none");

  const VARIANTS: ButtonVariant[] = [
    "primary",
    "secondary",
    "tertiary",
    "neutral",
    "destructive",
  ];
  const SIZES: ButtonSize[] = ["lg", "md", "sm"];

  const variantLabels: Record<ButtonVariant, string> = {
    primary: "Primary",
    secondary: "Secondary",
    tertiary: "Tertiary",
    neutral: "Neutral",
    destructive: "Destructive",
  };

  const sizeTokens: Record<ButtonSize, { h: string; px: string; text: string }> = {
    lg: { h: "48px · kz-1200", px: "24px · kz-600", text: "16px · text-kz-16" },
    md: { h: "40px · kz-1000", px: "20px · kz-500", text: "14px · text-kz-14" },
    sm: { h: "32px · kz-800", px: "16px · kz-400", text: "12px · text-kz-12" },
  };

  function simulateLoad() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    <div className="space-y-16">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section className="bg-[#1a1a1b] rounded-2xl p-8 border border-white/8">
        <h1
          className="text-white mb-4"
          style={{
            fontFamily: "Syne",
            fontSize: "32px",
            lineHeight: "40px",
            fontWeight: 600,
            letterSpacing: "-0.01em",
          }}
        >
          Button Component
        </h1>
        <p
          className="text-white/60 mb-6 max-w-3xl"
          style={{
            fontFamily: "Nunito Sans",
            fontSize: "14px",
            lineHeight: "20px",
          }}
        >
          Componente de ação principal do Design System Kaizen. Implementa{" "}
          <strong className="text-white">5 variantes</strong>,{" "}
          <strong className="text-white">3 tamanhos</strong>,{" "}
          <strong className="text-white">4 configurações de ícone</strong> e todos os estados
          interativos — hover, active, disabled e loading.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "font-family: Nunito Sans",
            "font-weight: 600",
            "border-radius: 8px · rounded-kz-200",
            "gap icon-label: 8px · kz-200",
          ].map((t) => (
            <TokenTag key={t} value={t} />
          ))}
        </div>
      </section>

      {/* ── Variants ───────────────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Variantes" badge="5 variantes" />

        <div className="bg-[#1a1a1b] rounded-2xl border border-white/8 overflow-hidden px-8">
          {VARIANTS.map((variant) => (
            <Row key={variant} label={variantLabels[variant]}>
              {SIZES.map((size) => (
                <KaizenButton key={size} variant={variant} size={size}>
                  {variantLabels[variant]}
                </KaizenButton>
              ))}
            </Row>
          ))}
        </div>

        {/* Variant color reference */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              variant: "Primary",
              bg: "#ED1A57",
              token: "$kz-club-500",
              hover: "$kz-club-600",
            },
            {
              variant: "Secondary",
              bg: "transparent",
              token: "$kz-club-500 (border)",
              hover: "$kz-club-50",
            },
            {
              variant: "Tertiary",
              bg: "transparent",
              token: "$kz-club-500 (text)",
              hover: "$kz-club-50",
            },
            {
              variant: "Neutral",
              bg: "#ECEBF0",
              token: "$kz-group-100",
              hover: "$kz-group-300",
            },
            {
              variant: "Destructive",
              bg: "#EA5757",
              token: "$kz-red-500",
              hover: "$kz-red-600",
            },
          ].map((item) => (
            <div
              key={item.variant}
              className="bg-[#1a1a1b] rounded-xl p-4 border border-white/5 flex items-center gap-3"
            >
              <div
                className="w-8 h-8 rounded-lg shrink-0 border border-white/10"
                style={{ background: item.bg || "#1a1a1b" }}
              />
              <div>
                <p
                  className="text-white text-xs font-semibold"
                  style={{ fontFamily: "Nunito Sans" }}
                >
                  {item.variant}
                </p>
                <p
                  className="text-white/40 text-[11px] font-mono"
                  style={{ fontFamily: "DM Mono, monospace" }}
                >
                  {item.token}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sizes ──────────────────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Tamanhos" badge="3 tamanhos" />

        <div className="bg-[#1a1a1b] rounded-2xl border border-white/8 overflow-hidden px-8">
          {SIZES.map((size) => {
            const t = sizeTokens[size];
            return (
              <Row key={size} label={`Size ${size.toUpperCase()}`}>
                <KaizenButton variant="primary" size={size}>
                  Botão {size.toUpperCase()}
                </KaizenButton>
                <div className="flex flex-col gap-1 ml-4">
                  <div className="flex items-center gap-2">
                    <span className="text-white/30 text-[10px]" style={{ fontFamily: "Nunito Sans" }}>
                      height
                    </span>
                    <TokenTag value={t.h} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/30 text-[10px]" style={{ fontFamily: "Nunito Sans" }}>
                      padding-x
                    </span>
                    <TokenTag value={t.px} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/30 text-[10px]" style={{ fontFamily: "Nunito Sans" }}>
                      font-size
                    </span>
                    <TokenTag value={t.text} />
                  </div>
                </div>
              </Row>
            );
          })}
        </div>
      </section>

      {/* ── Icon Positions ─────────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Posicionamento de Ícone" badge="4 configurações" />

        <div className="bg-[#1a1a1b] rounded-2xl border border-white/8 overflow-hidden px-8">
          <Row label="Sem ícone">
            {VARIANTS.map((v) => (
              <KaizenButton key={v} variant={v} size="md" iconPosition="none">
                {variantLabels[v]}
              </KaizenButton>
            ))}
          </Row>
          <Row label="Ícone à esquerda">
            {VARIANTS.map((v) => (
              <KaizenButton
                key={v}
                variant={v}
                size="md"
                iconPosition="leading"
                icon={<Plus size={16} />}
              >
                {variantLabels[v]}
              </KaizenButton>
            ))}
          </Row>
          <Row label="Ícone à direita">
            {VARIANTS.map((v) => (
              <KaizenButton
                key={v}
                variant={v}
                size="md"
                iconPosition="trailing"
                icon={<ArrowRight size={16} />}
              >
                {variantLabels[v]}
              </KaizenButton>
            ))}
          </Row>
          <Row label="Apenas ícone">
            {VARIANTS.map((v) => (
              <KaizenButton
                key={v}
                variant={v}
                size="md"
                iconPosition="only"
                icon={<Heart size={16} />}
                aria-label="Favoritar"
              />
            ))}
          </Row>
        </div>

        {/* Icon-only em todos os tamanhos */}
        <div className="mt-6 bg-[#1a1a1b] rounded-2xl border border-white/8 overflow-hidden px-8">
          <div className="py-4 border-b border-white/5">
            <p className="text-white/40 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              Icon-only por tamanho (square: height = width)
            </p>
          </div>
          <Row label="Large — 48×48">
            <KaizenButton variant="primary"     size="lg" iconPosition="only" icon={<Plus size={20} />} />
            <KaizenButton variant="secondary"   size="lg" iconPosition="only" icon={<Download size={20} />} />
            <KaizenButton variant="tertiary"    size="lg" iconPosition="only" icon={<Bell size={20} />} />
            <KaizenButton variant="neutral"     size="lg" iconPosition="only" icon={<Settings size={20} />} />
            <KaizenButton variant="destructive" size="lg" iconPosition="only" icon={<Trash2 size={20} />} />
          </Row>
          <Row label="Medium — 40×40">
            <KaizenButton variant="primary"     size="md" iconPosition="only" icon={<Plus size={16} />} />
            <KaizenButton variant="secondary"   size="md" iconPosition="only" icon={<Download size={16} />} />
            <KaizenButton variant="tertiary"    size="md" iconPosition="only" icon={<Bell size={16} />} />
            <KaizenButton variant="neutral"     size="md" iconPosition="only" icon={<Settings size={16} />} />
            <KaizenButton variant="destructive" size="md" iconPosition="only" icon={<Trash2 size={16} />} />
          </Row>
          <Row label="Small — 32×32">
            <KaizenButton variant="primary"     size="sm" iconPosition="only" icon={<Plus size={14} />} />
            <KaizenButton variant="secondary"   size="sm" iconPosition="only" icon={<Download size={14} />} />
            <KaizenButton variant="tertiary"    size="sm" iconPosition="only" icon={<Bell size={14} />} />
            <KaizenButton variant="neutral"     size="sm" iconPosition="only" icon={<Settings size={14} />} />
            <KaizenButton variant="destructive" size="sm" iconPosition="only" icon={<Trash2 size={14} />} />
          </Row>
        </div>
      </section>

      {/* ── States ─────────────────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Estados" badge="default · hover · active · disabled · loading" />

        <div className="bg-[#1a1a1b] rounded-2xl border border-white/8 overflow-hidden px-8">
          <Row label="Default">
            {VARIANTS.map((v) => (
              <KaizenButton key={v} variant={v}>
                {variantLabels[v]}
              </KaizenButton>
            ))}
          </Row>
          <Row label="Disabled">
            {VARIANTS.map((v) => (
              <KaizenButton key={v} variant={v} disabled>
                {variantLabels[v]}
              </KaizenButton>
            ))}
          </Row>
          <Row label="Loading">
            {VARIANTS.map((v) => (
              <KaizenButton
                key={v}
                variant={v}
                loading
                iconPosition="leading"
                icon={null}
              >
                {variantLabels[v]}
              </KaizenButton>
            ))}
          </Row>
          <Row label="Full Width">
            <div className="w-full max-w-xs">
              <KaizenButton variant="primary" fullWidth iconPosition="leading" icon={<Download size={16} />}>
                Download Report
              </KaizenButton>
            </div>
          </Row>
        </div>
      </section>

      {/* ── Interactive Demo ────────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Playground" badge="interativo" />

        <div className="bg-[#1a1a1b] rounded-2xl border border-white/8 p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Controls */}
            <div className="space-y-6">
              {/* Variant */}
              <div>
                <p className="text-white/50 text-xs mb-3" style={{ fontFamily: "Nunito Sans" }}>
                  VARIANTE
                </p>
                <div className="flex flex-wrap gap-2">
                  {VARIANTS.map((v) => (
                    <button
                      key={v}
                      onClick={() => setInteractiveVariant(v)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                        interactiveVariant === v
                          ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                          : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
                      }`}
                    >
                      {variantLabels[v]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <p className="text-white/50 text-xs mb-3" style={{ fontFamily: "Nunito Sans" }}>
                  TAMANHO
                </p>
                <div className="flex gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setInteractiveSize(s)}
                      className={`text-xs px-4 py-1.5 rounded-lg border transition-colors ${
                        interactiveSize === s
                          ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                          : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
                      }`}
                    >
                      {s.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Icon position */}
              <div>
                <p className="text-white/50 text-xs mb-3" style={{ fontFamily: "Nunito Sans" }}>
                  ÍCONE
                </p>
                <div className="flex flex-wrap gap-2">
                  {["none", "leading", "trailing", "only"].map((pos) => (
                    <button
                      key={pos}
                      onClick={() => setInteractiveIcon(pos)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                        interactiveIcon === pos
                          ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                          : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex gap-4 flex-wrap">
                {[
                  {
                    label: "Disabled",
                    value: interactiveDisabled,
                    set: setInteractiveDisabled,
                  },
                  {
                    label: "Loading",
                    value: interactiveLoading,
                    set: setInteractiveLoading,
                  },
                ].map((toggle) => (
                  <button
                    key={toggle.label}
                    onClick={() => toggle.set(!toggle.value)}
                    className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                      toggle.value
                        ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                        : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {toggle.value && <Check size={10} />}
                    {toggle.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="flex flex-col items-center justify-center bg-[#111112] rounded-xl border border-white/5 min-h-[200px] gap-6 p-8">
              <KaizenButton
                variant={interactiveVariant}
                size={interactiveSize}
                iconPosition={interactiveIcon as any}
                icon={<Star size={interactiveSize === "lg" ? 20 : interactiveSize === "sm" ? 14 : 16} />}
                loading={interactiveLoading}
                disabled={interactiveDisabled}
              >
                Clique aqui
              </KaizenButton>
              <div className="text-center">
                <p className="text-white/30 text-[11px] font-mono">
                  variant="{interactiveVariant}" size="{interactiveSize}"
                </p>
                <p className="text-white/30 text-[11px] font-mono">
                  iconPosition="{interactiveIcon}"
                  {interactiveDisabled ? ' disabled' : ''}
                  {interactiveLoading ? ' loading' : ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Real-World Examples ─────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Exemplos de Uso" badge="contextos reais" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* CTA Card */}
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <h3
                className="text-[#1E1E1F] mb-1"
                style={{ fontFamily: "Syne", fontSize: "18px", fontWeight: 600 }}
              >
                Assine o Club
              </h3>
              <p
                className="text-[#505052]"
                style={{ fontFamily: "Nunito Sans", fontSize: "14px", lineHeight: "20px" }}
              >
                Acesso a todos os benefícios exclusivos por R$ 49/mês.
              </p>
            </div>
            <KaizenButton
              variant="primary"
              fullWidth
              iconPosition="trailing"
              icon={<ChevronRight size={16} />}
            >
              Começar agora
            </KaizenButton>
          </div>

          {/* Confirmation Dialog */}
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <h3
                className="text-[#1E1E1F] mb-1"
                style={{ fontFamily: "Syne", fontSize: "18px", fontWeight: 600 }}
              >
                Excluir item?
              </h3>
              <p
                className="text-[#505052]"
                style={{ fontFamily: "Nunito Sans", fontSize: "14px", lineHeight: "20px" }}
              >
                Esta ação não pode ser desfeita.
              </p>
            </div>
            <div className="flex gap-3">
              <KaizenButton variant="neutral" >
                Cancelar
              </KaizenButton>
              <KaizenButton
                variant="destructive"
                iconPosition="leading"
                icon={<Trash2 size={16} />}
              >
                Excluir
              </KaizenButton>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <h3
                className="text-[#1E1E1F] mb-1"
                style={{ fontFamily: "Syne", fontSize: "18px", fontWeight: 600 }}
              >
                Relatório Mensal
              </h3>
              <p
                className="text-[#505052]"
                style={{ fontFamily: "Nunito Sans", fontSize: "14px", lineHeight: "20px" }}
              >
                Janeiro 2026 · 47 transações
              </p>
            </div>
            <div className="flex items-center gap-2">
              <KaizenButton
                variant={liked ? "primary" : "neutral"}
                size="sm"
                iconPosition="leading"
                icon={<Heart size={14} />}
                onClick={() => setLiked(!liked)}
              >
                {liked ? "Salvo" : "Salvar"}
              </KaizenButton>
              <KaizenButton
                variant="secondary"
                size="sm"
                iconPosition="leading"
                icon={<Share2 size={14} />}
              >
                Partilhar
              </KaizenButton>
              <KaizenButton
                variant="primary"
                size="sm"
                loading={loading}
                iconPosition="leading"
                icon={<Download size={14} />}
                onClick={simulateLoad}
              >
                {loading ? "Baixando…" : "Baixar"}
              </KaizenButton>
            </div>
          </div>

          {/* Toolbar */}
          <div className="bg-[#1a1a1b] rounded-2xl p-6 flex flex-col gap-4 md:col-span-2 lg:col-span-1">
            <p
              className="text-white/50 text-xs uppercase tracking-widest"
              style={{ fontFamily: "Nunito Sans" }}
            >
              Toolbar de ações
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <KaizenButton variant="primary" size="sm" iconPosition="leading" icon={<Plus size={14} />}>
                Novo
              </KaizenButton>
              <div className="h-5 w-px bg-white/10" />
              <KaizenButton variant="tertiary" size="sm" iconPosition="only" icon={<Download size={14} />} aria-label="Download" />
              <KaizenButton variant="tertiary" size="sm" iconPosition="only" icon={<Share2 size={14} />} aria-label="Share" />
              <KaizenButton variant="tertiary" size="sm" iconPosition="only" icon={<Settings size={14} />} aria-label="Settings" />
              <div className="h-5 w-px bg-white/10" />
              <KaizenButton variant="destructive" size="sm" iconPosition="only" icon={<X size={14} />} aria-label="Fechar" />
            </div>
          </div>

          {/* Form Actions */}
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <h3
                className="text-[#1E1E1F] mb-1"
                style={{ fontFamily: "Syne", fontSize: "18px", fontWeight: 600 }}
              >
                Editar Perfil
              </h3>
              <p
                className="text-[#505052]"
                style={{ fontFamily: "Nunito Sans", fontSize: "14px", lineHeight: "20px" }}
              >
                Alterações serão salvas automaticamente.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <KaizenButton variant="tertiary" size="md">
                Descartar
              </KaizenButton>
              <KaizenButton
                variant="primary"
                size="md"
                iconPosition="leading"
                icon={<Check size={16} />}
              >
                Salvar alterações
              </KaizenButton>
            </div>
          </div>

          {/* Notification Actions */}
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FEF0F4] rounded-full flex items-center justify-center shrink-0">
                <Bell size={18} style={{ color: "#ED1A57" }} />
              </div>
              <div>
                <h3
                  className="text-[#1E1E1F]"
                  style={{ fontFamily: "Syne", fontSize: "16px", fontWeight: 600 }}
                >
                  Nova notificação
                </h3>
                <p
                  className="text-[#929194]"
                  style={{ fontFamily: "Nunito Sans", fontSize: "12px" }}
                >
                  Há 2 minutos
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <KaizenButton variant="neutral" size="sm">
                Ignorar
              </KaizenButton>
              <KaizenButton variant="primary" size="sm">
                Ver mais
              </KaizenButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── Token Summary ──────────────────────────────────────────────── */}
      <section>
        <SectionTitle title="Tokens Utilizados" badge="referência" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-[#1a1a1b] rounded-xl overflow-hidden">
            <thead>
              <tr className="border-b border-white/10">
                {["Propriedade", "Token", "Valor", "Descrição"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              className="text-white/60 text-xs"
              style={{ fontFamily: "Nunito Sans" }}
            >
              {[
                ["border-radius", "rounded-kz-200", "8px", "Cantos arredondados padrão"],
                ["height (lg)", "kz-1200", "48px", "Tamanho grande"],
                ["height (md)", "kz-1000", "40px", "Tamanho médio (padrão)"],
                ["height (sm)", "kz-800", "32px", "Tamanho pequeno"],
                ["padding-x (lg)", "kz-600", "24px", "Espaço horizontal grande"],
                ["padding-x (md)", "kz-500", "20px", "Espaço horizontal médio"],
                ["padding-x (sm)", "kz-400", "16px", "Espaço horizontal pequeno"],
                ["gap icon–label", "kz-200", "8px", "Espaço entre ícone e texto"],
                ["font-family", "Nunito Sans", "—", "Tipografia dos botões"],
                ["font-weight", "font-kz-600", "600", "Semi-bold"],
                ["bg primary", "$kz-club-500", "#ED1A57", "Cor de fundo primária"],
                ["bg primary hover", "$kz-club-600", "#C70F43", "Hover do primário"],
                ["bg neutral", "$kz-group-100", "#ECEBF0", "Fundo neutro"],
                ["bg destructive", "$kz-red-500", "#EA5757", "Fundo destrutivo"],
              ].map(([prop, token, value, desc], i, arr) => (
                <tr
                  key={prop}
                  className={i < arr.length - 1 ? "border-b border-white/5" : ""}
                >
                  <td className="px-4 py-2.5 text-white font-mono text-[11px]">{prop}</td>
                  <td className="px-4 py-2.5">
                    <code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded font-mono">
                      {token}
                    </code>
                  </td>
                  <td className="px-4 py-2.5 text-white/40 font-mono">{value}</td>
                  <td className="px-4 py-2.5">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
