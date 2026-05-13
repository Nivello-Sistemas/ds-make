import { Layers, Eye, Copy, Droplets } from "lucide-react";
import { useState } from "react";
import imgDemo from "figma:asset/18bbbef5f55b8bddea5ddb8485e94e6186f2e3d8.png";

// ─── Type Definitions ───────────────────────────────────────────────────────

type BlurToken = {
  token: string;
  value: number; // blur radius in px
  cssValue: string;
  usage: string;
};

type ElevationToken = {
  token: string;
  color: string;
  colorToken: string;
  x: number;
  y: number;
  blur: number;
  spread: number;
  cssValue: string;
  usage: string;
};

// ─── Data: Background Blur ──────────────────────────────────────────────────

const blurTokens: BlurToken[] = [
  {
    token: "$background-blur-sm",
    value: 4,
    cssValue: "backdrop-blur(4px)",
    usage: "Blur sutil — overlays leves, modais com contexto visível",
  },
  {
    token: "$background-blur-md",
    value: 8,
    cssValue: "backdrop-blur(8px)",
    usage: "Blur médio — modais principais, sidebars glassmorphism",
  },
];

// ─── Data: Elevation ────────────────────────────────────────────────────────

const elevationTokens: ElevationToken[] = [
  {
    token: "$elevation-sm",
    color: "rgba(5, 5, 5, 0.1)",
    colorToken: "$alfa-10",
    x: 0,
    y: 0,
    blur: 8,
    spread: 2,
    cssValue: "0 0 8px 2px rgba(5, 5, 5, 0.1)",
    usage: "Sombra suave — cards, botões elevados, dropdowns",
  },
];

// ─── Token Badge Component ──────────────────────────────────────────────────

function TokenBadge({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      className="bg-[#ecebf0] inline-flex items-center justify-center px-[6px] py-[2px] rounded-[4px] hover:bg-[#e2e1e5] transition-colors group relative"
    >
      <p className="font-['DM_Mono'] text-[#1e1e1f] text-[13px]">{token}</p>
      {copied && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
          Copiado!
        </div>
      )}
    </button>
  );
}

// ─── Background Blur Section ────────────────────────────────────────────────

