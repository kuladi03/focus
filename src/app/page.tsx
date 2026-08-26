"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center py-12 px-6 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl w-full space-y-12 text-center relative z-10">
        
        <div className="space-y-6">
          <h1 className="text-7xl font-bold tracking-tight text-white drop-shadow-sm">
            FOCUS
          </h1>
          <p className="text-xl text-white/50 font-light tracking-wide">
            YouTube without the rabbit hole.
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group mt-8">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to learn today?"
            className="w-full px-8 py-5 text-xl bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all shadow-2xl relative z-10"
            autoFocus
          />
          <button
            type="submit"
            disabled={!query.trim()}
            className="absolute right-3 top-3 bottom-3 px-8 bg-white text-black text-lg font-medium rounded-full hover:bg-gray-200 transition-colors disabled:opacity-50 z-20"
          >
            Enter
          </button>
        </form>
        
      </div>
    </main>
  );
}
