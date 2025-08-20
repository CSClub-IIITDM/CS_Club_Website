"use client";

import Link from "next/link";

export type LeaderboardItem = {
  name: string;
  score: number;
  rank: number;
};

export type LeaderboardCategory = {
  title: string;
  items: LeaderboardItem[];
  fullWidth?: boolean;
};

export function LeaderboardSection({ categories }: { categories: LeaderboardCategory[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {categories.map((category) => (
        <div
          key={category.title}
          className={`rounded-2xl p-6 border border-white/40 dark:border-white/10 backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] ${
            category.fullWidth ? "md:col-span-2" : ""
          }`}
        >
          <h2 className="text-2xl font-bold text-[var(--cs-cyan)] text-center mb-6">
            {category.title}
          </h2>
          <div className="space-y-3">
            {category.items.map((item, index) => (
              <div
                key={item.name}
                className={`flex items-center justify-between rounded-xl px-4 py-3 border transition-all duration-200 ${
                  index === 0
                    ? "border-[var(--cs-yellow)] bg-[var(--cs-yellow)]/10 dark:bg-[var(--cs-yellow)]/20"
                    : index === 1
                    ? "border-[#C0C0C0] bg-[#C0C0C0]/10 dark:bg-[#C0C0C0]/20"
                    : index === 2
                    ? "border-[#CD7F32] bg-[#CD7F32]/10 dark:bg-[#CD7F32]/20"
                    : "border-black/5 dark:border-white/10 bg-white/50 dark:bg-black/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                      index === 0
                        ? "bg-[var(--cs-yellow)] text-black"
                        : index === 1
                        ? "bg-[#C0C0C0] text-gray-800"
                        : index === 2
                        ? "bg-[#CD7F32] text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {item.rank}
                  </div>
                  <span className="font-semibold text-foreground/90">{item.name}</span>
                </div>
                <span className="text-white font-bold text-lg">{item.score}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default LeaderboardSection;


