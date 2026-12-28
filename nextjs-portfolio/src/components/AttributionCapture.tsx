"use client";

import { useEffect } from "react";
import { trackAiReferral } from "@/lib/analytics";
import { aiSource, captureFirstTouch } from "@/lib/attribution";

/** Records first-touch acquisition context for this browser session. */
export default function AttributionCapture() {
  useEffect(() => {
    const first = captureFirstTouch();
    const ai = first ? aiSource(first) : "";
    // Next task: Analytics.tsx must create the Google queue first.
    if (first && ai) setTimeout(() => trackAiReferral({ ai_source: ai, landing_page: first.landing_page ?? "/" }), 0);
  }, []);
  return null;
}
