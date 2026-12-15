import { useState, type ComponentType } from "react";

import Sidebar, { type NavbarLinks } from "./components/Sidebar";
import DerivedStateDemo from "./modules/state-and-renders/DerivedStateDemo";
import VisualDebugging from "./modules/visual-debugging/VisualDebugging"
import ListKeyDemo from "./modules/list-identity/ListKeyDemo";
import MotionAnimation from "./modules/motion-and-physics/MotionAnimation";
import DesignPsychology from "./modules/design-psychology/DesignPsychology";
import AICraftAudit from "./modules/ai-craft-audit/AICraftAudit";

import "./index.css";
import "./assets/styles/sidebar.css";
import "./assets/styles/derivedState.css"
import "./assets/styles/modulesMainLayout.css";
import "./assets/styles/listKeyDemo.css"
import "./assets/styles/noContentDisplayed.css"

type SectionConfig = NavbarLinks & {
  component?: ComponentType;
};

const navbarAside: SectionConfig[] = [
  { id: 0, label: "State & Performance", component: () => <DerivedStateDemo /> },
  { id: 1, label: "Component Identity & State Reset", component: () => <ListKeyDemo /> },
  { id: 2, label: "Visual & Debugging", component: () => <VisualDebugging /> },
  { id: 3, label: "Motion & Physics", component: () => <MotionAnimation /> },
  { id: 4, label: "Design Psychology", component: () => <DesignPsychology /> },
  { id: 5, label: "AI Craft & Audit", component: () => <AICraftAudit /> },
];

function App() {
  const [activeId, setActiveId] = useState<number>(navbarAside[0].id);

  const currentSection = navbarAside.find((section) => section.id === activeId) ?? navbarAside[0];
  const ActiveComponent = currentSection.component;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        items={navbarAside}
        activeId={activeId}
        onSelect={setActiveId}
      />

      <main style={{ flex: 1, padding: "40px 32px", maxWidth: "860px", margin: "0 auto" }}>
        {ActiveComponent && <ActiveComponent />}
      </main>
    </div>
  );
}

export default App;