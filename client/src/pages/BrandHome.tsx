/**
 * BrandHome — Apple Design Language × East Peace Brand
 * Style: Apple.com hero, minimal cards, brand red #C8102E, pure white bg
 * Layout: Full-bleed hero → stats strip → feature card → parallax banner → grid nav → cases → founder
 */
import { useState, useMemo, useRef, useEffect } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp, Cpu, Award, MapPin, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { generateAllCases, CaseItem } from "@/const";
import { MATERIALS_DATA } from "@/data/materialsData";
import MaterialCadDiagram from "@/components/MaterialCadDiagram";
import CaseDetailModal from "@/components/CaseDetailModal";
import { motion, useScroll, useTransform } from "framer-motion";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import FeaturedCasesByCategory from "@/components/FeaturedCasesByCategory";

export default function BrandHome() {
  // Organization JSON-LD（品牌知识图谱）
  useEffect(() => {
    const orgData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "北京东方和平展览展示中心",
      "alternateName": "East Peace Exhibition Center",
      "url": "https://dongfang-heping.netlify.app",
      "logo": "https://dongfang-heping.netlify.app/assets/brand/logo.png",
      "description": "北京东方和平展览展示中心创立于2001年，深耕展览展示行业25年，致力于将卓越的物理制作工艺与前沿数字光影技术完美融合。",
      "foundingDate": "2001",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "CN",
        "addressLocality": "北京"
      },
      "areaServed": "CN"
    };
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = "jsonld-organization";
    el.text = JSON.stringify(orgData);
    document.head.appendChild(el);
    return () => { if (document.head.contains(el)) document.head.removeChild(el); };
  }, []);

  useDocumentTitle({
    title: "东方和平展览展示中心 | 空间视觉战略伙伴",
    description: "北京东方和平展览展示中心深耕展览展示行业25年，以国家级项目交付标准，开创数实融合空间新纪元。",
    keywords: "东方和平,展陈设计,数实融合,博物馆展览,展厅施工,魏杰出品"
  });

  const allCases = useMemo(() => generateAllCases(), []);
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: portraitProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"]
  });
  const portraitY = useTransform(portraitProgress, [0, 1], [-30, 30]);

  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bannerProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"]
  });
  const bannerY = useTransform(bannerProgress, [0, 1], [-80, 80]);

  const handleOpenDetail = (item: CaseItem) => {
    setSelectedCase(item);
    setIsModalOpen(true);
  };

  const stats = [
    { value: "2001—2026", unit: "", label: "25 年工艺沉淀与信任" },
    { value: "8大体系·20项", unit: "", label: "可检索材料与工艺库" },
    { value: "114", unit: "个", label: "全量真实落地案例" },
    { value: "20", unit: "年", label: "承重钢结构安全质保" },
  ];

  const navCards = [
    {
      icon: TrendingUp,
      color: "#C8102E",
      bg: "rgba(200,16,46,0.06)",
      title: "行业趋势洞察",
      desc: "把握 2024–2026 行业发展大势与数实融合增速，探索展览展示行业在数字化大潮中的深刻转型。",
      path: "/trends",
    },
    {
      icon: ShieldCheck,
      color: "#1d7a4e",
      bg: "rgba(29,122,78,0.06)",
      title: "核心竞争优势",
      desc: "25年工艺沉淀，构筑不可替代的四大技术壁垒。我们对工艺、材料与交付精度的极致苛求。",
      path: "/advantages",
    },
    {
      icon: Cpu,
      color: "#5856d6",
      bg: "rgba(88,86,214,0.06)",
      title: "四代工艺演进",
      desc: "追溯2001年至今从传统标识到博物馆级声光电，再迈入数实融合的完整演进史。",
      path: "/evolution",
    },
    {
      icon: Award,
      color: "#c07800",
      bg: "rgba(192,120,0,0.06)",
      title: "交付标准与承诺",
      desc: "100%真材实料、专属项目经理负责制、20年结构安全质保，用最严格的标准兑现每一份信任。",
      path: "/standards",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* ── 1. HERO ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#171717] text-white">
        {/* Background image (LCP candidate — fetchPriority high, no lazy load) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/cases/135/1.webp"
            alt="三星堆展馆数实融合空间"
            fetchPriority="high"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#171717]/65 via-[#171717]/20 to-[#171717]" />
        </div>

        <div className="container relative z-10 text-center pt-20 pb-24">
          {/* Eyebrow */}
          <div className="font-mono-tech inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-[10px] sm:text-[11px] font-medium tracking-[0.08em] sm:tracking-[0.12em] uppercase whitespace-nowrap mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A61C24] animate-pulse shrink-0" />
            PHYGITAL SPACE · 2001 — 2026
          </div>

          {/* Headline */}
          <h1 className="font-editorial text-[clamp(1.95rem,5.5vw,4.5rem)] font-semibold tracking-tight leading-[1.12] mb-6">
            从工艺执行方，到<br />
            <span className="text-[#E0434B]">品牌视觉空间战略伙伴</span>
          </h1>

          {/* Subline */}
          <p className="text-[clamp(1rem,2vw,1.2rem)] text-white/70 max-w-2xl mx-auto leading-relaxed font-normal mb-10">
            东方和平深耕展览展示行业 25 年，以国家级项目交付标准，<br className="hidden md:inline" />
            构建 8 大体系 20 项材料检索库，开创数实融合空间新纪元。
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/crafts"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#A61C24] text-white text-[14px] font-semibold hover:bg-[#8A151B] transition-colors"
            >
              进入材料工艺检索库
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cases"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-white/10 backdrop-blur-md border border-white/25 text-white text-[14px] font-semibold hover:bg-white/20 transition-all duration-200"
            >
              浏览 114 个落地案例
            </Link>
          </div>
        </div>

        {/* Bottom fade — clean hairline transition without muddy grey band */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#171717] to-transparent z-10" />
      </section>

      {/* ── 2. STATS STRIP ── */}
      <section className="py-12 bg-[#FAF9F6] border-b border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-0 md:divide-x divide-[#E5E3DC]">
            {stats.map((s) => (
              <div key={s.label} className="text-center px-4 sm:px-6 py-1">
                <p className="font-mono-tech text-[clamp(1.35rem,2.6vw,2.15rem)] font-medium tracking-tight text-[#171717] leading-tight">
                  {s.value}<span className="text-[#A61C24]">{s.unit}</span>
                </p>
                <p className="text-[12px] text-[#57534E] mt-1.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. CRAFT FEATURE CARD ── */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="rounded-[28px] bg-[#f5f5f7] overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            {/* Text */}
            <div className="p-10 md:p-14 flex flex-col justify-center gap-6">
              <div className="section-eyebrow">CRAFT DETAILS · 匠心质保</div>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#1d1d1f] leading-tight">
                魏杰出品<br />20年结构质保的物理底蕴
              </h2>
              <p className="text-[15px] text-[#6e6e73] leading-relaxed">
                我们对高空楼体广告字、大型外立面钢结构提供 20 年质保，这是对 100% 真材实料和极致物理工艺的绝对自信。不同于普通广告标识公司，我们从物理底蕴理解材料，确保每一处设计细节 100% 还原落地。
              </p>
              <div>
                <Link
                  href="/standards"
                  className="inline-flex items-center gap-1.5 text-[#C8102E] text-[14px] font-semibold hover:gap-3 transition-all duration-200"
                >
                  查看东方和平交付标准
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            {/* Image */}
            <div className="relative min-h-[280px] lg:min-h-0">
              <img
                src="/assets/cases/134/1.webp"
                alt="精密工艺"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. PARALLAX BANNER (三星堆) ── */}
      <section
        ref={bannerRef}
        className="relative w-full overflow-hidden bg-[#1d1d1f] text-white py-24 md:py-36"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            style={{ y: bannerY, willChange: "transform" }}
            className="w-full h-[130%] absolute -top-[15%] left-0"
          >
            <img
              src="/assets/cases/135/2.webp"
              alt="三星堆天地回响"
              className="w-full h-full object-cover opacity-40"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d1d1f] via-[#1d1d1f]/75 to-transparent z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
        </div>

        <div className="container relative z-20 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C8102E]/08 border border-[#C8102E]/20 text-[#C8102E] text-[12px] font-semibold tracking-wider uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            2025年度巨献 · 全国首创穹顶剧场
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-bold tracking-[-0.04em] leading-tight mb-5">
            三星堆"天地回响"<br />
            <span className="text-amber-400">全景音画数字艺术剧场</span>
          </h2>
          <p className="text-[15px] text-white/65 leading-relaxed max-w-xl mb-8">
            东方和平在三星堆博物馆倾力打造的"交互式全景声 LED 穹顶"体验空间，将传统文物展示从静态观看延展为可看、可听、可交互的复合型沉浸式艺术。
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                const c = allCases.find(x => x.id === "135" || x.title.includes("三星堆"));
                if (c) handleOpenDetail(c);
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#1d1d1f] text-[14px] font-semibold hover:bg-white/90 transition-colors"
            >
              查看工艺详情
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-[13px] text-white/50 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> 四川 · 三星堆博物馆
            </span>
          </div>
        </div>
      </section>

      {/* ── 5. NAV CARDS GRID ── */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="mb-12 text-center">
            <p className="section-eyebrow mb-3">EXPLORE</p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#1d1d1f]">
              探索东方和平空间美学
            </h2>
            <p className="text-[15px] text-[#6e6e73] mt-3 max-w-xl mx-auto">
              从物理打磨到数实交融，全方位探索我们的核心技术与品质规范。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {navCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.path}
                  href={card.path}
                  className="group apple-card p-8 flex flex-col gap-5 no-underline"
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center"
                    style={{ background: card.bg }}
                  >
                    <Icon className="w-5 h-5" style={{ color: card.color }} />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-2 tracking-[-0.02em]">
                      {card.title}
                    </h3>
                    <p className="text-[13px] text-[#6e6e73] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center gap-1 text-[#C8102E] text-[13px] font-semibold group-hover:gap-2 transition-all duration-200">
                    进入探索
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5.5 MATERIAL LIBRARY QUICK PREVIEW ── */}
      <section className="py-16 bg-[#FAF9F6] border-y border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A61C24]">
                MATERIAL LIBRARY · 8 大体系 20 项材料
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#171717]">
                材料与工艺检索库速览
              </h2>
              <p className="text-sm text-[#57534E]">
                透明公开参考造价、质保年限与 20 年现场避坑提示，支持参数并排对比与选材单导出。
              </p>
            </div>
            <Link
              href="/crafts"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#171717] text-white text-xs font-semibold hover:bg-[#A61C24] transition-colors self-start sm:self-auto shrink-0"
            >
              进入完整 20 项检索库
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["EP-S01", "EP-L01", "EP-V01", "EP-T01"].map((sku) => {
              const m = MATERIALS_DATA.find((x) => x.sku === sku);
              if (!m) return null;
              return (
                <Link
                  key={m.sku}
                  href={`/crafts?q=${encodeURIComponent(m.sku)}`}
                  className="group rounded-lg border border-[#E5E3DC] bg-white overflow-hidden hover:border-[#A61C24]/50 transition-colors"
                >
                  <div className="aspect-[16/10] bg-[#141414] overflow-hidden relative">
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <MaterialCadDiagram variant={m.cadVariant} sku={m.sku} specLabel={m.specLabel} />
                    )}
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/75 font-mono-tech text-[10px] text-[#D4A843]">
                      {m.sku}
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-[10px] font-medium text-[#A61C24]">{m.category}</p>
                    <h3 className="text-sm font-bold text-[#171717] line-clamp-1 group-hover:text-[#A61C24] transition-colors">
                      {m.name}
                    </h3>
                    <p className="font-mono-tech text-[11px] text-[#57534E]">{m.priceRange}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. FEATURED CASES ── */}
      <FeaturedCasesByCategory allCases={allCases} />

      {/* ── 7. FOUNDER QUOTE ── */}
      <section className="py-24 bg-[#1d1d1f] text-white overflow-hidden">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Portrait */}
            <div ref={portraitRef} className="md:col-span-5 relative overflow-hidden rounded-2xl">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#111] border border-white/08 shadow-2xl">
                <motion.div
                  style={{ y: portraitY, willChange: "transform" }}
                  className="w-full h-[120%] absolute -top-[10%] left-0"
                >
                  <img
                    src="/assets/brand/weijie_v2_artistic.jpg"
                    alt="魏杰 - 东方和平展览展示中心创始人"
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
              </div>
            </div>

            {/* Quote */}
            <div className="md:col-span-7 space-y-7">
              <div>
                <p className="section-eyebrow text-[#C8102E] mb-3">WEIJIE CRAFTSMANSHIP · 魏杰出品</p>
                <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-white leading-tight">
                  用做博物馆的心态，<br />交付每一个空间。
                </h2>
              </div>
              <div className="space-y-5 text-[15px] text-[#86868b] leading-relaxed">
                <p>
                  "在东方和平，我们从不把空间交付当成流水线上的作业。无论是百米高空、风雨洗礼的楼体标识，还是博物馆里需要微气候控制的珍贵展柜，在物理工艺的层面上，都应该是一件艺术品。"
                </p>
                <p>
                  "我们死磕材料的耐久性、结构的力学安全，以及数字光影与实体材质咬合时的那一毫米精度。这 25 年来，我签发的不仅仅是 20 年的结构质保书，更是一份沉甸甸的信任与嘱托。真诚，是东方和平唯一的工艺底色。"
                </p>
              </div>
              <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-[#6e6e73] uppercase tracking-widest mb-1">CRAFTSMAN SIGNATURE</p>
                  <p className="text-[14px] font-semibold text-white">魏杰出品 · 20年结构安全亲签质保</p>
                </div>
                <div className="h-10 w-24 opacity-70 hover:opacity-100 transition-opacity text-white">
                  <svg viewBox="0 0 120 50" className="w-full h-full stroke-current fill-none stroke-[1.5] stroke-linecap-round stroke-linejoin-round">
                    <path d="M15 15 C 20 12, 18 25, 22 35 C 25 40, 28 10, 32 18 C 35 25, 28 35, 38 35 C 45 35, 42 15, 45 12" />
                    <path d="M55 22 C 62 18, 60 30, 65 38 C 70 42, 75 12, 78 20 C 82 28, 75 35, 88 35 C 95 35, 92 20, 105 32" />
                    <path d="M60 42 Q 72 45 88 43" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <CaseDetailModal
        caseItem={selectedCase}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
