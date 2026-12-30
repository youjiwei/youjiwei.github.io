import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Sparkles, Cpu, Radio, Layers, Workflow, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { generateAllCases, CaseItem } from "@/const";
import useDocumentTitle from "@/hooks/useDocumentTitle";

function extractYearNum(y: string): number {
  const m = String(y || "").match(/(19|20)\d{2}/);
  return m ? parseInt(m[0], 10) : 2024;
}

export default function Evolution() {
  useDocumentTitle({
    title: "五代工艺演进与AI未来项目 | 1998–2026+ 东方和平案例变迁史",
    description:
      "追溯东方和平从精密标识、灯箱结构、博物馆级展陈到数实融合（Phygital）与AI空间智能体的完整演进史，自动关联111个真实案例变迁。",
    keywords: "东方和平发展历史,展陈工艺演进,数实融合案例变迁,AI展厅,空间智能体",
  });

  const allCases = useMemo(() => generateAllCases(), []);
  const [expandedEra, setExpandedEra] = useState<string | null>(null);

  const eras = useMemo(() => {
    const bucket = (minY: number, maxY: number) =>
      allCases
        .filter((c) => {
          const y = extractYearNum(c.year);
          return y >= minY && y <= maxY;
        })
        .sort((a, b) => Number(b.isFeatured || false) - Number(a.isFeatured || false) || extractYearNum(b.year) - extractYearNum(a.year));

    return [
      {
        id: "gen1",
        period: "1998—2008",
        gen: "第一代",
        title: "精密标识与工艺奠基期",
        color: "#6e6e73",
        accent: "#f0f0f2",
        desc: "从高精度金属加工、楼体发光字与首批政府/企业标识工程起步，建立严格的物理工艺与真材实料标准，奠定“东方和平出品”的口碑基因。",
        milestones: ["首批政府机关与央企标识工程", "金属焊接与烤漆标准体系", "高空楼体字安全施工规范"],
        cases: bucket(1998, 2008),
      },
      {
        id: "gen2",
        period: "2009—2015",
        gen: "第二代",
        title: "灯箱亮化与大型结构突破",
        color: "#5856d6",
        accent: "rgba(88,86,214,0.08)",
        desc: "随着 LED 与导光材料成熟，率先打通超薄灯箱亮化与大型承重钢结构一体化交付模式，承接城市地标建筑与重点单位工程，确立 20 年结构质保承诺。",
        milestones: ["高均匀度 LED 灯箱系统应用", "大型钢结构荷载与防锈体系", "20 年结构安全质保确立"],
        cases: bucket(2009, 2015),
      },
      {
        id: "gen3",
        period: "2016—2021",
        gen: "第三代",
        title: "博物馆级展陈与活动执行成熟",
        color: "#1d7a4e",
        accent: "rgba(29,122,78,0.08)",
        desc: "深度切入国家级博物馆、纪念馆及大型品牌活动，沉淀阻燃防火、环保低 VOC、多媒体中控与全案施工管理体系，形成国家级交付标准。",
        milestones: ["国家级博物馆与主题成就展", "标准化气密展柜与展板工艺", "大型活动全流程落地能力"],
        cases: bucket(2016, 2021),
      },
      {
        id: "gen4",
        period: "2022—2025",
        gen: "第四代",
        title: "数实融合（Phygital）新纪元",
        color: "#C8102E",
        accent: "rgba(200,16,46,0.08)",
        desc: "以三星堆「天地回响」全景音画数字艺术剧场、江口沉银博物馆、随州市博物馆为标志，将 LED 穹顶、空间声场、传感矩阵与物理工艺彻底融为一体。",
        milestones: ["三星堆天地回响全景穹顶剧场", "江口沉银博物馆金银器展陈", "随州市博物馆智能控制集成"],
        cases: bucket(2022, 2025),
      },
    ];
  }, [allCases]);

  const aiFutureProjects = [
    {
      icon: Sparkles,
      tag: "AI 概念共创 · 2026+",
      title: "AI 导览与多语种数字人博物馆",
      desc: "基于展品知识库与实时视觉识别，观众走到展柜前即可用自然语言对话提问，AI 自动切换儿童科普、学术深度与多语种讲解，并联动柜内定向灯光高亮所讲文物。",
      techs: ["LLM 知识图谱", "定向灯光联动", "多语种实时语音"],
      linkCraft: "/crafts",
    },
    {
      icon: Radio,
      tag: "AI 概念共创 · 2026+",
      title: "自适应光影与客流感应软膜穹顶",
      desc: "升级三星堆穹顶与软膜灯箱架构，引入毫米波雷达客流感知与 AI 场景引擎——随观众密度、停留时长与昼夜光线实时调整色温、画面节奏和空间声场。",
      techs: ["毫米波雷达", "DMX 调光矩阵", "实时生成视觉"],
      linkCraft: "/crafts",
    },
    {
      icon: Workflow,
      tag: "AI 概念共创 · 2026+",
      title: "AI 视频预演与方案共创工作台",
      desc: "在签约前用 AI 生成电影级空间漫游与昼夜亮灯预演短片（如故宫/城市文旅美学分镜），让甲方在动工前就能看懂最终氛围、材质对比与传播效果，大幅缩短决策周期。",
      techs: ["AI 分镜预演", "材质光影对比", "宣发短片同步产出"],
      linkCraft: "/crafts",
    },
    {
      icon: Layers,
      tag: "AI 概念共创 · 2026+",
      title: "模块化快装与可持续快展系统",
      desc: "结合参数化结构设计与标准化铝型材卡扣，打造可 48 小时完成搭建与拆装的“城市文旅 / 品牌快闪 / 酒节市集”标准包，复用率 >80%，兼顾高级感与成本可控。",
      techs: ["参数化结构", "快装卡扣型材", "低能耗环保材料"],
      linkCraft: "/crafts",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-16 pt-[calc(52px+4rem)]">
        <div className="container space-y-16">
          {/* Header */}
          <div className="border-b border-[#e5e5ea] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="section-eyebrow mb-2">CRAFT EVOLUTION · 工艺与案例变迁</div>
              <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[#1d1d1f] mb-4">
                五代工艺演进<br />
                <span className="text-[#C8102E]">111 个案例自动归档变迁</span>
              </h1>
              <p className="text-[15px] text-[#6e6e73] max-w-2xl leading-relaxed">
                系统已将东方和平历年 111 个真实案例按年份自动归入四个已落地技术世代，并展望迈向 2026+ 的第五代「AI × 数实融合空间智能体」方向。
              </p>
            </div>
            <Link
              href="/crafts"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5f5f7] border border-[#e5e5ea] text-[#1d1d1f] text-xs font-semibold hover:border-[#C8102E] hover:text-[#C8102E] transition-colors self-start md:self-auto"
            >
              查看 8 大工艺图鉴
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4 Historical Eras with Auto-linked Cases */}
          <div className="space-y-10">
            {eras.map((era) => {
              const isExpanded = expandedEra === era.id;
              const visibleCases: CaseItem[] = isExpanded ? era.cases : era.cases.slice(0, 4);
              return (
                <section
                  key={era.id}
                  className="rounded-3xl border border-[#e5e5ea] bg-white p-7 md:p-10 shadow-sm hover:shadow-md transition-shadow space-y-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="space-y-3 max-w-2xl">
                      <div className="flex items-center flex-wrap gap-2.5">
                        <span
                          className="text-xs font-bold px-3 py-1 rounded-full"
                          style={{ background: era.accent, color: era.color }}
                        >
                          {era.gen}
                        </span>
                        <span className="text-xs text-[#6e6e73] font-semibold tracking-wider">
                          {era.period}
                        </span>
                        <span className="text-xs font-semibold text-[#1d1d1f] bg-[#f5f5f7] px-2.5 py-0.5 rounded-full">
                          自动关联 {era.cases.length} 个案例
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-[#1d1d1f]">{era.title}</h2>
                      <p className="text-sm text-[#6e6e73] leading-relaxed">{era.desc}</p>
                    </div>

                    <div className="space-y-2 lg:min-w-[260px]">
                      {era.milestones.map((m, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs text-[#1d1d1f] font-medium">
                          <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: era.color }} />
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Auto-linked Case Cards */}
                  {visibleCases.length > 0 && (
                    <div className="pt-4 border-t border-[#f0f0f0] space-y-4">
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {visibleCases.map((c) => (
                          <Link
                            key={c.id}
                            href={`/case/${c.id}`}
                            className="group rounded-2xl overflow-hidden border border-[#e5e5ea] bg-[#f5f5f7] hover:border-[#C8102E]/40 transition-all"
                          >
                            <div className="relative aspect-[4/3] bg-[#111] overflow-hidden">
                              <img
                                src={c.image}
                                alt={c.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/65 text-white">
                                {extractYearNum(c.year)}
                              </span>
                            </div>
                            <div className="p-3">
                              <div className="text-[10px] text-[#6e6e73] mb-0.5">{c.category}</div>
                              <div className="text-xs font-semibold text-[#1d1d1f] line-clamp-1 group-hover:text-[#C8102E] transition-colors">
                                {c.title}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {era.cases.length > 4 && (
                        <button
                          onClick={() => setExpandedEra(isExpanded ? null : era.id)}
                          className="text-xs font-semibold text-[#C8102E] hover:underline"
                        >
                          {isExpanded
                            ? "收起该时期案例"
                            : `展开查看该时期全部 ${era.cases.length} 个案例 →`}
                        </button>
                      )}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Era 5: AI × Phygital Future Concepts */}
          <section className="rounded-[32px] bg-[#0D0D0D] text-white p-8 md:p-12 space-y-8 border border-white/10">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8102E]/20 border border-[#C8102E]/40 text-rose-200 text-xs font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                第五代 · 2026+ · AI × 数实融合空间智能体
              </div>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
                下一代新项目探索：<span className="text-[#D4A843]">AI 重塑实体空间</span>
              </h2>
              <p className="text-sm text-white/65 leading-relaxed">
                以下 4 个方向为东方和平面向 2026+ 推出的 **AI 概念共创项目**（非已完工商业案例），结合我们 25 年物理落地经验与最新 AI 工作流，欢迎政府文旅、博物馆与头部品牌共同打造全国标杆。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {aiFutureProjects.map((proj, idx) => {
                const Icon = proj.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#D4A843]/50 transition-colors p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#D4A843]/15 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#D4A843]" />
                      </div>
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white/75">
                        {proj.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                    <p className="text-xs text-white/65 leading-relaxed">{proj.desc}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.techs.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#C8102E]/15 text-rose-200 border border-[#C8102E]/25"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-xs text-white/55">
                有博物馆数字化、品牌快闪或文旅节庆项目？我们可以先用 AI 为你做一版概念预演方案。
              </p>
              <Link
                href="/contact"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C8102E] text-white text-xs font-semibold hover:bg-[#a50d26] transition-colors"
              >
                预约 AI 概念共创
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
