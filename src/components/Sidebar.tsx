import { useEffect, useState } from "react";
import { SquareChevronsRight } from 'lucide-react';

export type NavbarLinks = {
  id: number;
  label: string;
  url?: string;
};

type NavbarListProps = {
  items: NavbarLinks[];
  activeId: number;
  onSelect: (id: number) => void;
};

function NavbarList({ items, activeId, onSelect }: NavbarListProps) {
  return (
    <ul className="sidebar_list">
      {items.map((item) => {
        const isActive = item.id === activeId;

        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`sidebar_button ${
                isActive ? "sidebar_button_active" : ""
              }`}
            >
              {item.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

type SidebarProps = {
  items: NavbarLinks[];
  activeId: number;
  onSelect: (id: number) => void;
};

export default function Sidebar({ items, activeId, onSelect }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  function handleSelect(id: number) {
    onSelect(id);
    setIsMobileOpen(false);
  }

  return (
    <>
      <button
        type="button"
        className="sidebar_mobile_trigger"
        onClick={() => setIsMobileOpen((prev) => !prev)}
        aria-expanded={isMobileOpen}
        aria-controls="lab-sidebar"
        aria-label={isMobileOpen ? "Fechar menu de tópicos" : "Abrir menu de tópicos"}
      >
         <SquareChevronsRight style={{width: "20px", height: "20px"}} />
      </button>

      {isMobileOpen && (
        <div
          className="sidebar_backdrop"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="lab-sidebar"
        className={`sidebar ${isMobileOpen ? "sidebar_open" : ""}`}
        aria-label="Barra lateral"
      >
        <nav aria-label="Navegação principal">
          <NavbarList items={items} activeId={activeId} onSelect={handleSelect} />
        </nav>
      </aside>
    </>
  );
}