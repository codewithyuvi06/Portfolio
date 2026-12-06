import type { ReactNode } from "react";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import { navItems } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";

const ids = navItems.map((n) => n.id);

export function MainLayout({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(ids);
  return (
    <>
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
