import { useState } from "react";
import {
  Home,
  Calendar,
  ShoppingCart,
  Tag,
  Users,
  Bell,
  FileText,
  UserCheck,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  X,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import svgPaths from "../../imports/svg-4n5eoetr83";
import imgAvatar from "figma:asset/cbfe1e6ca83381e5bffe6abe6acc317e8fc99ec8.png";

export type MenuItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
};

export const menuItems: MenuItem[] = [
  { id: "inicio", label: "Início", icon: <Home size={18} /> },
  { id: "eventos", label: "Eventos", icon: <Calendar size={18} /> },
  { id: "vendas", label: "Vendas", icon: <ShoppingCart size={18} /> },
  { id: "cupons", label: "Cupons", icon: <Tag size={18} /> },
  { id: "usuarios", label: "Usuários", icon: <Users size={18} /> },
  { id: "notificacoes", label: "Notificações", icon: <Bell size={18} />, badge: 3 },
  { id: "relatorios", label: "Relatórios", icon: <FileText size={18} /> },
  { id: "gestoras", label: "Gestoras", icon: <UserCheck size={18} /> },
];

// ── Logo ─────────────────────────────────────────────────────────────────────
function YberaLogo({ collapsed }: { collapsed?: boolean }) {
  return (
    <div className={`relative shrink-0 h-[14px] transition-all duration-300 ${collapsed ? "w-[14px]" : "w-[120px]"} overflow-hidden`}>
      <svg className="absolute left-0 top-0 h-full" style={{ width: 120 }} fill="none" preserveAspectRatio="none" viewBox="0 0 120 14">
        <g>
          <path d={svgPaths.p16eb570} fill="white" />
          <path clipRule="evenodd" d={svgPaths.p28ef2780} fill="white" fillRule="evenodd" />
          <path d={svgPaths.p12195100} fill="white" />
          <path d={svgPaths.p108ad500} fill="white" />
          <path d={svgPaths.p1b760af0} fill="white" />
          <path d={svgPaths.p918f400} fill="#ED1A57" />
          <path d={svgPaths.p2be83800} fill="#ED1A57" />
          <path d={svgPaths.p22681200} fill="#ED1A57" />
          <path d={svgPaths.p1bfdfa00} fill="#ED1A57" />
        </g>
      </svg>
    </div>
  );
}

// ── Tooltip (for collapsed mode) ──────────────────────────────────────────────
function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  return (
    <div
      className="relative flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 z-50 pointer-events-none">
          <div className="bg-[#2c2c2e] text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
            {label}
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#2c2c2e]" />
          </div>
        </div>
      )}
    </div>
  );
}

// ── User Options Popover ──────────────────────────────────────────────────────
function UserOptionsMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute bottom-full left-0 mb-2 w-full bg-[#2c2c2e] rounded-xl shadow-xl overflow-hidden border border-white/10 z-50">
      {[
        { icon: <User size={14} />, label: "Meu perfil" },
        { icon: <Settings size={14} />, label: "Configurações" },
        { icon: <LogOut size={14} />, label: "Sair", red: true },
      ].map(({ icon, label, red }) => (
        <button
          key={label}
          onClick={onClose}
          className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-white/10 ${red ? "text-[#ED1A57]" : "text-white"}`}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
}

// ── Sidebar Props ──────────────────────────────────────────────────────────────
export type SidebarProps = {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  activeItem?: string;
  onActiveChange?: (id: string) => void;
  showBadges?: boolean;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  variant?: "default" | "collapsed" | "mobile";
};

// ── Main Sidebar ──────────────────────────────────────────────────────────────
export function Sidebar({
  collapsed = false,
  onToggleCollapse,
  activeItem = "inicio",
  onActiveChange,
  showBadges = true,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const isMobileMode = mobileOpen !== undefined;

  const sidebarContent = (
    <div className="bg-[#1e1e1f] flex flex-col h-full relative" style={{ width: collapsed ? 56 : 230 }}>
      {/* Header */}
      <div className="h-[75px] shrink-0 sticky top-0 bg-[#1e1e1f] z-10 flex items-center justify-between px-4">
        <YberaLogo collapsed={collapsed} />
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="text-white/40 hover:text-white transition-colors ml-1 shrink-0"
            title={collapsed ? "Expandir" : "Recolher"}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}
        {isMobileMode && onMobileClose && (
          <button onClick={onMobileClose} className="text-white/60 hover:text-white transition-colors">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Divider */}
      <div className="mx-2 shrink-0">
        <div className="h-px bg-white/10" />
      </div>

      {/* Menu List */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 px-2 flex flex-col gap-1 mt-2">
        {menuItems.map((item) => {
          const isActive = activeItem === item.id;
          const isHovered = hoveredItem === item.id;

          const menuItem = (
            <button
              key={item.id}
              onClick={() => onActiveChange?.(item.id)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`w-full flex items-center gap-2 p-2 rounded-lg transition-all duration-150 relative group ${
                isActive
                  ? "bg-[#ED1A57]/15 text-[#ED1A57]"
                  : isHovered
                  ? "bg-white/8 text-white"
                  : "text-white/70 hover:text-white"
              }`}
              style={{ justifyContent: collapsed ? "center" : "flex-start" }}
            >
              {/* Active indicator bar */}
              {isActive && !collapsed && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#ED1A57] rounded-r-full" />
              )}

              {/* Icon */}
              <span className={`shrink-0 flex items-center justify-center size-5 ${isActive ? "text-[#ED1A57]" : ""}`}>
                {item.icon}
              </span>

              {/* Label */}
              {!collapsed && (
                <span className="flex-1 text-left text-sm leading-5 truncate">{item.label}</span>
              )}

              {/* Badge */}
              {showBadges && item.badge && item.badge > 0 && (
                <span
                  className={`shrink-0 min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-xs font-semibold bg-[#ED1A57] text-white px-1 ${
                    collapsed ? "absolute -top-0.5 -right-0.5" : ""
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );

          return collapsed ? (
            <Tooltip key={item.id} label={item.label}>
              {menuItem}
            </Tooltip>
          ) : (
            menuItem
          );
        })}
      </div>

      {/* Footer */}
      <div className="shrink-0 sticky bottom-0 bg-[#1e1e1f] border-t border-white/5 relative">
        {showUserMenu && !collapsed && (
          <UserOptionsMenu onClose={() => setShowUserMenu(false)} />
        )}
        <div className="flex items-center gap-3 p-3">
          {/* Avatar */}
          <div className="shrink-0 size-8 rounded-full overflow-hidden">
            <img alt="Admin" className="size-full object-cover" src={imgAvatar} />
          </div>

          {/* User info */}
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold leading-5 truncate">Admin</p>
                <p className="text-white/50 text-xs leading-[18px] truncate">Admin@email.com.br</p>
              </div>
              <button
                onClick={() => setShowUserMenu((v) => !v)}
                className="shrink-0 text-white/30 hover:text-white/70 transition-colors p-1 rounded-full hover:bg-white/10"
              >
                <MoreVertical size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return sidebarContent;
}
