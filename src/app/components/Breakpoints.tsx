import { Monitor, Tablet, Smartphone } from "lucide-react";

// ─── Token Display Component ────────────────────────────────────────────────

function TokenBadge({ token }: { token: string }) {
  return (
    <div className="bg-[#ecebf0] inline-flex items-center justify-center px-[6px] py-[2px] rounded-[4px]">
      <p className="font-['DM_Mono'] text-[#1e1e1f] text-[13px]">{token}</p>
    </div>
  );
}

// ─── Breakpoint System Data ──────────────────────────────────────────────────

const breakpoints = [
  {
    name: "Large",
    alias: "lg",
    token: "$display-size",
    width: 1440,
    icon: Monitor,
    description: "Desktop / Large screens",
    color: "#3b82f6",
    fontSizes: [
      { token: "$fontsize-lg", value: 18, lineHeight: 24, usage: "Label" },
      { token: "$fontsize-md", value: 16, lineHeight: 20, usage: "Label" },
      { token: "$fontsize-sm", value: 14, lineHeight: 18, usage: "Label" },
    ],
    bodyFontSizes: [
      { token: "$fontsize-lg", value: 18, lineHeight: 32, usage: "Body" },
      { token: "$fontsize-md", value: 16, lineHeight: 24, usage: "Body" },
      { token: "$fontsize-sm", value: 14, lineHeight: 16, usage: "Body" },
    ],
  },
  {
    name: "Medium",
    alias: "md",
    token: "$display-size",
    width: 768,
    icon: Tablet,
    description: "Tablet / Medium screens",
    color: "#8b5cf6",
    fontSizes: [
      { token: "$fontsize-lg", value: 18, lineHeight: 24, usage: "Label" },
      { token: "$fontsize-md", value: 16, lineHeight: 20, usage: "Label" },
      { token: "$fontsize-sm", value: 12, lineHeight: 16, usage: "Label" },
    ],
    bodyFontSizes: [
      { token: "$fontsize-lg", value: 18, lineHeight: 32, usage: "Body" },
      { token: "$fontsize-md", value: 16, lineHeight: 24, usage: "Body" },
      { token: "$fontsize-sm", value: 14, lineHeight: 16, usage: "Body" },
    ],
  },
  {
    name: "Small",
    alias: "sm",
    token: "$display-size",
    width: 390,
    icon: Smartphone,
    description: "Mobile / Small screens",
    color: "#ec4899",
    fontSizes: [
      { token: "$fontsize-lg", value: 16, lineHeight: 24, usage: "Label" },
      { token: "$fontsize-md", value: 14, lineHeight: 20, usage: "Label" },
      { token: "$fontsize-sm", value: 12, lineHeight: 16, usage: "Label" },
    ],
    bodyFontSizes: [
      { token: "$fontsize-lg", value: 16, lineHeight: 24, usage: "Body" },
      { token: "$fontsize-md", value: 14, lineHeight: 16, usage: "Body" },
    ],
  },
];

// ─── Breakpoint Cards ────────────────────────────────────────────────────────

