import { useMemo, useState, useEffect } from "react";
import { toast } from "sonner";
import { useParams, useLocation, Link } from "wouter";
import { generateAllCases } from "@/const";
import { XHS_COPY } from "@/xhs_copy";
import { useBrief } from "@/contexts/BriefContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, MapPin, Calendar, Tag, Cpu, ChevronRight, ExternalLink, BookOpen, Hash, Plus, Check } from "lucide-react";
import useDocumentTitle from "@/hooks/useDocumentTitle";

const SITE_ORIGIN = "https://dongfang-heping.netlify.app";

export default function CaseDetail() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { toggleCase, hasCase } = useBrief();
  const allCases = useMemo(() => generateAllCases(), []);
  const item = useMemo(() => allCases.find((c) => c.id === params.id), [allCases, params.id]);
  const [activeImg, setActiveImg] = useState(0);
  const [xhsExpanded, setXhsExpanded] = useState(false);
  const xhsCopy = XHS_COPY[params.id || ""];

  // Reset gallery index when switching between related cases
  useEffect(() => {
    setActiveImg(0);
    setXhsExpanded(false);
  }, [params.id]);

  // Related cases (same category first, excluding self) for strong SEO internal linking
  const relatedCases = useMemo(() => {
    if (!item) return [];
    return allCases
      .filter((c) => c.id !== item.id)
      .sort((a, b) => {
        const aScore = (a.category === item.category ? 3 : 0) + a.technologies.filter((t) => item.technologies.includes(t)).length;
        const bScore = (b.category === item.category ? 3 : 0) + b.technologies.filter((t) => item.technologies.includes(t)).length;
        return bScore - aScore;
      })
      .slice(0, 4);
  }, [allCases, item]);

  useDocumentTitle({
    title: item ? `${item.title} | ${item.category}案例 · 东方和平展览展示中心` : "案例详情 | 东方和平",
    description: item ? item.description.slice(0, 155) : "",
    keywords: item ? [...item.tags, ...item.technologies, item.province, item.category, "东方和平"].join(",") : "",
  });

  // Inject CreativeWork + BreadcrumbList JSON-LD and OG/canonical SEO tags per case
  useEffect(() => {
    if (!item) return;
    const url = `${SITE_ORIGIN}/case/${item.id}`;
    const heroAbs = `${SITE_ORIGIN}${item.image}`;

    const setMeta = (attr: "property" | "name", key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("property", "og:title", `${item.title} | 东方和平展览展示中心`);
    setMeta("property", "og:description", item.description.slice(0, 155));
    setMeta("property", "og:image", heroAbs);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:image", heroAbs);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          name: item.title,
          headline: item.title,
          description: item.description,
          url,
          image: (item.images && item.images.length > 0 ? item.images : [item.image]).map((img) => `${SITE_ORIGIN}${img}`),
          keywords: [...item.tags, ...item.technologies].join(", "),
          genre: item.category,
          dateCreated: item.year,
          contentLocation: {
            "@type": "Place",
            name: item.province || "中国",
          },
          creator: {
            "@type": "Organization",
            name: "北京东方和平展览展示中心",
            url: SITE_ORIGIN,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "首页", item: `${SITE_ORIGIN}/` },
            { "@type": "ListItem", position: 2, name: "项目案例库", item: `${SITE_ORIGIN}/cases` },
            { "@type": "ListItem", position: 3, name: item.title, item: url },
          ],
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "jsonld-case-detail";
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      document.getElementById("jsonld-case-detail")?.remove();
    };
  }, [item]);

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-[#6e6e73] text-lg">案例未找到</p>
            <button
              onClick={() => setLocation("/cases")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8102E] text-white text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" /> 返回案例库
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const images = item.images && item.images.length > 0 ? item.images : [item.image];
  const currentCaption = item.imageAlts?.[activeImg] || item.imageAlt || item.title;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#171717]">
      <Navbar />

      <main className="flex-1 pt-[calc(64px+2rem)] pb-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-10">

          {/* 面包屑 */}
          <nav aria-label="面包屑导航" className="flex items-center gap-1.5 text-xs text-[#57534E]">
            <button onClick={() => setLocation("/")} className="hover:text-[#171717] transition-colors">首页</button>
            <ChevronRight className="w-3 h-3" />
            <button onClick={() => setLocation("/cases")} className="hover:text-[#171717] transition-colors">项目案例</button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#171717] font-medium truncate max-w-[260px]">{item.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">

            {/* 左侧：图片画廊 */}
            <div className="space-y-3">
              {/* 主图 (LCP high priority) */}
              <figure className="space-y-2">
                <div className="relative rounded-xl overflow-hidden bg-[#141414] border border-[#E5E3DC] aspect-[16/10]">
                  <img
                    src={images[activeImg]}
                    alt={currentCaption}
                    fetchPriority="high"
                    className="w-full h-full object-contain bg-[#141414]"
                  />
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 border border-white/15 font-mono-tech text-[10px] text-white/85">
                    {activeImg + 1} / {images.length}
                  </span>
                </div>
                <figcaption className="text-xs text-[#57534E] px-1">
                  {currentCaption}
                </figcaption>
              </figure>
              {/* 缩略图 */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      aria-label={`查看第 ${i + 1} 张现场图`}
                      className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all bg-[#141414] ${
                        activeImg === i ? "border-[#A61C24]" : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt={item.imageAlts?.[i] || `${item.title} 缩略图 ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 右侧：信息卡片 */}
            <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 space-y-6">
              {/* 标题 */}
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#A61C24]/10 text-[#A61C24] text-[11px] font-semibold mb-3">
                  {item.category}
                </div>
                <h1 className="font-editorial text-2xl md:text-3xl font-semibold tracking-tight leading-snug text-[#171717]">
                  {item.title}
                </h1>
              </div>

              {/* 元数据 */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC]">
                  <Calendar className="w-4 h-4 text-[#A61C24] shrink-0" />
                  <div>
                    <div className="text-[10px] text-[#57534E]">完工年份</div>
                    <div className="font-mono-tech text-xs font-semibold text-[#171717]">{item.year}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC]">
                  <MapPin className="w-4 h-4 text-[#A61C24] shrink-0" />
                  <div>
                    <div className="text-[10px] text-[#57534E]">项目地点</div>
                    <div className="text-xs font-semibold text-[#171717]">{item.province}</div>
                  </div>
                </div>
              </div>

              {/* 描述 */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold text-[#171717]">项目概述</h2>
                <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
              </div>

              {/* 工艺亮点 */}
              {item.details && item.details.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="text-sm font-bold text-[#171717]">工艺亮点</h2>
                  <ul className="space-y-2">
                    {item.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#57534E] leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A61C24] mt-1.5 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 工艺标签（点击直达材料工艺检索库） */}
              {item.technologies.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#171717] flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#A61C24]" /> 工艺技术（点击查参数）
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((t) => (
                      <Link
                        key={t}
                        href={`/crafts?q=${encodeURIComponent(t)}`}
                        className="px-2.5 py-1 rounded-md bg-[#FAF9F6] text-[#171717] text-xs font-medium border border-[#E5E3DC] hover:border-[#A61C24] hover:text-[#A61C24] transition-colors"
                      >
                        {t} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 标签 */}
              {item.tags.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#171717] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#A61C24]" /> 服务标签
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <Link
                        key={t}
                        href={`/crafts?q=${encodeURIComponent(t)}`}
                        className="px-2.5 py-1 rounded-md bg-[#A61C24]/08 text-[#A61C24] text-xs font-medium hover:bg-[#A61C24] hover:text-white transition-colors"
                      >
                        {t}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const added = toggleCase({
                      id: item.id,
                      title: item.title,
                      category: item.category,
                      year: item.year,
                      province: item.province,
                    });
                    toast.success(added ? "已加入方案简报" : "已从方案简报移除");
                  }}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-semibold border transition-colors ${
                    hasCase(item.id)
                      ? "bg-[#A61C24] text-white border-[#A61C24]"
                      : "bg-[#171717] text-white border-[#171717] hover:bg-[#A61C24] hover:border-[#A61C24]"
                  }`}
                >
                  {hasCase(item.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {hasCase(item.id) ? "已加入方案简报" : "加入方案简报（导出选材单）"}
                </button>
                <button
                  onClick={() => setLocation("/contact")}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#A61C24] text-white text-sm font-semibold hover:bg-[#8A151B] transition-colors"
                >
                  咨询此类项目
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLocation("/cases")}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#FAF9F6] text-[#171717] text-sm font-semibold border border-[#E5E3DC] hover:border-[#171717]/40 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> 返回案例库
                </button>
              </div>
            </div>
          </div>

          {/* 小红书风格介绍 */}
          {xhsCopy && (
            <div className="rounded-3xl border border-[#f0f0f0] overflow-hidden bg-gradient-to-br from-[#fff7f7] to-white">
              {/* 头部 */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0f0f0]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FF2442] flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FF2442]">小红书种草</div>
                    <div className="text-[10px] text-[#6e6e73]">真实体验分享</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      const tagsStr = xhsCopy.tags.map((t) => `#${t.replace(/^#/, "")}`).join(" ");
                      const fullText = `${xhsCopy.title}\n\n${xhsCopy.body}\n\n${tagsStr}`;
                      navigator.clipboard?.writeText(fullText);
                      toast.success("已复制小红书文案与话题标签！");
                    }}
                    className="px-3 py-1 rounded-full bg-[#FF2442] text-white text-xs font-semibold hover:bg-[#e01b36] transition-colors"
                  >
                    一键复制文案
                  </button>
                  <button
                    onClick={() => setXhsExpanded(!xhsExpanded)}
                    className="text-xs text-[#6e6e73] hover:text-[#FF2442] transition-colors font-medium"
                  >
                    {xhsExpanded ? "收起" : "展开全文"}
                  </button>
                </div>
              </div>

              {/* 内容 */}
              <div className="px-6 py-5 space-y-4">
                {/* 小红书标题 */}
                <h2 className="text-base font-bold text-[#1d1d1f] leading-snug">{xhsCopy.title}</h2>

                {/* 正文 */}
                <div className={`text-sm text-[#3d3d3f] leading-relaxed space-y-3 ${!xhsExpanded ? "line-clamp-4" : ""}`}>
                  {xhsCopy.body.split('\n').filter(Boolean).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* 话题标签 */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {xhsCopy.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#FF2442] bg-[#FF2442]/08 px-2 py-0.5 rounded-full"
                    >
                      <Hash className="w-2.5 h-2.5" />
                      {tag.replace(/^#/, '')}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 相关同类案例推荐（强化站内 SEO 内链与浏览深度） */}
          {relatedCases.length > 0 && (
            <section className="pt-4 border-t border-[#E5E3DC] space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#A61C24] mb-1">
                    RELATED PROJECTS · 同类与关联工程
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#171717]">更多相关落地案例</h2>
                </div>
                <Link href="/cases" className="text-xs font-semibold text-[#A61C24] hover:underline">
                  查看全部 114 个案例 →
                </Link>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedCases.map((rc) => (
                  <Link
                    key={rc.id}
                    href={`/case/${rc.id}`}
                    className="group rounded-lg overflow-hidden border border-[#E5E3DC] bg-white hover:border-[#A61C24]/50 transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-[#141414] overflow-hidden">
                      <img
                        src={rc.image}
                        alt={rc.imageAlt || rc.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/70 text-white font-mono-tech text-[10px]">
                        {rc.province || "全国"}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] text-[#57534E] mb-0.5">{rc.category}</p>
                      <h3 className="text-xs font-semibold text-[#171717] line-clamp-1 group-hover:text-[#A61C24] transition-colors">
                        {rc.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
