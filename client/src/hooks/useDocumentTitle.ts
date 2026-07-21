import { useEffect } from "react";

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
}

const SITE_DOMAIN = "https://dongfangexpo-c3d8xgby.manus.space";

export default function useDocumentTitle({ title, description, keywords }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} - 东方和平 (East Peace)`;

    // 1. 动态更新标题
    document.title = fullTitle;

    // 2. 动态更新 Description
    if (description) {
      let descMeta = document.querySelector('meta[name="description"]');
      if (!descMeta) {
        descMeta = document.createElement("meta");
        descMeta.setAttribute("name", "description");
        document.head.appendChild(descMeta);
      }
      descMeta.setAttribute("content", description);
    }

    // 3. 动态更新 Keywords
    if (keywords) {
      let keyMeta = document.querySelector('meta[name="keywords"]');
      if (!keyMeta) {
        keyMeta = document.createElement("meta");
        keyMeta.setAttribute("name", "keywords");
        document.head.appendChild(keyMeta);
      }
      keyMeta.setAttribute("content", keywords);
    }

    // 4. 动态更新 Canonical URL（消除重复内容）
    const canonicalUrl = `${SITE_DOMAIN}${window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // 5. 同步更新 Open Graph 标签（社交分享）
    const setMeta = (property: string, content: string, attr = "property") => {
      let el = document.querySelector(`meta[${attr}="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("og:title", fullTitle);
    setMeta("og:url", canonicalUrl);
    if (description) {
      setMeta("og:description", description);
      setMeta("twitter:description", description, "name");
    }
    setMeta("twitter:title", fullTitle, "name");

  }, [title, description, keywords]);
}
