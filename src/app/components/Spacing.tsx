import { useState } from "react";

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

export function SpacingSystem() {
  const [selectedToken, setSelectedToken] = useState<string | null>(null);

  const spacingTokens = [
    { token: "kz-0", value: "0px", px: 0 },
    { token: "kz-25", value: "1px", px: 1 },
    { token: "kz-50", value: "2px", px: 2 },
    { token: "kz-100", value: "4px", px: 4 },
    { token: "kz-150", value: "6px", px: 6 },
    { token: "kz-200", value: "8px", px: 8 },
    { token: "kz-300", value: "12px", px: 12 },
    { token: "kz-400", value: "16px", px: 16 },
    { token: "kz-500", value: "20px", px: 20 },
    { token: "kz-600", value: "24px", px: 24 },
    { token: "kz-800", value: "32px", px: 32 },
    { token: "kz-1000", value: "40px", px: 40 },
    { token: "kz-1200", value: "48px", px: 48 },
    { token: "kz-1400", value: "56px", px: 56 },
    { token: "kz-1600", value: "64px", px: 64 },
    { token: "kz-1800", value: "72px", px: 72 },
    { token: "kz-2000", value: "80px", px: 80 },
    { token: "kz-2400", value: "96px", px: 96 },
    { token: "kz-2800", value: "112px", px: 112 },
    { token: "kz-3200", value: "128px", px: 128 },
    { token: "kz-3600", value: "144px", px: 144 },
    { token: "kz-4000", value: "160px", px: 160 },
    { token: "kz-4400", value: "176px", px: 176 },
    { token: "kz-4800", value: "192px", px: 192 },
    { token: "kz-5000", value: "200px", px: 200 },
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
          Spacing System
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
          Sistema de espaçamento Kaizen com 25 tokens para padding, margin, gap e posicionamento.
          Escala linear de 0px a 200px garantindo consistência e ritmo visual.
        </p>
      </section>

      {/* Visual Scale */}
      <section>
        <SectionTitle title="Escala Visual Completa" badge="25 tokens" />
        <div className="bg-[#1a1a1b] rounded-2xl p-8 border border-white/8 space-y-2">
          {spacingTokens.map(({ token, value, px }) => (
            <div 
              key={token}
              className="flex items-center gap-4 hover:bg-white/5 p-2 rounded-lg transition-colors cursor-pointer"
              onClick={() => setSelectedToken(token)}
            >
              <div className="w-24 shrink-0">
                <div className="text-[#ED1A57] text-xs font-bold">{token}</div>
                <div className="text-white/40 text-xs">{value}</div>
              </div>
              <div className="flex-1 h-8 bg-[#111112] rounded flex items-center">
                <div 
                  className="h-full bg-gradient-to-r from-[#ED1A57] to-[#c70f43] rounded transition-all"
                  style={{ width: `${px}px`, maxWidth: "100%" }}
                />
              </div>
              <div className="w-12 text-right text-white/60 text-xs tabular-nums">
                {px}px
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Tokens */}
      <section>
        <SectionTitle title="Tokens Mais Usados" badge="Recommended" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { token: "kz-200", value: "8px", use: "Small gaps, compact spacing" },
            { token: "kz-300", value: "12px", use: "Default gaps, list items" },
            { token: "kz-400", value: "16px", use: "Card padding, section spacing [PADRÃO]" },
            { token: "kz-600", value: "24px", use: "Large padding, component margins" },
          ].map(({ token, value, use }) => (
            <div key={token} className="bg-[#1a1a1b] rounded-xl p-4 border border-white/8">
              <div className="text-[#ED1A57] text-xs font-bold mb-1">{token}</div>
              <div className="text-white text-lg font-semibold mb-2">{value}</div>
              <div className="text-white/40 text-xs">{use}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Demo */}
      <section>
        <SectionTitle title="Demonstração Interativa" badge="Live" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="bg-white rounded-xl p-6 mb-4">
            <div className="grid grid-cols-3 gap-4">
              <div 
                className="bg-[#ED1A57] rounded"
                style={{ padding: "8px" }}
              >
                <div className="bg-white/20 rounded p-2 text-white text-xs text-center">
                  padding: kz-200
                </div>
              </div>
              <div 
                className="bg-[#ED1A57] rounded"
                style={{ padding: "16px" }}
              >
                <div className="bg-white/20 rounded p-2 text-white text-xs text-center">
                  padding: kz-400
                </div>
              </div>
              <div 
                className="bg-[#ED1A57] rounded"
                style={{ padding: "24px" }}
              >
                <div className="bg-white/20 rounded p-2 text-white text-xs text-center">
                  padding: kz-600
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <div className="flex flex-col">
              <div className="bg-[#ecebf0] rounded p-3 text-center text-sm">Item 1</div>
              <div style={{ height: "8px" }} />
              <div className="bg-[#ecebf0] rounded p-3 text-center text-sm">Item 2 (gap: kz-200)</div>
              <div style={{ height: "16px" }} />
              <div className="bg-[#ecebf0] rounded p-3 text-center text-sm">Item 3 (gap: kz-400)</div>
              <div style={{ height: "24px" }} />
              <div className="bg-[#ecebf0] rounded p-3 text-center text-sm">Item 4 (gap: kz-600)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Usage Categories */}
      <section>
        <SectionTitle title="Categorias de Uso" badge="Guidelines" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Micro */}
          <div className="bg-[#1a1a1b] rounded-xl p-6 border border-white/8">
            <div className="text-[#ED1A57] font-bold mb-3 uppercase text-xs tracking-wider">Micro (0-6px)</div>
            <div className="space-y-2 text-xs text-white/60">
              <div>• kz-0 (0px) — Reset spacing</div>
              <div>• kz-25 (1px) — Hairline gaps</div>
              <div>• kz-50 (2px) — Minimal separation</div>
              <div>• kz-100 (4px) — Tight spacing</div>
              <div>• kz-150 (6px) — Extra tight</div>
            </div>
          </div>

          {/* Small to Medium */}
          <div className="bg-[#1a1a1b] rounded-xl p-6 border border-white/8">
            <div className="text-[#ED1A57] font-bold mb-3 uppercase text-xs tracking-wider">Small to Medium (8-32px)</div>
            <div className="space-y-2 text-xs text-white/60">
              <div>• kz-200 (8px) — Compact gaps</div>
              <div>• kz-300 (12px) — Default gaps</div>
              <div>• kz-400 (16px) — Standard padding [⭐]</div>
              <div>• kz-500 (20px) — Comfortable spacing</div>
              <div>• kz-600 (24px) — Large padding</div>
              <div>• kz-800 (32px) — Section spacing</div>
            </div>
          </div>

          {/* Large to XL */}
          <div className="bg-[#1a1a1b] rounded-xl p-6 border border-white/8">
            <div className="text-[#ED1A57] font-bold mb-3 uppercase text-xs tracking-wider">Large to XL (40-200px)</div>
            <div className="space-y-2 text-xs text-white/60">
              <div>• kz-1000 (40px) — Large sections</div>
              <div>• kz-1200 (48px) — Major spacing</div>
              <div>• kz-1600 (64px) — Hero spacing</div>
              <div>• kz-2000 (80px) — Extra large</div>
              <div>• kz-2400+ — Layout margins</div>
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
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">REM</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider">Uso Comum</th>
              </tr>
            </thead>
            <tbody className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              {spacingTokens.filter(t => ["kz-100", "kz-200", "kz-300", "kz-400", "kz-600", "kz-800", "kz-1000", "kz-1200"].includes(t.token)).map(({ token, value, px }) => (
                <tr key={token} className="border-b border-white/5">
                  <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">{token}</code></td>
                  <td className="py-3">{value}</td>
                  <td className="py-3 tabular-nums">{(px / 16).toFixed(2)}rem</td>
                  <td className="py-3">
                    {token === "kz-100" && "Icon spacing, tight gaps"}
                    {token === "kz-200" && "List gaps, compact UI"}
                    {token === "kz-300" && "Default gaps, form spacing"}
                    {token === "kz-400" && "Card padding, button padding [PADRÃO]"}
                    {token === "kz-600" && "Large card padding, section margins"}
                    {token === "kz-800" && "Section spacing, component separation"}
                    {token === "kz-1000" && "Large section padding"}
                    {token === "kz-1200" && "Hero section spacing"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