function BreakpointCard({ breakpoint }: { breakpoint: typeof breakpoints[0] }) {
  const Icon = breakpoint.icon;
  
  return (
    <div className="bg-[#1a1a1b] rounded-xl border border-white/10 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/10" style={{ backgroundColor: `${breakpoint.color}15` }}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center rounded-lg p-2"
              style={{ backgroundColor: `${breakpoint.color}20` }}
            >
              <Icon size={24} style={{ color: breakpoint.color }} />
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold">{breakpoint.name}</h3>
              <p className="text-white/40 text-xs">{breakpoint.description}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-xs mb-1">Breakpoint</p>
            <p className="text-white font-semibold text-lg">{breakpoint.width}px</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <TokenBadge token={breakpoint.token} />
          <span className="text-white/40 text-xs">→</span>
          <span className="text-white/60 text-sm font-mono">{breakpoint.alias}</span>
        </div>
      </div>

      {/* Font Sizes - Label */}
      <div className="p-6 border-b border-white/10">
        <h4 className="text-white/60 text-xs uppercase tracking-widest mb-4">Font Size / Label</h4>
        <div className="space-y-3">
          {breakpoint.fontSizes.map((font) => (
            <div key={font.token} className="flex items-center justify-between">
              <TokenBadge token={font.token} />
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-white text-sm">{font.value}px</p>
                  <p className="text-white/40 text-xs">size</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">{font.lineHeight}px</p>
                  <p className="text-white/40 text-xs">line-height</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Font Sizes - Body */}
      <div className="p-6">
        <h4 className="text-white/60 text-xs uppercase tracking-widest mb-4">Font Size / Body</h4>
        <div className="space-y-3">
          {breakpoint.bodyFontSizes.map((font) => (
            <div key={font.token + font.usage} className="flex items-center justify-between">
              <TokenBadge token={font.token} />
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-white text-sm">{font.value}px</p>
                  <p className="text-white/40 text-xs">size</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">{font.lineHeight}px</p>
                  <p className="text-white/40 text-xs">line-height</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Responsive Typography Examples ──────────────────────────────────────────

function ResponsiveTypographyDemo() {
  return (
    <div className="space-y-6">
      <h3 className="text-white text-xl font-semibold">Tipografia Responsiva</h3>
      <p className="text-white/60 text-sm">
        Demonstração de como os tamanhos de fonte se adaptam automaticamente aos breakpoints
      </p>

      <div className="grid grid-cols-3 gap-4">
        {breakpoints.map((bp) => (
          <div key={bp.alias} className="bg-[#1a1a1b] rounded-xl border border-white/10 p-6">
            <div className="flex items-center gap-2 mb-4">
              {<bp.icon size={16} style={{ color: bp.color }} />}
              <span className="text-white/60 text-xs">{bp.name}</span>
            </div>
            
            <div className="space-y-4">
              {/* Example Large */}
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">
                  Large ($fontsize-lg)
                </p>
                <p
                  className="text-white font-semibold"
                  style={{
                    fontSize: bp.fontSizes[0].value,
                    lineHeight: `${bp.fontSizes[0].lineHeight}px`,
                  }}
                >
                  Exemplo
                </p>
              </div>

              {/* Example Medium */}
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">
                  Medium ($fontsize-md)
                </p>
                <p
                  className="text-white font-semibold"
                  style={{
                    fontSize: bp.fontSizes[1].value,
                    lineHeight: `${bp.fontSizes[1].lineHeight}px`,
                  }}
                >
                  Exemplo
                </p>
              </div>

              {/* Example Small */}
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">
                  Small ($fontsize-sm)
                </p>
                <p
                  className="text-white font-semibold"
                  style={{
                    fontSize: bp.fontSizes[2].value,
                    lineHeight: `${bp.fontSizes[2].lineHeight}px`,
                  }}
                >
                  Exemplo
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Breakpoint Comparison Table ─────────────────────────────────────────────

function BreakpointTable() {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-200">
      <div className="grid grid-cols-4 border-b border-gray-200 bg-gray-50">
        <div className="p-4">
          <p className="text-gray-600 text-sm font-semibold">Token</p>
        </div>
        <div className="p-4 border-l border-gray-200">
          <p className="text-gray-600 text-sm font-semibold">Large</p>
        </div>
        <div className="p-4 border-l border-gray-200">
          <p className="text-gray-600 text-sm font-semibold">Medium</p>
        </div>
        <div className="p-4 border-l border-gray-200">
          <p className="text-gray-600 text-sm font-semibold">Small</p>
        </div>
      </div>

      <div className="grid grid-cols-4 border-b border-gray-200">
        <div className="p-4 flex items-center">
          <TokenBadge token="$display-size" />
        </div>
        <div className="p-4 border-l border-gray-200 text-center">
          <p className="text-gray-900 text-sm font-semibold">1440 px</p>
        </div>
        <div className="p-4 border-l border-gray-200 text-center">
          <p className="text-gray-900 text-sm font-semibold">768 px</p>
        </div>
        <div className="p-4 border-l border-gray-200 text-center">
          <p className="text-gray-900 text-sm font-semibold">390 px</p>
        </div>
      </div>
    </div>
  );
}

// ─── Usage Guidelines ────────────────────────────────────────────────────────

function UsageGuidelines() {
  return (
    <div className="bg-[#1a1a1b] rounded-xl p-8 border border-white/10">
      <h3 className="text-white text-lg font-semibold mb-6">Guia de Uso</h3>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-white/80 font-semibold mb-3">📱 Breakpoints</h4>
          <div className="space-y-2 text-sm">
            <div className="flex gap-3">
              <span className="text-[#3b82f6] font-mono shrink-0">lg (1440px)</span>
              <span className="text-white/60">Desktop e telas grandes — layout completo com sidebars e conteúdo expandido</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#8b5cf6] font-mono shrink-0">md (768px)</span>
              <span className="text-white/60">Tablets e telas médias — layout adaptado com espaçamento reduzido</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#ec4899] font-mono shrink-0">sm (390px)</span>
              <span className="text-white/60">Mobile e telas pequenas — layout em coluna única e navegação mobile</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-white/80 font-semibold mb-3">✍️ Tipografia Responsiva</h4>
          <div className="space-y-2 text-sm text-white/60">
            <p>
              • <strong className="text-white">Labels:</strong> Use $fontsize-lg, $fontsize-md, $fontsize-sm para textos de UI, botões e navegação
            </p>
            <p>
              • <strong className="text-white">Body:</strong> Use os mesmos tokens para corpo de texto, com line-heights maiores
            </p>
            <p>
              • <strong className="text-white">Adaptação:</strong> Os valores de fonte diminuem em telas menores para melhor legibilidade
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-white/80 font-semibold mb-3">🎨 Implementação</h4>
          <div className="bg-black/30 rounded-lg p-4 font-mono text-xs text-white/80">
            <p className="text-white/40">/* Tailwind CSS */</p>
            <p className="mt-2">lg:text-lg    {" → "} Large screens</p>
            <p>md:text-md    {" → "} Medium screens</p>
            <p>sm:text-sm    {" → "} Small screens</p>
            
            <p className="text-white/40 mt-4">/* Media Queries */</p>
            <p className="mt-2">@media (min-width: 1440px) {"{ ... }"}</p>
            <p>@media (min-width: 768px) {"{ ... }"}</p>
            <p>@media (min-width: 390px) {"{ ... }"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Complete Breakpoint System ──────────────────────────────────────────────

export function BreakpointSystem() {
  return (
    <div className="space-y-16">
      <div>
        <h2 className="text-white text-2xl font-bold mb-2">Sistema de Breakpoints</h2>
        <p className="text-white/60 text-sm">
          Breakpoints responsivos e sistema de tipografia adaptativo para diferentes tamanhos de tela
        </p>
      </div>

      {/* Overview Table */}
      <div>
        <h3 className="text-white text-xl font-semibold mb-4">Visão Geral</h3>
        <BreakpointTable />
      </div>

      {/* Breakpoint Cards */}
      <div>
        <h3 className="text-white text-xl font-semibold mb-4">Configurações por Breakpoint</h3>
        <div className="grid grid-cols-3 gap-6">
          {breakpoints.map((bp) => (
            <BreakpointCard key={bp.alias} breakpoint={bp} />
          ))}
        </div>
      </div>

      {/* Responsive Typography */}
      <ResponsiveTypographyDemo />

      {/* Usage Guidelines */}
      <UsageGuidelines />

      {/* Token Convention */}
      <div className="bg-[#1a1a1b] rounded-xl p-8 border border-white/10">
        <h3 className="text-white text-lg font-semibold mb-4">Convenção de Nomenclatura</h3>
        <div className="space-y-4 text-sm">
          <div className="flex gap-4">
            <span className="text-[#ED1A57] font-mono shrink-0 w-48">$display-size</span>
            <span className="text-white/60">Token principal para breakpoints (Large, Medium, Small)</span>
          </div>
          <div className="flex gap-4">
            <span className="text-[#ED1A57] font-mono shrink-0 w-48">$fontsize-{"{size}"}</span>
            <span className="text-white/60">Tamanho de fonte (sm, md, lg) — adapta-se ao breakpoint ativo</span>
          </div>
          <div className="flex gap-4">
            <span className="text-[#ED1A57] font-mono shrink-0 w-48">$lineheight-{"{context}-{size}"}</span>
            <span className="text-white/60">Altura de linha específica (label-sm, body-md, etc.)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
