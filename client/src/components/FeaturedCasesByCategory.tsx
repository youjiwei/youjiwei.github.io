/**
 * FeaturedCasesByCategory
 * 首页分类精选案例展示区
 * 设计风格：苹果 macOS 风格 · 深色底 · Tab 切换 · 大图卡片
 * 展示核心类别：博物馆 / 主题展览 / 沉浸式体验 / 纪念馆 / 专题展馆
 */

import { useState, useMemo } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { CaseItem } from "@/const";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  allCases: CaseItem[];
}

// 核心展陈类别配置
const CORE_CATEGORIES = [
  {
    key: "博物馆",
    label: "博物馆",
    en: "MUSEUM",
    color: "from-blue-600 to-indigo-700",
    accent: "text-blue-400",
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    desc: "国家级博物馆陈列设计与施工，文物级精度交付",
  },
  {
    key: "主题展览",
    label: "主题展览",
    en: "THEMED EXHIBITION",
    color: "from-red-600 to-rose-700",
    accent: "text-red-400",
    badge: "bg-red-500/20 text-red-300 border-red-500/30",
    desc: "重大历史主题、成就展、国家级政治文化展陈",
  },
  {
    key: "沉浸式体验",
    label: "沉浸式体验",
    en: "IMMERSIVE EXPERIENCE",
    color: "from-amber-500 to-orange-600",
    accent: "text-amber-400",
    badge: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    desc: "数字声光电融合，全感官沉浸式艺术剧场空间",
  },
  {
    key: "纪念馆",
    label: "纪念馆",
    en: "MEMORIAL HALL",
    color: "from-emerald-600 to-teal-700",
    accent: "text-emerald-400",
    badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    desc: "红色革命历史、战役纪念、党史教育基地展陈",
  },
  {
    key: "专题展馆",
    label: "专题展馆",
    en: "SPECIAL EXHIBITION",
    color: "from-purple-600 to-violet-700",
    accent: "text-purple-400",
    badge: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    desc: "文化遗产、非遗、摄影展、公益专题展览策划与制作",
  },
  {
    key: "标识导视",
    label: "标识导视",
    en: "SIGNAGE & WAYFINDING",
    color: "from-cyan-600 to-sky-700",
    accent: "text-cyan-400",
    badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    desc: "高空楼体大字、外立面视觉系统、室内外标识导向系统制作与安装",
  },
];

export default function FeaturedCasesByCategory({ allCases }: Props) {
  const [activeCategory, setActiveCategory] = useState("博物馆");
  const [, setLocation] = useLocation();

  const activeCfg = CORE_CATEGORIES.find((c) => c.key === activeCategory)!;

  // 标识导视类别优先展示的案例 ID（高空楼体大字、银行外立面、大学楼体等标志性作品）
  const SIGNAGE_PRIORITY_IDS = ["2", "34", "37", "20", "33", "19"];

  // 当前类别的案例（最多展示6个）
  const displayCases = useMemo(() => {
    const filtered = allCases.filter((c) => c.category === activeCategory);
    if (activeCategory === "标识导视") {
      // 优先展示指定 ID的标志性案例
      const priority = SIGNAGE_PRIORITY_IDS
        .map(id => filtered.find(c => c.id === id))
        .filter(Boolean) as typeof filtered;
      const rest = filtered.filter(c => !SIGNAGE_PRIORITY_IDS.includes(c.id));
      return [...priority, ...rest].slice(0, 6);
    }
    return filtered.slice(0, 6);
  }, [allCases, activeCategory]);

  // 各类别案例数量
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    CORE_CATEGORIES.forEach((cat) => {
      m[cat.key] = allCases.filter((c) => c.category === cat.key).length;
    });
    return m;
  }, [allCases]);

  return (
    <section className="py-24 bg-[#0A0A0A] text-white border-t border-white/5 overflow-hidden">
      <div className="container space-y-12">

        {/* 区块标题 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              FEATURED PROJECTS · 核心业务方向
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              精选案例 · 按类别探索
            </h2>
            <p className="text-sm text-white/50 max-w-lg leading-relaxed">
              从国家级博物馆到沉浸式数字剧场，东方和平深耕五大核心展陈领域，每一类均有标杆案例可查。
            </p>
          </div>
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-white/70 text-xs font-medium hover:bg-white/5 hover:text-white transition-all self-start md:self-auto shrink-0"
          >
            浏览全部 111 个案例
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 类别 Tab 导航 */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {CORE_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 border ${
                activeCategory === cat.key
                  ? `bg-white text-black border-white shadow-lg`
                  : `bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`
              }`}
            >
              {cat.label}
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                  activeCategory === cat.key
                    ? "bg-black/10 text-black/60"
                    : "bg-white/10 text-white/50"
                }`}
              >
                {counts[cat.key]}
              </span>
            </button>
          ))}
        </div>

        {/* 类别描述条 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + "-desc"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-3"
          >
            <span className={`text-xs font-semibold tracking-widest uppercase ${activeCfg.accent}`}>
              {activeCfg.en}
            </span>
            <span className="w-px h-3 bg-white/20" />
            <span className="text-xs text-white/40">{activeCfg.desc}</span>
          </motion.div>
        </AnimatePresence>

        {/* 案例卡片网格 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {displayCases.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.23, 1, 0.32, 1] }}
                onClick={() => setLocation(`/case/${item.id}`)}
                className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer"
              >
                {/* 全幅图片 + 叠加信息 */}
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  {/* 模糊底层 */}
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                  />
                  {/* 主图 */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="relative z-10 w-full h-full object-contain opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                  />

                  {/* 顶部：类别 + 年份 */}
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                    <div className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-sm ${activeCfg.badge}`}>
                      {item.category}
                    </div>
                    {item.year && (
                      <div className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/40 text-white/70 backdrop-blur-sm border border-white/10">
                        {item.year}
                      </div>
                    )}
                  </div>

                  {/* 底部渐变遮罩 + 标题 + 工艺标签 */}
                  <div className="absolute inset-x-0 bottom-0 z-20 pt-10 pb-4 px-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                    {/* 省份 */}
                    {item.province && (
                      <div className="mb-1">
                        <span className="text-[10px] font-medium text-white/50 tracking-wide">
                          {item.province}
                        </span>
                      </div>
                    )}
                    {/* 标题 */}
                    <h3 className="text-[14px] font-semibold leading-snug tracking-[-0.01em] text-white line-clamp-2 mb-2">
                      {item.title}
                    </h3>
                    {/* 工艺标签行 */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {item.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/12 text-white/85 backdrop-blur-sm border border-white/18"
                          >
                            {tech}
                          </span>
                        ))}
                        {item.technologies.length > 3 && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/8 text-white/60">
                            +{item.technologies.length - 3}
                          </span>
                        )}
                      </div>
                      <span className={`text-[10px] font-semibold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity ${activeCfg.accent}`}>
                        工艺详情
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* 底部：查看该类别全部案例 */}
        <div className="flex justify-center pt-2">
          <button
            onClick={() => setLocation(`/cases?category=${encodeURIComponent(activeCategory)}`)}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r ${activeCfg.color} text-white hover:opacity-90 transition-opacity shadow-lg`}
          >
            查看全部「{activeCategory}」案例（{counts[activeCategory]} 个）
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
