"use client";
import dynamic from "next/dynamic";

const GrowthCore = dynamic(() => import("./GrowthCore"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-full bg-[radial-gradient(circle_at_50%_45%,#4a5fff_0%,#2b44ff33_35%,transparent_60%)]" />,
});

export function HeroScene() {
  return <div className="h-full w-full"><GrowthCore /></div>;
}
