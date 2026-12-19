import { useState } from 'react';
import { SKILL_CATEGORIES } from '@/data/world';
import type { SkillCategoryId } from '@/types';
import { soundEffects } from '@/utils/sound';

export function SkillsPanel() {
  const [selectedCategory, setSelectedCategory] = useState<
    SkillCategoryId | 'all'
  >('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="space-y-5">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            soundEffects.click();
            setSelectedCategory('all');
          }}
          className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/20'
              : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-orange-500/60 hover:text-white'
          }`}
        >
          All Categories ({SKILL_CATEGORIES.length})
        </button>

        {SKILL_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => {
              soundEffects.click();
              setSelectedCategory(category.id);
            }}
            className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/20'
                : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-orange-500/60 hover:text-white'
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Categorized Technology Cards */}
      <div className="space-y-5">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/75 p-4 sm:p-5"
          >
            <h3 className="text-sm font-bold text-white">{category.title}</h3>
            <p className="mt-0.5 text-xs text-zinc-400">
              {category.description}
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5 transition hover:border-orange-500/40"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 font-mono text-xs font-bold text-orange-300">
                    {item.badge}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-mono text-xs font-semibold text-white">
                      {item.name}
                    </h4>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
