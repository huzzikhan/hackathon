import type { ComponentType } from "react";

type SidebarItem = {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number }>;
};

type SidebarProps = {
  items: SidebarItem[];
  activePage: string;
  onSelect: (page: string) => void;
};

export function Sidebar({ items, activePage, onSelect }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">B</div>
        <span>Buggy BI</span>
      </div>
      <nav>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={activePage === item.label ? "nav-item active" : "nav-item"}
              onClick={() => onSelect(item.id)}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
