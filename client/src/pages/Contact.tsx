import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock, MessageSquare, Building2 } from "lucide-react";
import { toast } from "sonner";
import useDocumentTitle from "@/hooks/useDocumentTitle";

export default function Contact() {
  useDocumentTitle({
    title: "联系我们 | 北京东方和平展览展示中心",
    description: "联系北京东方和平展览展示中心，获取展陈设计、博物馆工程、数实融合空间的专业咨询与报价。",
    keywords: "东方和平联系方式,展陈设计咨询,博物馆工程联系,展厅施工报价"
  });

  const contactInfo = [
    {
      icon: Building2,
      label: "公司名称",
      value: "北京东方和平展览展示中心",
    },
    {
      icon: MapPin,
      label: "公司地址",
      value: "北京市",
    },
    {
      icon: Phone,
      label: "联系电话",
      value: "请通过官网表单联系",
    },
    {
      icon: Mail,
      label: "电子邮箱",
      value: "请通过官网表单联系",
    },
    {
      icon: Clock,
      label: "工作时间",
      value: "周一至周五 9:00–18:00",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 py-16 pt-[calc(52px+4rem)]">
        <div className="container space-y-12">

          {/* Header */}
          <div className="border-b border-[#e5e5ea] pb-8">
            <div className="section-eyebrow mb-2">CONTACT US · 联系我们</div>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[#1d1d1f] mb-4">
              开启您的<br />
              <span className="text-[#C8102E]">展陈项目之旅</span>
            </h1>
            <p className="text-[15px] text-[#6e6e73] max-w-xl leading-relaxed">
              无论是国家级博物馆、企业展厅还是沉浸式体验空间，我们都期待与您深度合作。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* 联系信息 */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1d1d1f]">联系方式</h2>
              <div className="space-y-4">
                {contactInfo.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea]">
                      <div className="p-2.5 rounded-xl bg-white shadow-sm shrink-0">
                        <Icon className="w-5 h-5 text-[#C8102E]" />
                      </div>
                      <div>
                        <div className="text-xs text-[#6e6e73] font-medium mb-0.5">{item.label}</div>
                        <div className="text-sm font-semibold text-[#1d1d1f]">{item.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 小红书官方账号 */}
              <div className="p-6 rounded-2xl bg-[#1d1d1f] text-white space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#FF2442]" />
                    小红书官方账号
                  </div>
                  <span className="text-[11px] text-white/50">ID: 566650867</span>
                </div>
                <p className="text-sm font-semibold text-white">魏杰 | 东方和平 Phygital</p>
                <p className="text-xs text-white/60 leading-relaxed">
                  日常分享国家级展馆落地幕后、门头/灯箱工艺拆解与数实融合（Phygital）空间案例。合作请直接私信「Phygital」或通过右侧表单留言。
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="https://www.xiaohongshu.com/search_result?keyword=566650867"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF2442] text-white text-xs font-semibold hover:bg-[#e01b36] transition-colors"
                  >
                    去小红书关注 →
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText("566650867");
                      toast.success("已复制小红书号：566650867");
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors"
                  >
                    复制小红书号
                  </button>
                </div>
              </div>

              {/* 外部链接 */}
              <div className="p-6 rounded-2xl bg-[#f5f5f7] border border-[#e5e5ea] space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1d1d1f]">
                  <MessageSquare className="w-4 h-4 text-[#C8102E]" />
                  更多联系方式
                </div>
                <p className="text-xs text-[#6e6e73] leading-relaxed">
                  您也可以通过我们的合作伙伴平台 ae800.com 了解更多项目详情，或直接与我们的项目经理取得联系。
                </p>
                <a
                  href="https://www.ae800.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8102E] hover:text-[#a50d26] transition-colors"
                >
                  访问 ae800.com →
                </a>
              </div>
            </div>

            {/* 咨询表单 */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1d1d1f]">发送咨询</h2>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("感谢您的咨询！我们将在1个工作日内与您联系。");
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">您的姓名 *</label>
                    <input
                      required
                      type="text"
                      placeholder="请输入姓名"
                      className="w-full px-4 py-3 rounded-xl border border-[#e5e5ea] bg-[#f5f5f7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">联系电话 *</label>
                    <input
                      required
                      type="tel"
                      placeholder="请输入手机号"
                      className="w-full px-4 py-3 rounded-xl border border-[#e5e5ea] bg-[#f5f5f7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">公司/机构名称</label>
                  <input
                    type="text"
                    placeholder="请输入公司或机构名称"
                    className="w-full px-4 py-3 rounded-xl border border-[#e5e5ea] bg-[#f5f5f7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">项目类型</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-[#e5e5ea] bg-[#f5f5f7] text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all">
                    <option value="博物馆">博物馆 / 纪念馆</option>
                    <option value="企业展厅">企业展厅</option>
                    <option value="沉浸式体验">沉浸式体验空间</option>
                    <option value="标识导视">标识导视系统</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1d1d1f] mb-1.5">项目描述 *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="请简要描述您的项目需求、预算范围、时间节点等..."
                    className="w-full px-4 py-3 rounded-xl border border-[#e5e5ea] bg-[#f5f5f7] text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/30 focus:border-[#C8102E] transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#a50d26] active:scale-[0.98] transition-all"
                >
                  提交咨询
                </button>
              </form>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
