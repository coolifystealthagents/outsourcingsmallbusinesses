import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  chart: <><path d="M3 3v18h18M7 17v-5m5 5V7m5 10V4"/></>,
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 11h6m-6 4h6m-6 3h3"/></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8m-8 4h8"/></>,
  headset: <><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14a2 2 0 0 1 2-2h2v7H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v7h2a2 2 0 0 0 2-2zM17 19v1a2 2 0 0 1-2 2h-3"/></>,
};
const homeIcons: Record<string, string> = {
  "operations-support": "clipboard",
  "customer-support": "headset",
  "admin-support": "file",
  "reporting-and-qa": "chart"
};
const capabilityIcons: Record<string, string> = {};
export function ServiceCapabilityIcon({ item, area }: { item: string; area: "home" | "scope" }) {
  const shape = shapes[(area === "home" ? homeIcons : capabilityIcons)[item]];
  if (!shape) return null;
  return <svg data-home-service-icon={area === "home" ? "" : undefined} data-native-scope-icon={area === "scope" ? "" : undefined}
    aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    style={{ flex: "0 0 24px", marginTop: 1 }}>{shape}</svg>;
}
