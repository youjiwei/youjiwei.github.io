import { useState, useMemo, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MaterialCadDiagram from "@/components/MaterialCadDiagram";
import {
  MATERIALS_DATA,
  MATERIAL_CATEGORIES,
  MATERIAL_SCENARIOS,
  MATERIAL_TAGS,
  MaterialItem,
  MaterialCategory,
  MaterialScenario,
  MaterialTag,
  matchCasesForMaterial,
  getSimilarMaterials,
} from "@/data/materialsData";
import { generateAllCases } from "@/const";
import { useBrief } from "@/contexts/BriefContext";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { toast } from "sonner";
import {
  Search,
  RotateCcw,
  Plus,
  Check,
  X,
  AlertTriangle,
  ArrowRight,
  Columns2,
  Copy,
  Hash,
  MapPin,
  ShieldCheck,
  ChevronDown,
  BookOpen,
} from "lucide-react";
import { Link } from "wouter";

type SortKey = "default" | "warranty-desc" | "price-asc" | "price-desc";

function readParam(key: string): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(key) || "";
}

export default function Crafts() {
  useDocumentTitle({
    title: "材料与工艺检索库 | 20项核心工艺·参数对比·选材单 - 东方和平",
    description:
      "东方和平8大体系20项展陈与标识核心工艺多标签检索库：发光字、软膜灯箱、无缝墙布、气密展柜、数实融合、国标验收、企业文化墙、精神堡垒与景观雕塑，支持参数并排对比、避坑指南与一键导出选材单。",
    keywords:
      "发光字类型,软膜灯箱工艺,无缝墙布展厅,气密展柜标准,企业文化墙,精神堡垒,景观雕塑,数实融合展陈,材料检索库",
  });

  const allCases = useMemo(() => generateAllCases(), []);
  const { toggleMaterial, hasMaterial } = useBrief();

  const [query, setQuery] = useState<string>(() => readParam("q"));
  const [category, setCategory] = useState<MaterialCategory | "全部">(() => {
    const c = readParam("category");
    return MATERIAL_CATEGORIES.includes(c as MaterialCategory) ? (c as MaterialCategory) : "全部";
  });
  const [scenario, setScenario] = useState<MaterialScenario | "全部">("全部");
  const [activeTag, setActiveTag] = useState<MaterialTag | "全部">(() => {
    const t = readParam("tag");
    return MATERIAL_TAGS.includes(t as MaterialTag) ? (t as MaterialTag) : "全部";
  });
  const [sortBy, setSortBy] = useState<SortKey>("default");

  // Native <dialog> detail modal state
  const [detailItem, setDetailItem] = useState<MaterialItem | null>(null);
  const [compareItem, setCompareItem] = useState<MaterialItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const modalRef = useRef<HTMLDialogElement>(null);

  // Sync URL query on mount/popstate
  useEffect(() => {
    const onPop = () => {
      setQuery(readParam("q"));
      const c = readParam("category");
      setCategory(MATERIAL_CATEGORIES.includes(c as MaterialCategory) ? (c as MaterialCategory) : "全部");
      const t = readParam("tag");
      setActiveTag(MATERIAL_TAGS.includes(t as MaterialTag) ? (t as MaterialTag) : "全部");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Control native <dialog>
  useEffect(() => {
    const dialog = modalRef.current;
    if (!dialog) return;
    if (detailItem && !dialog.open) {
      dialog.showModal();
    } else if (!detailItem && dialog.open) {
      dialog.close();
    }
  }, [detailItem]);

  useEffect(() => {
    const dialog = modalRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setDetailItem(null);
      setCompareItem(null);
    };
    dialog.addEventListener("close", onClose);

    // Safari fallback for closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  // SEO FAQPage JSON-LD
  useEffect(() => {
    const faqs = [
      {
        q: "无边字、迷你字、背发光字和树脂字怎么选？",
        a: "高端室内形象墙与博物馆前言优先背发光 304 金属精工字或迷你字；商业门头兼顾预算与耐候性首选无边字/超级字；树脂字仅建议室内干燥环境使用。",
      },
      {
        q: "软膜灯箱怎么做才不会出现“排骨纹”光斑？",
        a: "箱体深度与 LED 灯距控制在 1:1 左右，配合广角透镜漫反射灯条与加厚闭口铝型材，实现 95% 以上均匀度；天花发光膜顶部须做好密封防虫。",
      },
      {
        q: "高空楼体字与精神堡垒 20 年结构质保包含什么？",
        a: "覆盖承重钢结构骨架、焊接锚固节点与防倾覆基础工程（严格遵循 GB 50009、GB 50017 及 CECS 148 规范）；光源及电源另按工业级标准质保。",
      },
      {
        q: "东方和平如何实现材料选型与案例的双向联动？",
        a: "每一项材料 SKU 均关联了 114 个真实落地案例库；点击案例详情页上的工艺标签也可反向直达本检索库查看参数与避坑建议。",
      },
    ];
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = "jsonld-crafts-faq";
    el.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
    document.head.appendChild(el);
    return () => {
      document.getElementById("jsonld-crafts-faq")?.remove();
    };
  }, []);

  // Category & Tag counts
  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    MATERIAL_CATEGORIES.forEach((c) => {
      map[c] = MATERIALS_DATA.filter((m) => m.category === c).length;
    });
    return map;
  }, []);

  const tagCounts = useMemo(() => {
    const map: Record<string, number> = {};
    MATERIAL_TAGS.forEach((t) => {
      map[t] = MATERIALS_DATA.filter((m) => m.tags.includes(t)).length;
    });
    return map;
  }, []);

  // Combinatorial filtering + sorting
  const filteredMaterials = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MATERIALS_DATA.filter((m) => {
      if (category !== "全部" && m.category !== category) return false;
      if (scenario !== "全部" && !m.scenarios.includes(scenario)) return false;
      if (activeTag !== "全部" && !m.tags.includes(activeTag)) return false;
      if (q) {
        const hay = `${m.sku} ${m.name} ${m.category} ${m.summary} ${m.tags.join(" ")} ${m.scenarios.join(" ")} ${m.matchKeywords.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "warranty-desc") {
      return [...list].sort((a, b) => b.warrantyYears - a.warrantyYears);
    }
    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceMin - b.priceMin);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceMin - a.priceMin);
    }
    return list;
  }, [query, category, scenario, activeTag, sortBy]);

  const hasActiveFilter =
    query.trim() !== "" || category !== "全部" || scenario !== "全部" || activeTag !== "全部" || sortBy !== "default";

  const resetAll = () => {
    setQuery("");
    setCategory("全部");
    setScenario("全部");
    setActiveTag("全部");
    setSortBy("default");
  };

  const handleToggleCart = (m: MaterialItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const added = toggleMaterial({
      sku: m.sku,
      name: m.name,
      category: m.category,
      priceRange: m.priceRange,
      warranty: m.warranty,
    });
    toast.success(added ? `已加入选材单：${m.name}` : `已从选材单移除：${m.name}`);
  };

  const detailRelatedCases = useMemo(
    () => (detailItem ? matchCasesForMaterial(detailItem, allCases, 4) : []),
    [detailItem, allCases]
  );

  const detailSimilar = useMemo(
    () => (detailItem ? getSimilarMaterials(detailItem) : []),
    [detailItem]
  );

  const faqList = [
    {
      q: "无边字、迷你字、背发光字和树脂字怎么选？",
      a: "高端室内形象墙与博物馆前言优先背发光 304 金属精工字或迷你字；商业门头兼顾预算与耐候性首选无边字/超级字；树脂字仅建议室内干燥环境使用。",
    },
    {
      q: "软膜灯箱怎么做才不会出现“排骨纹”光斑？",
      a: "箱体深度与 LED 灯距控制在 1:1 左右，配合广角透镜漫反射灯条与加厚闭口铝型材，实现 95% 以上均匀度；天花发光膜顶部须做好密封防虫。",
    },
    {
      q: "高空楼体字与精神堡垒 20 年结构质保包含什么？",
      a: "覆盖承重钢结构骨架、焊接锚固节点与防倾覆基础工程（严格遵循 GB 50009、GB 50017 及 CECS 148 规范）；光源及电源另按工业级标准质保。",
    },
    {
      q: "“加入选材单”和“并排对比”怎么用？",
      a: "点击任意材料的「查看参数与相似材料」即可看到 4 项相似/平替/组合工艺，点击「并排对比」直观比较造价、质保与参数；将意向材料加入选材单后，可从顶部「方案简报」一键复制 Markdown 或打印 PDF。",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Top Monograph Header */}
        <section className="bg-[#FAF9F6] border-b border-[#E5E3DC] py-12 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#A61C24]">
                  MATERIAL LIBRARY · 20 项核心工艺检索库
                </p>
                <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#171717] leading-[1.15]">
                  八大专业体系，<br />
                  把 25 年工艺沉淀变成可检索标准
                </h1>
                <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                  支持按专业分类、应用场景与 10 项性能标签组合筛选；点开详情即可查看{" "}
                  <strong className="font-semibold text-[#171717]">现场避坑提示</strong>、
                  <strong className="font-semibold text-[#171717]">并排参数对比</strong>{" "}
                  及自动关联的真实落地案例。
                </p>
              </div>
              <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
                <div className="px-4 py-2.5 rounded-lg bg-white border border-[#E5E3DC] text-xs text-[#57534E]">
                  当前匹配{" "}
                  <span className="font-mono-tech text-sm font-semibold text-[#A61C24]">
                    {filteredMaterials.length}
                  </span>{" "}
                  / <span className="font-mono-tech">{MATERIALS_DATA.length}</span> 项材料
                </div>
              </div>
            </div>

            {/* Combinatorial Filter Bar */}
            <div className="bg-white border border-[#E5E3DC] rounded-lg p-4 sm:p-6 space-y-4">
              {/* Row 0: Search + Sort + Reset */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="搜索 SKU、发光字、灯箱、文化墙、Ra≥95..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#E5E3DC] bg-[#FAF9F6] text-sm text-[#171717] placeholder:text-[#78716C] focus:outline-none focus:border-[#A61C24]"
                  />
                </div>
                <select
                  aria-label="排序方式"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="px-3.5 py-2.5 rounded-md border border-[#E5E3DC] bg-[#FAF9F6] text-sm text-[#171717] focus:outline-none focus:border-[#A61C24]"
                >
                  <option value="default">排序：默认推荐</option>
                  <option value="warranty-desc">排序：质保年限优先</option>
                  <option value="price-asc">排序：参考造价从低到高</option>
                  <option value="price-desc">排序：参考造价从高到低</option>
                </select>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#E5E3DC] bg-white text-xs font-semibold text-[#57534E] hover:text-[#A61C24] hover:border-[#A61C24] transition-colors shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    重置
                  </button>
                )}
              </div>

              {/* Row 1: 8 Categories */}
              <div className="space-y-1.5 pt-2 border-t border-[#E5E3DC]/70">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#57534E]">
                  专业分类 · 8 SYSTEMS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCategory("全部")}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                      category === "全部"
                        ? "bg-[#171717] text-white border-[#171717]"
                        : "bg-[#FAF9F6] text-[#57534E] border-[#E5E3DC] hover:border-[#171717]/40 hover:text-[#171717]"
                    }`}
                  >
                    全部 <span className="font-mono-tech opacity-70">{MATERIALS_DATA.length}</span>
                  </button>
                  {MATERIAL_CATEGORIES.map((c) => {
                    const active = category === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(active ? "全部" : c)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                          active
                            ? "bg-[#A61C24] text-white border-[#A61C24]"
                            : "bg-[#FAF9F6] text-[#57534E] border-[#E5E3DC] hover:border-[#171717]/40 hover:text-[#171717]"
                        }`}
                      >
                        {c} <span className="font-mono-tech opacity-75">{categoryCounts[c]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: 5 Scenarios */}
              <div className="space-y-1.5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#57534E]">
                  应用场景 · SCENARIOS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setScenario("全部")}
                    className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                      scenario === "全部"
                        ? "bg-[#171717] text-white border-[#171717]"
                        : "bg-white text-[#57534E] border-[#E5E3DC] hover:border-[#171717]/40"
                    }`}
                  >
                    全部场景
                  </button>
                  {MATERIAL_SCENARIOS.map((s) => {
                    const active = scenario === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setScenario(active ? "全部" : s)}
                        className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                          active
                            ? "bg-[#171717] text-white border-[#171717]"
                            : "bg-white text-[#57534E] border-[#E5E3DC] hover:border-[#171717]/40"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: 10 Performance Tags */}
              <div className="space-y-1.5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#57534E]">
                  性能标签 · SPECS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTag("全部")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                      activeTag === "全部"
                        ? "bg-[#171717] text-white border-[#171717]"
                        : "bg-[#FAF9F6] text-[#57534E] border-[#E5E3DC] hover:border-[#171717]/40"
                    }`}
                  >
                    全部标签
                  </button>
                  {MATERIAL_TAGS.map((t) => {
                    const active = activeTag === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setActiveTag(active ? "全部" : t)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                          active
                            ? "bg-[#A61C24] text-white border-[#A61C24]"
                            : "bg-[#FAF9F6] text-[#57534E] border-[#E5E3DC] hover:border-[#A61C24]/50 hover:text-[#A61C24]"
                        }`}
                      >
                        <Hash className="w-2.5 h-2.5" />
                        {t}
                        <span className="font-mono-tech opacity-75">{tagCounts[t]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Material Cards Grid */}
        <section className="bg-white py-12 sm:py-16 border-b border-[#E5E3DC]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
            {filteredMaterials.length === 0 ? (
              <div className="rounded-lg border border-dashed border-[#E5E3DC] bg-[#FAF9F6] py-16 text-center space-y-4">
                <p className="font-editorial text-xl text-[#171717]">未找到同时满足当前条件的材料</p>
                <p className="text-sm text-[#57534E]">建议放宽部分标签或清空关键词重试。</p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#171717] text-white text-xs font-semibold hover:bg-[#A61C24] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重置全部筛选
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMaterials.map((m) => {
                  const saved = hasMaterial(m.sku);
                  const caseMatches = matchCasesForMaterial(m, allCases, 1);
                  return (
                    <article
                      key={m.sku}
                      className="group rounded-lg border border-[#E5E3DC] bg-white hover:border-[#171717]/40 transition-colors flex flex-col overflow-hidden"
                    >
                      {/* Visual: Real WebP diagram/photo OR bespoke CAD SVG Blueprint */}
                      <div
                        onClick={() => {
                          setCompareItem(null);
                          setDetailItem(m);
                        }}
                        className="relative aspect-[16/10] bg-[#141414] overflow-hidden cursor-pointer border-b border-[#E5E3DC]"
                      >
                        {m.image ? (
                          <>
                            <img
                              src={m.image}
                              alt={`${m.name} 工艺实景与剖面 - 东方和平`}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            />
                            <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 border border-white/15 font-mono-tech text-[10px] font-medium text-[#D4A843]">
                              {m.sku}
                            </div>
                          </>
                        ) : (
                          <MaterialCadDiagram variant={m.cadVariant} sku={m.sku} specLabel={m.specLabel} />
                        )}
                        <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-white/92 text-[#171717] text-[10px] font-semibold">
                          {m.tier}
                        </div>
                      </div>

                      {/* Body */}
                      <div className="p-5 flex-1 flex flex-col gap-4">
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-medium text-[#A61C24]">{m.category}</div>
                          <h2
                            onClick={() => {
                              setCompareItem(null);
                              setDetailItem(m);
                            }}
                            className="font-editorial text-xl font-semibold text-[#171717] leading-snug cursor-pointer group-hover:text-[#A61C24] transition-colors"
                          >
                            {m.name}
                          </h2>
                          <p className="text-xs text-[#57534E] leading-relaxed line-clamp-2">{m.summary}</p>
                        </div>

                        {/* 3-row hairline spec summary */}
                        <div className="border-t border-[#E5E3DC] divide-y divide-[#E5E3DC] text-xs">
                          <div className="py-2 flex items-center justify-between gap-2">
                            <span className="text-[#57534E]">质保承诺</span>
                            <span className="font-medium text-[#171717] text-right">{m.warranty}</span>
                          </div>
                          <div className="py-2 flex items-center justify-between gap-2">
                            <span className="text-[#57534E]">参考造价</span>
                            <span className="font-mono-tech font-medium text-[#171717] text-right">
                              {m.priceRange}
                            </span>
                          </div>
                          <div className="py-2 flex items-center justify-between gap-2">
                            <span className="text-[#57534E]">代表案例</span>
                            <span className="text-[#171717] truncate max-w-[170px] text-right">
                              {caseMatches[0]?.title || "多项落地工程"}
                            </span>
                          </div>
                        </div>

                        {/* Clickable reverse-lookup performance tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {m.tags.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setActiveTag(activeTag === t ? "全部" : t)}
                              className={`text-[10px] font-medium px-2 py-0.5 rounded border transition-colors ${
                                activeTag === t
                                  ? "bg-[#A61C24] text-white border-[#A61C24]"
                                  : "bg-[#FAF9F6] text-[#57534E] border-[#E5E3DC] hover:border-[#A61C24]/50 hover:text-[#A61C24]"
                              }`}
                            >
                              #{t}
                            </button>
                          ))}
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-auto pt-3 border-t border-[#E5E3DC] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setCompareItem(null);
                              setDetailItem(m);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] hover:text-[#A61C24] transition-colors"
                          >
                            查看参数与相似材料
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleToggleCart(m, e)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors shrink-0 ${
                              saved
                                ? "bg-[#A61C24] text-white border-[#A61C24]"
                                : "bg-[#FAF9F6] text-[#171717] border-[#E5E3DC] hover:border-[#171717]"
                            }`}
                          >
                            {saved ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                            {saved ? "已入选材单" : "加入选材单"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Compact SEO FAQ Accordion */}
        <section className="bg-[#FAF9F6] py-14 sm:py-16">
          <div className="max-w-[960px] mx-auto px-4 sm:px-8 space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A61C24]">
                FAQ · 选型常见问答
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#171717]">
                材料选型与验收指南
              </h2>
            </div>
            <div className="space-y-2.5">
              {faqList.map((f, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={idx} className="rounded-lg border border-[#E5E3DC] bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#171717]"
                    >
                      <span>{f.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#57534E] transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 pt-3 text-sm text-[#57534E] leading-relaxed border-t border-[#E5E3DC]/60">
                        {f.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Native <dialog> Material Detail + Side-by-Side Comparison Modal */}
      <dialog
        ref={modalRef}
        aria-labelledby="material-modal-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[90vh] rounded-xl bg-white text-[#171717] border border-[#E5E3DC] p-0 shadow-2xl overflow-hidden open:flex open:flex-col"
      >
        {detailItem && (
          <>
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#E5E3DC] bg-[#FAF9F6] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono-tech text-[11px] font-medium px-2 py-0.5 rounded bg-[#171717] text-[#D4A843]">
                    {detailItem.sku}
                  </span>
                  <span className="text-xs text-[#A61C24] font-medium">{detailItem.category}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#E5E3DC] text-[#57534E]">
                    {detailItem.tier}
                  </span>
                </div>
                <h2 id="material-modal-title" className="font-editorial text-xl sm:text-2xl font-semibold text-[#171717]">
                  {compareItem ? `并排对比：${detailItem.name} vs ${compareItem.name}` : detailItem.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!compareItem && (
                  <button
                    type="button"
                    onClick={() => handleToggleCart(detailItem)}
                    className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold border transition-colors ${
                      hasMaterial(detailItem.sku)
                        ? "bg-[#A61C24] text-white border-[#A61C24]"
                        : "bg-[#171717] text-white border-[#171717] hover:bg-[#A61C24] hover:border-[#A61C24]"
                    }`}
                  >
                    {hasMaterial(detailItem.sku) ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    {hasMaterial(detailItem.sku) ? "已入选材单" : "加入选材单"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => modalRef.current?.close()}
                  aria-label="关闭弹窗"
                  className="p-2 rounded-md border border-[#E5E3DC] bg-white text-[#57534E] hover:text-[#171717] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {compareItem ? (
                /* ── Side-by-Side Comparison View ── */
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-[#57534E]">横向对比两项工艺的核心参数、参考造价与现场避坑重点</p>
                    <button
                      type="button"
                      onClick={() => setCompareItem(null)}
                      className="px-3 py-1.5 rounded-md border border-[#E5E3DC] bg-[#FAF9F6] text-xs font-semibold text-[#171717] hover:border-[#171717]"
                    >
                      ← 返回详情
                    </button>
                  </div>

                  <div className="overflow-x-auto border border-[#E5E3DC] rounded-lg">
                    <table className="w-full text-sm border-collapse min-w-[560px]">
                      <thead>
                        <tr className="bg-[#FAF9F6] border-b border-[#E5E3DC] text-left">
                          <th className="p-3.5 text-xs font-mono-tech text-[#57534E] w-28">对比维度</th>
                          <th className="p-3.5 font-editorial text-base font-semibold text-[#171717]">
                            <span className="font-mono-tech text-[10px] text-[#A61C24] block">{detailItem.sku}</span>
                            {detailItem.name}
                          </th>
                          <th className="p-3.5 font-editorial text-base font-semibold text-[#171717]">
                            <span className="font-mono-tech text-[10px] text-[#A61C24] block">{compareItem.sku}</span>
                            {compareItem.name}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E3DC] text-xs">
                        <tr>
                          <td className="p-3.5 font-medium text-[#57534E]">业务层级</td>
                          <td className="p-3.5 text-[#171717]">{detailItem.tier}</td>
                          <td className="p-3.5 text-[#171717]">{compareItem.tier}</td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium text-[#57534E]">参考造价</td>
                          <td className="p-3.5 font-mono-tech font-medium text-[#171717]">{detailItem.priceRange}</td>
                          <td className="p-3.5 font-mono-tech font-medium text-[#171717]">{compareItem.priceRange}</td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium text-[#57534E]">质保承诺</td>
                          <td className="p-3.5 text-[#171717] font-semibold">{detailItem.warranty}</td>
                          <td className="p-3.5 text-[#171717] font-semibold">{compareItem.warranty}</td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium text-[#57534E]">防火/环保</td>
                          <td className="p-3.5 text-[#171717]">{detailItem.fireEcoRating}</td>
                          <td className="p-3.5 text-[#171717]">{compareItem.fireEcoRating}</td>
                        </tr>
                        {[0, 1, 2, 3].map((idx) => (
                          <tr key={idx}>
                            <td className="p-3.5 font-medium text-[#57534E]">
                              工程参数 0{idx + 1}
                            </td>
                            <td className="p-3.5 text-[#171717]">
                              {detailItem.specs[idx] ? (
                                <>
                                  <span className="font-semibold text-[#57534E]">{detailItem.specs[idx].label}：</span>
                                  {detailItem.specs[idx].value}
                                </>
                              ) : (
                                "—"
                              )}
                            </td>
                            <td className="p-3.5 text-[#171717]">
                              {compareItem.specs[idx] ? (
                                <>
                                  <span className="font-semibold text-[#57534E]">{compareItem.specs[idx].label}：</span>
                                  {compareItem.specs[idx].value}
                                </>
                              ) : (
                                "—"
                              )}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-[#FAF9F6]">
                          <td className="p-3.5 font-medium text-[#A61C24]">现场避坑</td>
                          <td className="p-3.5 text-[#57534E] leading-relaxed">{detailItem.pitfallWarning}</td>
                          <td className="p-3.5 text-[#57534E] leading-relaxed">{compareItem.pitfallWarning}</td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium text-[#57534E]">加入选材单</td>
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => handleToggleCart(detailItem)}
                              className={`px-3 py-1.5 rounded-md text-xs font-semibold border ${
                                hasMaterial(detailItem.sku)
                                  ? "bg-[#A61C24] text-white border-[#A61C24]"
                                  : "bg-[#171717] text-white border-[#171717]"
                              }`}
                            >
                              {hasMaterial(detailItem.sku) ? "已入选材单" : "+ 加入此项"}
                            </button>
                          </td>
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => handleToggleCart(compareItem)}
                              className={`px-3 py-1.5 rounded-md text-xs font-semibold border ${
                                hasMaterial(compareItem.sku)
                                  ? "bg-[#A61C24] text-white border-[#A61C24]"
                                  : "bg-[#171717] text-white border-[#171717]"
                              }`}
                            >
                              {hasMaterial(compareItem.sku) ? "已入选材单" : "+ 加入此项"}
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                /* ── Standard Detail View ── */
                <>
                  {/* Top Split: Visual + Pitfall Callout */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-6 aspect-[16/10] rounded-lg overflow-hidden bg-[#141414] border border-[#E5E3DC]">
                      {detailItem.image ? (
                        <img
                          src={detailItem.image}
                          alt={detailItem.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <MaterialCadDiagram
                          variant={detailItem.cadVariant}
                          sku={detailItem.sku}
                          specLabel={detailItem.specLabel}
                        />
                      )}
                    </div>
                    <div className="md:col-span-6 flex flex-col justify-between gap-4">
                      <p className="text-sm text-[#57534E] leading-relaxed">{detailItem.summary}</p>
                      <div className="p-4 rounded-lg border-l-4 border-[#A61C24] bg-[#FAF9F6] space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#A61C24]">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          东方和平 20 年现场避坑提示
                        </div>
                        <p className="text-xs text-[#171717] leading-relaxed">{detailItem.pitfallWarning}</p>
                      </div>
                    </div>
                  </div>

                  {/* 2x2 Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC]">
                      <div className="text-[10px] text-[#57534E] mb-1">参考造价</div>
                      <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[#171717]">
                        {detailItem.priceRange}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC]">
                      <div className="text-[10px] text-[#57534E] mb-1">质保标准</div>
                      <div className="text-xs sm:text-sm font-semibold text-[#A61C24] flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        {detailItem.warranty}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC]">
                      <div className="text-[10px] text-[#57534E] mb-1">防火 / 环保等级</div>
                      <div className="font-mono-tech text-xs font-semibold text-[#171717]">
                        {detailItem.fireEcoRating}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC]">
                      <div className="text-[10px] text-[#57534E] mb-1">匹配真实案例</div>
                      <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[#171717]">
                        {detailRelatedCases.length}+ 个项目
                      </div>
                    </div>
                  </div>

                  {/* 4 Engineering Spec Boxes */}
                  <div className="space-y-2.5">
                    <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                      ENGINEERING SPECIFICATIONS · 工程技术参数
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {detailItem.specs.map((sp, i) => (
                        <div key={i} className="p-3.5 rounded-lg border border-[#E5E3DC] bg-white space-y-1">
                          <div className="text-[11px] font-semibold text-[#57534E]">{sp.label}</div>
                          <div className="text-xs sm:text-sm text-[#171717] font-medium">{sp.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reverse-filter Tags + Copyable XHS blurb */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-5 space-y-2">
                      <div className="text-[11px] font-semibold text-[#57534E]">点击标签反向筛选检索库：</div>
                      <div className="flex flex-wrap gap-1.5">
                        {detailItem.tags.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setActiveTag(t);
                              modalRef.current?.close();
                            }}
                            className="text-xs px-2.5 py-1 rounded bg-[#FAF9F6] border border-[#E5E3DC] text-[#171717] hover:border-[#A61C24] hover:text-[#A61C24] transition-colors"
                          >
                            #{t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-7 p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#A61C24] flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" />
                          小红书科普文案
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const txt = `${detailItem.xhsTitle}\n\n${detailItem.xhsBody}\n\n${detailItem.xhsTags
                              .map((x) => `#${x}`)
                              .join(" ")}`;
                            navigator.clipboard?.writeText(txt);
                            toast.success("已复制科普文案与话题标签！");
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#171717] text-white text-[11px] font-semibold hover:bg-[#A61C24] transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                          一键复制
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-[#171717]">{detailItem.xhsTitle}</p>
                    </div>
                  </div>

                  {/* Auto-matched Real Cases */}
                  {detailRelatedCases.length > 0 && (
                    <div className="space-y-3">
                      <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                        MATCHED CASES · 东方和平真实应用案例
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {detailRelatedCases.map((c) => (
                          <Link
                            key={c.id}
                            href={`/case/${c.id}`}
                            onClick={() => modalRef.current?.close()}
                            className="group rounded-lg overflow-hidden border border-[#E5E3DC] bg-white hover:border-[#A61C24]/50 transition-colors"
                          >
                            <div className="aspect-[4/3] bg-[#141414] overflow-hidden relative">
                              <img
                                src={c.image}
                                alt={c.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[9px] font-mono-tech flex items-center gap-0.5">
                                <MapPin className="w-2.5 h-2.5" />
                                {c.province || "全国"}
                              </span>
                            </div>
                            <p className="p-2 text-[11px] font-semibold text-[#171717] line-clamp-1 group-hover:text-[#A61C24]">
                              {c.title}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Similar / Alternative / Pairing Materials */}
                  {detailSimilar.length > 0 && (
                    <div className="space-y-3 pt-2 border-t border-[#E5E3DC]">
                      <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                        SIMILAR &amp; ALTERNATIVE · 相似平替与组合推荐
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {detailSimilar.map(({ material: sim, kind }) => (
                          <div
                            key={sim.sku}
                            className="p-4 rounded-lg border border-[#E5E3DC] bg-[#FAF9F6] flex flex-col justify-between gap-3"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono-tech text-[10px] font-medium text-[#57534E]">
                                  {sim.sku} · {sim.category}
                                </span>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white border border-[#E5E3DC] text-[#A61C24]">
                                  {kind}
                                </span>
                              </div>
                              <p className="text-sm font-semibold text-[#171717]">{sim.name}</p>
                              <p className="font-mono-tech text-[11px] text-[#57534E]">
                                {sim.priceRange} · {sim.warranty}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setDetailItem(sim)}
                                className="flex-1 py-1.5 rounded border border-[#E5E3DC] bg-white text-xs font-medium text-[#171717] hover:border-[#171717] transition-colors"
                              >
                                切换查看详情
                              </button>
                              <button
                                type="button"
                                onClick={() => setCompareItem(sim)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#171717] text-white text-xs font-semibold hover:bg-[#A61C24] transition-colors"
                              >
                                <Columns2 className="w-3.5 h-3.5" />
                                并排对比
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </dialog>

      <Footer />
    </div>
  );
}
