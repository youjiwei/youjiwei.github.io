/**
 * Navbar — Museum Monograph Aesthetic (Alabaster #FAF9F6 × Seal Crimson #A61C24)
 * 5 focused desktop anchors + persistent stateful Brief Cart CTA
 */
import { Link, useLocation } from "wouter";
import { Menu, X, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { useBrief } from "@/contexts/BriefContext";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { totalCount, setDrawerOpen } = useBrief();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const primaryNav = [
    { name: "首页", path: "/" },
    { name: "材料工艺库", path: "/crafts" },
    { name: "精选案例", path: "/cases" },
    { name: "演进与AI", path: "/evolution" },
    { name: "交付标准", path: "/standards" },
  ];

  const secondaryNav = [
    { name: "行业趋势", path: "/trends" },
    { name: "核心优势", path: "/advantages" },
    { name: "联系合作", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 select-none shrink-0 group">
          <img
            src="/assets/brand/logo.png"
            alt="东方和平展览展示中心"
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav — 5 focused anchors */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="主导航">
          {primaryNav.map((item) => {
            const isActive =
              item.path === "/"
                ? location === "/"
                : location === item.path || location.startsWith(`${item.path}/`);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-[13px] font-medium whitespace-nowrap py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? "text-[#A61C24] border-[#A61C24]"
                    : "text-[#57534E] border-transparent hover:text-[#171717] hover:border-[#171717]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Cluster */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
              totalCount > 0
                ? "bg-[#A61C24] text-white hover:bg-[#8A151B]"
                : "bg-[#171717] text-white hover:bg-[#A61C24]"
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">方案简报</span>
            <span className="sm:hidden">简报</span>
            {totalCount > 0 && (
              <span className="font-mono-tech inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded bg-white/20 text-[10px] leading-none">
                {totalCount}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap border border-[#E5E3DC] bg-white text-[#171717] hover:border-[#171717]/40 transition-colors"
          >
            联系合作
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md border border-[#E5E3DC] bg-white text-[#171717] hover:border-[#171717]/40 transition-colors"
            aria-label={isOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E5E3DC] shadow-sm">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-4 flex flex-col gap-1">
            {[...primaryNav, ...secondaryNav].map((item) => {
              const isActive = location === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-[15px] font-medium py-2.5 px-3 rounded-md transition-colors ${
                    isActive
                      ? "text-[#A61C24] bg-[#A61C24]/08"
                      : "text-[#171717] hover:bg-black/04"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
