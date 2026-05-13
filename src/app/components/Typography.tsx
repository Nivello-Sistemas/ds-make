function SectionTitle({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="text-white/80 text-sm font-semibold uppercase tracking-wider">{title}</h2>
      {badge && (
        <span className="text-[10px] uppercase tracking-widest font-semibold text-[#ED1A57] bg-[#ED1A57]/10 px-2 py-0.5 rounded-full border border-[#ED1A57]/20">
          {badge}
        </span>
      )}
    </div>
  );
}

export function TypographySystem() {
  const fontSizes = [
    { token: "text-kz-12", value: "12px" },
    { token: "text-kz-14", value: "14px" },
    { token: "text-kz-16", value: "16px" },
    { token: "text-kz-18", value: "18px" },
    { token: "text-kz-24", value: "24px" },
    { token: "text-kz-32", value: "32px" },
    { token: "text-kz-40", value: "40px" },
  ];

  const fontWeights = [
    { token: "font-kz-400", value: "400", label: "Regular" },
    { token: "font-kz-500", value: "500", label: "Medium" },
    { token: "font-kz-600", value: "600", label: "Semibold" },
    { token: "font-kz-700", value: "700", label: "Bold" },
  ];

  const lineHeights = [
    { token: "leading-kz-16", value: "16px" },
    { token: "leading-kz-18", value: "18px" },
    { token: "leading-kz-20", value: "20px" },
    { token: "leading-kz-22", value: "22px" },
    { token: "leading-kz-24", value: "24px" },
    { token: "leading-kz-32", value: "32px" },
    { token: "leading-kz-40", value: "40px" },
    { token: "leading-kz-48", value: "48px" },
  ];

  return (
    <div className="space-y-16">
      {/* Header */}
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
          Typography System
        </h1>
        <p 
          className="text-white/60"
          style={{
            fontFamily: "Nunito Sans",
            fontSize: "14px",
            lineHeight: "20px",
            fontWeight: 400,
          }}
        >
          Sistema tipográfico Kaizen com duas fontes principais: <strong>Syne</strong> para títulos e <strong>Nunito Sans</strong> para UI e corpo de texto.
          Inclui tokens para font size, font weight e line height.
        </p>
      </section>

      {/* Typeface */}
      <section>
        <SectionTitle title="1. Typeface — Famílias Tipográficas" badge="Fonts" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Syne */}
          <div className="bg-[#ecebf0] rounded-2xl p-8">
            <div className="mb-6">
              <div className="text-[#ED1A57] text-xs font-bold uppercase tracking-wider mb-2">Display / Títulos</div>
              <div className="text-[#1e1e1f] text-4xl font-semibold" style={{ fontFamily: "Syne" }}>
                Syne
              </div>
            </div>
            <div className="space-y-3">
              <div style={{ fontFamily: "Syne", fontSize: "24px", fontWeight: 500, color: "#1e1e1f" }}>
                Medium 500
              </div>
              <div style={{ fontFamily: "Syne", fontSize: "24px", fontWeight: 600, color: "#1e1e1f" }}>
                Semibold 600 [PADRÃO]
              </div>
              <div style={{ fontFamily: "Syne", fontSize: "24px", fontWeight: 700, color: "#1e1e1f" }}>
                Bold 700
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-[#1e1e1f]/10">
              <div className="text-[#505052] text-xs" style={{ fontFamily: "Nunito Sans" }}>
                Uso: Títulos principais (h1, h2, h3), headings de seções, hero text
              </div>
            </div>
          </div>

          {/* Nunito Sans */}
          <div className="bg-[#ecebf0] rounded-2xl p-8">
            <div className="mb-6">
              <div className="text-[#ED1A57] text-xs font-bold uppercase tracking-wider mb-2">UI / Body Text</div>
              <div className="text-[#1e1e1f] text-4xl font-semibold" style={{ fontFamily: "Nunito Sans" }}>
                Nunito Sans
              </div>
            </div>
            <div className="space-y-3">
              <div style={{ fontFamily: "Nunito Sans", fontSize: "16px", fontWeight: 400, color: "#1e1e1f" }}>
                Regular 400 [PADRÃO]
              </div>
              <div style={{ fontFamily: "Nunito Sans", fontSize: "16px", fontWeight: 500, color: "#1e1e1f" }}>
                Medium 500
              </div>
              <div style={{ fontFamily: "Nunito Sans", fontSize: "16px", fontWeight: 600, color: "#1e1e1f" }}>
                Semibold 600
              </div>
              <div style={{ fontFamily: "Nunito Sans", fontSize: "16px", fontWeight: 700, color: "#1e1e1f" }}>
                Bold 700
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-[#1e1e1f]/10">
              <div className="text-[#505052] text-xs" style={{ fontFamily: "Nunito Sans" }}>
                Uso: Body text, labels, buttons, formulários, UI elements
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Font Size */}
      <section>
        <SectionTitle title="2. Font Size — Tamanhos de Fonte" badge="text-kz-*" />
        <div className="bg-[#1a1a1b] rounded-2xl p-8 border border-white/8 space-y-6">
          {fontSizes.map(({ token, value }) => (
            <div key={token} className="flex items-baseline gap-6 hover:bg-white/5 p-3 rounded-lg transition-colors">
              <div className="w-32 shrink-0">
                <div className="text-[#ED1A57] text-xs font-bold">{token}</div>
                <div className="text-white/40 text-xs">{value}</div>
              </div>
              <div 
                className="text-white flex-1"
                style={{ 
                  fontFamily: "Nunito Sans",
                  fontSize: value,
                  lineHeight: "1.2",
                }}
              >
                The quick brown fox jumps
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Font Weight */}
      <section>
        <SectionTitle title="3. Font Weight — Pesos de Fonte" badge="font-kz-*" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="space-y-4">
            {fontWeights.map(({ token, value, label }) => (
              <div key={token} className="bg-white rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center gap-6 flex-1">
                  <div className="w-32">
                    <div className="text-[#ED1A57] text-xs font-bold">{token}</div>
                    <div className="text-[#505052] text-xs">{value} — {label}</div>
                  </div>
                  <div 
                    className="text-[#1e1e1f] text-2xl"
                    style={{ 
                      fontFamily: "Nunito Sans",
                      fontWeight: parseInt(value),
                    }}
                  >
                    Kaizen Design System
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Line Height */}
      <section>
        <SectionTitle title="4. Line Height — Altura de Linha" badge="leading-kz-*" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lineHeights.map(({ token, value }) => (
            <div key={token} className="bg-[#1a1a1b] rounded-xl p-4 border border-white/8">
              <div className="mb-3">
                <div className="text-[#ED1A57] text-xs font-bold">{token}</div>
                <div className="text-white/40 text-xs">{value}</div>
              </div>
              <div 
                className="text-white/80 text-sm bg-white/5 p-3 rounded"
                style={{ 
                  fontFamily: "Nunito Sans",
                  lineHeight: value,
                }}
              >
                Esta é uma linha de texto de exemplo para demonstrar o line-height aplicado ao texto em múltiplas linhas.
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Text Styles Compostos */}
      <section>
        <SectionTitle title="5. Text Styles — Estilos Compostos" badge="Combinações" />
        <div className="bg-[#ecebf0] rounded-2xl p-8 space-y-6">
          {/* Titles (Syne) */}
          <div>
            <div className="text-[#ED1A57] text-xs font-bold uppercase tracking-wider mb-4">Titles (Syne)</div>
            <div className="space-y-4">
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Syne",
                  fontSize: "40px",
                  lineHeight: "48px",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                Title XL — 40px/48px/600
              </div>
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Syne",
                  fontSize: "32px",
                  lineHeight: "40px",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                Title Large — 32px/40px/600
              </div>
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Syne",
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                Title Medium — 24px/32px/600
              </div>
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Syne",
                  fontSize: "18px",
                  lineHeight: "24px",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                Title Small — 18px/24px/600
              </div>
            </div>
          </div>

          {/* Body (Nunito Sans) */}
          <div className="pt-6 border-t border-[#1e1e1f]/10">
            <div className="text-[#ED1A57] text-xs font-bold uppercase tracking-wider mb-4">Body (Nunito Sans)</div>
            <div className="space-y-4">
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Nunito Sans",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: 400,
                }}
              >
                Body Large — 16px/24px/400 — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ideal para parágrafos de conteúdo principal.
              </div>
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Nunito Sans",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: 400,
                }}
              >
                Body Medium [PADRÃO] — 14px/20px/400 — Lorem ipsum dolor sit amet, consectetur adipiscing elit. Texto padrão para UI.
              </div>
              <div 
                className="text-[#505052]"
                style={{
                  fontFamily: "Nunito Sans",
                  fontSize: "12px",
                  lineHeight: "18px",
                  fontWeight: 400,
                }}
              >
                Body Small — 12px/18px/400 — Lorem ipsum dolor sit amet. Texto secundário, captions, hints.
              </div>
            </div>
          </div>

          {/* Labels (Nunito Sans) */}
          <div className="pt-6 border-t border-[#1e1e1f]/10">
            <div className="text-[#ED1A57] text-xs font-bold uppercase tracking-wider mb-4">Labels & UI (Nunito Sans)</div>
            <div className="space-y-3">
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Nunito Sans",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Label Semibold — 14px/600 — Buttons, tabs, navigation
              </div>
              <div 
                className="text-[#1e1e1f]"
                style={{
                  fontFamily: "Nunito Sans",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                Label Bold — 14px/700 — Strong emphasis, CTAs
              </div>
              <div 
                className="text-[#505052]"
                style={{
                  fontFamily: "Nunito Sans",
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Label Tiny — 10px/700/UPPERCASE — Badges, tags, metadata
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reference Table */}
      <section>
        <SectionTitle title="6. Referência Completa" badge="Docs" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Categoria</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Token</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Valor</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Uso</th>
              </tr>
            </thead>
            <tbody className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              <tr className="border-b border-white/5">
                <td className="py-3">Font Size</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">text-kz-14</code></td>
                <td className="py-3">14px</td>
                <td className="py-3">UI padrão, body text [PADRÃO]</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3">Font Size</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">text-kz-16</code></td>
                <td className="py-3">16px</td>
                <td className="py-3">Body large, conteúdo principal</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3">Font Size</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">text-kz-24</code></td>
                <td className="py-3">24px</td>
                <td className="py-3">Títulos médios, subtítulos</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3">Font Weight</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">font-kz-400</code></td>
                <td className="py-3">400 Regular</td>
                <td className="py-3">Body text padrão [PADRÃO]</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3">Font Weight</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">font-kz-600</code></td>
                <td className="py-3">600 Semibold</td>
                <td className="py-3">Títulos, labels, buttons</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3">Line Height</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">leading-kz-20</code></td>
                <td className="py-3">20px</td>
                <td className="py-3">Body text 14px (1.43 ratio)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3">Line Height</td>
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">leading-kz-24</code></td>
                <td className="py-3">24px</td>
                <td className="py-3">Body large 16px, títulos 18px</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
