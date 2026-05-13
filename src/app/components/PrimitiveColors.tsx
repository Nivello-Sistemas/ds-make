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

function ColorRow({ token, hex }: { token: string; hex: string }) {
  return (
    <div className="bg-white h-[72px] relative shrink-0 w-full border-b border-[#e2e1e5]">
      <div className="flex flex-row items-center size-full">
        {/* Token Column */}
        <div className="flex items-center pl-[20px] pr-[40px] w-[197px] border-r border-[#e2e1e5]">
          <div className="bg-[#ecebf0] px-[6px] py-[2px] rounded-[4px]">
            <p className="text-[#050505] text-[14px] font-mono">{token}</p>
          </div>
        </div>

        {/* Valor Column */}
        <div className="flex items-center pl-[20px] pr-[40px] w-[133px] border-r border-[#e2e1e5]">
          <p className="text-[#050505] text-[14px]" style={{ fontFamily: "Nunito Sans" }}>
            {hex}
          </p>
        </div>

        {/* Exemplo Column */}
        <div className="flex items-center justify-center flex-1 px-[20px]">
          <div className="size-[40px]">
            <svg className="block size-full" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="19.5" fill={hex} stroke="#E2E1E5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrimitiveColorSystem() {
  // Group Colors — 11 tokens (50–950)
  const groupColors = [
    { token: "$kz-group-50", hex: "#FAF9FC" },
    { token: "$kz-group-100", hex: "#ECEBF0" },
    { token: "$kz-group-200", hex: "#E2E1E5" },
    { token: "$kz-group-300", hex: "#C9C8CC" },
    { token: "$kz-group-400", hex: "#B0AFB2" },
    { token: "$kz-group-500", hex: "#929194" },
    { token: "$kz-group-600", hex: "#6C6B6E" },
    { token: "$kz-group-700", hex: "#505052" },
    { token: "$kz-group-800", hex: "#373738" },
    { token: "$kz-group-900", hex: "#1E1E1F" },
    { token: "$kz-group-950", hex: "#0D0C0D" },
  ];

  // Club Colors — 11 tokens (50–950)
  const clubColors = [
    { token: "$kz-club-50", hex: "#FEF0F4" },
    { token: "$kz-club-100", hex: "#FEC8D8" },
    { token: "$kz-club-200", hex: "#FDA1BB" },
    { token: "$kz-club-300", hex: "#FB749B" },
    { token: "$kz-club-400", hex: "#FA4277" },
    { token: "$kz-club-500", hex: "#ED1A57" },
    { token: "$kz-club-600", hex: "#C70F43" },
    { token: "$kz-club-700", hex: "#980B38" },
    { token: "$kz-club-800", hex: "#680826" },
    { token: "$kz-club-900", hex: "#47051A" },
    { token: "$kz-club-950", hex: "#2F0411" },
  ];

  // Escritório Colors — 11 tokens (50–950)
  const escritorioColors = [
    { token: "$kz-esc-50", hex: "#FAF9FC" },
    { token: "$kz-esc-100", hex: "#ECEBF0" },
    { token: "$kz-esc-200", hex: "#E2E1E5" },
    { token: "$kz-esc-300", hex: "#C9C8CC" },
    { token: "$kz-esc-400", hex: "#B0AFB2" },
    { token: "$kz-esc-500", hex: "#929194" },
    { token: "$kz-esc-600", hex: "#6C6B6E" },
    { token: "$kz-esc-700", hex: "#505052" },
    { token: "$kz-esc-800", hex: "#373738" },
    { token: "$kz-esc-900", hex: "#1E1E1F" },
    { token: "$kz-esc-950", hex: "#0D0C0D" },
  ];

  // Neutral Colors — 11 tokens (50–950)
  const neutralColors = [
    { token: "$kz-neutral-50", hex: "#FAF9FC" },
    { token: "$kz-neutral-100", hex: "#ECEBF0" },
    { token: "$kz-neutral-200", hex: "#E2E1E5" },
    { token: "$kz-neutral-300", hex: "#C9C8CC" },
    { token: "$kz-neutral-400", hex: "#B0AFB2" },
    { token: "$kz-neutral-500", hex: "#929194" },
    { token: "$kz-neutral-600", hex: "#6C6B6E" },
    { token: "$kz-neutral-700", hex: "#505052" },
    { token: "$kz-neutral-800", hex: "#373738" },
    { token: "$kz-neutral-900", hex: "#1E1E1F" },
    { token: "$kz-neutral-950", hex: "#0D0C0D" },
  ];

  // Red Colors — 11 tokens (50–950)
  const redColors = [
    { token: "$kz-red-50", hex: "#FEF1F1" },
    { token: "$kz-red-100", hex: "#FDE2E2" },
    { token: "$kz-red-200", hex: "#FCCACA" },
    { token: "$kz-red-300", hex: "#FAA3A3" },
    { token: "$kz-red-400", hex: "#F77D7D" },
    { token: "$kz-red-500", hex: "#EA5757" },
    { token: "$kz-red-600", hex: "#CF3030" },
    { token: "$kz-red-700", hex: "#A31F1F" },
    { token: "$kz-red-800", hex: "#781717" },
    { token: "$kz-red-900", hex: "#4D0F0F" },
    { token: "$kz-red-950", hex: "#220707" },
  ];

  // Amber Colors — 11 tokens (50–950)
  const amberColors = [
    { token: "$kz-amber-50", hex: "#FFFBEB" },
    { token: "$kz-amber-100", hex: "#FEF3C7" },
    { token: "$kz-amber-200", hex: "#FDE68A" },
    { token: "$kz-amber-300", hex: "#FCD34D" },
    { token: "$kz-amber-400", hex: "#FBBF24" },
    { token: "$kz-amber-500", hex: "#F59E0B" },
    { token: "$kz-amber-600", hex: "#D97706" },
    { token: "$kz-amber-700", hex: "#B45309" },
    { token: "$kz-amber-800", hex: "#92400E" },
    { token: "$kz-amber-900", hex: "#78350F" },
    { token: "$kz-amber-950", hex: "#451A03" },
  ];

  // Green Colors — 11 tokens (50–950)
  const greenColors = [
    { token: "$kz-green-50", hex: "#F4FBF4" },
    { token: "$kz-green-100", hex: "#E6F6E5" },
    { token: "$kz-green-200", hex: "#D1EECE" },
    { token: "$kz-green-300", hex: "#B0E2AC" },
    { token: "$kz-green-400", hex: "#8DD586" },
    { token: "$kz-green-500", hex: "#69C760" },
    { token: "$kz-green-600", hex: "#50AE47" },
    { token: "$kz-green-700", hex: "#33922A" },
    { token: "$kz-green-800", hex: "#2B6A25" },
    { token: "$kz-green-900", hex: "#1C4418" },
    { token: "$kz-green-950", hex: "#0C1E0B" },
  ];

  // Blue Colors — 11 tokens (50–950)
  const blueColors = [
    { token: "$kz-blue-50", hex: "#F2F6FD" },
    { token: "$kz-blue-100", hex: "#E0E9FA" },
    { token: "$kz-blue-200", hex: "#C6D6F6" },
    { token: "$kz-blue-300", hex: "#A3BDF0" },
    { token: "$kz-blue-400", hex: "#80A3EA" },
    { token: "$kz-blue-500", hex: "#4B7CDD" },
    { token: "$kz-blue-600", hex: "#2C60C9" },
    { token: "$kz-blue-700", hex: "#1F4BA3" },
    { token: "$kz-blue-800", hex: "#173778" },
    { token: "$kz-blue-900", hex: "#0F234D" },
    { token: "$kz-blue-950", hex: "#071022" },
  ];

  // Purple Colors — 11 tokens (50–950)
  const purpleColors = [
    { token: "$kz-purple-50", hex: "#FAF5FF" },
    { token: "$kz-purple-100", hex: "#F3E8FF" },
    { token: "$kz-purple-200", hex: "#E9D5FF" },
    { token: "$kz-purple-300", hex: "#D8B4FE" },
    { token: "$kz-purple-400", hex: "#C084FC" },
    { token: "$kz-purple-500", hex: "#A855F7" },
    { token: "$kz-purple-600", hex: "#9333EA" },
    { token: "$kz-purple-700", hex: "#7E22CE" },
    { token: "$kz-purple-800", hex: "#6B21A8" },
    { token: "$kz-purple-900", hex: "#581C87" },
    { token: "$kz-purple-950", hex: "#3B0764" },
  ];

  // Alfa Transparency — 10 níveis
  const alfaColors = [
    { token: "$kz-alfa-10", hex: "rgba(5, 5, 5, 0.1)" },
    { token: "$kz-alfa-20", hex: "rgba(5, 5, 5, 0.2)" },
    { token: "$kz-alfa-30", hex: "rgba(5, 5, 5, 0.3)" },
    { token: "$kz-alfa-40", hex: "rgba(5, 5, 5, 0.4)" },
    { token: "$kz-alfa-50", hex: "rgba(5, 5, 5, 0.5)" },
    { token: "$kz-alfa-60", hex: "rgba(5, 5, 5, 0.6)" },
    { token: "$kz-alfa-70", hex: "rgba(5, 5, 5, 0.7)" },
    { token: "$kz-alfa-80", hex: "rgba(5, 5, 5, 0.8)" },
    { token: "$kz-alfa-90", hex: "rgba(5, 5, 5, 0.9)" },
    { token: "$kz-alfa-100", hex: "rgba(5, 5, 5, 1.0)" },
  ];

  const allPalettes = [
    { name: "Group", colors: groupColors, description: "Paleta neutra base — textos, backgrounds, bordas" },
    { name: "Club", colors: clubColors, description: "Cor primária da marca — CTAs, links, destaques" },
    { name: "Escritório", colors: escritorioColors, description: "Paleta específica para contexto Escritório" },
    { name: "Neutral", colors: neutralColors, description: "Paleta neutra alternativa — UI components" },
    { name: "Red", colors: redColors, description: "Estados de erro, validação negativa, alertas críticos" },
    { name: "Amber", colors: amberColors, description: "Avisos, warnings, ações que requerem atenção" },
    { name: "Green", colors: greenColors, description: "Sucesso, validação positiva, confirmações" },
    { name: "Blue", colors: blueColors, description: "Informação neutra, links secundários, badges" },
    { name: "Purple", colors: purpleColors, description: "Elementos premium, features especiais, destaques" },
    { name: "Alfa Transparency", colors: alfaColors, description: "Transparências baseadas em preto (#050505)" },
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
          Primitive Colors — Paletas Completas Kaizen
        </h1>
        <p
          className="text-white/60 mb-4"
          style={{
            fontFamily: "Nunito Sans",
            fontSize: "14px",
            lineHeight: "20px",
            fontWeight: 400,
          }}
        >
          Sistema completo de cores primitivas do Design System Kaizen. Cada paleta possui{" "}
          <strong className="text-white">11 tokens (50–950)</strong> para máxima flexibilidade.
          Total de <strong className="text-[#ED1A57]">9 paletas temáticas</strong> + 10 níveis de
          transparência Alfa.
        </p>
        <div className="flex gap-3 flex-wrap">
          <div className="bg-[#ED1A57]/10 border border-[#ED1A57]/20 rounded-lg px-3 py-2">
            <span className="text-[#ED1A57] text-xs font-bold">9 Paletas × 11 Tokens = 99 cores</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
            <span className="text-white/60 text-xs font-bold">+ 10 Transparências Alfa</span>
          </div>
        </div>
      </section>

      {/* Color Tables */}
      {allPalettes.map((palette) => (
        <section key={palette.name}>
          <SectionTitle
            title={palette.name}
            badge={palette.name === "Alfa Transparency" ? "10 níveis" : "11 tokens"}
          />

          {/* Description */}
          <div className="mb-4 bg-[#1a1a1b] rounded-lg px-4 py-2 border border-white/5">
            <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              {palette.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-[#e2e1e5]">
            {/* Table Header */}
            <div className="bg-white h-[56px] border-b border-[#e2e1e5] border-t">
              <div className="flex flex-row items-center size-full">
                <div className="flex items-center pl-[20px] pr-[40px] w-[197px] border-r border-[#e2e1e5]">
                  <p className="text-[#373738] text-[14px]" style={{ fontFamily: "Nunito Sans", fontWeight: 400 }}>
                    Token
                  </p>
                </div>
                <div className="flex items-center pl-[20px] pr-[40px] w-[133px] border-r border-[#e2e1e5]">
                  <p className="text-[#373738] text-[14px]" style={{ fontFamily: "Nunito Sans", fontWeight: 400 }}>
                    Valor
                  </p>
                </div>
                <div className="flex items-center justify-center flex-1 px-[20px]">
                  <p className="text-[#373738] text-[14px]" style={{ fontFamily: "Nunito Sans", fontWeight: 400 }}>
                    Exemplo
                  </p>
                </div>
              </div>
            </div>

            {/* Color Rows */}
            {palette.colors.map((color, idx) => (
              <ColorRow key={`${palette.name}-${idx}`} {...color} />
            ))}
          </div>

          {/* Usage Notes */}
          {palette.name === "Club" && (
            <div className="mt-4 bg-[#1a1a1b] rounded-xl px-4 py-3 border border-white/5">
              <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
                💡 <strong className="text-[#ED1A57]">$kz-club-500 (#ED1A57)</strong> é a cor primária padrão do
                sistema — use para CTAs, links principais e elementos de destaque.
              </p>
            </div>
          )}

          {(palette.name === "Group" || palette.name === "Neutral" || palette.name === "Escritório") && (
            <div className="mt-4 bg-[#1a1a1b] rounded-xl px-4 py-3 border border-white/5">
              <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
                💡 Use <strong>*-900</strong> para textos principais,{" "}
                <strong>*-700</strong> para textos secundários e{" "}
                <strong>*-100</strong> para backgrounds claros.
              </p>
            </div>
          )}

          {palette.name === "Alfa Transparency" && (
            <div className="mt-4 bg-[#1a1a1b] rounded-xl px-4 py-3 border border-white/5">
              <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
                💡 Transparências baseadas em <strong>#050505 (preto)</strong> com opacidade de 10% a 100%.
                Use para overlays, sombras e efeitos de profundidade.
              </p>
            </div>
          )}
        </section>
      ))}

      {/* Summary Table */}
      <section>
        <SectionTitle title="Resumo do Sistema" badge="Overview" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-[#1a1a1b] rounded-xl overflow-hidden">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Paleta</th>
                <th className="px-4 py-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Tokens</th>
                <th className="px-4 py-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Escala</th>
                <th className="px-4 py-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Token Principal</th>
                <th className="px-4 py-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Uso</th>
              </tr>
            </thead>
            <tbody className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              {[
                { name: "Group", count: 11, prefix: "$kz-group", main: "$kz-group-900", use: "Paleta neutra base" },
                { name: "Club", count: 11, prefix: "$kz-club", main: "$kz-club-500", use: "Cor primária da marca" },
                { name: "Escritório", count: 11, prefix: "$kz-esc", main: "$kz-esc-900", use: "Contexto Escritório" },
                { name: "Neutral", count: 11, prefix: "$kz-neutral", main: "$kz-neutral-900", use: "UI components neutros" },
                { name: "Red", count: 11, prefix: "$kz-red", main: "$kz-red-500", use: "Error / Danger" },
                { name: "Amber", count: 11, prefix: "$kz-amber", main: "$kz-amber-500", use: "Warning / Caution" },
                { name: "Green", count: 11, prefix: "$kz-green", main: "$kz-green-500", use: "Success / Positive" },
                { name: "Blue", count: 11, prefix: "$kz-blue", main: "$kz-blue-500", use: "Info / Neutral" },
                { name: "Purple", count: 11, prefix: "$kz-purple", main: "$kz-purple-500", use: "Premium / Special" },
                { name: "Alfa Transparency", count: 10, prefix: "$kz-alfa", main: "$kz-alfa-50", use: "Overlays e transparências" },
              ].map((row, i, arr) => (
                <tr key={row.name} className={i < arr.length - 1 ? "border-b border-white/5" : ""}>
                  <td className="px-4 py-3 text-white font-semibold">{row.name}</td>
                  <td className="px-4 py-3">{row.count} tokens</td>
                  <td className="px-4 py-3 text-white/40 font-mono text-[11px]">
                    {row.count === 10 ? "10–100" : "50–950"}
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">{row.main}</code>
                  </td>
                  <td className="px-4 py-3">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Total Count */}
      <section>
        <div className="bg-gradient-to-br from-[#ED1A57] to-[#c70f43] rounded-2xl p-8 text-center">
          <div className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2" style={{ fontFamily: "Nunito Sans" }}>
            Total do Sistema
          </div>
          <div className="text-white text-5xl font-bold mb-2" style={{ fontFamily: "Syne" }}>
            109
          </div>
          <div className="text-white/90 text-sm" style={{ fontFamily: "Nunito Sans" }}>
            99 cores (9 × 11) + 10 transparências Alfa
          </div>
        </div>
      </section>
    </div>
  );
}