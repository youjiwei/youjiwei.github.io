import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TrendingUp, BarChart3, Zap, Globe, ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import useDocumentTitle from "@/hooks/useDocumentTitle";

export default function Trends() {
  useDocumentTitle({
    title: "行业趋势洞察 | 2024-2026展览展示行业数实融合趋势",
    description: "深度解析2024-2026年展览展示行业发展趋势，数实融合（Phygital）技术浪潮、博物馆数字化升级、沉浸式体验空间爆发式增长。",
    keywords: "展览展示行业趋势,数实融合趋势,博物馆数字化,沉浸式展览,展厅设计趋势"
  });

  const trends = [
    {
      icon: Zap,
      color: "#C8102E",
      bg: "rgba(200,16,46,0.07)",
      title: "数实融合（Phygital）成为主流",
      year: "2024–2026",
      desc: "物理空间与数字内容的边界正在消融。LED穹顶、全景投影、互动传感器与精密金属结构的一体化落地，成为国家级展馆的标配。三星堆「天地回响」剧场是这一趋势的最高表达。",
      stat: "市场规模年增长率 >28%",
    },
    {
      icon: BarChart3,
      color: "#1d7a4e",
      bg: "rgba(29,122,78,0.07)",
      title: "博物馆数字化升级浪潮",
      year: "2023–2025",
      desc: "全国超过5000家博物馆正在推进数字化改造，国家文物局连续三年将「博物馆数字化」列为重点工程。高精度展柜、智能控制系统与多媒体装置的集成需求持续爆发。",
      stat: "全国博物馆数字化投入超 120 亿元/年",
    },
    {
      icon: Globe,
      color: "#5856d6",
      bg: "rgba(88,86,214,0.07)",
      title: "沉浸式体验空间爆发",
      year: "2022–2026",
      desc: "从主题公园到企业展厅，沉浸式体验空间正以每年超过35%的速度增长。消费者对「可感知、可互动、可记忆」的空间体验需求，推动展陈工艺向更高维度进化。",
      stat: "沉浸式体验市场规模预计 2026 年突破 800 亿",
    },
    {
      icon: TrendingUp,
      color: "#c07800",
      bg: "rgba(192,120,0,0.07)",
      title: "品牌空间战略化升级",
      year: "2024–2026",
      desc: "500强企业与政府机构正将展厅从「展示工具」升级为「品牌战略载体」。高端展陈不再是成本项，而是品牌溢价与信任背书的核心资产。东方和平已成为多家央企与世界500强的长期战略伙伴。",
      stat: "企业展厅战略化投入年增长 >40%",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-16 pt-[calc(52px+4rem)]">
        <div className="container space-y-16">

          {/* Hero Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-[#1d1d1f] text-white h-[360px] md:h-[460px] flex items-center">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80"
                alt="行业趋势"
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1d1d1f] via-[#1d1d1f]/80 to-transparent" />
            </div>
            <div className="relative z-10 max-w-2xl px-8 md:px-16 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold tracking-wider uppercase">
                <TrendingUp className="w-3.5 h-3.5" />
                INDUSTRY TRENDS · 行业洞察
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                把握行业大势<br />
                <span className="text-[#C8102E]">数实融合时代已来</span>
              </h1>
              <p className="text-sm md:text-base text-white/75 leading-relaxed">
                深度解析2024–2026年展览展示行业四大核心趋势，洞察数字化浪潮下的市场机遇与技术演进方向。
              </p>
            </div>
          </div>

          {/* 趋势卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trends.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="rounded-3xl border border-[#e5e5ea] bg-white p-8 md:p-10 hover:shadow-lg transition-all duration-300 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl shrink-0" style={{ background: item.bg }}>
                      <Icon className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-[#6e6e73] mb-1 tracking-wider">{item.year}</div>
                      <h3 className="text-lg font-bold text-[#1d1d1f] tracking-tight">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">{item.desc}</p>
                  <div className="pt-4 border-t border-[#f0f0f0] flex items-center gap-2 text-xs font-semibold" style={{ color: item.color }}>
                    <BarChart3 className="w-3.5 h-3.5" />
                    {item.stat}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="bg-[#f5f5f7] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#1d1d1f]">把握趋势，先行一步</h3>
              <p className="text-sm text-[#6e6e73]">东方和平已在数实融合领域深耕多年，是您把握行业先机的最佳合作伙伴。</p>
            </div>
            <Link href="/contact" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#a50d26] transition-colors">
              立即咨询合作
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
