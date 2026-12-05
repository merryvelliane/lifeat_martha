"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function EduArticleTracker({ slug }: { slug: string }) {
  useEffect(() => {
    trackEvent("edu_article_view", { slug });
  }, [slug]);
  return null;
}
