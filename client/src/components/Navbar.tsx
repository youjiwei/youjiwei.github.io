/**
 * Navbar — Apple Design Language × East Peace Brand
 * Style: Frosted glass, minimal, SF Pro typography, brand red accent
 * Behavior: Transparent on top, frosted on scroll
 */
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [location]);

  const navItems = [
    { name: "首页", path: "/" },
    { name: "行业趋势", path: "/trends" },
    { name: "核心优势", path: "/advantages" },
    { name: "工艺图鉴", path: "/crafts" },
    { name: "项目案例", path: "/cases" },
    { name: "工艺演进", path: "/evolution" },
    { name: "交付标准", path: "/standards" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black/[0.07] shadow-[0_1px_0_rgba(0,0,0,0.05)]"
    >
      <div className="container flex h-[52px] items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center select-none shrink-0">
          <img
            src="/assets/brand/logo.png"
            alt="东方和平展览展示中心"
            className="h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav — centered */}
        <nav className="hidden lg:flex items-center gap-7 absolute left-1/2 -translate-x-1/2">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "text-[#C8102E]"
                    : "text-[#1d1d1f]/70 hover:text-[#1d1d1f]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className="px-4 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap bg-[#C8102E] text-white hover:bg-[#a50d26] transition-colors"
          >
            联系我们
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-1.5 rounded-lg transition-colors text-[#1d1d1f]"
          aria-label="菜单"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.06] animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="container py-5 flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = location === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-[15px] font-medium py-2.5 px-3 rounded-xl transition-colors ${
                    isActive
                      ? "text-[#C8102E] bg-[#C8102E]/06"
                      : "text-[#1d1d1f]/80 hover:bg-black/04"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-3 mt-1 border-t border-black/06">
              <Link
                href="/contact"
                className="block w-full text-center py-2.5 rounded-xl bg-[#C8102E] text-white text-[14px] font-semibold hover:bg-[#a50d26] transition-colors"
              >
                联系我们
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
