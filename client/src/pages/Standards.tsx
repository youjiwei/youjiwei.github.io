import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, CheckCircle2, Clock, Award, ArrowRight, FileCheck } from "lucide-react";
import { Link } from "wouter";
import useDocumentTitle from "@/hooks/useDocumentTitle";

export default function Standards() {
  useDocumentTitle({
    title: "交付标准与承诺 | 20年结构质保 · 100%效果图还原",
    description: "东方和平交付标准：100%真材实料、专属项目经理负责制、20年结构安全质保，用最严格的标准兑现每一份信任。",
    keywords: "展陈交付标准,20年结构质保,效果图还原,项目经理负责制,东方和平承诺"
  });

  const commitments = [
    {
      icon: ShieldCheck,
      color: "#C8102E",
      title: "20年结构安全质保",
      desc: "对所有承重钢结构、高空楼体字及大型外立面金属结构，提供长达20年的物理结构安全质保。这是对100%真材实料和极致物理工艺的绝对自信，也是行业内唯一的超长质保承诺。",
      badge: "行业唯一",
    },
    {
      icon: CheckCircle2,
      color: "#1d7a4e",
      title: "100%效果图还原落地",
      desc: "从深化设计到物理落地，我们保证每一个细节100%还原效果图。专属项目经理全程跟进，材料筛选、工艺执行、安装调试均按国家级展馆标准执行，绝不缩水。",
      badge: "零妥协",
    },
    {
      icon: Award,
      color: "#5856d6",
      title: "100%真材实料承诺",
      desc: "我们绝不使用劣质替代材料。从环保阻燃金属材料到高显色性LED光源，每一种材料均经过严格筛选与检测，并提供完整的材料溯源报告，接受甲方全程监督。",
      badge: "可溯源",
    },
    {
      icon: Clock,
      color: "#c07800",
      title: "专属项目经理负责制",
      desc: "每个项目配备一名资深项目经理，从签约到交付全程负责。彻底杜绝多方扯皮与沟通内耗，实现交钥匙级高标准交付。项目经理直接对接创始人，确保决策效率与执行精度。",
      badge: "1对1服务",
    },
  ];

  const process = [
    { step: "01", title: "需求深化", desc: "与甲方深度沟通，完成设计深化与材料方案确认" },
    { step: "02", title: "材料筛选", desc: "按国家级展馆标准筛选材料，提供溯源报告" },
    { step: "03", title: "工艺制作", desc: "自有工厂精密加工，全程质检，零次品率" },
    { step: "04", title: "施工安装", desc: "专业安装团队，严格按安全规范施工" },
    { step: "05", title: "联调验收", desc: "多媒体系统联调，效果图100%对比验收" },
    { step: "06", title: "质保服务", desc: "20年结构质保，全生命周期售后支持" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-16 pt-[calc(52px+4rem)]">
        <div className="container space-y-16">

          {/* Header */}
          <div className="border-b border-[#e5e5ea] pb-8">
            <div className="section-eyebrow mb-2">DELIVERY STANDARDS · 交付标准</div>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[#1d1d1f] mb-4">
              我们的承诺<br />
              <span className="text-[#C8102E]">用标准兑现信任</span>
            </h1>
            <p className="text-[15px] text-[#6e6e73] max-w-2xl leading-relaxed">
              东方和平以最严格的交付标准，确保每一个项目从设计到落地的完美呈现。我们的承诺不是口号，而是写入合同的法律约束。
            </p>
          </div>

          {/* 承诺卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commitments.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="rounded-3xl border border-[#e5e5ea] bg-white p-8 md:p-10 hover:shadow-lg transition-all duration-300 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-2xl bg-[#f5f5f7]">
                        <Icon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                      <h3 className="text-lg font-bold text-[#1d1d1f]">{item.title}</h3>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold px-2 py-1 rounded-full bg-[#C8102E]/10 text-[#C8102E]">{item.badge}</span>
                  </div>
                  <p className="text-sm text-[#6e6e73] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* 交付流程 */}
          <div className="bg-[#f5f5f7] rounded-3xl p-8 md:p-12">
            <div className="section-eyebrow mb-3">DELIVERY PROCESS</div>
            <h2 className="text-2xl font-bold text-[#1d1d1f] mb-8">六步交付流程</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {process.map((p, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 text-center space-y-2 shadow-sm">
                  <div className="text-2xl font-bold text-[#C8102E]">{p.step}</div>
                  <div className="text-sm font-semibold text-[#1d1d1f]">{p.title}</div>
                  <div className="text-xs text-[#6e6e73] leading-relaxed">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-3xl bg-[#1d1d1f] p-8 md:p-12 text-white">
            <div className="space-y-2">
              <h3 className="text-xl font-bold">准备好开启您的项目了吗？</h3>
              <p className="text-sm text-white/60">联系我们，获取专属项目方案与报价。</p>
            </div>
            <Link href="/contact" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#a50d26] transition-colors">
              立即咨询
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
