import { X, MapPin, Calendar, Layers, CheckCircle2, Globe, ChevronLeft, ChevronRight, Image as ImageIcon, Home } from "lucide-react";
import { useEffect, useState } from "react";
import { CaseItem } from "../const";
import { Link } from "wouter";

interface CaseDetailModalProps {
  caseItem: CaseItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CaseDetailModal({ caseItem, isOpen, onClose }: CaseDetailModalProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // 阻止弹窗打开时背景滚动，重置图片索引，并动态注入 Schema.org JSON-LD 面包屑结构化数据
  useEffect(() => {
    let scriptEl: HTMLScriptElement | null = null;

    if (isOpen && caseItem) {
      document.body.style.overflow = "hidden";
      setActiveImgIndex(0);

      // 1. 构建符合 Schema.org BreadcrumbList 规范的 JSON-LD 数据
      const currentOrigin = window.location.origin;
      const jsonLdData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "首页",
            "item": `${currentOrigin}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "项目案例",
            "item": `${currentOrigin}/cases`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": caseItem.category,
            "item": `${currentOrigin}/cases?category=${encodeURIComponent(caseItem.category)}`
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": caseItem.title,
            "item": `${currentOrigin}/cases?id=${caseItem.id}`
          }
        ]
      };

      // 2. 动态创建 script 标签并注入到 head 中，以便搜索引擎爬虫完美索引
      scriptEl = document.createElement("script");
      scriptEl.type = "application/ld+json";
      scriptEl.id = `jsonld-breadcrumb-${caseItem.id}`;
      scriptEl.text = JSON.stringify(jsonLdData);
      document.head.appendChild(scriptEl);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      // 3. 卸载或关闭时自动清理 script 标签，避免 DOM 污染
      if (scriptEl && document.head.contains(scriptEl)) {
        document.head.removeChild(scriptEl);
      }
    };
  }, [isOpen, caseItem]);

  if (!isOpen || !caseItem) return null;

  const images = caseItem.images && caseItem.images.length > 0 ? caseItem.images : [caseItem.image];
  const hasMultipleImages = images.length > 1;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto bg-black/40 backdrop-blur-md transition-opacity duration-300">
      {/* 弹窗背景遮罩点击关闭 */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* 弹窗主体卡片 (App Store 沉浸式详情卡片) */}
      <div className="relative w-full max-w-4xl bg-card text-card-foreground rounded-2xl md:rounded-3xl shadow-[0_30px_70px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col max-h-[90vh] md:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* 顶部悬浮关闭按钮 */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors duration-150"
          aria-label="关闭"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 滚动容器 */}
        <div className="overflow-y-auto flex-1 flex flex-col">
          
          {/* 0. 顶部符合 W3C 规范的面包屑导航 (SEO 结构优化与导航体验) */}
          <nav 
            aria-label="Breadcrumb" 
            className="px-6 py-4 border-b border-border/20 bg-white/50 backdrop-blur-sm flex items-center gap-2 text-xs text-muted-foreground/80 overflow-x-auto whitespace-nowrap scrollbar-none"
          >
            <Link href="/" onClick={onClose} className="flex items-center gap-1 hover:text-foreground transition-colors duration-150">
              <Home className="w-3.5 h-3.5" />
              <span>首页</span>
            </Link>
            
            <ChevronRight className="w-3 h-3 text-muted-foreground/40 shrink-0" />
            
            <Link href="/cases" onClick={onClose} className="hover:text-foreground transition-colors duration-150">
              项目案例
            </Link>
            
            <ChevronRight className="w-3 h-3 text-muted-foreground/40 shrink-0" />
            
            <span className="px-2 py-0.5 rounded-full bg-muted/60 text-[10px] font-medium text-muted-foreground shrink-0">
              {caseItem.category}
            </span>
            
            <ChevronRight className="w-3 h-3 text-muted-foreground/40 shrink-0" />
            
            <span className="font-semibold text-foreground truncate max-w-[180px] md:max-w-[280px]">
              {caseItem.title}
            </span>
          </nav>

          {/* 1. 顶部大图海报 (支持多图轮播) */}
          <div className="relative h-64 md:h-[420px] w-full bg-black overflow-hidden group">
            {/* 图片幻灯片 */}
            <div className="w-full h-full relative">
              {images.map((imgUrl, index) => (
                <div
                  key={imgUrl}
                  className={`absolute inset-0 w-full h-full transition-all duration-500 ease-out ${
                    index === activeImgIndex ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 pointer-events-none"
                  }`}
                >
                  {/* 底层流光模糊背景 */}
                  <img 
                    src={imgUrl} 
                    alt="" 
                    className="absolute inset-0 w-full h-full object-cover blur-lg opacity-40 scale-105 pointer-events-none"
                  />
                  {/* 前景高清主图：在任何屏幕上都 100% 完整展示 */}
                  <img 
                    src={imgUrl} 
                    alt={caseItem.imageAlts?.[index] || `${caseItem.title} - 图片 ${index + 1}`} 
                    className="relative z-10 w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>

            {/* 渐变遮罩 (只在有内容时起对比度保护作用) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10 pointer-events-none" />
            
            {/* 轮播图控制按钮 */}
            {hasMultipleImages && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200"
                  aria-label="上一张"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200"
                  aria-label="下一张"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* 图片张数指示标签 */}
                <div className="absolute top-4 left-4 z-20 px-2.5 py-1 text-xs font-medium rounded-full bg-black/40 text-white backdrop-blur-md flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{activeImgIndex + 1} / {images.length}</span>
                </div>

                {/* 底部圆点指示器 */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImgIndex(index);
                      }}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        index === activeImgIndex ? "bg-white w-4" : "bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`跳转至图片 ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
            
            {/* 浮动标题信息 */}
            <div className="absolute bottom-6 left-6 right-6 text-white z-10">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-white/20 backdrop-blur-md">
                  {caseItem.category}
                </span>
                {caseItem.technologies.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#C8102E]/80 backdrop-blur-md">
                    {tech}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
                {caseItem.title}
              </h2>
            </div>
          </div>

          {/* 2. 详情内容区 */}
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* 左侧 2/3：核心故事与详情 */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#C8102E]" />
                  项目概述
                </h3>
                <p className="text-foreground/80 leading-relaxed text-sm md:text-base whitespace-pre-line">
                  {caseItem.description}
                </p>
              </div>

              {caseItem.details && caseItem.details.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    工艺亮点与技术实施
                  </h3>
                  <ul className="space-y-3">
                    {caseItem.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm md:text-base text-foreground/80">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs mt-0.5">
                          {index + 1}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* 右侧 1/3：元数据侧边栏 */}
            <div className="bg-muted/50 rounded-2xl p-5 space-y-5 border border-border/40">
              <h4 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                项目元数据
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white text-foreground/70">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">交付时间</p>
                    <p className="text-sm font-medium">{caseItem.year}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white text-foreground/70">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">项目地点</p>
                    <p className="text-sm font-medium">{caseItem.province}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white text-foreground/70">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">所属领域</p>
                    <p className="text-sm font-medium">{caseItem.category}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/40">
                <p className="text-xs text-muted-foreground mb-2">所用展陈工艺</p>
                <div className="flex flex-wrap gap-1.5">
                  {caseItem.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-xs bg-white text-foreground/80 rounded-md border border-border/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 底部固定操作栏 */}
        <div className="p-4 md:p-6 border-t border-border/40 bg-muted/20 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2 rounded-full text-sm font-medium border border-border hover:bg-muted transition-colors apple-btn-active"
          >
            返回列表
          </button>
          <a 
            href="https://www.ae800.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-sm font-medium bg-[#C8102E] text-white hover:bg-[#C8102E]/90 transition-colors apple-btn-active flex items-center gap-1.5"
          >
            咨询定制方案
          </a>
        </div>

      </div>
    </div>
  );
}
