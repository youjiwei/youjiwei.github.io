import { useState, useMemo, useEffect } from "react";
import { generateAllCases, CaseItem } from "@/const";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Search,
  ChevronRight,
  RotateCcw,
  Info,
  Calendar,
  MapPin,
  Briefcase,
  Cpu,
  Plus,
  Check,
} from "lucide-react";
import { Building2, Tent, Signpost, Layers, Wrench } from "lucide-react";
import { useLocation } from "wouter";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useBrief } from "@/contexts/BriefContext";
import { toast } from "sonner";

// 解析 URL query string
function getQueryParam(key: string): string {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  return params.get(key) || "";
}

// 从 "2019年10月" / "2011年（改陈开放）" 等字符串中提取纯年份数字
function extractYear(yearStr: string): string {
  const m = yearStr.match(/(\d{4})/);
  return m ? m[1] : yearStr;
}

export default function Home() {
  useDocumentTitle({
    title: "项目案例库 | 东方和平展览展示中心",
    description:
      "东方和平展览展示案例中心，114个涵盖国家级展陈、数字多媒体、精密标识、LED亮化等领域的真实物理交付案例。",
    keywords: "东方和平案例,博物馆工程,数字展厅案例,楼体发光字,展览展示",
  });

  const allCases = useMemo(() => generateAllCases(), []);
  const { toggleCase, hasCase } = useBrief();

  const [selectedYear, setSelectedYear] = useState<string>("全部年份");
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const cat = getQueryParam("category");
    return cat || "全部类别";
  });
  const [selectedProvince, setSelectedProvince] = useState<string>("全部地点");
  const [selectedTech, setSelectedTech] = useState<string>("全部工艺");

  // 监听 URL 变化（wouter 跳转时同步 category 参数）
  useEffect(() => {
    const cat = getQueryParam("category");
    if (cat) setSelectedCategory(cat);
  }, []);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"all" | "featured">("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const PAGE_SIZE = 12;

  // 动态提取年份（提取纯数字年份，去重后降序）
  const years = useMemo(() => {
    const rawYears = allCases.map((c) => extractYear(c.year));
    const unique = Array.from(new Set(rawYears)).sort((a, b) => parseInt(b) - parseInt(a));
    return ["全部年份", ...unique];
  }, [allCases]);

  // 工艺技术列表（固定顺序）
  const technologies = ["全部工艺", "数实融合", "金属结构", "灯箱亮化", "智能控制", "精细工艺"];

  // 工艺计数
  const techCounts = useMemo(() => {
    const counts: Record<string, number> = { 全部工艺: allCases.length };
    technologies.slice(1).forEach((tech) => {
      counts[tech] = allCases.filter((c) => c.technologies.includes(tech as any)).length;
    });
    return counts;
  }, [allCases]);

  // 动态提取省份
  const provinces = useMemo(() => {
    const all = allCases.map((c) => c.province).filter(Boolean);
    const unique = Array.from(new Set(all)).sort((a, b) =>
      a.localeCompare(b, "zh-Hans-CN")
    );
    return ["全部地点", ...unique];
  }, [allCases]);

  // 动态提取类别
const categories = useMemo(() => {
  const all = allCases.map((c) => c.category).filter(Boolean);
  const unique = Array.from(new Set(all)).sort((a, b) =>
    a.localeCompare(b, "zh-Hans-CN")
  );
  return ["全部类别", ...unique];
}, [allCases]);

  // 大类配置（固定顺序 + 图标 + 描述）
  const CATEGORY_CONFIG: Record<string, { icon: React.ReactNode; desc: string; color: string; activeBg: string }> = {
    "全部类别": {
      icon: <Layers className="w-5 h-5" />,
      desc: "全部 114 个案例",
      color: "text-[#1d1d1f]",
      activeBg: "bg-[#1d1d1f] text-white",
    },
    "展馆展览": {
      icon: <Building2 className="w-5 h-5" />,
      desc: "博物馆·纪念馆·沉浸式",
      color: "text-[#C8102E]",
      activeBg: "bg-[#C8102E] text-white",
    },
    "标识导视": {
      icon: <Signpost className="w-5 h-5" />,
      desc: "楼体大字·导向系统",
      color: "text-cyan-600",
      activeBg: "bg-cyan-600 text-white",
    },
    "活动搭建": {
      icon: <Tent className="w-5 h-5" />,
      desc: "舞台·展台·活动现场",
      color: "text-rose-600",
      activeBg: "bg-rose-600 text-white",
    },
    "空间设计": {
      icon: <Layers className="w-5 h-5" />,
      desc: "企业展厅·商业空间",
      color: "text-amber-600",
      activeBg: "bg-amber-600 text-white",
    },
    "综合服务": {
      icon: <Wrench className="w-5 h-5" />,
      desc: "全流程综合交付",
      color: "text-emerald-600",
      activeBg: "bg-emerald-600 text-white",
    },
  };
  const ORDERED_CATEGORIES = ["全部类别", "展馆展览", "标识导视", "活动搭建", "空间设计", "综合服务"];

  // 类别计数
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 全部类别: allCases.length };
    categories.slice(1).forEach((cat) => {
      counts[cat] = allCases.filter((c) => c.category === cat).length;
    });
    return counts;
  }, [allCases, categories]);

  // 筛选条件变化时重置到第1页
  const resetPage = () => setCurrentPage(1);

  const hasFilter =
    selectedYear !== "全部年份" ||
    selectedCategory !== "全部类别" ||
    selectedProvince !== "全部地点" ||
    selectedTech !== "全部工艺" ||
    searchQuery !== "";

  const handleResetFilters = () => {
    setSelectedYear("全部年份");
    setSelectedCategory("全部类别");
    setSelectedProvince("全部地点");
    setSelectedTech("全部工艺");
    setSearchQuery("");
    setCurrentPage(1);
  };

  // 过滤逻辑
  const filteredCases = useMemo(() => {
    return allCases.filter((item) => {
      const itemYear = extractYear(item.year);
      const matchesYear =
        selectedYear === "全部年份" || itemYear === selectedYear;
      const matchesCategory =
        selectedCategory === "全部类别" || item.category === selectedCategory;
      const matchesProvince =
        selectedProvince === "全部地点" || item.province === selectedProvince;
      const matchesTech =
        selectedTech === "全部工艺" || item.technologies.includes(selectedTech as any);
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.province?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === "all" || item.isFeatured;
      return (
        matchesYear &&
        matchesCategory &&
        matchesProvince &&
        matchesTech &&
        matchesSearch &&
        matchesTab
      );
    });
  }, [allCases, selectedYear, selectedCategory, selectedProvince, selectedTech, searchQuery, activeTab]);

  // 分页后的案例
  const totalPages = Math.max(1, Math.ceil(filteredCases.length / PAGE_SIZE));
  const pagedCases = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredCases.slice(start, start + PAGE_SIZE);
  }, [filteredCases, currentPage, PAGE_SIZE]);

  const [, setLocation] = useLocation();
  const handleOpenDetail = (item: CaseItem) => {
    setLocation(`/case/${item.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1d1d1f]">
      <Navbar />

      <main className="flex-1 py-12 bg-white pt-[calc(52px+3rem)]">
        <div className="container space-y-10">

          {/* 标题区 */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e5e5ea] pb-6">
            <div>
              <div className="section-eyebrow mb-2">PROJECT PORTFOLIO</div>
              <h1 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#1d1d1f]">
                项目案例
              </h1>
            </div>
            {/* 全部 / 精选 切换 */}
            <div className="flex bg-[#f5f5f7] p-1 rounded-full border border-[#e5e5ea] self-start md:self-auto">
              <button
                onClick={() => { setActiveTab("all"); resetPage(); }}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 ${
                  activeTab === "all"
                    ? "bg-white text-[#1d1d1f] shadow-sm"
                    : "text-[#6e6e73] hover:text-[#1d1d1f]"
                }`}
              >
                全部案例 ({allCases.length})
              </button>
              <button
                onClick={() => { setActiveTab("featured"); resetPage(); }}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all duration-200 ${
                  activeTab === "featured"
                    ? "bg-white text-[#1d1d1f] shadow-sm"
                    : "text-[#6e6e73] hover:text-[#1d1d1f]"
                }`}
              >
                精选案例 ({allCases.filter((c) => c.isFeatured).length})
              </button>
            </div>
          </div>

          {/* 筛选区 */}
          <div className="space-y-5">

            {/* 搜索栏 + 重置 */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#f5f5f7] rounded-2xl border border-[#e5e5ea] p-4">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="搜索展馆名称..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); resetPage(); }}
                  className="w-full px-3.5 py-2 pl-9 rounded-xl border border-[#e5e5ea] bg-white text-[14px] text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-1 focus:ring-[#C8102E] focus:border-[#C8102E] transition-all"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground/60" />
              </div>
              {hasFilter && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1.5 text-[12px] text-[#C8102E] hover:text-[#a50d26] transition-all bg-[#C8102E]/06 px-3 py-2 rounded-xl border border-[#C8102E]/15 self-start md:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重置筛选
                </button>
              )}
            </div>

            {/* 年份胶囊 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-semibold text-muted-foreground min-w-[56px] flex items-center gap-1 shrink-0">
                <Calendar className="w-3.5 h-3.5" /> 年份
              </span>
              <div className="flex-1 overflow-x-auto no-scrollbar">
                <div className="flex gap-2 pb-1 pr-4">
                  {years.map((year) => (
                    <button
                      key={year}
                      onClick={() => { setSelectedYear(year); resetPage(); }}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all duration-200 ${
                        selectedYear === year
                          ? "bg-[#C8102E] text-white shadow-sm"
                          : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5ea] hover:text-[#1d1d1f]"
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 类别胶囊 */}
            {/* 类别卡片式筛选标签 */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5" /> 类别
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {ORDERED_CATEGORIES.map((cat) => {
                  const cfg = CATEGORY_CONFIG[cat];
                  const isActive = selectedCategory === cat;
                  const count = cat === "全部类别" ? allCases.length : (categoryCounts[cat] ?? 0);
                  return (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); resetPage(); }}
                      className={`relative flex flex-col items-center gap-1.5 px-3 py-3 rounded-2xl border-2 transition-all duration-200 text-center group ${
                        isActive
                          ? `${cfg.activeBg} border-transparent shadow-md scale-[1.03]`
                          : `bg-[#f5f5f7] border-transparent hover:border-[#e5e5ea] hover:bg-white hover:shadow-sm`
                      }`}
                    >
                      {/* 图标 */}
                      <span className={`transition-colors ${isActive ? "text-white" : cfg.color}`}>
                        {cfg.icon}
                      </span>
                      {/* 类别名 */}
                      <span className={`text-[12px] font-semibold leading-tight ${isActive ? "text-white" : "text-[#1d1d1f]"}`}>
                        {cat}
                      </span>
                      {/* 描述 */}
                      <span className={`text-[10px] leading-tight hidden sm:block ${isActive ? "text-white/80" : "text-[#6e6e73]"}`}>
                        {cfg.desc}
                      </span>
                      {/* 数量角标 */}
                      <span className={`absolute top-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                        isActive ? "bg-white/25 text-white" : "bg-[#e5e5ea] text-[#6e6e73]"
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 工艺技术胶囊 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-semibold text-muted-foreground min-w-[56px] flex items-center gap-1 shrink-0">
                <Cpu className="w-3.5 h-3.5" /> 工艺
              </span>
              <div className="flex-1 overflow-x-auto no-scrollbar">
                <div className="flex gap-2 pb-1 pr-4">
                  {technologies.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => { setSelectedTech(tech); resetPage(); }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all duration-200 ${
                        selectedTech === tech
                          ? "bg-[#C8102E] text-white shadow-sm"
                          : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5ea] hover:text-[#1d1d1f]"
                      }`}
                    >
                      {tech}
                      {tech !== "全部工艺" && (
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none ${
                            selectedTech === tech
                              ? "bg-white/20 text-white"
                              : "bg-[#e5e5ea] text-[#6e6e73]"
                          }`}
                        >
                          {techCounts[tech] ?? 0}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 地点胶囊 */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs font-semibold text-muted-foreground min-w-[56px] flex items-center gap-1 shrink-0">
                <MapPin className="w-3.5 h-3.5" /> 地点
              </span>
              <div className="flex-1 overflow-x-auto no-scrollbar">
                <div className="flex gap-2 pb-1 pr-4">
                  {provinces.map((prov) => (
                    <button
                      key={prov}
                      onClick={() => { setSelectedProvince(prov); resetPage(); }}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all duration-200 ${
                        selectedProvince === prov
                          ? "bg-[#C8102E] text-white shadow-sm"
                          : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5ea] hover:text-[#1d1d1f]"
                      }`}
                    >
                      {prov}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 结果统计 */}
            <div className="flex items-center gap-2 pt-1 border-t border-[#e5e5ea] text-[12px] text-[#6e6e73]">
              <Info className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                找到{" "}
                <strong className="text-[#1d1d1f] font-semibold">
                  {filteredCases.length}
                </strong>{" "}
                个案例
                {searchQuery && `，包含关键词"${searchQuery}"`}
                {selectedYear !== "全部年份" && `，年份：${selectedYear}`}
                {selectedCategory !== "全部类别" && `，类别：${selectedCategory}`}
                {selectedProvince !== "全部地点" && `，地点：${selectedProvince}`}
                {selectedTech !== "全部工艺" && `，工艺：${selectedTech}`}
                {filteredCases.length > 0 && `，第 ${currentPage}/${totalPages} 页`}
              </span>
            </div>
          </div>

          {/* 案例网格展示 */}
          {pagedCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {pagedCases.map((item) => {
                const inBrief = hasCase(item.id);
                return (
                      <article
                        key={item.id}
                        onClick={() => handleOpenDetail(item)}
                        className="group relative overflow-hidden rounded-lg cursor-pointer bg-white border border-[#E5E3DC] hover:border-[#A61C24]/50 transition-colors"
                      >
                        {/* 图片区（移除冗余模糊背景 img，杜绝空 src） */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#141414]">
                          <img
                            src={item.image}
                            alt={
                              item.imageAlt ||
                              `${item.title} - 东方和平展陈案例`
                            }
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          />

                          {/* 省份 + 年份标签 + 加入简报按钮 */}
                          <div className="absolute top-3 inset-x-3 z-20 flex items-start justify-between gap-2">
                            <div className="flex gap-1.5 flex-wrap">
                              {item.province && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-black/65 text-white/95 backdrop-blur-sm">
                                  {item.province}
                                </span>
                              )}
                              <span className="font-mono-tech px-2 py-0.5 rounded text-[10px] font-medium bg-[#A61C24]/90 text-white backdrop-blur-sm">
                                {extractYear(item.year)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const added = toggleCase({
                                  id: item.id,
                                  title: item.title,
                                  category: item.category,
                                  year: extractYear(item.year),
                                  province: item.province,
                                });
                                toast.success(added ? "已加入方案简报" : "已从方案简报移除");
                              }}
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold backdrop-blur-sm border transition-colors shrink-0 ${
                                inBrief
                                  ? "bg-[#A61C24] text-white border-[#A61C24]"
                                  : "bg-black/65 text-white border-white/20 hover:bg-[#A61C24] hover:border-[#A61C24]"
                              }`}
                            >
                              {inBrief ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              {inBrief ? "已加简报" : "简报"}
                            </button>
                          </div>

                          {/* 底部渐变遮罩 */}
                          <div className="absolute inset-x-0 bottom-0 z-20 pt-16 pb-3.5 px-4 bg-gradient-to-t from-black/95 via-black/65 to-transparent">
                            <div className="mb-1">
                              <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-white/80 drop-shadow-sm">
                                {item.category}
                              </span>
                            </div>
                            <h3 className="text-[15px] font-semibold leading-snug text-white line-clamp-2 mb-2 drop-shadow-sm">
                              {item.title}
                            </h3>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex flex-wrap gap-1">
                                {item.technologies.slice(0, 3).map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/15 text-white/95 backdrop-blur-sm border border-white/20"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                              <span className="flex items-center gap-0.5 text-[11px] font-semibold text-white/85 group-hover:text-white transition-colors shrink-0">
                                详情
                                <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* 卡片底部简介 */}
                        {item.description && (
                          <div className="px-4 py-3 bg-white">
                            <p className="text-[12px] text-[#57534E] leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                        )}
                      </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#f5f5f7] rounded-2xl border border-[#e5e5ea] p-16 text-center space-y-4">
              <h3 className="text-[17px] font-semibold text-[#1d1d1f]">
                没有找到匹配的案例
              </h3>
              <p className="text-[14px] text-[#6e6e73] max-w-md mx-auto">
                请尝试修改搜索关键词或调整筛选条件。
              </p>
              <button
                onClick={handleResetFilters}
                className="btn-brand text-[14px] px-5 py-2"
              >
                重置筛选
              </button>
            </div>
          )}

          {/* 数字分页器 */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1.5 pt-6 pb-2">
              {/* 上一页 */}
              <button
                onClick={() => { setCurrentPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                disabled={currentPage === 1}
                className="w-9 h-9 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] border border-[#e5e5ea]"
                aria-label="上一页"
              >
                ‹
              </button>

              {/* 全部页码 */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`w-9 h-9 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-200 ${
                    currentPage === page
                      ? 'bg-[#C8102E] text-white shadow-sm scale-105'
                      : 'bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] border border-[#e5e5ea]'
                  }`}
                  aria-label={`第 ${page} 页`}
                  aria-current={currentPage === page ? 'page' : undefined}
                >
                  {page}
                </button>
              ))}

              {/* 下一页 */}
              <button
                onClick={() => { setCurrentPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                disabled={currentPage === totalPages}
                className="w-9 h-9 flex items-center justify-center rounded-full text-[13px] font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5ea] hover:text-[#1d1d1f] border border-[#e5e5ea]"
                aria-label="下一页"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