function BackgroundBlurSection() {
  const [selectedBlur, setSelectedBlur] = useState(4);

  return (
    <div>
      <h3 className="text-white text-xl font-semibold mb-4">
        1. Background Blur — Efeito Glassmorphism
      </h3>
      <p className="text-white/60 text-sm mb-6">
        Efeito de desfoque em backgrounds para overlays, modais e interfaces glassmorphism
      </p>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-gray-200 mb-8">
        {/* Header */}
        <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
          <div className="p-4">
            <p className="text-gray-600 text-sm font-semibold">Token</p>
          </div>
          <div className="p-4 border-l border-gray-200">
            <p className="text-gray-600 text-sm font-semibold">Valor</p>
          </div>
          <div className="p-4 border-l border-gray-200">
            <p className="text-gray-600 text-sm font-semibold">Exemplo</p>
          </div>
        </div>

        {/* Rows */}
        {blurTokens.map((blur, index) => (
          <div
            key={blur.token}
            className={`grid grid-cols-3 ${
              index < blurTokens.length - 1 ? "border-b border-gray-200" : ""
            }`}
          >
            {/* Token */}
            <div className="p-4 flex items-center">
              <TokenBadge token={blur.token} />
            </div>

            {/* Value */}
            <div className="p-4 border-l border-gray-200 flex items-center">
              <p className="text-gray-900 text-sm font-mono font-semibold">
                {blur.value}
              </p>
            </div>

            {/* Example */}
            <div className="p-4 border-l border-gray-200">
              <div className="relative w-full h-[200px] rounded-lg overflow-hidden">
                <img
                  src={imgDemo}
                  alt="Demo background"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-[rgba(5,5,5,0.7)]"
                  style={{ backdropFilter: `blur(${blur.value}px)` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Demo */}
      <div className="bg-[#1a1a1b] rounded-xl p-8 border border-white/10">
        <h4 className="text-white text-lg font-semibold mb-6">Demo Interativo</h4>

        {/* Blur selector */}
        <div className="flex gap-2 mb-6">
          {blurTokens.map((blur) => (
            <button
              key={blur.value}
              onClick={() => setSelectedBlur(blur.value)}
              className={`px-4 py-2 rounded-lg border transition-colors text-sm font-semibold ${
                selectedBlur === blur.value
                  ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                  : "border-white/10 text-white/60 hover:text-white hover:border-white/20"
              }`}
            >
              {blur.value}px
            </button>
          ))}
        </div>

        {/* Demo */}
        <div className="relative w-full h-[300px] rounded-xl overflow-hidden">
          <img
            src={imgDemo}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-[rgba(5,5,5,0.7)] flex items-center justify-center"
            style={{ backdropFilter: `blur(${selectedBlur}px)` }}
          >
            <div className="text-center">
              <p className="text-white text-2xl font-bold mb-2">
                Backdrop Blur {selectedBlur}px
              </p>
              <p className="text-white/80 text-sm">
                backdrop-filter: blur({selectedBlur}px)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Examples */}
      <div className="mt-8">
        <h4 className="text-white/80 font-semibold mb-4">Exemplos de Uso</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blurTokens.map((blur) => (
            <div key={blur.token} className="bg-white rounded-lg p-6 space-y-3">
              <div className="flex items-center justify-between">
                <TokenBadge token={blur.token} />
                <span className="text-gray-600 text-xs font-mono">
                  {blur.value}px
                </span>
              </div>
              <p className="text-gray-700 text-sm">{blur.usage}</p>
              
              {/* Mini preview */}
              <div className="relative h-24 rounded-lg overflow-hidden">
                <img
                  src={imgDemo}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-[rgba(5,5,5,0.7)] flex items-center justify-center"
                  style={{ backdropFilter: `blur(${blur.value}px)` }}
                >
                  <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/20">
                    <p className="text-white text-xs">Conteúdo</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Elevation Section ──────────────────────────────────────────────────────

function ElevationSection() {
  return (
    <div>
      <h3 className="text-white text-xl font-semibold mb-4">
        2. Elevation — Sistema de Sombras
      </h3>
      <p className="text-white/60 text-sm mb-6">
        Token de sombra para criar hierarquia e profundidade visual
      </p>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-gray-200 mb-8">
        {/* Header */}
        <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] bg-gray-50 border-b border-gray-200 text-xs">
          <div className="p-3">
            <p className="text-gray-600 font-semibold">Token</p>
          </div>
          <div className="p-3 border-l border-gray-200">
            <p className="text-gray-600 font-semibold">Cor</p>
          </div>
          <div className="p-3 border-l border-gray-200">
            <p className="text-gray-600 font-semibold">Posição</p>
          </div>
          <div className="p-3 border-l border-gray-200">
            <p className="text-gray-600 font-semibold">Blur</p>
          </div>
          <div className="p-3 border-l border-gray-200">
            <p className="text-gray-600 font-semibold">Spread</p>
          </div>
        </div>

        {/* Row */}
        {elevationTokens.map((elevation) => (
          <div key={elevation.token} className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] text-xs">
            {/* Token */}
            <div className="p-3 flex items-center">
              <TokenBadge token={elevation.token} />
            </div>

            {/* Color */}
            <div className="p-3 border-l border-gray-200 flex items-center">
              <TokenBadge token={elevation.colorToken} />
            </div>

            {/* Position */}
            <div className="p-3 border-l border-gray-200 flex flex-col justify-center gap-1">
              <p className="text-gray-900 font-mono">X: {elevation.x}</p>
              <p className="text-gray-900 font-mono">Y: {elevation.y}</p>
            </div>

            {/* Blur */}
            <div className="p-3 border-l border-gray-200 flex items-center">
              <p className="text-gray-900 font-mono font-semibold">
                {elevation.blur}
              </p>
            </div>

            {/* Spread */}
            <div className="p-3 border-l border-gray-200 flex items-center">
              <p className="text-gray-900 font-mono font-semibold">
                {elevation.spread}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Examples */}
      <div>
        <h4 className="text-white/80 font-semibold mb-4">Exemplos Visuais</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card */}
          <div className="bg-[#1a1a1b] rounded-lg p-8 border border-white/10">
            <p className="text-white/40 text-xs mb-4 uppercase tracking-widest">
              Card
            </p>
            <div
              className="bg-white rounded-lg p-6"
              style={{ boxShadow: elevationTokens[0].cssValue }}
            >
              <h5 className="text-gray-900 font-semibold mb-2">Card Title</h5>
              <p className="text-gray-600 text-sm">
                Card com elevation aplicada
              </p>
            </div>
          </div>

          {/* Button */}
          <div className="bg-[#1a1a1b] rounded-lg p-8 border border-white/10">
            <p className="text-white/40 text-xs mb-4 uppercase tracking-widest">
              Button
            </p>
            <button
              className="bg-[#ED1A57] text-white px-6 py-3 rounded-lg font-semibold"
              style={{ boxShadow: elevationTokens[0].cssValue }}
            >
              Botão Elevado
            </button>
          </div>

          {/* Dropdown */}
          <div className="bg-[#1a1a1b] rounded-lg p-8 border border-white/10">
            <p className="text-white/40 text-xs mb-4 uppercase tracking-widest">
              Dropdown
            </p>
            <div
              className="bg-white rounded-lg p-3 space-y-1"
              style={{ boxShadow: elevationTokens[0].cssValue }}
            >
              {["Opção 1", "Opção 2", "Opção 3"].map((opt) => (
                <div
                  key={opt}
                  className="px-3 py-2 rounded hover:bg-gray-100 text-gray-900 text-sm"
                >
                  {opt}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Usage Info */}
      <div className="mt-8 bg-white rounded-lg p-6">
        <h4 className="text-gray-900 font-semibold mb-4">Informação do Token</h4>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <div className="bg-[#ED1A57]/10 rounded p-2 shrink-0">
              <Layers size={16} className="text-[#ED1A57]" />
            </div>
            <div>
              <p className="text-gray-900 font-semibold mb-1">
                {elevationTokens[0].token}
              </p>
              <p className="text-gray-600 text-xs">{elevationTokens[0].usage}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <p className="text-gray-700 font-semibold mb-2">CSS box-shadow:</p>
            <code className="block bg-gray-100 text-gray-900 px-3 py-2 rounded text-xs font-mono">
              box-shadow: {elevationTokens[0].cssValue};
            </code>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <p className="text-gray-700 font-semibold mb-2">Componentes:</p>
            <div className="flex flex-wrap gap-2">
              {["X offset: 0px", "Y offset: 0px", "Blur: 8px", "Spread: 2px", "Color: $alfa-10"].map((spec) => (
                <span
                  key={spec}
                  className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Combined Examples ──────────────────────────────────────────────────────

function CombinedExamples() {
  return (
    <div className="bg-[#1a1a1b] rounded-xl p-8 border border-white/10">
      <h3 className="text-white text-lg font-semibold mb-6">
        Blur + Elevation Combinados
      </h3>
      <p className="text-white/60 text-sm mb-6">
        Exemplos de blur e elevation usados juntos em componentes
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Modal with blur background */}
        <div className="space-y-3">
          <p className="text-white/40 text-xs uppercase tracking-widest">
            Modal Glassmorphism
          </p>
          <div className="relative h-[280px] rounded-xl overflow-hidden">
            <img
              src={imgDemo}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-[rgba(5,5,5,0.7)] flex items-center justify-center"
              style={{ backdropFilter: "blur(8px)" }}
            >
              <div
                className="bg-white rounded-xl p-6 max-w-sm"
                style={{ boxShadow: elevationTokens[0].cssValue }}
              >
                <h5 className="text-gray-900 font-bold text-lg mb-2">
                  Modal Title
                </h5>
                <p className="text-gray-600 text-sm mb-4">
                  Background com blur + card com elevation
                </p>
                <div className="flex gap-2">
                  <button className="bg-[#ED1A57] text-white px-4 py-2 rounded-lg text-sm font-semibold">
                    Confirmar
                  </button>
                  <button className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold">
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="text-xs text-white/60 space-y-1">
            <p>• Background: $background-blur-md</p>
            <p>• Card: $elevation-sm</p>
          </div>
        </div>

        {/* Floating card */}
        <div className="space-y-3">
          <p className="text-white/40 text-xs uppercase tracking-widest">
            Card Flutuante
          </p>
          <div className="relative h-[280px] rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-6">
            <div
              className="bg-white rounded-xl p-6 max-w-sm w-full"
              style={{ boxShadow: elevationTokens[0].cssValue }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#ED1A57]/10 flex items-center justify-center">
                  <Eye className="text-[#ED1A57]" size={24} />
                </div>
                <div>
                  <h5 className="text-gray-900 font-bold">Feature Card</h5>
                  <p className="text-gray-500 text-xs">Com elevation</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-3">
                Card destacado do background com sombra suave.
              </p>
              <div className="flex gap-2">
                <div className="h-2 flex-1 bg-[#ED1A57]/20 rounded" />
                <div className="h-2 flex-1 bg-[#ED1A57]/40 rounded" />
                <div className="h-2 flex-1 bg-[#ED1A57] rounded" />
              </div>
            </div>
          </div>
          <div className="text-xs text-white/60">
            <p>• Card: $elevation-sm</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

export function EffectsSystem() {
  return (
    <div className="space-y-16">
      <div>
        <h2 className="text-white text-2xl font-bold mb-2">
          Sistema de Efeitos Visuais
        </h2>
        <p className="text-white/60 text-sm">
          Background blur e elevation para profundidade e hierarquia visual
        </p>
      </div>

      <BackgroundBlurSection />

      <ElevationSection />

      <CombinedExamples />

      {/* Guidelines */}
      <div className="bg-[#1a1a1b] rounded-xl p-8 border border-white/10">
        <h3 className="text-white text-lg font-semibold mb-6">
          Diretrizes de Uso
        </h3>

        <div className="space-y-6">
          <div>
            <h4 className="text-white/80 font-semibold mb-3">
              🌫️ Background Blur
            </h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>
                • <strong className="text-white">backdrop-blur-sm (4px)</strong> —
                Blur leve para overlays que mantêm contexto visível
              </p>
              <p>
                • <strong className="text-white">backdrop-blur-md (8px)</strong> —
                Blur médio para modais e sidebars glassmorphism
              </p>
              <p>
                • ✅ Combine sempre com{" "}
                <strong className="text-white">background semi-transparente</strong>{" "}
                (ex: rgba(5,5,5,0.7))
              </p>
              <p>
                • ⚠️ Performance — blur é intensivo, use com moderação em mobile
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-white/80 font-semibold mb-3">📦 Elevation</h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>
                • <strong className="text-white">elevation-sm</strong> — Sombra
                suave para cards, botões e dropdowns
              </p>
              <p>
                • ✅ Use para{" "}
                <strong className="text-white">destacar elementos</strong> do
                background
              </p>
              <p>
                • ✅ Ideal para{" "}
                <strong className="text-white">
                  hierarquia visual
                </strong>{" "}
                — elementos com sombra parecem "mais próximos"
              </p>
              <p>
                • ❌ Evite em fundos escuros — a sombra preta não fica visível
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-white/80 font-semibold mb-3">
              💡 Boas Práticas
            </h4>
            <div className="space-y-2 text-sm text-white/60">
              <p>
                • ✅ <strong className="text-white">Combine blur + elevation</strong>{" "}
                para modais sobre blur background
              </p>
              <p>
                • ✅{" "}
                <strong className="text-white">
                  Use blur em overlays temporários
                </strong>{" "}
                (modals, sidebars, tooltips)
              </p>
              <p>
                • ✅{" "}
                <strong className="text-white">
                  Use elevation em elementos permanentes
                </strong>{" "}
                (cards, botões, navegação)
              </p>
              <p>
                • ❌{" "}
                <strong className="text-white">Não abuse de blur</strong> — pode
                afetar performance e legibilidade
              </p>
              <p>
                • ❌{" "}
                <strong className="text-white">Não empilhe múltiplas sombras</strong>{" "}
                — mantenha simplicidade
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-white/80 font-semibold mb-3">📋 Exemplo de Código</h4>
            <div className="bg-black/30 rounded-lg p-4 font-mono text-xs text-white/80 space-y-2">
              <p className="text-white/40">// Background Blur</p>
              <p className="text-blue-400">{"<div"}</p>
              <p className="ml-4">
                className="backdrop-blur-[8px] bg-[rgba(5,5,5,0.7)]"
              </p>
              <p className="text-blue-400">{">"}</p>
              <p className="ml-4">Conteúdo com blur</p>
              <p className="text-blue-400">{"</div>"}</p>

              <p className="text-white/40 mt-4">// Elevation</p>
              <p className="text-blue-400">{"<div"}</p>
              <p className="ml-4">
                className="shadow-[0_0_8px_2px_rgba(5,5,5,0.1)]"
              </p>
              <p className="text-blue-400">{">"}</p>
              <p className="ml-4">Card com sombra</p>
              <p className="text-blue-400">{"</div>"}</p>

              <p className="text-white/40 mt-4">// Combinados</p>
              <p className="text-blue-400">{"<div"}</p>
              <p className="ml-4">
                className="backdrop-blur-[8px] bg-[rgba(5,5,5,0.7)]"
              </p>
              <p className="text-blue-400">{">"}</p>
              <p className="ml-4 text-blue-400">{"<div"}</p>
              <p className="ml-8">
                className="bg-white shadow-[0_0_8px_2px_rgba(5,5,5,0.1)]"
              </p>
              <p className="ml-4 text-blue-400">{">"}</p>
              <p className="ml-8">Modal content</p>
              <p className="ml-4 text-blue-400">{"</div>"}</p>
              <p className="text-blue-400">{"</div>"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
