import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Globe,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { Link } from "wouter";
import { generateAllCases, CaseItem } from "@/const";
import useDocumentTitle from "@/hooks/useDocumentTitle";

function extractYearNum(y: string): number {
  const m = String(y || "").match(/(19|20)\d{2}/);
  return m ? parseInt(m[0], 10) : 2024;
}

type AiPhase = "全部阶段" | "第一阶段 · 0-3个月" | "第二阶段 · 3-6个月" | "第三阶段 · 6-12个月";

interface AiModule {
  id: string;
  code: string;
  phase: Exclude<AiPhase, "全部阶段">;
  title: string;
  subtitle: string;
  knowledgeBase: string[];
  deliverables: string[];
  sampleQuestion: string;
  sampleAnswer: string;
}

const AI_MODULES: AiModule[] = [
  {
    id: "m1",
    code: "01",
    phase: "第一阶段 · 0-3个月",
    title: "材料选型与避坑顾问",
    subtitle: "把 25 年老师傅经验沉淀成秒级回答",
    knowledgeBase: ["20 项 SKU 工程参数表", "GB 50016 / 50017 / 50763 标准", "现场施工避坑记录库"],
    deliverables: ["自动对比平替与高配方案", "输出带质保条款的选材清单", "同步生成避坑提示卡片"],
    sampleQuestion: "我们想做一个 12m×3.5m 的博物馆走廊发光墙，预算紧张但不能有排骨纹，怎么选？",
    sampleAnswer:
      "推荐【EP-L01 无边框软膜灯箱】（¥950–1,900/㎡），核心要点：① 箱体深度 ≥ 100mm 且 LED 灯距控制在 1:1；② 选用 B1 级阻燃膜 + Ra≥95 无频闪光源；③ 顶部加密封防虫罩。若预算收紧，可在非核心区平替为【EP-L02 卡布灯箱】（¥480–880/㎡）或【EP-M01 哑光无缝墙布】配合轨道洗墙灯。",
  },
  {
    id: "m2",
    code: "02",
    phase: "第一阶段 · 0-3个月",
    title: "案例检索与标书速配",
    subtitle: "从 114 个历史项目中自动匹配同行业标杆",
    knowledgeBase: ["114 个案例结构化数据库", "七维度标签（地域/规模/工艺）", "国家级背书素材包"],
    deliverables: ["30 秒输出相关案例清单", "自动提取可复用工艺亮点", "一键生成 Markdown 投标摘要"],
    sampleQuestion: "去深圳/泉州投标一个园区主入口精神堡垒项目，帮我找东方和平最能打的参考案例和参数。",
    sampleAnswer:
      "已匹配高相关案例：重庆工业博物馆《工业星火》（金属结构+主题装置）、随州市博物馆（灯箱亮化+智能中控）等。建议主推【EP-T01 园区地标级精神堡垒（4–18m）】，附 GB 50009 抗风荷载说明与 20 年结构质保承诺。",
  },
  {
    id: "m3",
    code: "03",
    phase: "第二阶段 · 3-6个月",
    title: "小红书与官网内容引擎",
    subtitle: "一鱼两吃：官网沉淀 SEO + 小红书精准引流",
    knowledgeBase: ["小红书爆款标题/标签规范", "品牌色调与封面模板规范", "甲方高频采购搜索词"],
    deliverables: ["每个新完工案例自动生成 3 版文案", "官网详情页同步挂载长尾 FAQ", "按周生成发布排期清单"],
    sampleQuestion: "刚做完江口沉银博物馆展柜，怎么写成既吸引甲方又不自降身价的小红书笔记？",
    sampleAnswer:
      "标题：《为什么国家级博物馆拍文物几乎“看不见玻璃”？》\n切入点：拆解【EP-V01 气密恒湿展柜】4 项硬指标——超白低反射夹胶玻璃、双道硅胶气密槽、Oddy 零酸内衬、Ra≥95 隐藏冷光。结尾引导私信「Phygital」领取展柜选型清单。",
  },
  {
    id: "m4",
    code: "04",
    phase: "第二阶段 · 3-6个月",
    title: "AI 概念预演与方案共创",
    subtitle: "动工前先让甲方看懂昼夜亮灯与空间节奏",
    knowledgeBase: ["品牌空间分镜提示词库", "材质色卡参考集", "灯光色温与场景预设"],
    deliverables: ["AI 空间氛围分镜图", "昼夜光影对比预览短片", "快速多版材质替换演示"],
    sampleQuestion: "客户说看不懂 CAD 施工图，想先看酒厂开业庆典夜间灯光与舞台氛围。",
    sampleAnswer:
      "调用东方和平空间分镜模板：输入场地尺寸与主视觉色卡，30 分钟产出 3 组对比方案（暖金工业风 / 醒狮国潮红 / 极简现代光雕），同步标注对应的【EP-L03 IP67 冷光柔性灯带】与【EP-T02 模块化打卡装置】预算区间。",
  },
  {
    id: "m5",
    code: "05",
    phase: "第三阶段 · 6-12个月",
    title: "展厅现场 AI 导览智能体",
    subtitle: "把物理空间升级为“会对话的数字生命体”",
    knowledgeBase: ["馆藏文物与品牌知识图谱", "多语种讲解脚本", "展厅中控联动 API"],
    deliverables: ["多语种自然语言对话导览", "讲解同步触发柜内定向聚光", "客流热力与问答数据复盘"],
    sampleQuestion: "未来在博物馆里，观众站在展柜前问一个深奥的历史问题，展厅怎么响应？",
    sampleAnswer:
      "基于【EP-P01 / EP-P02 / EP-P03】软硬件底座，AI 语音助手识别观众位置与提问深度，自动切换儿童科普/学术模式，并向中控下发指令高亮对应文物射灯，同时把高频问题沉淀为策展团队的内容优化依据。",
  },
];

