import en from "./en.json";

/** One language's copy. See README.md in this folder. */
export type Catalog = {
  name: string;
  /** Which counts take the `_one` form: "n = 1" or "n < 2". */
  one: string;
  strings: Record<string, string>;
};

/** Every language offered. A file joins this list once it is complete. */
export const catalogs: Record<string, Catalog> = { en };

type StringKey = keyof typeof en.strings;
/** A key as callers write it: plural pairs drop their `_one` / `_other`. */
export type CopyKey = StringKey extends infer K
  ? K extends `${infer Base}_one` | `${infer Base}_other`
    ? Base
    : K
  : never;

export type CopyValues = Record<string, string | number>;

/** The first preferred language we have (es-MX is served by es), or English. */
export function resolveLanguage(
  preferred: readonly string[],
  available: readonly string[] = Object.keys(catalogs),
): string {
  for (const tag of preferred) {
    if (available.includes(tag)) return tag;
    const base = tag.split("-")[0];
    if (available.includes(base)) return base;
  }
  return "en";
}

export function fillTemplate(
  catalog: Catalog,
  key: string,
  values: CopyValues = {},
): string | undefined {
  const count = Number(values.count);
  const isOne = catalog.one === "n < 2" ? count >= 0 && count < 2 : count === 1;
  const template =
    catalog.strings[key] ??
    catalog.strings[`${key}_${isOne ? "one" : "other"}`];
  return template?.replace(/\{(\w+)\}/g, (whole, name) =>
    name in values ? String(values[name]) : whole,
  );
}

export function translate(
  language: string,
  key: CopyKey,
  values?: CopyValues,
): string {
  return (
    fillTemplate(catalogs[language] ?? catalogs.en, key, values) ??
    fillTemplate(catalogs.en, key, values) ??
    key
  );
}
