import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build a Hooper – NBA 球员生成器",
  description:
    "从 NBA 传奇球员打造你的 Hooper：偷师标志性技能，创建你的自定义篮球球员，并模拟完整赛季表现。",
};

export default function BuildLayout({ children }: { children: React.ReactNode }) {
  return children;
}
