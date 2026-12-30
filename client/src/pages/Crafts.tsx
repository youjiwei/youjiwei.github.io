import { useState, useMemo, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CRAFT_CATEGORIES, matchCasesForCraft } from "@/data/crafts";
import { generateAllCases } from "@/const";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { toast } from "sonner";
import {
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Copy,
  CheckCircle2,
  BookOpen,
  ChevronDown,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";

export default function Crafts() {
  useDocumentTitle({
    title: "工艺与材料图鉴 | 发光字·灯箱·文化墙·精神堡垒·雕塑标准 - 东方和平",
    description:
      "东方和平8大展陈与广告工艺材料图鉴：发光字、灯箱、画面材质、金属结构、数实融合、国标验收、企业展厅文化墙、精神堡垒与景观雕塑，自动关联111个真实工程案例。",
    keywords:
      "发光字类型,软膜灯箱工艺,企业文化墙,企业展厅,精神堡垒,景观雕塑,景观小品,博物馆展柜标准,数实融合展陈,东方和平工艺",
  });

  const allCases = useMemo(() => generateAllCases(), []);
  const [activeId, setActiveId] = useState<string>(CRAFT_CATEGORIES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const active = useMemo(
    () => CRAFT_CATEGORIES.find((c) => c.id === activeId) || CRAFT_CATEGORIES[0],
    [activeId]
  );

  const relatedCases = useMemo(
    () => matchCasesForCraft(active, allCases, 6),
    [active, allCases]
  );

  // Inject FAQPage JSON-LD for active category
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: CRAFT_CATEGORIES.flatMap((cat) =>
        cat.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        }))
      ),
    };
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = "jsonld-crafts-faq";
    el.text = JSON.stringify(schema);
    document.head.appendChild(el);
    return () => {
      const old = document.getElementById("jsonld-crafts-faq");
      if (old) old.remove();
    };
  }, []);

  const handleCopyXhs = () => {
    const tags = active.xhsTags.map((t) => `#${t}`).join(" ");
    const full = `${active.xhsTitle}\n\n${active.xhsBody}\n\n${tags}`;
    navigator.clipboard?.writeText(full);
    toast.success("已复制科普文案与话题标签！");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pt-[calc(52px+3.5rem)] pb-20">
        <div className="container space-y-12">
          {/* Header */}
          <div className="border-b border-[#e5e5ea] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="section-eyebrow">CRAFTS &amp; MATERIALS · 工艺与材料图鉴</div>
              <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-bold tracking-[-0.03em] text-[#1d1d1f] leading-tight">
                八大核心工艺体系<br />
                <span className="text-[#C8102E]">把“经验”变成看得见的标准</span>
              </h1>
              <p className="text-[15px] text-[#6e6e73] leading-relaxed">
                基于东方和平 111 个真实落地案例与国家工程规范整理，覆盖从发光字、软膜灯箱、无缝墙布到气密展柜与数实融合（Phygital）系统的参数、避坑指南与实景案例。
              </p>
            </div>
            <Link
              href="/contact"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1d1d1f] text-white text-xs font-semibold hover:bg-[#C8102E] transition-colors shrink-0"
            >
              索取纸质工艺色卡与报价
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 8 Category Selector Cards — 2x4 mobile, 4x2 tablet & desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {CRAFT_CATEGORIES.map((cat) => {
              const isActive = cat.id === active.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveId(cat.id);
                    setOpenFaq(0);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col gap-1.5 ${
                    isActive
                      ? "bg-[#1d1d1f] text-white border-[#1d1d1f] shadow-lg -translate-y-0.5"
                      : "bg-[#f5f5f7] text-[#1d1d1f] border-[#e5e5ea] hover:border-[#C8102E]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-bold tracking-wider"
                      style={{ color: isActive ? "#D4A843" : cat.accent }}
                    >
                      {cat.code}
                    </span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />}
                  </div>
                  <div className="text-[14px] font-bold leading-snug">{cat.name}</div>
                  <div
                    className={`text-[11px] leading-snug line-clamp-2 ${
                      isActive ? "text-white/60" : "text-[#6e6e73]"
                    }`}
                  >
                    {cat.shortDesc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Craft Cutaway Hero */}
          <section className="rounded-[28px] bg-[#0D0D0D] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-white/10 shadow-xl">
            <div className="lg:col-span-7 relative min-h-[260px] md:min-h-[360px] bg-black">
              <img
                src={active.image}
                alt={`${active.name} 结构剖面图 - 东方和平`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-[#D4A843]">
                <Sparkles className="w-3 h-3" />
                原创结构示意 · {active.en}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-center gap-5">
              <div>
                <div className="text-[11px] font-bold tracking-[0.2em] text-[#D4A843] uppercase mb-2">
                  CATEGORY {active.code}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">{active.name}</h2>
                <p className="text-sm text-white/65 leading-relaxed">{active.shortDesc}</p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50">质保承诺：</span>
                    <span className="text-white font-semibold">{active.warranty}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A843] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white/50">参考标准：</span>
                    <span className="text-white/90">{active.standards.join(" · ")}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8102E] text-white text-xs font-semibold hover:bg-[#a50d26] transition-colors"
                >
                  咨询该工艺方案
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="#related-cases"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors"
                >
                  看关联案例 ({relatedCases.length})
                </a>
              </div>
            </div>
          </section>

          {/* Sub-item Specs Grid */}
          <section className="space-y-5">
            <h2 className="text-xl md:text-2xl font-bold text-[#1d1d1f]">常见细分类型与参数对比</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {active.items.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#e5e5ea] bg-[#f5f5f7]/60 hover:bg-white hover:shadow-md transition-all p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#1d1d1f]">{item.name}</h3>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#1d1d1f]/06 text-[#1d1d1f]/70">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#C8102E]">{item.spec}</p>
                  <p className="text-xs text-[#6e6e73] leading-relaxed">
                    <strong className="text-[#1d1d1f]">适用场景：</strong>
                    {item.scene}
                  </p>
                  <p className="text-xs text-[#6e6e73] leading-relaxed">
                    <strong className="text-[#1d1d1f]">工艺要点：</strong>
                    {item.tip}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Pitfalls + Copyable Xiaohongshu Card */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl border border-[#e5e5ea] bg-white p-7 md:p-8 space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-[#1d1d1f]">
                <AlertTriangle className="w-5 h-5 text-[#c07800]" />
                采购与设计避坑提醒
              </div>
              <ul className="space-y-3">
                {active.pitfalls.map((p, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-[#3d3d3f] leading-relaxed bg-[#f5f5f7] p-4 rounded-xl"
                  >
                    <span className="text-xs font-bold text-[#C8102E] mt-0.5">0{i + 1}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-[#f0e1e1] bg-gradient-to-br from-[#fff5f5] to-white p-7 md:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#FF2442] flex items-center justify-center">
                      <BookOpen className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#FF2442]">小红书科普模板</span>
                  </div>
                  <button
                    onClick={handleCopyXhs}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF2442] text-white text-xs font-semibold hover:bg-[#e01b36] transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    一键复制
                  </button>
                </div>
                <h3 className="text-sm font-bold text-[#1d1d1f] leading-snug">{active.xhsTitle}</h3>
                <p className="text-xs text-[#3d3d3f] whitespace-pre-line leading-relaxed">
                  {active.xhsBody}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {active.xhsTags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-medium text-[#FF2442] bg-[#FF2442]/08 px-2 py-0.5 rounded-full"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-[#6e6e73]">
                官网沉淀 SEO 权威词 · 小红书直接复制发科普笔记
              </p>
            </div>
          </section>

          {/* Auto-linked Real Cases */}
          <section id="related-cases" className="space-y-5 pt-2">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="section-eyebrow mb-1">AUTO-LINKED CASES · 自动关联真实案例</div>
                <h2 className="text-xl md:text-2xl font-bold text-[#1d1d1f]">
                  采用「{active.name}」的代表案例
                </h2>
              </div>
              <Link
                href="/cases"
                className="text-xs font-semibold text-[#C8102E] hover:underline shrink-0"
              >
                浏览全部 111 个案例 →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedCases.map((c) => (
                <Link
                  key={c.id}
                  href={`/case/${c.id}`}
                  className="group rounded-2xl overflow-hidden border border-[#e5e5ea] bg-white hover:shadow-lg hover:border-[#C8102E]/30 transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] bg-[#111] overflow-hidden">
                    <img
                      src={c.image}
                      alt={c.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      {c.province && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 text-white backdrop-blur-sm">
                          <MapPin className="w-2.5 h-2.5" />
                          {c.province}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#C8102E]/85 text-white">
                        {c.year}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="text-[11px] font-medium text-[#6e6e73]">{c.category}</div>
                    <h3 className="text-sm font-bold text-[#1d1d1f] line-clamp-1 group-hover:text-[#C8102E] transition-colors">
                      {c.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* SEO FAQ Accordion */}
          <section className="rounded-3xl bg-[#f5f5f7] p-7 md:p-10 space-y-5">
            <div>
              <div className="section-eyebrow mb-1">FAQ · 常见问题与选型建议</div>
              <h2 className="text-xl font-bold text-[#1d1d1f]">关于「{active.name}」的常见问题</h2>
            </div>
            <div className="space-y-2.5">
              {active.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={idx} className="rounded-2xl bg-white border border-[#e5e5ea] overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#1d1d1f]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#6e6e73] transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-[#6e6e73] leading-relaxed border-t border-[#f0f0f0] pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