const BENCHMARKS = [
  {
    name: "Atelier Brückner",
    country: "德国 · 斯图加特",
    domain: "国际博物馆展陈",
    url: "https://www.atelier-bruckner.com/",
    takeaway: "用极简留白和建筑叙事感包装展陈案例，让每个空间都像一份独立出版的画册作品。",
  },
  {
    name: "Goppion",
    country: "意大利 · 米兰",
    domain: "建筑光学与展柜工程",
    url: "https://www.goppion.com/",
    takeaway: "透明公开气密性、低反射率与微气候技术参数，用硬核工程数据建立全球博物馆信任。",
  },
  {
    name: "ERCO",
    country: "德国 · 吕登沙伊德",
    domain: "建筑光学与展柜工程",
    url: "https://www.erco.com/",
    takeaway: "强调光影效果与显色性指标（Ra≥95）的科学对照，直接启迪了东方和平灯箱与展柜参数体系。",
  },
  {
    name: "Material Bank",
    country: "美国 · 纽约",
    domain: "全球材料检索库",
    url: "https://www.materialbank.com/",
    takeaway: "多标签组合筛选 + 一键加入选材单（Sample Box），把传统找材料流程缩短 80%。",
  },
  {
    name: "ArchDaily Materials",
    country: "智利 · 全球平台",
    domain: "全球材料检索库",
    url: "https://www.archdaily.com/catalog",
    takeaway: "材料页与真实落地案例页双向互链，既大幅提升 SEO 权重，又让选型更有说服力。",
  },
  {
    name: "teamLab",
    country: "日本 · 东京",
    domain: "数字沉浸与穹顶体验",
    url: "https://www.teamlab.art/",
    takeaway: "弱化技术参数喧宾夺主，让观众沉浸于空间情绪与互动记忆——正是三星堆等 Phygital 项目的表达标杆。",
  },
];

