import { colleges, demoColleges } from "./colleges";
import { slugify } from "@/lib/slug";
import type { College } from "@/types";

// Read-only helpers over the college list. When the database exists these become
// repository calls with the same shapes, so pages will not need to change.

export interface Place {
  name: string;
  slug: string;
  count: number;
  /** State a city belongs to (cities only). */
  state?: string;
}

function group(items: College[], key: (c: College) => string, extra?: (c: College) => string): Place[] {
  const map = new Map<string, Place>();
  for (const c of items) {
    const name = key(c);
    const slug = slugify(name);
    const found = map.get(slug);
    if (found) found.count += 1;
    else map.set(slug, { name, slug, count: 1, state: extra?.(c) });
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export const states = group(colleges, (c) => c.state);
export const cities = group(colleges, (c) => c.city, (c) => c.state);

export const getCollegeBySlug = (slug: string) =>
  [...colleges, ...demoColleges].find((c) => c.slug === slug);

export const getState = (slug: string) => states.find((s) => s.slug === slug);
export const getCity = (slug: string) => cities.find((c) => c.slug === slug);

export const collegesInState = (slug: string) => colleges.filter((c) => slugify(c.state) === slug);
export const collegesInCity = (slug: string) => colleges.filter((c) => slugify(c.city) === slug);

/** Other colleges in the same state (never the college itself). */
export const relatedColleges = (college: College, limit = 3) =>
  colleges.filter((c) => c.state === college.state && c.slug !== college.slug).slice(0, limit);

/** DEMO listings that mention a course keyword, e.g. "MBA". */
export const demoCollegesForCourse = (keyword: string) =>
  demoColleges.filter((c) => c.courses.some((x) => x.toLowerCase().includes(keyword.toLowerCase())));
