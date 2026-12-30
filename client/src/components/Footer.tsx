/**
 * Footer — Apple Design Language × East Peace Brand
 * Style: Apple.com footer — minimal, light gray bg, dense links
 */
import { Link } from "wouter";

export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    {
      title: "品牌探索",
      items: [
        { name: "品牌首页", path: "/" },
        { name: "行业趋势", path: "/trends" },
        { name: "核心优势", path: "/advantages" },
      ],
    },
    {
      title: "项目与工艺",
      items: [
        { name: "工艺图鉴", path: "/crafts" },
        { name: "项目案例", path: "/cases" },
        { name: "工艺演进", path: "/evolution" },
        { name: "交付标准", path: "/standards" },
      ],
    },
    {
      title: "联系合作",
      items: [
        { name: "联系我们", path: "/contact" },
        { name: "服务咨询", path: "/contact" },
      ],
    },
  ];

  return (
    <footer className="bg-[#f5f5f7] border-t border-black/[0.08]">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/">
              <img
                src="/assets/brand/logo.png"
                alt="东方和平展览展示中心"
                className="h-9 w-auto object-contain mb-4"
              />
            </Link>
            <p className="text-[13px] text-[#6e6e73] leading-relaxed max-w-[200px]">
              深耕展览展示行业 25 年，以国家级项目交付标准，构建无可替代的技术与信任护城河。
            </p>
          </div>
          {links.map((group) => (
            <div key={group.title}>
              <h4 className="text-[12px] font-semibold text-[#1d1d1f] tracking-wide mb-3 uppercase">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      className="text-[13px] text-[#6e6e73] hover:text-[#1d1d1f] transition-colors duration-150"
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
      <div className="container">
        <div className="h-px bg-black/[0.08]" />
      </div>
      <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-[12px] text-[#6e6e73]">
          © {year} 北京东方和平展览展示中心 · 保留所有权利
        </p>
        <div className="flex items-center gap-4">
          <a href="https://www.xiaohongshu.com/search_result?keyword=566650867" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#6e6e73] hover:text-[#FF2442] transition-colors">小红书 566650867</a>
          <a href="https://www.ae800.com/" target="_blank" rel="noopener noreferrer" className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">合作平台 ae800.com</a>
          <Link href="/contact" className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">联系我们</Link>
        </div>
      </div>
    </footer>
  );
}
