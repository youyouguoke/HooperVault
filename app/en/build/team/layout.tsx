import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build a Hooper – NBA Player Builder",
  description:
    "Build a Hooper from legendary NBA players. Steal iconic skills, create your custom basketball player, and see how your Hooper performs in a full-season simulation.",
};

export default function BuildLayout({ children }: { children: React.ReactNode }) {
  return children;
}
