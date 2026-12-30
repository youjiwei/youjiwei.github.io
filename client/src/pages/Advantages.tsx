import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Award, Zap, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import useDocumentTitle from "@/hooks/useDocumentTitle";

export default function Advantages() {
  // 0. 注入 SEO TDK 标签
  useDocumentTitle({
    title: "核心优势 | 25年国家级展陈工艺底蕴与20年安全质保",
    description: "东方和平展览展示中心（创立于2001年）四大核心优势：25年国家级大展施工经验、20年超长钢结构物理安全质保、一站式从深化设计到物理落地、以及深得国家级馆方与500强企业信赖的护城河。",
    keywords: "国家级展陈施工,20年钢结构质保,深化设计落地,高精度金属加工,高空楼体字安全,东方和平优势"
  });
  const advantages = [
    {
      title: "25年匠心工艺沉淀",
      desc: "创立于2001年。25年间，我们深耕高精度金属加工、超薄导光亮化与精密机械结构，将极致的物理打磨工艺刻入品牌基因。",
      highlight: "50+ 国家级重大展陈工程施工经验",
      icon: Award,
      color: "text-[#C8102E]"
    },
    {
      title: "无可比拟的物理底蕴与安全",
      desc: "不同于普通广告标识公司，我们从力学、结构学和材料学出发理解空间。对所有承重钢结构、高空楼体字提供长达20年的结构安全质保，风雨无阻。",
      highlight: "20年超长物理结构安全质保承诺",
      icon: ShieldCheck,
      color: "text-[#C8102E]"
    },
    {
      title: "全链路数实融合（Phygital）集成",
      desc: "我们打破物理材质与数字内容的边界。自研高兼容性多媒体控制中控，配合精细雕塑、LED穹顶与全景投影系统，实现软硬件一体化完美落地。",
      highlight: "三星堆“天地回响”全景剧场标杆案例",
      icon: Zap,
      color: "text-[#C8102E]"
    },
    {
      title: "1对1国标级项目交付体系",
      desc: "每个项目均配备专属资深项目经理，全面负责深化设计、多媒体联调、材料筛选与施工安装。彻底杜绝多方扯皮与沟通内耗，实现交钥匙级高标准交付。",
      highlight: "100% 效果图与实景还原落地",
      icon: Users,
      color: "text-[#C8102E]"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-16">
        <div className="container space-y-16">
          
          {/* 1. 顶部沉浸式苹果风大图 Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-black text-white h-[380px] md:h-[480px] flex items-center shadow-xl border border-white/5">
            {/* 背景图 */}
            <div className="absolute inset-0 z-0">
              <img 
                src="/assets/cases/133/1.webp" 
                alt="Core Advantages" 
                className="w-full h-full object-cover opacity-60 md:opacity-75 transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />
            </div>

            {/* 文字内容 */}
            <div className="relative z-20 max-w-2xl px-8 md:px-16 space-y-4 md:space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-white text-xs font-semibold tracking-wider uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                CORE ADVANTAGES · 核心壁垒
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                25载精细磨砺 <br className="hidden md:inline" />
                <span className="text-[#C8102E]">
                  构筑四大核心技术壁垒
                </span>
              </h1>
              <p className="text-sm md:text-base text-white/80 leading-relaxed">
                我们从力学、结构学和材料学出发理解空间。用做国家级博物馆的态度，对待每一个商业与公共空间，对所有承重钢结构、高空楼体字提供长达20年的结构安全质保，风雨无阻。
              </p>
            </div>
          </div>

          {/* 2. 优势卡片大网格 (2x2) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={index}
                  className="rounded-3xl bg-white p-8 md:p-10 border border-border/10 shadow-sm hover:shadow-lg transition-all duration-300 space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl bg-muted ${item.color}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                    </div>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-6 border-t border-border/10 flex items-center gap-2 text-xs font-semibold text-[#C8102E]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{item.highlight}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. 极简的品质承诺 */}
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-border/10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-2xl font-bold tracking-tight">我们的承诺：拒绝任何材料缩水</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                我们深知隐蔽工程对空间生命力的重要性。东方和平绝不使用劣质替代材料。我们从材质的物理特性出发，为您筛选性价比最高、抗老化能力最强的合金与亚克力，确保设计效果图100%完美落地。
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Link 
                href="/standards"
                className="px-6 py-3 rounded-full bg-[#C8102E] text-white font-semibold text-xs hover:bg-[#a50d26] transition-colors flex items-center gap-2"
              >
                查看详细交付标准
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
