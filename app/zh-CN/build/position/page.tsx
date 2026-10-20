import type { Metadata } from "next";
import { PositionPicker } from "@/components/build/PositionPicker";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PositionPage() {
  return <PositionPicker lang="zh-CN" />;
}
