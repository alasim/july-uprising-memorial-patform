"use client";
import HomePage from "@/components/home-page";
import dynamic from "next/dynamic";

// Dynamically import map to avoid SSR issues
const MapViewer = dynamic(() => import("@/components/map-viewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-slate-100">
      <div className="text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
        <p className="mt-2">Loading map...</p>
      </div>
    </div>
  ),
});

export default function Page() {
  return <HomePage />;
}
