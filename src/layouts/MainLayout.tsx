import { Outlet } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import PopupSearch from "@/shared/PopupSearch";
import Header4 from "@/shared/header/Header4";
import Footer1 from "@/shared/footer/Footer1";
import SideBar from "@/shared/sidebar/SideBar";
import { MobileMenuCloneProvider } from "@/shared/mobile-menu/MobileMenuCloneContext";
import GlobalEffects from "@/shared/effects/GlobalEffects";
import ThemeRouteSync from "@/shared/effects/ThemeRouteSync";
import BackToTop from "@/shared/elements/BackToTop";
import SmoothScrollEffect from "@/shared/effects/SmoothScrollEffect";

type HeaderHandlers = {
  onOpenSearch?: () => void;
  onToggleSidebar?: () => void;
  onOpenHamburgerMenu?: () => void;
  style?: string;
};

const HEADER_COMPONENTS: Record<number, React.ComponentType<HeaderHandlers>> = {
  4: Header4,
};

const FOOTER_COMPONENTS: Record<number, React.ComponentType> = {
  1: Footer1,
};

export type MainLayoutProps = {
  headerStyle?: number;
  footerStyle?: number;
  noFooter?: boolean;
  mainClass?: string;
  headerProps?: { style?: string };
};

export default function MainLayout({
  headerStyle = 4,
  footerStyle = 1,
  noFooter = false,
  mainClass = "bg-neutral-0",
  headerProps,
}: MainLayoutProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hamburgerMenuOpen, setHamburgerMenuOpen] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);

  const handlers = useMemo(
    () => ({
      openSearch: () => setSearchOpen(true),
      closeSearch: () => setSearchOpen(false),
      toggleSidebar: () => setSidebarOpen((v) => !v),
      openSidebar: () => setSidebarOpen(true),
      closeSidebar: () => setSidebarOpen(false),
      openHamburgerMenu: () => setHamburgerMenuOpen(true),
      closeHamburgerMenu: () => setHamburgerMenuOpen(false),
      closeAllMenus: () => {
        setSidebarOpen(false);
        setHamburgerMenuOpen(false);
      },
    }),
    [],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSidebarOpen(false);
        setHamburgerMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Bridge DOM class triggers (used by Header4-15 ported from Next.js) to MainLayout state.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t) return;
      if (t.closest(".at-search-click, .search-btn")) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (t.closest(".at-header-sidebar-btn, .navbar-toggler, .at-menu-bar, .hamburger-open-btn")) {
        e.preventDefault();
        setSidebarOpen(true);
        return;
      }
      if (t.closest(".at-header-menu-btn")) {
        e.preventDefault();
        const btn = (t.closest(".at-header-menu-btn") as HTMLElement) ?? null;
        const header = btn?.closest("header");
        if (header) {
          const isOpen = header.classList.contains("is-menu-open");
          header.classList.toggle("is-menu-open", !isOpen);
          btn?.setAttribute("aria-expanded", String(!isOpen));
        }
        return;
      }
      // Bug B fix: intercept hash anchor clicks — close menus, prevent native jump, smooth-scroll
      const anchor = t.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            setSidebarOpen(false);
            setHamburgerMenuOpen(false);
            const smoother = (window as unknown as { __gsapSmoother?: { scrollTo: (el: Element, smooth: boolean) => void } }).__gsapSmoother;
            if (smoother?.scrollTo) {
              smoother.scrollTo(target, true);
            } else {
              target.scrollIntoView({ behavior: "smooth" });
            }
          }
        }
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Sticky header on scroll (mirrors useHeaderInteractive behaviour for all headers)
  useEffect(() => {
    const el = document.getElementById("header-sticky");
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY ?? window.pageYOffset;
      el.classList.toggle("header-sticky", y >= 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const HeaderComponent = HEADER_COMPONENTS[headerStyle] ?? Header4;
  const FooterComponent = FOOTER_COMPONENTS[footerStyle] ?? Footer1;

  return (
    <MobileMenuCloneProvider>
      <div className="px-blur-bottom" />
      <SmoothScrollEffect />
      <GlobalEffects />
      <ThemeRouteSync />
      <HeaderComponent
        {...(headerProps ?? {})}
        onOpenSearch={handlers.openSearch}
        onToggleSidebar={handlers.toggleSidebar}
        onOpenHamburgerMenu={handlers.openHamburgerMenu}
      />
      <SideBar open={sidebarOpen} hamburgerOpen={hamburgerMenuOpen} onClose={handlers.closeAllMenus} />
      <PopupSearch open={searchOpen} onClose={handlers.closeSearch} />

      <div id="smooth-wrapper">
        <div id="smooth-content" className="z-index-3">
          <main className={mainClass}>
            <Outlet />
          </main>
          {!noFooter ? <FooterComponent /> : null}
        </div>
      </div>

      <BackToTop />
    </MobileMenuCloneProvider>
  );
}
