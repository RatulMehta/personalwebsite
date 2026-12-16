import { brands } from "@/data/brands";
import type { Brand } from "@/types/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

const GROUPS: { group: Brand["group"]; label: string }[] = [
  { group: "client", label: "clients" },
  { group: "platform", label: "platforms & partners" },
];

export function WorkedWithList() {
  return (
    <section aria-labelledby="worked-with" className="mt-24 md:mt-32">
      <SectionHeader
        id="worked-with"
        eyebrow="worked with"
        title="broadcasters & platforms"
        intro="the names behind the apps above, and the partners whose devices they ran on."
      />
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
        {GROUPS.map(({ group, label }) => {
          const items = brands.filter((b) => b.group === group);
          if (!items.length) return null;
          return (
            <div key={group} className="border-t border-line pt-5">
              <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">
                {label} <span className="text-ink-soft">· {items.length}</span>
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {items.map((b) => (
                  <li
                    key={b.name}
                    className="font-display text-[19px] font-bold tracking-[-0.025em] text-ink md:text-[20px]"
                  >
                    {b.name}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
