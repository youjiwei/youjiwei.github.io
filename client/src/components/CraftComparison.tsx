import { useState, useRef, useEffect } from "react";
import { Sliders, Sparkles, AlertCircle, ShieldCheck, Zap, HelpCircle } from "lucide-react";

export default function CraftComparison() {
  const [sliderPosition, setSliderPosition] = useState(50); // 百分比 0-100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 处理滑块移动
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-20 bg-muted/30 border-t border-b border-border/10 overflow-hidden">
      <div className="container space-y-12">
        
        {/* 1. 头部标题 */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            CRAFT EVOLUTION · 工艺演进
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            差之毫厘，谬以千里
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            东方和平秉承苹果级的精细工业美学。通过左右拖动下方滑块，直观对比传统工艺与我们自研的“无缝精密金属结构工艺”在微观细节上的极致差距。
          </p>
        </div>

        {/* 2. 交互对比滑块模块 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* 左侧：滑块容器 (占 7 列) */}
          <div className="lg:col-span-7 space-y-4">
            <div 
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
              className="relative aspect-[16/10] w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] cursor-ew-resize select-none border border-border/30"
            >
              {/* 底层图：传统工艺 (左侧) */}
              <img 
                src="/assets/cases/134/3.webp" 
                alt="传统粗放工艺" 
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute left-6 top-6 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                传统拼接工艺
              </div>

              {/* 顶层图容器：精细工艺 (右侧，宽度动态剪裁) */}
              <div 
                className="absolute inset-y-0 right-0 overflow-hidden"
                style={{ left: `${sliderPosition}%` }}
              >
                <img 
                  src="/assets/cases/134/2.webp" 
                  alt="东方和平精密工艺" 
                  className="absolute inset-y-0 right-0 max-w-none object-cover h-full"
                  style={{ 
                    width: containerRef.current ? containerRef.current.getBoundingClientRect().width : "100%",
                  }}
                  draggable={false}
                />
                <div className="absolute right-6 top-6 bg-primary/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  东方和平精密工艺
                </div>
              </div>

              {/* 居中拖拽分隔线 */}
              <div 
                className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* 拖拽手柄 */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-black shadow-lg flex items-center justify-center border border-border pointer-events-auto">
                  <Sliders className="w-4 h-4 rotate-90" />
                </div>
              </div>
            </div>
            
            {/* 提示信息 */}
            <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-primary" />
              拖动白色圆钮左右滑动，对比微观拼接与漆面工艺
            </p>
          </div>

          {/* 右侧：工艺参数对比表 (占 5 列) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold tracking-tight">工艺标准白皮书</h3>
              <p className="text-xs text-muted-foreground">
                国家级博物馆基本陈列参建标准与东方和平自研工艺指标
              </p>
            </div>

            <div className="space-y-4">
              {/* 对比条目 1 */}
              <div className="p-4 rounded-xl bg-card border border-border/30 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">接缝平整度 (Seamlessness)</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">提升 10 倍</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs pt-1">
                  <div>
                    <span className="text-muted-foreground block">传统工艺标准</span>
                    <span className="font-medium text-amber-600">缝隙 ≤ 2.0 mm (肉眼可见)</span>
                  </div>
                  <div className="border-l border-border/30 pl-4">
                    <span className="text-primary block font-semibold">东方和平标准</span>
                    <span className="font-bold text-emerald-500">缝隙 ≤ 0.2 mm (近乎无缝)</span>
                  </div>
                </div>
              </div>

              {/* 对比条目 2 */}
              <div className="p-4 rounded-xl bg-card border border-border/30 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">漆面处理 (Surface Finish)</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">阳极氧化</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs pt-1">
                  <div>
                    <span className="text-muted-foreground block">传统工艺标准</span>
                    <span className="font-medium text-amber-600">普通手工喷漆 (易起皮掉色)</span>
                  </div>
                  <div className="border-l border-border/30 pl-4">
                    <span className="text-primary block font-semibold">东方和平标准</span>
                    <span className="font-bold text-emerald-500">航空级阳极氧化 (恒久如新)</span>
                  </div>
                </div>
              </div>

              {/* 对比条目 3 */}
              <div className="p-4 rounded-xl bg-card border border-border/30 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">灯箱发光均匀度 (Uniformity)</span>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">CRI &gt; 97</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs pt-1">
                  <div>
                    <span className="text-muted-foreground block">传统工艺标准</span>
                    <span className="font-medium text-amber-600">普通LED模组 (有明显暗区)</span>
                  </div>
                  <div className="border-l border-border/30 pl-4">
                    <span className="text-primary block font-semibold">东方和平标准</span>
                    <span className="font-bold text-emerald-500">高显色点阵发光 (无阴影柔光)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a 
                href="https://www.ae800.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-foreground text-background font-semibold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-2 apple-btn-active"
              >
                <Zap className="w-4 h-4 text-yellow-400" />
                获取完整精细工艺白皮书 (PDF)
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
