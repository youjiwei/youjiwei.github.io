import { useMemo } from "react";
import { useParams, useLocation } from "wouter";
import { generateAllCases } from "@/const";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, MapPin, Calendar, Tag, Cpu, ChevronRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import useDocumentTitle from "@/hooks/useDocumentTitle";

export default function CaseDetail() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const allCases = useMemo(() => generateAllCases(), []);
  const item = useMemo(() => allCases.find((c) => c.id === params.id), [allCases, params.id]);
  const [activeImg, setActiveImg] = useState(0);

  useDocumentTitle({
    title: item ? `${item.title} | 东方和平展览展示中心` : "案例详情 | 东方和平",
    description: item ? item.description.slice(0, 120) : "",
    keywords: item ? item.tags.join(",") : "",
  });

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

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1d1d1f]">
      <Navbar />

      <main className="flex-1 pt-[calc(52px+2rem)] pb-16">
        <div className="container space-y-10">

          {/* 面包屑 */}
          <nav className="flex items-center gap-1.5 text-xs text-[#6e6e73]">
            <button onClick={() => setLocation("/")} className="hover:text-[#1d1d1f] transition-colors">首页</button>
            <ChevronRight className="w-3 h-3" />
            <button onClick={() => setLocation("/cases")} className="hover:text-[#1d1d1f] transition-colors">项目案例</button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#1d1d1f] font-medium truncate max-w-[200px]">{item.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">

            {/* 左侧：图片 */}
            <div className="space-y-4">
              {/* 主图 */}
              <div className="relative rounded-3xl overflow-hidden bg-[#f5f5f7] aspect-[16/9]">
                <img
                  src={images[activeImg]}
                  alt={item.imageAlts?.[activeImg] || item.imageAlt || item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 缩略图 */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImg === i ? "border-[#C8102E]" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 右侧：信息 */}
            <div className="space-y-6">
              {/* 标题 */}
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C8102E]/10 text-[#C8102E] text-[11px] font-bold mb-3">
                  {item.category}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight">{item.title}</h1>
              </div>

              {/* 元数据 */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#f5f5f7]">
                  <Calendar className="w-4 h-4 text-[#6e6e73]" />
                  <div>
                    <div className="text-[10px] text-[#6e6e73]">完工年份</div>
                    <div className="text-xs font-semibold">{item.year}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#f5f5f7]">
                  <MapPin className="w-4 h-4 text-[#6e6e73]" />
                  <div>
                    <div className="text-[10px] text-[#6e6e73]">项目地点</div>
                    <div className="text-xs font-semibold">{item.province}</div>
                  </div>
                </div>
              </div>

              {/* 描述 */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#1d1d1f]">项目概述</h3>
                <p className="text-sm text-[#6e6e73] leading-relaxed">{item.description}</p>
              </div>

              {/* 工艺亮点 */}
              {item.details && item.details.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#1d1d1f]">工艺亮点</h3>
                  <div className="space-y-2">
                    {item.details.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#6e6e73] leading-relaxed">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C8102E] mt-1.5 shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 工艺标签 */}
              {item.technologies.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#1d1d1f] flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" /> 工艺技术
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-xs font-medium border border-[#e5e5ea]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* 标签 */}
              {item.tags.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#1d1d1f] flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> 服务标签
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-[#C8102E]/08 text-[#C8102E] text-xs font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="pt-2 space-y-3">
                <a
                  href="https://www.ae800.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#a50d26] transition-colors"
                >
                  咨询此类项目
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setLocation("/cases")}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#f5f5f7] text-[#1d1d1f] text-sm font-semibold hover:bg-[#e5e5ea] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> 返回案例库
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

