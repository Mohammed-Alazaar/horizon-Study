// Filtering for the public universities page. Pure functions so the logic is easy to test.

export type Degree = "bachelor" | "master" | "phd";
export const DEGREES: Degree[] = ["bachelor", "master", "phd"];

type Uni = any;

export interface Filters {
  q: string;
  city: string[];
  type: string[]; // "public" | "private"
  major: string[];
  lang: string[];
  degree: Degree[];
}

const deptKey: Record<Degree, string> = {
  bachelor: "bachelorDepartments",
  master: "masterDepartments",
  phd: "phdDepartments",
};

const norm = (s: string) => s.trim().toLocaleLowerCase("en");

/** Title-case a value for display, keeping the first spelling we saw. */
function addOption(map: Map<string, { label: string; count: number }>, raw: string, seen: Set<string>) {
  const key = norm(raw);
  if (!key || seen.has(key)) return;
  seen.add(key);
  const cur = map.get(key);
  if (cur) cur.count++;
  else map.set(key, { label: raw.trim(), count: 1 });
}

export function splitLanguages(value: string | undefined | null): string[] {
  return (value ?? "")
    .split(/[,/&|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** "public" / "private" from the type field, or from tags for older records. */
export function uniType(u: Uni): "" | "public" | "private" {
  if (u.type === "public" || u.type === "private") return u.type;
  const tags = (u.tags ?? []).map(norm);
  if (tags.includes("public") || tags.includes("state")) return "public";
  if (tags.includes("private") || tags.includes("foundation")) return "private";
  return "";
}

function departments(u: Uni, degrees: Degree[] = DEGREES) {
  return degrees.flatMap((d) => ((u[deptKey[d]] ?? []) as { department: string; language: string }[]).map((x) => ({ ...x, degree: d })));
}

function uniLanguages(u: Uni) {
  const langs = [...(u.teachingLanguages ?? []).flatMap(splitLanguages), ...departments(u).flatMap((d) => splitLanguages(d.language))];
  return Array.from(new Set(langs.map(norm)));
}

export function parseFilters(sp: Record<string, string | string[] | undefined>): Filters {
  const list = (k: string) => {
    const v = sp[k];
    const arr = Array.isArray(v) ? v : v ? [v] : [];
    return arr.flatMap((x) => x.split(",")).map((x) => x.trim()).filter(Boolean);
  };
  return {
    q: (Array.isArray(sp.q) ? sp.q[0] : sp.q ?? "").trim(),
    city: list("city"),
    type: list("type").filter((t) => t === "public" || t === "private"),
    major: list("major"),
    lang: list("lang"),
    degree: list("degree").filter((d): d is Degree => (DEGREES as string[]).includes(d)),
  };
}

/** Options for each filter group, with how many universities have each value. */
export function buildOptions(unis: Uni[]) {
  const cities = new Map<string, { label: string; count: number }>();
  const majors = new Map<string, { label: string; count: number }>();
  const langs = new Map<string, { label: string; count: number }>();
  const types = { public: 0, private: 0 };
  const degrees: Record<Degree, number> = { bachelor: 0, master: 0, phd: 0 };

  for (const u of unis) {
    if (u.city) addOption(cities, u.city, new Set());
    const t = uniType(u);
    if (t) types[t]++;
    const seenMajor = new Set<string>();
    for (const d of departments(u)) addOption(majors, d.department ?? "", seenMajor);
    const seenLang = new Set<string>();
    for (const l of [...(u.teachingLanguages ?? []).flatMap(splitLanguages), ...departments(u).flatMap((d) => splitLanguages(d.language))]) addOption(langs, l, seenLang);
    for (const d of DEGREES) if ((u[deptKey[d]] ?? []).length > 0) degrees[d]++;
  }

  const sorted = (m: Map<string, { label: string; count: number }>) =>
    Array.from(m.entries())
      .map(([value, o]) => ({ value: o.label, key: value, label: o.label, count: o.count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return { cities: sorted(cities), majors: sorted(majors), langs: sorted(langs), types, degrees };
}

/**
 * Within a group any selected value matches (OR); across groups all must match (AND).
 * Program, degree and language are checked on the same program when a program or degree is chosen,
 * so "Medicine + Master's + English" means an English-taught Master's in Medicine.
 */
export function applyFilters(unis: Uni[], f: Filters) {
  const q = norm(f.q);
  const cities = f.city.map(norm);
  const majors = f.major.map(norm);
  const langs = f.lang.map(norm);

  return unis
    .map((u) => {
      if (q && !norm(`${u.name ?? ""} ${u.shortName ?? ""}`).includes(q)) return null;
      if (cities.length && !cities.includes(norm(u.city ?? ""))) return null;
      if (f.type.length && !f.type.includes(uniType(u))) return null;

      let matching: number | null = null;
      if (majors.length || f.degree.length) {
        const teaching: string[] = (u.teachingLanguages ?? []).flatMap(splitLanguages).map(norm);
        const hits = departments(u, f.degree.length ? f.degree : DEGREES).filter((d) => {
          if (majors.length && !majors.includes(norm(d.department ?? ""))) return false;
          if (langs.length) {
            const dl = splitLanguages(d.language).map(norm);
            const effective = dl.length ? dl : teaching;
            if (!effective.some((l) => langs.includes(l))) return false;
          }
          return true;
        });
        if (hits.length === 0) return null;
        matching = majors.length ? hits.length : null;
      } else if (langs.length && !uniLanguages(u).some((l) => langs.includes(l))) {
        return null;
      }
      return { uni: u, matching };
    })
    .filter((x): x is { uni: Uni; matching: number | null } => x !== null);
}

export function hasActiveFilters(f: Filters) {
  return !!(f.q || f.city.length || f.type.length || f.major.length || f.lang.length || f.degree.length);
}
