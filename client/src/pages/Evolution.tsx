import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Cpu, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import useDocumentTitle from "@/hooks/useDocumentTitle";

export default function Evolution() {
  useDocumentTitle({
    title: "四代工艺演进 | 2001年至今东方和平技术发展史",
    description: "追溯东方和平2001年创立至今，从传统标识工艺到博物馆级声光电，再迈入数实融合的四代完整演进史。",
    keywords: "东方和平发展历史,展陈工艺演进,数实融合发展,展览展示技术史"
  });

  const eras = [
    {
      period: "2001—2008",
      gen: "第一代",
      title: "精密标识工艺奠基期",
      color: "#6e6e73",
      accent: "#e5e5ea",
      desc: "创立于2001年，深耕高精度金属加工与标识制作。从楼体发光字到精密导视系统，以严格的物理工艺标准建立行业口碑。承接首批政府机关与国有企业标识工程，奠定\"真材实料\"的品牌基因。",
      milestones: ["首批政府机关标识工程", "建立金属加工标准体系", "高空楼体字安全施工规范"],
    },
    {
      period: "2009—2015",
      gen: "第二代",
      title: "灯箱亮化与大型结构突破",
      color: "#5856d6",
      accent: "rgba(88,86,214,0.08)",
      desc: "随着LED技术成熟，公司率先将超薄导光板与大型钢结构工艺结合，开创灯箱亮化与金属结构一体化交付模式。承接多个城市地标性建筑外立面项目，确立20年结构安全质保承诺。",
      milestones: ["超薄导光板技术应用", "大型钢结构安全体系", "20年结构质保承诺确立"],
    },
    {
      period: "2016—2021",
      gen: "第三代",
      title: "博物馆级展陈工艺成熟",
      color: "#1d7a4e",
      accent: "rgba(29,122,78,0.08)",
      desc: "进入博物馆与国家级展馆领域，承接中国国家博物馆、中国共产党历史展览馆等重大工程。精密展柜制作、多媒体装置集成、智能控制系统成为核心能力，形成完整的国家级交付标准体系。",
      milestones: ["中国国家博物馆展陈工程", "中共党史展览馆核心区域", "国家级交付标准体系建立"],
    },
    {
      period: "2022—至今",
      gen: "第四代",
      title: "数实融合（Phygital）新纪元",
      color: "#C8102E",
      accent: "rgba(200,16,46,0.08)",
      desc: "以三星堆「天地回响」全景音画数字艺术剧场为标志，东方和平正式进入数实融合（Phygital）时代。LED穹顶、全景投影、空间声场与精密物理结构的完美融合，开创了中国展陈行业的新范式。",
      milestones: ["三星堆天地回响全景剧场", "江口沉银博物馆数实融合", "随州博物馆智能控制系统"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-16 pt-[calc(52px+4rem)]">
        <div className="container space-y-16">

          {/* Header */}
          <div className="border-b border-[#e5e5ea] pb-8">
            <div className="section-eyebrow mb-2">CRAFT EVOLUTION · 工艺演进</div>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[#1d1d1f] mb-4">
              四代工艺演进<br />
              <span className="text-[#C8102E]">25年技术积淀</span>
            </h1>
            <p className="text-[15px] text-[#6e6e73] max-w-2xl leading-relaxed">
              从2001年创立至今，东方和平历经四个技术世代的演进，每一代都以更高的工艺标准重新定义行业边界。
            </p>
          </div>

          {/* 时间轴 */}
          <div className="relative">
            {/* 竖线 */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#e5e5ea] -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {eras.map((era, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  {/* 时间节点 */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 z-10">
                    <div className="w-4 h-4 rounded-full border-4 border-white shadow-md" style={{ background: era.color }} />
                  </div>

                  {/* 内容卡片 */}
                  <div className="md:w-[calc(50%-2rem)] rounded-3xl border border-[#e5e5ea] bg-white p-8 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: era.accent, color: era.color }}>
                        {era.gen}
                      </span>
                      <span className="text-xs text-[#6e6e73] font-medium">{era.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1d1d1f] mb-3">{era.title}</h3>
                    <p className="text-sm text-[#6e6e73] leading-relaxed mb-5">{era.desc}</p>
                    <div className="space-y-2">
                      {era.milestones.map((m, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs text-[#1d1d1f] font-medium">
                          <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: era.color }} />
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 空白占位 */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-[#1d1d1f] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold">见证下一代工艺的诞生</h3>
              <p className="text-sm text-white/60">东方和平正在探索AI驱动的展陈工艺新边界，期待与您共同开创。</p>
            </div>
            <Link href="/cases" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#a50d26] transition-colors">
              查看全部案例
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
