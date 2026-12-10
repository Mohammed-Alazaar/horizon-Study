"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import Icon from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n/client";
import { fmt } from "@/lib/i18n/config";

type Option = { value: string; label: string; count: number };

export interface FilterOptions {
  cities: Option[];
  majors: Option[];
  langs: Option[];
  types: { public: number; private: number };
  degrees: { bachelor: number; master: number; phd: number };
}

const MAJORS_VISIBLE = 8;

export default function UniversityFilters({ options }: { options: FilterOptions }) {
  const { t } = useI18n();
  const u = t.universitiesPage;
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [majorQuery, setMajorQuery] = useState("");
  const [showAllMajors, setShowAllMajors] = useState(false);

  const selected = (key: string) => params.getAll(key).flatMap((v) => v.split(",")).filter(Boolean);
  const activeCount = ["city", "type", "major", "lang", "degree"].reduce((n, k) => n + selected(k).length, 0) + (params.get("q") ? 1 : 0);

  function update(mutate: (p: URLSearchParams) => void) {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    next.delete("page");
    const qs = next.toString();
    startTransition(() => router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false }));
  }

  function toggle(key: string, value: string) {
    update((p) => {
      const cur = selected(key);
      const nextVals = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      p.delete(key);
      nextVals.forEach((v) => p.append(key, v));
    });
  }

  // Search box: apply after the visitor stops typing.
  useEffect(() => {
    const current = params.get("q") ?? "";
    if (q.trim() === current) return;
    const id = setTimeout(() => update((p) => (q.trim() ? p.set("q", q.trim()) : p.delete("q"))), 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const majors = useMemo(() => {
    const needle = majorQuery.trim().toLocaleLowerCase();
    const chosen = new Set(selected("major"));
    const list = needle ? options.majors.filter((m) => m.label.toLocaleLowerCase().includes(needle)) : options.majors;
    if (needle || showAllMajors) return list;
    // Keep selected programs visible even when collapsed.
    const top = list.slice(0, MAJORS_VISIBLE);
    const extra = list.slice(MAJORS_VISIBLE).filter((m) => chosen.has(m.value));
    return [...top, ...extra];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.majors, majorQuery, showAllMajors, params]);

  const panel = (
    <div className={`flex flex-col transition-opacity ${pending ? "opacity-60" : ""}`}>
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <FilterIcon /> {u.filters}
          {activeCount > 0 && <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white">{activeCount}</span>}
        </span>
        {activeCount > 0 && (
          <button
            onClick={() => { setQ(""); startTransition(() => router.push(pathname, { scroll: false })); }}
            className="text-[13px] font-medium text-accent hover:underline"
          >
            {u.clearAll}
          </button>
        )}
      </div>

      {/* Search */}
      <Group title={u.search}>
        <div className="relative">
          <svg className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={u.searchPlaceholder}
            className="field py-2.5 ps-9 text-[14px]"
          />
        </div>
      </Group>

      {options.cities.length > 0 && (
        <Group title={u.city}>
          {options.cities.map((o) => (
            <Check key={o.value} label={o.label} count={o.count} checked={selected("city").includes(o.value)} onChange={() => toggle("city", o.value)} />
          ))}
        </Group>
      )}

      {(options.types.public > 0 || options.types.private > 0) && (
        <Group title={u.type}>
          <div className="grid grid-cols-2 gap-2">
            {(["private", "public"] as const).map((k) => {
              const on = selected("type").includes(k);
              return (
                <button
                  key={k}
                  onClick={() => toggle("type", k)}
                  aria-pressed={on}
                  disabled={options.types[k] === 0}
                  className={`rounded-lg border px-3 py-2 text-[14px] font-medium transition-colors disabled:opacity-40 ${
                    on ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-surface text-ink hover:border-brand-300"
                  }`}
                >
                  {k === "public" ? u.public : u.private}
                  <span className={`ms-1 text-[12px] ${on ? "text-white/75" : "text-muted"}`}>({options.types[k]})</span>
                </button>
              );
            })}
          </div>
        </Group>
      )}

      <Group title={u.degree}>
        {(["bachelor", "master", "phd"] as const).map((k) => (
          <Check
            key={k}
            label={k === "bachelor" ? u.bachelorShort : k === "master" ? u.masterShort : u.phdShort}
            count={options.degrees[k]}
            checked={selected("degree").includes(k)}
            onChange={() => toggle("degree", k)}
            disabled={options.degrees[k] === 0}
          />
        ))}
      </Group>

      {options.majors.length > 0 && (
        <Group title={u.major}>
          {options.majors.length > MAJORS_VISIBLE && (
            <input
              type="search"
              value={majorQuery}
              onChange={(e) => setMajorQuery(e.target.value)}
              placeholder={u.majorSearch}
              className="field mb-2 py-2 text-[14px]"
            />
          )}
          <div className={showAllMajors || majorQuery ? "max-h-72 overflow-y-auto pe-1" : ""}>
            {majors.length === 0 && <p className="py-1 text-[13px] text-muted">{u.noMajors}</p>}
            {majors.map((o) => (
              <Check key={o.value} label={o.label} count={o.count} checked={selected("major").includes(o.value)} onChange={() => toggle("major", o.value)} />
            ))}
          </div>
          {!majorQuery && options.majors.length > MAJORS_VISIBLE && (
            <button onClick={() => setShowAllMajors((v) => !v)} className="mt-2 text-[13px] font-medium text-accent hover:underline">
              {showAllMajors ? u.showLess : fmt(u.showMore, { n: options.majors.length })}
            </button>
          )}
        </Group>
      )}

      {options.langs.length > 0 && (
        <Group title={u.language} last>
          {options.langs.map((o) => (
            <Check key={o.value} label={o.label} count={o.count} checked={selected("lang").includes(o.value)} onChange={() => toggle("lang", o.value)} />
          ))}
        </Group>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen((v) => !v)}
        aria-expanded={mobileOpen}
        className="btn-outline w-full justify-between lg:hidden"
      >
        <span className="flex items-center gap-2">
          <FilterIcon /> {u.showFilters}
          {activeCount > 0 && <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white">{activeCount}</span>}
        </span>
        <Icon name="chevronDown" className={`h-4 w-4 transition-transform ${mobileOpen ? "rotate-180" : ""}`} />
      </button>
      <div className={`card mt-3 overflow-hidden lg:mt-0 lg:block ${mobileOpen ? "block" : "hidden"}`}>{panel}</div>
    </>
  );
}

function Group({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <fieldset className={`px-5 py-4 ${last ? "" : "border-b border-line"}`}>
      <legend className="float-start mb-3 w-full text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">{title}</legend>
      <div className="clear-both flex flex-col gap-0.5">{children}</div>
    </fieldset>
  );
}

function Check({ label, count, checked, onChange, disabled }: { label: string; count: number; checked: boolean; onChange: () => void; disabled?: boolean }) {
  return (
    <label className={`-mx-2 flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 text-[14px] hover:bg-subtle ${disabled ? "pointer-events-none opacity-40" : ""}`}>
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} className="h-4 w-4 shrink-0 rounded border-line accent-brand-600" />
      <span className={`flex-1 ${checked ? "font-medium text-ink" : "text-ink/90"}`}>{label}</span>
      <span className="text-[12px] tabular-nums text-muted">{count}</span>
    </label>
  );
}

function FilterIcon() {
  return (
    <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h18M6 12h12M10 19h4" strokeLinecap="round" />
    </svg>
  );
}
