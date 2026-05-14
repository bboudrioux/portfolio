"use client";

import { useApp, type PageId } from "@/context/AppContext";
import PageHome from "./pages/PageHome";
import PageSkills from "./pages/PageSkills";
import PageProjects from "./pages/PageProjects";
import PageExperience from "./pages/PageExperience";
import PageContact from "./pages/PageContact";

const PAGES: { id: PageId; Component: React.ComponentType }[] = [
  { id: "home", Component: PageHome },
  { id: "skills", Component: PageSkills },
  { id: "projects", Component: PageProjects },
  { id: "xp", Component: PageExperience },
  { id: "contact", Component: PageContact },
];

const outerStyle: React.CSSProperties = {
  position: "relative",
  height: "calc(100vh - 64px)",
  overflow: "hidden",
  marginTop: "64px",
};

const innerStyle: React.CSSProperties = {
  position: "relative",
  zIndex: 1,
  height: "100%",
  overflowY: "auto",
  overflowX: "hidden",
  padding: "0 16px 80px",
};

export default function Portfolio() {
  const { currentPage } = useApp();

  return (
    <div style={outerStyle}>
      {PAGES.map(({ id, Component }) => {
        const active = currentPage === id;
        return (
          <div
            key={id}
            style={{
              position: "absolute",
              inset: 0,
              opacity: active ? 1 : 0,
              pointerEvents: active ? "all" : "none",
            }}
          >
            <div style={innerStyle}>
              <Component />
            </div>
          </div>
        );
      })}
    </div>
  );
}
