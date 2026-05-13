import { useState } from "react";
import { Check, Copy } from "lucide-react";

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

function ColorSwatch({ 
  token, 
  hex, 
  onClick 
}: { 
  token: string; 
  hex: string; 
  onClick?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div 
      className="group cursor-pointer"
      onClick={onClick || handleCopy}
    >
      <div 
        className="w-full aspect-square rounded-lg mb-2 relative overflow-hidden border border-white/10 transition-transform group-hover:scale-105"
        style={{ backgroundColor: hex }}
      >
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          {copied ? (
            <Check size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          ) : (
            <Copy size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
      </div>
      <div className="text-white/80 text-xs font-semibold mb-0.5" style={{ fontFamily: "Nunito Sans" }}>
        {token}
      </div>
      <div className="text-white/40 text-xs font-mono uppercase">
        {hex}
      </div>
    </div>
  );
}

export function ThemeColorSystem() {
  const clubColors = [
    { token: "kz-club-50", hex: "#fef0f4" },
    { token: "kz-club-100", hex: "#fec8d8" },
    { token: "kz-club-200", hex: "#fda1bb" },
    { token: "kz-club-300", hex: "#fb749b" },
    { token: "kz-club-400", hex: "#fa4277" },
    { token: "kz-club-500", hex: "#ed1a57" },
    { token: "kz-club-600", hex: "#c70f43" },
    { token: "kz-club-700", hex: "#980b38" },
    { token: "kz-club-800", hex: "#680826" },
    { token: "kz-club-900", hex: "#47051a" },
    { token: "kz-club-950", hex: "#2f0411" },
  ];

  const neutralColors = [
    { token: "kz-neutral-50", hex: "#FAF9FC" },
    { token: "kz-neutral-100", hex: "#ECEBF0" },
    { token: "kz-neutral-200", hex: "#E2E1E5" },
    { token: "kz-neutral-300", hex: "#C9C8CC" },
    { token: "kz-neutral-400", hex: "#B0AFB2" },
    { token: "kz-neutral-500", hex: "#929194" },
    { token: "kz-neutral-600", hex: "#6C6B6E" },
    { token: "kz-neutral-700", hex: "#505052" },
    { token: "kz-neutral-800", hex: "#373738" },
    { token: "kz-neutral-900", hex: "#1E1E1F" },
    { token: "kz-neutral-950", hex: "#0D0C0D" },
  ];

  const redColors = [
    { token: "kz-red-50", hex: "#fef1f1" },
    { token: "kz-red-100", hex: "#fde2e2" },
    { token: "kz-red-200", hex: "#fccaca" },
    { token: "kz-red-300", hex: "#faa3a3" },
    { token: "kz-red-400", hex: "#f77d7d" },
    { token: "kz-red-500", hex: "#ea5757" },
    { token: "kz-red-600", hex: "#cf3030" },
    { token: "kz-red-700", hex: "#a31f1f" },
    { token: "kz-red-800", hex: "#781717" },
    { token: "kz-red-900", hex: "#4d0f0f" },
    { token: "kz-red-950", hex: "#220707" },
  ];

  const amberColors = [
    { token: "kz-amber-50", hex: "#fffbeb" },
    { token: "kz-amber-100", hex: "#fef3c7" },
    { token: "kz-amber-200", hex: "#fde68a" },
    { token: "kz-amber-300", hex: "#fcd34d" },
    { token: "kz-amber-400", hex: "#fbbf24" },
    { token: "kz-amber-500", hex: "#f59e0b" },
    { token: "kz-amber-600", hex: "#d97706" },
    { token: "kz-amber-700", hex: "#b45309" },
    { token: "kz-amber-800", hex: "#92400e" },
    { token: "kz-amber-900", hex: "#78350f" },
    { token: "kz-amber-950", hex: "#451a03" },
  ];

  const greenColors = [
    { token: "kz-green-50", hex: "#f4fbf4" },
    { token: "kz-green-100", hex: "#e6f6e5" },
    { token: "kz-green-200", hex: "#d1eece" },
    { token: "kz-green-300", hex: "#b0e2ac" },
    { token: "kz-green-400", hex: "#8dd586" },
    { token: "kz-green-500", hex: "#69c760" },
    { token: "kz-green-600", hex: "#50ae47" },
    { token: "kz-green-700", hex: "#33922a" },
    { token: "kz-green-800", hex: "#2b6a25" },
    { token: "kz-green-900", hex: "#1c4418" },
    { token: "kz-green-950", hex: "#0c1e0b" },
  ];

  const blueColors = [
    { token: "kz-blue-50", hex: "#f2f6fd" },
    { token: "kz-blue-100", hex: "#e0e9fa" },
    { token: "kz-blue-200", hex: "#c6d6f6" },
    { token: "kz-blue-300", hex: "#a3bdf0" },
    { token: "kz-blue-400", hex: "#80a3ea" },
    { token: "kz-blue-500", hex: "#4b7cdd" },
    { token: "kz-blue-600", hex: "#2c60c9" },
    { token: "kz-blue-700", hex: "#1f4ba3" },
    { token: "kz-blue-800", hex: "#173778" },
    { token: "kz-blue-900", hex: "#0f234d" },
    { token: "kz-blue-950", hex: "#071022" },
  ];

  const purpleColors = [
    { token: "kz-purple-50", hex: "#faf5ff" },
    { token: "kz-purple-100", hex: "#f3e8ff" },
    { token: "kz-purple-200", hex: "#e9d5ff" },
    { token: "kz-purple-300", hex: "#d8b4fe" },
    { token: "kz-purple-400", hex: "#c084fc" },
    { token: "kz-purple-500", hex: "#a855f7" },
    { token: "kz-purple-600", hex: "#9333ea" },
    { token: "kz-purple-700", hex: "#7e22ce" },
    { token: "kz-purple-800", hex: "#6b21a8" },
    { token: "kz-purple-900", hex: "#581c87" },
    { token: "kz-purple-950", hex: "#3b0764" },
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
          Color System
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
          Sistema de cores Kaizen organizado em paletas semânticas. Inclui cores primárias (Club), neutras, 
          e paletas funcionais (Red, Amber, Green, Blue, Purple). Cada paleta possui 11 tons (50-950).
        </p>
      </section>

      {/* Club (Primary) */}
      <section>
        <SectionTitle title="Club — Cor Primária" badge="kz-club-*" />
        <div className="bg-[#1a1a1b] rounded-2xl p-8 border border-white/8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {clubColors.map((color) => (
              <ColorSwatch key={color.token} {...color} />
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <Check size={14} className="text-[#ED1A57]" />
              <span style={{ fontFamily: "Nunito Sans" }}>
                <strong className="text-[#ED1A57]">kz-club-500 (#ed1a57)</strong> é a cor primária padrão — use para CTAs, links, elementos de destaque
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Neutral */}
      <section>
        <SectionTitle title="Neutral — Escala de Cinzas" badge="kz-neutral-*" />
        <div className="bg-[#1a1a1b] rounded-2xl p-8 border border-white/8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {neutralColors.map((color) => (
              <ColorSwatch key={color.token} {...color} />
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-xs text-white/60">
              <Check size={14} className="text-[#ED1A57]" />
              <span style={{ fontFamily: "Nunito Sans" }}>
                <strong>kz-neutral-900 (#1E1E1F)</strong> — texto principal em fundos claros
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <Check size={14} className="text-[#ED1A57]" />
              <span style={{ fontFamily: "Nunito Sans" }}>
                <strong>kz-neutral-700 (#505052)</strong> — texto secundário
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <Check size={14} className="text-[#ED1A57]" />
              <span style={{ fontFamily: "Nunito Sans" }}>
                <strong>kz-neutral-100 (#ECEBF0)</strong> — fundos claros, backgrounds
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Colors Grid */}
      <section>
        <SectionTitle title="Cores Semânticas" badge="Functional" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Red */}
          <div className="bg-[#1a1a1b] rounded-2xl p-6 border border-white/8">
            <div className="text-white font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Syne" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#ea5757" }} />
              Red — Error / Danger
            </div>
            <div className="grid grid-cols-3 gap-2">
              {redColors.filter((_, i) => [2, 4, 5, 6, 8].includes(i)).map((color) => (
                <ColorSwatch key={color.token} {...color} />
              ))}
            </div>
          </div>

          {/* Amber */}
          <div className="bg-[#1a1a1b] rounded-2xl p-6 border border-white/8">
            <div className="text-white font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Syne" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
              Amber — Warning / Caution
            </div>
            <div className="grid grid-cols-3 gap-2">
              {amberColors.filter((_, i) => [2, 4, 5, 6, 8].includes(i)).map((color) => (
                <ColorSwatch key={color.token} {...color} />
              ))}
            </div>
          </div>

          {/* Green */}
          <div className="bg-[#1a1a1b] rounded-2xl p-6 border border-white/8">
            <div className="text-white font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Syne" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#69c760" }} />
              Green — Success / Positive
            </div>
            <div className="grid grid-cols-3 gap-2">
              {greenColors.filter((_, i) => [2, 4, 5, 6, 8].includes(i)).map((color) => (
                <ColorSwatch key={color.token} {...color} />
              ))}
            </div>
          </div>

          {/* Blue */}
          <div className="bg-[#1a1a1b] rounded-2xl p-6 border border-white/8">
            <div className="text-white font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: "Syne" }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#4b7cdd" }} />
              Blue — Info / Neutral
            </div>
            <div className="grid grid-cols-3 gap-2">
              {blueColors.filter((_, i) => [2, 4, 5, 6, 8].includes(i)).map((color) => (
                <ColorSwatch key={color.token} {...color} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Purple */}
      <section>
        <SectionTitle title="Purple — Acento / Premium" badge="kz-purple-*" />
        <div className="bg-[#1a1a1b] rounded-2xl p-8 border border-white/8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {purpleColors.map((color) => (
              <ColorSwatch key={color.token} {...color} />
            ))}
          </div>
        </div>
      </section>

      {/* Usage Examples */}
      <section>
        <SectionTitle title="Exemplos de Uso" badge="Examples" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Success Alert */}
            <div 
              className="rounded-lg p-4 flex items-start gap-3"
              style={{ backgroundColor: "#e6f6e5", border: "1px solid #69c760" }}
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#69c760" }}>
                <Check size={14} className="text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm mb-1" style={{ fontFamily: "Nunito Sans", color: "#33922a" }}>
                  Sucesso!
                </div>
                <div className="text-xs" style={{ fontFamily: "Nunito Sans", color: "#2b6a25" }}>
                  Operação concluída com êxito usando kz-green-*
                </div>
              </div>
            </div>

            {/* Error Alert */}
            <div 
              className="rounded-lg p-4 flex items-start gap-3"
              style={{ backgroundColor: "#fde2e2", border: "1px solid #ea5757" }}
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#ea5757" }}>
                <span className="text-white font-bold text-xs">!</span>
              </div>
              <div>
                <div className="font-semibold text-sm mb-1" style={{ fontFamily: "Nunito Sans", color: "#a31f1f" }}>
                  Erro detectado
                </div>
                <div className="text-xs" style={{ fontFamily: "Nunito Sans", color: "#781717" }}>
                  Algo deu errado usando kz-red-*
                </div>
              </div>
            </div>

            {/* Warning Alert */}
            <div 
              className="rounded-lg p-4 flex items-start gap-3"
              style={{ backgroundColor: "#fef3c7", border: "1px solid #f59e0b" }}
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#f59e0b" }}>
                <span className="text-white font-bold text-xs">!</span>
              </div>
              <div>
                <div className="font-semibold text-sm mb-1" style={{ fontFamily: "Nunito Sans", color: "#b45309" }}>
                  Atenção
                </div>
                <div className="text-xs" style={{ fontFamily: "Nunito Sans", color: "#92400e" }}>
                  Aviso importante usando kz-amber-*
                </div>
              </div>
            </div>

            {/* Info Alert */}
            <div 
              className="rounded-lg p-4 flex items-start gap-3"
              style={{ backgroundColor: "#e0e9fa", border: "1px solid #4b7cdd" }}
            >
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#4b7cdd" }}>
                <span className="text-white font-bold text-xs">i</span>
              </div>
              <div>
                <div className="font-semibold text-sm mb-1" style={{ fontFamily: "Nunito Sans", color: "#1f4ba3" }}>
                  Informação
                </div>
                <div className="text-xs" style={{ fontFamily: "Nunito Sans", color: "#173778" }}>
                  Nota informativa usando kz-blue-*
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Color Reference */}
      <section>
        <SectionTitle title="Referência de Uso" badge="Guidelines" />
        <div className="space-y-3">
          {[
            { palette: "kz-club-*", primary: "kz-club-500", use: "Cor primária da marca — CTAs, links, elementos interativos principais" },
            { palette: "kz-neutral-*", primary: "kz-neutral-900", use: "Textos, backgrounds, bordas, elementos neutros" },
            { palette: "kz-red-*", primary: "kz-red-500", use: "Estados de erro, validação negativa, alertas críticos" },
            { palette: "kz-amber-*", primary: "kz-amber-500", use: "Avisos, warnings, ações que requerem atenção" },
            { palette: "kz-green-*", primary: "kz-green-500", use: "Sucesso, validação positiva, confirmações" },
            { palette: "kz-blue-*", primary: "kz-blue-500", use: "Informação neutra, links secundários, badges informativos" },
            { palette: "kz-purple-*", primary: "kz-purple-500", use: "Elementos premium, features especiais, destaques" },
          ].map(({ palette, primary, use }) => (
            <div key={palette} className="bg-[#1a1a1b] rounded-xl px-4 py-3 border border-white/5 flex items-start gap-4">
              <code className="text-[#ED1A57] bg-[#ED1A57]/10 px-2 py-1 rounded text-xs font-mono shrink-0">
                {palette}
              </code>
              <div className="flex-1">
                <div className="text-white text-xs font-semibold mb-1" style={{ fontFamily: "Nunito Sans" }}>
                  Principal: <code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">{primary}</code>
                </div>
                <div className="text-white/40 text-xs" style={{ fontFamily: "Nunito Sans" }}>
                  {use}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
