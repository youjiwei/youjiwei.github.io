import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 flex items-center justify-center pt-[52px]">
        <div className="text-center space-y-6 px-4">
          <div className="text-[clamp(4rem,12vw,8rem)] font-bold text-[#e5e5ea] leading-none tracking-tight select-none">
            404
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#1d1d1f]">页面未找到</h1>
            <p className="text-[15px] text-[#6e6e73] max-w-sm mx-auto leading-relaxed">
              您访问的页面不存在或已被移动，请返回首页继续浏览。
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/" className="btn-brand text-[14px] px-6 py-2.5">
              返回首页
            </Link>
            <Link href="/cases" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#e5e5ea] text-[14px] font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors">
              浏览案例库
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
