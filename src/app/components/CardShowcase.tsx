import { useState } from "react";
import { Card, CardVariant, CardSize } from "./Card";
import { Check, Heart, ShoppingCart, Star, User, Calendar, TrendingUp } from "lucide-react";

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

export function CardShowcase() {
  const [interactiveVariant, setInteractiveVariant] = useState<CardVariant>("default");
  const [interactiveSize, setInteractiveSize] = useState<CardSize>("md");

  return (
    <div className="space-y-16">

      {/* ── Design System Info ── */}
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
          Card Component
        </h1>
        <p 
          className="text-white/60 max-w-3xl"
          style={{
            fontFamily: "Nunito Sans",
            fontSize: "14px",
            lineHeight: "20px",
            fontWeight: 400,
          }}
        >
          Componente versátil de Card construído rigorosamente com os tokens do Design System. 
          Utiliza <strong>Spacing</strong> ($space-*), <strong>Typography</strong> (Syne + Nunito Sans), 
          <strong>Colors</strong> (#ED1A57, #1e1e1f, #ecebf0), <strong>Effects</strong> (elevation), 
          e <strong>Border</strong> (rounded-[14px]) para garantir consistência visual em toda a aplicação.
        </p>
        
        {/* Design Tokens Reference */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { token: "Spacing", value: "kz-300 (12px), kz-400 (16px), kz-600 (24px)" },
            { token: "Typography", value: "Syne (titles) + Nunito Sans (body)" },
            { token: "Colors", value: "kz-club-500, kz-neutral-900, kz-neutral-100, kz-neutral-700" },
            { token: "Effects", value: "Elevation 100, 300" },
            { token: "Border", value: "rounded-kz-200 (8px), border-kz-25, border-kz-50" },
            { token: "Transparency", value: "rgba(5,5,5,0.1)" },
          ].map(({ token, value }) => (
            <div key={token} className="bg-[#111112] rounded-lg px-3 py-2 border border-white/5">
              <div className="text-[#ED1A57] text-[10px] font-bold uppercase tracking-wider mb-1">{token}</div>
              <div className="text-white/40 text-xs" style={{ fontFamily: "Nunito Sans" }}>{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Interactive Preview ── */}
      <section>
        <SectionTitle title="Preview Interativo" badge="Live" />
        
        <div className="bg-[#ecebf0] rounded-2xl p-8 mb-6 flex items-center justify-center min-h-[400px]">
          <div className="w-full max-w-sm">
            <Card
              variant={interactiveVariant}
              size={interactiveSize}
              title="Produto Premium"
              subtitle="Explore as melhores funcionalidades com design refinado e performance otimizada."
              badge="Novo"
              image="https://images.unsplash.com/photo-1621743018966-29194999d736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3MjEyNzk5OHww&ixlib=rb-4.1.0&q=80&w=1080"
              footer={
                <div className="flex items-center justify-between">
                  <span 
                    className="text-[#1e1e1f]"
                    style={{
                      fontFamily: "Syne",
                      fontSize: "24px",
                      fontWeight: 600,
                    }}
                  >
                    R$ 299,00
                  </span>
                  <button 
                    className="bg-[#ED1A57] text-white px-4 py-2 rounded-[8px] flex items-center gap-2 hover:bg-[#d01549] transition-colors"
                    style={{
                      fontFamily: "Nunito Sans",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    <ShoppingCart size={16} />
                    Comprar
                  </button>
                </div>
              }
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-6 items-center">
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-xs uppercase tracking-widest">Variante:</span>
            {(["default", "outlined", "elevated", "primary"] as CardVariant[]).map((v) => (
              <button
                key={v}
                onClick={() => setInteractiveVariant(v)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors capitalize ${
                  interactiveVariant === v
                    ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                    : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-xs uppercase tracking-widest">Tamanho:</span>
            {(["sm", "md", "lg"] as CardSize[]).map((s) => (
              <button
                key={s}
                onClick={() => setInteractiveSize(s)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors uppercase ${
                  interactiveSize === s
                    ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                    : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 1. Variantes ── */}
      <section>
        <SectionTitle title="1. Variantes de Estilo" badge="Variants" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Default */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Default
              </p>
              <Card
                variant="default"
                title="Default Card"
                subtitle="Borda sutil, fundo branco, sem sombra."
              >
                <div className="flex gap-2 mt-2">
                  <Heart size={16} className="text-[#505052]" />
                  <Star size={16} className="text-[#505052]" />
                </div>
              </Card>
            </div>

            {/* Outlined */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Outlined
              </p>
              <Card
                variant="outlined"
                title="Outlined Card"
                subtitle="Borda de 2px, sem sombra, destaque visual."
              >
                <div className="flex gap-2 mt-2">
                  <Heart size={16} className="text-[#505052]" />
                  <Star size={16} className="text-[#505052]" />
                </div>
              </Card>
            </div>

            {/* Elevated */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Elevated
              </p>
              <Card
                variant="elevated"
                title="Elevated Card"
                subtitle="Elevation 100, flutuando sobre o fundo."
              >
                <div className="flex gap-2 mt-2">
                  <Heart size={16} className="text-[#505052]" />
                  <Star size={16} className="text-[#505052]" />
                </div>
              </Card>
            </div>

            {/* Primary */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Primary
              </p>
              <Card
                variant="primary"
                title="Primary Card"
                subtitle="Cor primária #ED1A57, destaque máximo."
              >
                <div className="flex gap-2 mt-2">
                  <Heart size={16} className="text-white" />
                  <Star size={16} className="text-white" />
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Detalhes técnicos */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { variant: "Default", specs: "bg #ffffff, border 1px rgba(5,5,5,0.1), sem shadow" },
            { variant: "Outlined", specs: "bg #ffffff, border 2px #ecebf0, sem shadow" },
            { variant: "Elevated", specs: "bg #ffffff, shadow elevation-100 (0 0 8px 2px rgba 5,5,5,0.1)" },
            { variant: "Primary", specs: "bg #ED1A57, shadow elevation-300 custom (0 2px 16px 4px rgba 237,26,87,0.2)" },
          ].map(({ variant, specs }) => (
            <div key={variant} className="bg-[#1a1a1b] rounded-lg px-4 py-3 border border-white/5">
              <div className="text-[#ED1A57] text-xs font-bold mb-1" style={{ fontFamily: "Nunito Sans" }}>{variant}</div>
              <div className="text-white/40 text-xs" style={{ fontFamily: "Nunito Sans" }}>{specs}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 2. Tamanhos (Spacing Tokens) ── */}
      <section>
        <SectionTitle title="2. Tamanhos — Spacing Tokens" badge="Spacing" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Small */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Small (SM)
              </p>
              <Card
                size="sm"
                variant="elevated"
                title="Card Pequeno"
                subtitle="Padding 12px ($space-300), gap 8px ($space-200)"
                badge="SM"
              />
            </div>

            {/* Medium */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Medium (MD)
              </p>
              <Card
                size="md"
                variant="elevated"
                title="Card Médio"
                subtitle="Padding 16px ($space-400), gap 12px ($space-300)"
                badge="MD"
              />
            </div>

            {/* Large */}
            <div>
              <p className="text-[#505052] text-xs mb-3 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
                Large (LG)
              </p>
              <Card
                size="lg"
                variant="elevated"
                title="Card Grande"
                subtitle="Padding 24px ($space-600), gap 16px ($space-400)"
                badge="LG"
              />
            </div>
          </div>
        </div>

        {/* Spacing Reference */}
        <div className="mt-4 flex flex-col gap-2">
          {[
            "Small — padding: $space-300 (12px), gap: $space-200 (8px)",
            "Medium — padding: $space-400 (16px), gap: $space-300 (12px) [PADRÃO]",
            "Large — padding: $space-600 (24px), gap: $space-400 (16px)",
          ].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <Check size={12} className="text-[#ED1A57] shrink-0" />
              <span className="text-white/40 text-xs" style={{ fontFamily: "Nunito Sans" }}>{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Com Imagem ── */}
      <section>
        <SectionTitle title="3. Cards com Imagem" badge="Feature" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card
              variant="elevated"
              image="https://images.unsplash.com/photo-1599070638980-a609b4ec10fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjdXAlMjBtaW5pbWFsfGVufDF8fHx8MTc3MjE1ODIxNHww&ixlib=rb-4.1.0&q=80&w=1080"
              title="Café Premium"
              subtitle="Grãos selecionados de origem única, torrado artesanalmente."
              badge="Novo"
              footer={
                <div className="flex items-center justify-between">
                  <span className="text-[#1e1e1f] font-semibold" style={{ fontFamily: "Nunito Sans", fontSize: "16px" }}>
                    R$ 45,00
                  </span>
                  <button className="text-[#ED1A57] hover:underline" style={{ fontFamily: "Nunito Sans", fontSize: "14px", fontWeight: 600 }}>
                    Ver mais
                  </button>
                </div>
              }
            />

            <Card
              variant="elevated"
              image="https://images.unsplash.com/photo-1676173646307-d050e097d181?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzIyMTg0MTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
              title="Smartphone Pro"
              subtitle="Tecnologia de ponta com design minimalista e câmera profissional."
              badge="Destaque"
              footer={
                <div className="flex items-center justify-between">
                  <span className="text-[#1e1e1f] font-semibold" style={{ fontFamily: "Nunito Sans", fontSize: "16px" }}>
                    R$ 3.499,00
                  </span>
                  <button className="bg-[#ED1A57] text-white px-3 py-1.5 rounded-[8px] hover:bg-[#d01549] transition-colors" style={{ fontFamily: "Nunito Sans", fontSize: "12px", fontWeight: 600 }}>
                    Comprar
                  </button>
                </div>
              }
            />

            <Card
              variant="elevated"
              image="https://images.unsplash.com/photo-1572119244337-bcb4aae995af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzJTIwYXVkaW98ZW58MXx8fHwxNzcyMTI2OTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              title="Headphone Studio"
              subtitle="Áudio de alta fidelidade para produtores e audiophiles."
              badge="Pro"
              footer={
                <div className="flex items-center justify-between">
                  <span className="text-[#1e1e1f] font-semibold" style={{ fontFamily: "Nunito Sans", fontSize: "16px" }}>
                    R$ 899,00
                  </span>
                  <button className="text-[#ED1A57] hover:underline" style={{ fontFamily: "Nunito Sans", fontSize: "14px", fontWeight: 600 }}>
                    Saiba mais
                  </button>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* ── 4. Casos de Uso ── */}
      <section>
        <SectionTitle title="4. Casos de Uso" badge="Examples" />
        
        <div className="space-y-8">
          {/* Estatísticas */}
          <div>
            <p className="text-white/40 text-xs mb-4 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
              Dashboard — Estatísticas
            </p>
            <div className="bg-[#ecebf0] rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card variant="outlined" size="sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#505052] text-xs mb-1" style={{ fontFamily: "Nunito Sans" }}>Total de Vendas</p>
                      <p className="text-[#1e1e1f]" style={{ fontFamily: "Syne", fontSize: "24px", fontWeight: 600 }}>
                        R$ 48.392
                      </p>
                    </div>
                    <div className="p-2 bg-[#ED1A57]/10 rounded-[8px]">
                      <TrendingUp size={20} className="text-[#ED1A57]" />
                    </div>
                  </div>
                  <p className="text-[#50ae47] text-xs mt-2" style={{ fontFamily: "Nunito Sans", fontWeight: 600 }}>
                    ↑ 12.5% vs mês anterior
                  </p>
                </Card>

                <Card variant="outlined" size="sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#505052] text-xs mb-1" style={{ fontFamily: "Nunito Sans" }}>Novos Clientes</p>
                      <p className="text-[#1e1e1f]" style={{ fontFamily: "Syne", fontSize: "24px", fontWeight: 600 }}>
                        1.284
                      </p>
                    </div>
                    <div className="p-2 bg-[#ED1A57]/10 rounded-[8px]">
                      <User size={20} className="text-[#ED1A57]" />
                    </div>
                  </div>
                  <p className="text-[#50ae47] text-xs mt-2" style={{ fontFamily: "Nunito Sans", fontWeight: 600 }}>
                    ↑ 8.2% vs mês anterior
                  </p>
                </Card>

                <Card variant="outlined" size="sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#505052] text-xs mb-1" style={{ fontFamily: "Nunito Sans" }}>Eventos Criados</p>
                      <p className="text-[#1e1e1f]" style={{ fontFamily: "Syne", fontSize: "24px", fontWeight: 600 }}>
                        47
                      </p>
                    </div>
                    <div className="p-2 bg-[#ED1A57]/10 rounded-[8px]">
                      <Calendar size={20} className="text-[#ED1A57]" />
                    </div>
                  </div>
                  <p className="text-[#f59e0b] text-xs mt-2" style={{ fontFamily: "Nunito Sans", fontWeight: 600 }}>
                    → Estável
                  </p>
                </Card>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div>
            <p className="text-white/40 text-xs mb-4 uppercase tracking-widest" style={{ fontFamily: "Nunito Sans", fontWeight: 700 }}>
              Call-to-Action Destacado
            </p>
            <div className="bg-[#ecebf0] rounded-2xl p-8">
              <Card
                variant="primary"
                size="lg"
                title="Faça upgrade para Premium"
                subtitle="Desbloqueie recursos avançados, suporte prioritário e analytics em tempo real."
                badge="Oferta"
                footer={
                  <button 
                    className="w-full bg-white text-[#ED1A57] py-3 rounded-[8px] font-semibold hover:bg-white/90 transition-colors"
                    style={{ fontFamily: "Nunito Sans", fontSize: "14px" }}
                  >
                    Começar agora — apenas R$ 99/mês
                  </button>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Interatividade ── */}
      <section>
        <SectionTitle title="5. Card Clicável" badge="Interactive" />
        <div className="bg-[#ecebf0] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Projeto Alpha", desc: "Desenvolvimento de plataforma web", badge: "Ativo" },
              { title: "Projeto Beta", desc: "Aplicativo mobile iOS e Android", badge: "Em breve" },
              { title: "Projeto Gamma", desc: "Dashboard de analytics", badge: "Concluído" },
            ].map((project) => (
              <Card
                key={project.title}
                variant="elevated"
                title={project.title}
                subtitle={project.desc}
                badge={project.badge}
                onClick={() => alert(`Você clicou em: ${project.title}`)}
                className="hover:scale-105"
              >
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-[#ecebf0] border-2 border-white flex items-center justify-center">
                        <User size={12} className="text-[#505052]" />
                      </div>
                    ))}
                  </div>
                  <span className="text-[#505052] text-xs ml-1" style={{ fontFamily: "Nunito Sans" }}>+5</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Check size={12} className="text-[#ED1A57] shrink-0" />
          <span className="text-white/40 text-xs" style={{ fontFamily: "Nunito Sans" }}>
            Prop <code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">onClick</code> ativa hover scale e cursor pointer
          </span>
        </div>
      </section>

      {/* ── 6. Anatomia ── */}
      <section>
        <SectionTitle title="6. Anatomia do Componente" badge="Docs" />
        <div className="grid grid-cols-1 gap-3 text-xs">
          {[
            { part: "Container", desc: "rounded-[14px], padding baseado em size prop, flex column, gap baseado em size" },
            { part: "Image (opcional)", desc: "aspect-video, full-width, object-cover, bg-fallback #ecebf0" },
            { part: "Header", desc: "flex justify-between, gap $space-200 (8px)" },
            { part: "Title", desc: "Syne, 16px/18px/24px (sm/md/lg), weight 600, tracking -0.01em, color #1e1e1f ou white (primary)" },
            { part: "Badge (opcional)", desc: "Nunito Sans Bold, 10px, uppercase, tracking 0.05em, px 8px py 4px, rounded-full, bg #ED1A57 ou white/20" },
            { part: "Subtitle (opcional)", desc: "Nunito Sans Regular, 12px/14px (sm/md+), color #505052 ou white/80 (primary)" },
            { part: "Children", desc: "Conteúdo customizado, herda cor baseado na variante" },
            { part: "Footer (opcional)", desc: "border-top rgba(5,5,5,0.1) ou white/20, padding-top $space-300 (12px)" },
            { part: "Spacing SM", desc: "padding: 12px ($space-300), gap: 8px ($space-200)" },
            { part: "Spacing MD", desc: "padding: 16px ($space-400), gap: 12px ($space-300) [PADRÃO]" },
            { part: "Spacing LG", desc: "padding: 24px ($space-600), gap: 16px ($space-400)" },
            { part: "Variant Default", desc: "bg #ffffff, border 1px rgba(5,5,5,0.1), sem shadow" },
            { part: "Variant Outlined", desc: "bg #ffffff, border 2px #ecebf0, sem shadow" },
            { part: "Variant Elevated", desc: "bg #ffffff, shadow: 0 0 8px 2px rgba(5,5,5,0.1)" },
            { part: "Variant Primary", desc: "bg #ED1A57, shadow: 0 2px 16px 4px rgba(237,26,87,0.2), texto white" },
            { part: "onClick (opcional)", desc: "Adiciona cursor-pointer + hover:scale-[1.02] transition" },
          ].map(({ part, desc }) => (
            <div key={part} className="flex gap-4 bg-[#1a1a1b] rounded-xl px-4 py-3 border border-white/5">
              <span className="text-[#ED1A57] font-semibold shrink-0 w-40" style={{ fontFamily: "Nunito Sans" }}>{part}</span>
              <span className="text-white/40" style={{ fontFamily: "Nunito Sans" }}>{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. Props API ── */}
      <section>
        <SectionTitle title="7. Props API" badge="Reference" />
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "Nunito Sans" }}>Prop</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "Nunito Sans" }}>Tipo</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "Nunito Sans" }}>Padrão</th>
                <th className="pb-3 text-[#ED1A57] text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "Nunito Sans" }}>Descrição</th>
              </tr>
            </thead>
            <tbody className="text-white/60 text-xs" style={{ fontFamily: "Nunito Sans" }}>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">variant</code></td>
                <td className="py-3">"default" | "outlined" | "elevated" | "primary"</td>
                <td className="py-3">"default"</td>
                <td className="py-3">Estilo visual do card</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">size</code></td>
                <td className="py-3">"sm" | "md" | "lg"</td>
                <td className="py-3">"md"</td>
                <td className="py-3">Tamanho (spacing interno)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">title</code></td>
                <td className="py-3">string</td>
                <td className="py-3">-</td>
                <td className="py-3">Título principal (Syne)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">subtitle</code></td>
                <td className="py-3">string</td>
                <td className="py-3">-</td>
                <td className="py-3">Texto secundário (Nunito Sans)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">badge</code></td>
                <td className="py-3">string</td>
                <td className="py-3">-</td>
                <td className="py-3">Badge no canto superior direito</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">image</code></td>
                <td className="py-3">string (URL)</td>
                <td className="py-3">-</td>
                <td className="py-3">Imagem no topo (aspect-video)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">footer</code></td>
                <td className="py-3">ReactNode</td>
                <td className="py-3">-</td>
                <td className="py-3">Conteúdo customizado no rodapé</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">children</code></td>
                <td className="py-3">ReactNode</td>
                <td className="py-3">-</td>
                <td className="py-3">Conteúdo customizado no corpo</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">onClick</code></td>
                <td className="py-3">() =&gt; void</td>
                <td className="py-3">-</td>
                <td className="py-3">Handler de clique (ativa hover effect)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-3"><code className="text-[#ED1A57] bg-[#ED1A57]/10 px-1 rounded">className</code></td>
                <td className="py-3">string</td>
                <td className="py-3">""</td>
                <td className="py-3">Classes CSS adicionais</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-16" />
    </div>
  );
}