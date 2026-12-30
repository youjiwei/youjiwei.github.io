/**
 * Footer — Museum Monograph Aesthetic (Pure white #FFFFFF + #E5E3DC hairline)
 */
import { Link } from "wouter";
import { useBrief } from "@/contexts/BriefContext";
import { FileText } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const { totalCount, setDrawerOpen } = useBrief();

  const links = [
    {
      title: "材料与案例",
      items: [
        { name: "材料工艺检索库", path: "/crafts" },
        { name: "114 个落地案例", path: "/cases" },
        { name: "工艺演进与AI", path: "/evolution" },
      ],
    },
    {
      title: "品牌与标准",
      items: [
        { name: "行业趋势洞察", path: "/trends" },
        { name: "核心竞争优势", path: "/advantages" },
        { name: "20年交付标准", path: "/standards" },
      ],
    },
    {
      title: "联系与合作",
      items: [
        { name: "联系我们", path: "/contact" },
        { name: "预约方案咨询", path: "/contact" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-[#E5E3DC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/assets/brand/logo.png"
                alt="东方和平展览展示中心"
                loading="lazy"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#A61C24]">
              2001 — 2026 · 25年工艺沉淀 · 20年结构质保
            </p>
            <p className="text-[13px] text-[#57534E] leading-relaxed max-w-sm">
              北京东方和平展览展示中心，从工艺执行方升级为品牌视觉空间战略伙伴，承接 50+ 国家级展陈与数实融合（Phygital）空间工程。
            </p>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#E5E3DC] bg-[#FAF9F6] text-xs font-semibold text-[#171717] hover:border-[#A61C24] hover:text-[#A61C24] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              导出方案简报{totalCount > 0 ? ` (${totalCount})` : ""}
            </button>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {links.map((group) => (
              <div key={group.title}>
                <h4 className="font-mono-tech text-[11px] font-medium text-[#171717] tracking-[0.1em] uppercase mb-3">
                  {group.title}
                </h4>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.path}
                        className="text-[13px] text-[#57534E] hover:text-[#A61C24] transition-colors duration-150"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#E5E3DC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[12px] text-[#57534E]">
            © {year} 北京东方和平展览展示中心 · 保留所有权利
          </p>
          <div className="flex items-center gap-4 text-[12px] text-[#57534E]">
            <a
              href="https://www.xiaohongshu.com/search_result?keyword=566650867"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#A61C24] transition-colors"
            >
              小红书 566650867
            </a>
            <a
              href="https://www.ae800.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#171717] transition-colors"
            >
              合作平台 ae800.com
            </a>
            <Link href="/contact" className="hover:text-[#171717] transition-colors">
              联系我们
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
