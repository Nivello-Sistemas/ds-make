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

export function BorderTokenSystem() {
  const borderRadiusTokens = [
    { token: "rounded-kz-0", value: "0px" },
    { token: "rounded-kz-25", value: "1px" },
    { token: "rounded-kz-50", value: "2px" },
    { token: "rounded-kz-100", value: "4px" },
    { token: "rounded-kz-200", value: "8px" },
    { token: "rounded-kz-300", value: "12px" },
    { token: "rounded-kz-400", value: "16px" },
    { token: "rounded-kz-500", value: "20px" },
    { token: "rounded-kz-600", value: "24px" },
    { token: "rounded-kz-full", value: "9999px" },
  ];

  const borderWidthTokens = [
    { token: "border-kz-0", value: "0px" },
    { token: "border-kz-25", value: "1px" },
    { token: "border-kz-50", value: "2px" },
    { token: "border-kz-100", value: "4px" },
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
          Border Tokens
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
          Sistema de tokens para Border Radius e Border Width do Design System Kaizen.
          Garante consistência visual em cantos arredondados e espessuras de bordas.
        </p>
      </section>

      {/* Border Radius */}
      <section>
        <SectionTitle title="Border Radius / Rounded" badge="rounded-kz-*" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {borderRadiusTokens.map(({ token, value }) => (
            <div key={token} className="bg-[#1a1a1b] rounded-xl p-4 border border-white/8">
              <div className="mb-4">
                <div className="text-[#ED1A57] text-xs font-bold mb-1">{token}</div>
                <div className="text-white/40 text-xs">{value}</div>
              </div>
              <div 
                className="w-full h-20 bg-gradient-to-br from-[#ED1A57] to-[#c70f43] border-2 border-white/20"
                style={{ borderRadius: value }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Border Width */}
      <section>
        <SectionTitle title="Border Width / Border" badge="border-kz-*" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {borderWidthTokens.map(({ token, value }) => (
            <div key={token} className="bg-[#1a1a1b] rounded-xl p-4 border border-white/8">
              <div className="mb-4">
                <div className="text-[#ED1A57] text-xs font-bold mb-1">{token}</div>
                <div className="text-white/40 text-xs">{value}</div>
              </div>
              <div 
                className="w-full h-20 bg-[#111112] rounded-lg"
                style={{ 
                  border: `${value} solid #ED1A57`,
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Usage Examples */}
      <section>
        <SectionTitle title="Exemplos de Uso" badge="Examples" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card com rounded-kz-200 */}
            <div 
              className="bg-white p-6"
              style={{ borderRadius: "8px" }}
            >
              <div className="text-[#1e1e1f] font-semibold mb-2" style={{ fontFamily: "Syne", fontSize: "16px" }}>
                Card Padrão
              </div>
              <div className="text-[#505052] text-sm" style={{ fontFamily: "Nunito Sans" }}>
                rounded-kz-200 (8px)
              </div>
            </div>

            {/* Button com rounded-kz-100 */}
            <div 
              className="bg-[#ED1A57] text-white p-4 text-center cursor-pointer hover:bg-[#c70f43] transition-colors"
              style={{ borderRadius: "4px" }}
            >
              <div className="font-semibold" style={{ fontFamily: "Nunito Sans", fontSize: "14px" }}>
                Button Action
              </div>
              <div className="text-white/60 text-xs mt-1" style={{ fontFamily: "Nunito Sans" }}>
                rounded-kz-100 (4px)
              </div>
            </div>

            {/* Badge com rounded-kz-full */}
            <div 
              className="bg-[#ED1A57] text-white px-4 py-3 inline-flex items-center justify-center"
              style={{ borderRadius: "9999px" }}
            >
              <div className="font-bold text-xs uppercase" style={{ fontFamily: "Nunito Sans" }}>
                Badge / Pill
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reference Table */}
      <section>
        <SectionTitle title="Referência Completa" badge="Docs" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Token</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Valor</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Uso Recomendado</th>
              </tr>
            </thead>
            <tbody className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">rounded-kz-100</code></td>
                <td className="py-3">4px</td>
                <td className="py-3">Buttons, inputs, small cards</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">rounded-kz-200</code></td>
                <td className="py-3">8px</td>
                <td className="py-3">Cards, containers, modals [PADRÃO]</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">rounded-kz-400</code></td>
                <td className="py-3">16px</td>
                <td className="py-3">Large cards, hero sections</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">rounded-kz-full</code></td>
                <td className="py-3">9999px</td>
                <td className="py-3">Pills, badges, avatars, circular elements</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">border-kz-25</code></td>
                <td className="py-3">1px</td>
                <td className="py-3">Default borders, dividers [PADRÃO]</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">border-kz-50</code></td>
                <td className="py-3">2px</td>
                <td className="py-3">Emphasized borders, outlined buttons</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">border-kz-100</code></td>
                <td className="py-3">4px</td>
                <td className="py-3">Strong emphasis, focus states</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