export default function Evolution() {
  useDocumentTitle({
    title: "四代工艺演进与AI战略 | 1998–2026+ 东方和平案例变迁史",
    description:
      "追溯东方和平从精密标识、灯箱结构、博物馆展陈到数实融合与 AI 私人助手「小艾」的完整演进史，自动关联 114 个真实落地案例。",
    keywords: "东方和平工艺演进,案例变迁,AI展厅助手,数实融合,国际展陈标杆",
  });

  const allCases = useMemo(() => generateAllCases(), []);
  const [expandedEra, setExpandedEra] = useState<string | null>(null);
  const [archView, setArchView] = useState<"after" | "before">("after");
  const [aiPhase, setAiPhase] = useState<AiPhase>("全部阶段");
  const [activeAiId, setActiveAiId] = useState<string>(AI_MODULES[0].id);

  const eras = useMemo(() => {
    const bucket = (minY: number, maxY: number) =>
      allCases
        .filter((c) => {
          const y = extractYearNum(c.year);
          return y >= minY && y <= maxY;
        })
        .sort(
          (a, b) =>
            Number(b.isFeatured || false) - Number(a.isFeatured || false) ||
            extractYearNum(b.year) - extractYearNum(a.year)
        );

    return [
      {
        id: "gen1",
        period: "1998 — 2008",
        gen: "第一代",
        title: "精密标识与工艺奠基期",
        desc: "深耕金属加工、楼体发光字与首批政府/央企标识工程，建立“真材实料”的物理工艺基因。",
        trust: "奠定 304 不锈钢与高空安全规范底座",
        cases: bucket(1998, 2008),
      },
      {
        id: "gen2",
        period: "2009 — 2015",
        gen: "第二代",
        title: "灯箱亮化与大型结构突破",
        desc: "随着 LED 技术成熟，打通超薄灯箱亮化与大型承重钢结构一体化交付，确立 20 年结构质保承诺。",
        trust: "建立抗风荷载与防锈防腐标准体系",
        cases: bucket(2009, 2015),
      },
      {
        id: "gen3",
        period: "2016 — 2021",
        gen: "第三代",
        title: "博物馆展陈与活动执行",
        desc: "承接国家级博物馆、纪念馆及大型主题成就展，沉淀阻燃防火、环保低 VOC 与气密展柜工艺。",
        trust: "累计 50+ 国家级项目信任背书",
        cases: bucket(2016, 2021),
      },
      {
        id: "gen4",
        period: "2022 — 2026",
        gen: "第四代",
        title: "数实融合空间新纪元",
        desc: "以三星堆「天地回响」全景音画数字艺术剧场、江口沉银、随州博物馆为标志，全面融合软硬件与智能控制。",
        trust: "从工艺执行方跃升为品牌空间战略伙伴",
        cases: bucket(2022, 2026),
      },
    ];
  }, [allCases]);

  const filteredAiModules = useMemo(() => {
    if (aiPhase === "全部阶段") return AI_MODULES;
    return AI_MODULES.filter((m) => m.phase === aiPhase);
  }, [aiPhase]);

  const activeAi = useMemo(
    () =>
      filteredAiModules.find((m) => m.id === activeAiId) ||
      filteredAiModules[0] ||
      AI_MODULES[0],
    [filteredAiModules, activeAiId]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="bg-[#FAF9F6] border-b border-[#E5E3DC] py-12 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A61C24]">
              EVOLUTION &amp; AI ROADMAP · 1998 — 2026+
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-[#171717] leading-[1.15]">
                  四代工艺演进与<br />
                  AI 私人助手「小艾」路线图
                </h1>
                <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                  系统将东方和平 <span className="font-mono-tech font-medium text-[#171717]">114</span> 个真实落地案例按年份自动归档，并清晰呈现从传统工艺到数实融合、再到 2026+ AI 赋能的业务重构方案。
                </p>
              </div>
              <Link
                href="/crafts"
                className="self-start lg:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#E5E3DC] bg-white text-xs font-semibold text-[#171717] hover:border-[#A61C24] hover:text-[#A61C24] transition-colors shrink-0"
              >
                进入 20 项材料工艺检索库
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Section 1: 4 Generations Auto-linked Timeline + Before/After Architecture Toggle */}
        <section className="bg-white border-b border-[#E5E3DC] py-14 sm:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-12">
            {/* 4-column summary timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {eras.map((era, idx) => (
                <div
                  key={era.id}
                  className="rounded-lg border border-[#E5E3DC] bg-[#FAF9F6] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[11px] font-medium px-2 py-0.5 rounded ${
                          idx === 3 ? "bg-[#A61C24] text-white" : "bg-[#171717] text-[#D4A843]"
                        }`}
                      >
                        {era.gen}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#57534E]">{era.period}</span>
                    </div>
                    <h2 className="font-editorial text-[19px] leading-snug font-semibold text-[#171717] text-balance">{era.title}</h2>
                    <p className="text-xs text-[#57534E] leading-relaxed">{era.desc}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E5E3DC] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#57534E]">归档项目</span>
                      <span className="font-mono-tech font-semibold text-[#A61C24]">
                        {era.cases.length} 个
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-[#171717]">{era.trust}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable auto-linked real case archive */}
            <div className="space-y-6">
              {eras.map((era) => {
                const isExpanded = expandedEra === era.id;
                const shown: CaseItem[] = isExpanded ? era.cases : era.cases.slice(0, 4);
                return (
                  <div key={era.id} className="rounded-lg border border-[#E5E3DC] bg-white p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono-tech text-xs font-medium text-[#A61C24]">
                          {era.gen} · {era.period}
                        </span>
                        <h3 className="text-base font-bold text-[#171717]">{era.title}</h3>
                        <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E5E3DC] text-[#57534E]">
                          {era.cases.length} 项案例
                        </span>
                      </div>
                      {era.cases.length > 4 && (
                        <button
                          type="button"
                          onClick={() => setExpandedEra(isExpanded ? null : era.id)}
                          className="text-xs font-semibold text-[#A61C24] hover:underline"
                        >
                          {isExpanded ? "收起" : `展开全部 ${era.cases.length} 项 →`}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {shown.map((c) => (
                        <Link
                          key={c.id}
                          href={`/case/${c.id}`}
                          className="group rounded-lg overflow-hidden border border-[#E5E3DC] bg-[#FAF9F6] hover:border-[#A61C24]/50 transition-colors"
                        >
                          <div className="relative aspect-[4/3] bg-[#141414] overflow-hidden">
                            <img
                              src={c.image}
                              alt={c.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/70 text-white font-mono-tech text-[10px]">
                              {extractYearNum(c.year)}
                            </span>
                          </div>
                          <div className="p-2.5">
                            <p className="text-[10px] text-[#57534E]">{c.category}</p>
                            <p className="text-xs font-semibold text-[#171717] line-clamp-1 group-hover:text-[#A61C24]">
                              {c.title}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Architecture Before / After Toggle */}
            <div className="rounded-lg border border-[#E5E3DC] bg-[#FAF9F6] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#A61C24] mb-1">
                    ARCHITECTURE UPGRADE · 网站架构重构对比
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#171717]">
                    为什么这次改版能把流量变成高客单询盘？
                  </h2>
                </div>
                <div className="inline-flex rounded-md border border-[#E5E3DC] bg-white p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setArchView("after")}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                      archView === "after" ? "bg-[#171717] text-white" : "text-[#57534E] hover:text-[#171717]"
                    }`}
                  >
                    建议重构架构（改版后）
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchView("before")}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                      archView === "before" ? "bg-[#A61C24] text-white" : "text-[#57534E] hover:text-[#171717]"
                    }`}
                  >
                    原网站现状诊断（改版前）
                  </button>
                </div>
              </div>

              {archView === "after" ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      label: "第一层 · 基石现金流",
                      title: "标识导视 · 软膜灯箱 · 企业文化墙",
                      desc: "用 SKU 化检索库承接高频采购词，透明标出参考造价、质保与避坑提示，缩短成交周期。",
                    },
                    {
                      label: "第二层 · 旗舰利润核",
                      title: "博物馆展陈 · 气密展柜 · 精神堡垒",
                      desc: "与 114 个真实国家级项目双向互链，用 GB 国标和 20 年结构质保锁死高端信任溢价。",
                    },
                    {
                      label: "第三层 · 未来增长极",
                      title: "数实融合（Phygital）· AI 方案共创",
                      desc: "以三星堆全景声穹顶 + AI 助手「小艾」打造代差护城河，实现方案简报一键导出转化。",
                    },
                  ].map((item, i) => (
                    <div key={i} className="rounded-lg border border-[#E5E3DC] bg-white p-5 space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#A61C24]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {item.label}
                      </div>
                      <h3 className="text-sm font-bold text-[#171717]">{item.title}</h3>
                      <p className="text-xs text-[#57534E] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: "缺乏材料与工艺检索入口",
                      desc: "客户搜发光字、软膜灯箱、文化墙、精神堡垒找不到参数表、避坑指南与参考造价。",
                    },
                    {
                      title: "案例与工艺彼此割裂",
                      desc: "看案例不知道用了哪些标准工艺，看工艺也看不到对应的真实落地项目，内链 SEO 较弱。",
                    },
                    {
                      title: "缺少B2B留资与方案沉淀工具",
                      desc: "采购与设计师看完无法一键收藏选材并导出简报给内部审批，沟通成本偏高。",
                    },
                  ].map((item, i) => (
                    <div key={i} className="rounded-lg border border-[#A61C24]/30 bg-white p-5 space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#A61C24]">
                        <AlertCircle className="w-3.5 h-3.5" />
                        旧站痛点 0{i + 1}
                      </div>
                      <h3 className="text-sm font-bold text-[#171717]">{item.title}</h3>
                      <p className="text-xs text-[#57534E] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 2: Private AI Assistant "小艾" Phased Roadmap */}
        <section id="ai-assistant" className="bg-[#FAF9F6] border-b border-[#E5E3DC] py-14 sm:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A61C24]">
                PRIVATE AI ROADMAP · 东方和平私人 AI 助手「小艾」
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#171717]">
                把魏杰 25 年经验装进 AI 工作流
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                分三阶段落地 5 大核心模块（点击左侧模块查看对应知识库与真实客户问答模拟）：
              </p>
            </div>

            {/* Phase Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(["全部阶段", "第一阶段 · 0-3个月", "第二阶段 · 3-6个月", "第三阶段 · 6-12个月"] as AiPhase[]).map(
                (p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAiPhase(p)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                      aiPhase === p
                        ? "bg-[#171717] text-white border-[#171717]"
                        : "bg-white text-[#57534E] border-[#E5E3DC] hover:border-[#171717]/40"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            </div>

            {/* Master-Detail Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-2.5">
                {filteredAiModules.map((mod) => {
                  const active = mod.id === activeAi.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveAiId(mod.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3.5 ${
                        active
                          ? "bg-[#171717] text-white border-[#171717]"
                          : "bg-white text-[#171717] border-[#E5E3DC] hover:border-[#171717]/40"
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-xs font-semibold px-2 py-0.5 rounded shrink-0 ${
                          active ? "bg-[#A61C24] text-white" : "bg-[#FAF9F6] text-[#A61C24] border border-[#E5E3DC]"
                        }`}
                      >
                        {mod.code}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <p className="text-sm font-bold leading-snug">{mod.title}</p>
                        <p className={`text-[11px] ${active ? "text-white/65" : "text-[#57534E]"}`}>
                          {mod.phase} · {mod.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 rounded-lg border border-[#E5E3DC] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#A61C24]" />
                      <span className="font-mono-tech text-[11px] text-[#A61C24]">{activeAi.phase}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#171717]">{activeAi.title}</h3>
                    <p className="text-sm text-[#57534E]">{activeAi.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E5E3DC]">
                    <div className="space-y-2">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#57534E]">
                        专属知识库输入
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#171717]">
                        {activeAi.knowledgeBase.map((k) => (
                          <li key={k} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A61C24]" />
                            {k}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#57534E]">
                        可交付业务成果
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#171717]">
                        {activeAi.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1d7a4e] shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Simulated Q&A box */}
                <div className="rounded-lg bg-[#FAF9F6] border border-[#E5E3DC] p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#A61C24]">
                    <MessageSquare className="w-3.5 h-3.5" />
                    真实业务场景 Q&amp;A 模拟
                  </div>
                  <div className="p-3 rounded bg-white border border-[#E5E3DC] text-xs text-[#171717]">
                    <span className="font-semibold text-[#57534E]">客户问：</span>
                    {activeAi.sampleQuestion}
                  </div>
                  <div className="p-3 rounded bg-[#171717] text-white/90 text-xs leading-relaxed whitespace-pre-line">
                    <span className="font-semibold text-[#D4A843]">小艾答：</span>
                    {activeAi.sampleAnswer}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: International Benchmarks */}
        <section id="benchmarks" className="bg-white py-14 sm:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A61C24]">
                  GLOBAL BENCHMARKS · 对标国际一线展陈与材料平台
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#171717]">
                  吸收国际方法论，打造东方和平品牌护城河
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#A61C24] text-white text-xs font-semibold hover:bg-[#8A151B] transition-colors shrink-0 self-start sm:self-auto"
              >
                预约 AI 概念共创
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {BENCHMARKS.map((b) => (
                <article
                  key={b.name}
                  className="rounded-lg border border-[#E5E3DC] bg-[#FAF9F6] p-5 flex flex-col justify-between gap-4 hover:border-[#171717]/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
                      <span className="inline-flex items-center gap-1">
                        <Globe className="w-3 h-3 text-[#A61C24]" />
                        {b.country}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white border border-[#E5E3DC] text-[#171717] text-[10px]">
                        {b.domain}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#171717]">{b.name}</h3>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      <strong className="text-[#171717]">可借鉴要点：</strong>
                      {b.takeaway}
                    </p>
                  </div>
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#A61C24] hover:underline"
                  >
                    访问官网参考
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
