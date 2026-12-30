import { useEffect, useRef } from "react";
import { useBrief } from "@/contexts/BriefContext";
import { Link } from "wouter";
import { X, Copy, Printer, Trash2, ArrowRight, Layers, FolderOpen } from "lucide-react";
import { toast } from "sonner";

export default function BriefDrawer() {
  const {
    materials,
    cases,
    notes,
    totalCount,
    isDrawerOpen,
    setDrawerOpen,
    toggleMaterial,
    toggleCase,
    setNotes,
    clearAll,
    buildMarkdownReport,
  } = useBrief();

  const dialogRef = useRef<HTMLDialogElement>(null);

  // Sync React open state with native <dialog> showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isDrawerOpen]);

  // Listen to native close event (Esc / backdrop / close button)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setDrawerOpen(false);
    };
    dialog.addEventListener("close", onClose);

    // Safari fallback for closedby="any" light-dismiss
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [setDrawerOpen]);

  const handleCopyMarkdown = () => {
    const md = buildMarkdownReport();
    navigator.clipboard?.writeText(md);
    toast.success("已复制 Markdown 方案简报，可直接发送给团队或客户");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClear = () => {
    if (totalCount === 0 && !notes.trim()) return;
    if (window.confirm("确定清空全部已选材料、案例与备注吗？")) {
      clearAll();
      toast.success("已清空方案简报");
    }
  };

  return (
    <dialog
      id="brief-drawer"
      ref={dialogRef}
      aria-labelledby="brief-drawer-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="ml-auto mr-0 my-0 h-full max-h-none w-full max-w-lg bg-white text-[#171717] border-l border-[#E5E3DC] p-0 shadow-2xl open:flex open:flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E5E3DC] bg-[#FAF9F6] shrink-0">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A61C24] mb-1">
            PROJECT BRIEF · 方案简报
          </p>
          <h2 id="brief-drawer-title" className="font-editorial text-2xl font-semibold text-[#171717]">
            选材与参考案例清单
          </h2>
          <p className="text-xs text-[#57534E] mt-1">
            已保存 <span className="font-mono-tech font-medium text-[#171717]">{materials.length}</span> 项材料 ·{" "}
            <span className="font-mono-tech font-medium text-[#171717]">{cases.length}</span> 个案例（本地自动保存）
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="关闭方案简报"
          className="no-print p-2 rounded-md border border-[#E5E3DC] bg-white text-[#57534E] hover:text-[#171717] hover:border-[#171717]/40 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
        {/* Selected Materials */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-2">
            <h2 className="text-sm font-semibold text-[#171717] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#A61C24]" />
              已选材料与工艺 ({materials.length})
            </h2>
            <Link
              href="/crafts"
              onClick={() => setDrawerOpen(false)}
              className="no-print text-xs text-[#A61C24] hover:underline"
            >
              继续选材 →
            </Link>
          </div>
          {materials.length === 0 ? (
            <p className="text-xs text-[#57534E] bg-[#FAF9F6] border border-dashed border-[#E5E3DC] rounded-lg p-4">
              暂未加入材料。前往「材料工艺库」点击任意卡片上的「加入选材单」即可汇总到此处。
            </p>
          ) : (
            <ul className="space-y-2.5">
              {materials.map((m) => (
                <li
                  key={m.sku}
                  className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC] flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono-tech text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#171717] text-[#D4A843]">
                        {m.sku}
                      </span>
                      <span className="text-[11px] text-[#57534E]">{m.category}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#171717] truncate">{m.name}</p>
                    <p className="font-mono-tech text-[11px] text-[#57534E]">
                      {m.priceRange} · {m.warranty}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleMaterial(m);
                      toast.success(`已移除 ${m.name}`);
                    }}
                    aria-label={`移除 ${m.name}`}
                    className="no-print p-1.5 rounded text-[#57534E] hover:text-[#A61C24] hover:bg-white transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Selected Cases */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5E3DC] pb-2">
            <h2 className="text-sm font-semibold text-[#171717] flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-[#A61C24]" />
              参考落地案例 ({cases.length})
            </h2>
            <Link
              href="/cases"
              onClick={() => setDrawerOpen(false)}
              className="no-print text-xs text-[#A61C24] hover:underline"
            >
              浏览案例 →
            </Link>
          </div>
          {cases.length === 0 ? (
            <p className="text-xs text-[#57534E] bg-[#FAF9F6] border border-dashed border-[#E5E3DC] rounded-lg p-4">
              暂未收藏参考案例。在「精选案例」或详情页点击「加入简报」即可一起导出。
            </p>
          ) : (
            <ul className="space-y-2.5">
              {cases.map((c) => (
                <li
                  key={c.id}
                  className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC] flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <Link
                      href={`/case/${c.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className="text-sm font-semibold text-[#171717] hover:text-[#A61C24] transition-colors line-clamp-1 block"
                    >
                      {c.title}
                    </Link>
                    <p className="text-[11px] text-[#57534E]">
                      {c.category} · {c.province || "全国"} ·{" "}
                      <span className="font-mono-tech">{c.year}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleCase(c);
                      toast.success(`已移除案例`);
                    }}
                    aria-label={`移除 ${c.title}`}
                    className="no-print p-1.5 rounded text-[#57534E] hover:text-[#A61C24] hover:bg-white transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Project Notes */}
        <section className="space-y-2">
          <label htmlFor="brief-notes" className="block text-sm font-semibold text-[#171717]">
            项目需求与讨论备注
          </label>
          <p className="text-xs text-[#57534E]">自动本地保存，并将完整写入导出的 Markdown / PDF 报告。</p>
          <textarea
            id="brief-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="例如：北京/上海某展厅约 400㎡，计划 Q2 进场，预算区间、重点关注防反光与 20 年结构质保..."
            className="w-full rounded-lg border border-[#E5E3DC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#78716C] focus:outline-none focus:border-[#A61C24] resize-none"
          />
        </section>
      </div>

      {/* Footer Actions */}
      <div className="no-print px-6 py-4 border-t border-[#E5E3DC] bg-[#FAF9F6] space-y-2.5 shrink-0">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-[#171717] text-white text-xs font-semibold hover:bg-[#A61C24] transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            一键复制 Markdown
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[#E5E3DC] bg-white text-[#171717] text-xs font-semibold hover:border-[#171717]/50 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            打印 / 存 PDF
          </button>
        </div>
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={handleClear}
            disabled={totalCount === 0 && !notes.trim()}
            className="text-xs text-[#57534E] hover:text-[#A61C24] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            清空全部清单与备注
          </button>
          <Link
            href="/contact"
            onClick={() => setDrawerOpen(false)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#A61C24] hover:underline"
          >
            带着简报联系我们
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
