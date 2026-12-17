import type { Metadata } from "next";
import { HistoryExplorer } from "./HistoryExplorer";
import "./history.css";

export const metadata: Metadata = {
  title: "AI 发展历史 · AI World Map",
  description: "从达特茅斯会议到多智能体协作，按年代或关键词探索人工智能的关键论文、模型和实验，追溯每项突破的来龙去脉。",
  openGraph: { title: "AI 发展历史 · AI World Map", description: "从 1956 年到 2026 年，探索人工智能的关键转折。" },
  twitter: { card: "summary", title: "AI 发展历史 · AI World Map" },
};

export default function HistoryPage() {
  return <HistoryExplorer />;
}
