import { useState } from "react";
import { BorderTokenSystem } from "./components/BorderTokens";
import { BreakpointSystem } from "./components/Breakpoints";
import { ThemeColorSystem } from "./components/ThemeColors";
import { PrimitiveColorSystem } from "./components/PrimitiveColors";
import { SpacingSystem } from "./components/Spacing";
import { TypographySystem } from "./components/Typography";
import { EffectsSystem } from "./components/Effects";
import { Card } from "./components/Card";
import { CardShowcase } from "./components/CardShowcase";
import { ButtonShowcase } from "./components/ButtonShowcase";
import { Check, Heart, ShoppingCart, Star } from "lucide-react";

// ─── Tab config ──────────────────────────────────────────────────────────────
const TABS = [
  { id: "button",           label: "Button" },
  { id: "card",             label: "Card" },
  { id: "border",           label: "Border" },
  { id: "breakpoints",      label: "Breakpoints" },
  { id: "primitive-colors", label: "Primitive Colors" },
  { id: "colors",           label: "Colors" },
  { id: "spacing",          label: "Spacing" },
  { id: "typography",       label: "Typography" },
  { id: "effects",          label: "Effects" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("button");

  return (
    <div className="min-h-screen bg-[#111112] text-white">

      {/* ── Top Navigation Bar ── */}
      <div className="sticky top-0 z-40 bg-[#1a1a1b] border-b border-white/8 px-6 py-3 flex items-center gap-4 flex-wrap">
        <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">
          Foundations — Design System
        </span>
        <div className="h-4 w-px bg-white/10" />

        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
              activeTab === tab.id
                ? "border-[#ED1A57]/50 bg-[#ED1A57]/10 text-[#ED1A57]"
                : "border-white/10 text-white/50 hover:text-white hover:border-white/20"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {activeTab === "button"           && <ButtonShowcase />}
        {activeTab === "card"             && <CardShowcase />}
        {activeTab === "border"           && <BorderTokenSystem />}
        {activeTab === "breakpoints"      && <BreakpointSystem />}
        {activeTab === "primitive-colors" && <PrimitiveColorSystem />}
        {activeTab === "colors"           && <ThemeColorSystem />}
        {activeTab === "spacing"          && <SpacingSystem />}
        {activeTab === "typography"       && <TypographySystem />}
        {activeTab === "effects"          && <EffectsSystem />}
      </div>
    </div>
  );
}