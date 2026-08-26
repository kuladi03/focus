"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  
  return (
    <button 
      onClick={() => router.back()} 
      className="inline-flex text-gray-500 hover:text-white transition-colors items-center gap-2 mb-6"
    >
      <span>&larr;</span> Back to results
    </button>
  );
}
