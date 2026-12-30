import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface BriefMaterialItem {
  sku: string;
  name: string;
  category: string;
  priceRange: string;
  warranty: string;
}

export interface BriefCaseItem {
  id: string;
  title: string;
  category: string;
  year: string;
  province: string;
}

interface BriefState {
  materials: BriefMaterialItem[];
  cases: BriefCaseItem[];
  notes: string;
}

interface BriefContextValue extends BriefState {
  totalCount: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toggleMaterial: (item: BriefMaterialItem) => boolean;
  hasMaterial: (sku: string) => boolean;
  toggleCase: (item: BriefCaseItem) => boolean;
  hasCase: (id: string) => boolean;
  setNotes: (notes: string) => void;
  clearAll: () => void;
  buildMarkdownReport: () => string;
}

const STORAGE_KEY = "eastpeace_project_brief_v1";

const DEFAULT_STATE: BriefState = {
  materials: [],
  cases: [],
  notes: "",
};

const BriefContext = createContext<BriefContextValue | null>(null);

export function BriefProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BriefState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw);
      return {
        materials: Array.isArray(parsed.materials) ? parsed.materials : [],
        cases: Array.isArray(parsed.cases) ? parsed.cases : [],
        notes: typeof parsed.notes === "string" ? parsed.notes : "",
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }, [state]);

  const toggleMaterial = useCallback((item: BriefMaterialItem) => {
    let added = false;
    setState((prev) => {
      const exists = prev.materials.some((m) => m.sku === item.sku);
      if (exists) {
        added = false;
        return { ...prev, materials: prev.materials.filter((m) => m.sku !== item.sku) };
      }
      added = true;
      return { ...prev, materials: [...prev.materials, item] };
    });
    return added;
  }, []);

  const hasMaterial = useCallback(
    (sku: string) => state.materials.some((m) => m.sku === sku),
    [state.materials]
  );

  const toggleCase = useCallback((item: BriefCaseItem) => {
    let added = false;
    setState((prev) => {
      const exists = prev.cases.some((c) => c.id === item.id);
      if (exists) {
        added = false;
        return { ...prev, cases: prev.cases.filter((c) => c.id !== item.id) };
      }
      added = true;
      return { ...prev, cases: [...prev.cases, item] };
    });
    return added;
  }, []);

  const hasCase = useCallback(
    (id: string) => state.cases.some((c) => c.id === id),
    [state.cases]
  );

  const setNotes = useCallback((notes: string) => {
    setState((prev) => ({ ...prev, notes }));
  }, []);

  const clearAll = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const buildMarkdownReport = useCallback(() => {
    const dateStr = new Date().toISOString().slice(0, 10);
    const lines: string[] = [
      `# 东方和平 · 项目选材与参考案例简报`,
      `> 生成日期：${dateStr} ｜ 官网：https://dongfang-heping.netlify.app/`,
      `> 咨询对接：魏杰 ｜ 小红书号：566650867`,
      "",
    ];

    lines.push(`## 一、已选材料与工艺清单（${state.materials.length} 项）`);
    if (state.materials.length === 0) {
      lines.push("- 暂未选择材料项");
    } else {
      state.materials.forEach((m, i) => {
        lines.push(
          `${i + 1}. **[${m.sku}] ${m.name}**（${m.category}）｜参考造价：${m.priceRange}｜质保：${m.warranty}`
        );
      });
    }
    lines.push("");

    lines.push(`## 二、参考落地案例（${state.cases.length} 个）`);
    if (state.cases.length === 0) {
      lines.push("- 暂未收藏参考案例");
    } else {
      state.cases.forEach((c, i) => {
        lines.push(
          `${i + 1}. **${c.title}**（${c.category} · ${c.province || "全国"} · ${c.year}）— https://dongfang-heping.netlify.app/case/${c.id}`
        );
      });
    }
    lines.push("");

    lines.push("## 三、项目需求与讨论备注");
    lines.push(state.notes.trim() ? state.notes.trim() : "- （待补充场地尺寸、工期、预算范围）");
    lines.push("");

    return lines.join("\n");
  }, [state]);

  return (
    <BriefContext.Provider
      value={{
        ...state,
        totalCount: state.materials.length + state.cases.length,
        isDrawerOpen,
        setDrawerOpen,
        toggleMaterial,
        hasMaterial,
        toggleCase,
        hasCase,
        setNotes,
        clearAll,
        buildMarkdownReport,
      }}
    >
      {children}
    </BriefContext.Provider>
  );
}

export function useBrief() {
  const ctx = useContext(BriefContext);
  if (!ctx) throw new Error("useBrief must be used within BriefProvider");
  return ctx;
}
