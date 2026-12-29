import { catalogs, Catalog, fillTemplate, resolveLanguage, translate } from ".";
import en from "./en.json";

const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();

/** What stops a catalog from being shipped, as readable lines. */
function problems(catalog: Catalog): string[] {
  const source: Record<string, string> = en.strings;
  const found: string[] = [];
  for (const [key, text] of Object.entries(source)) {
    const translated = catalog.strings[key];
    if (!translated) found.push(`missing ${key}`);
    else if (String(placeholders(translated)) !== String(placeholders(text)))
      found.push(`placeholders differ in ${key}`);
  }
  for (const key of Object.keys(catalog.strings))
    if (!(key in source)) found.push(`unknown ${key}`);
  if (!["n = 1", "n < 2"].includes(catalog.one)) found.push("bad plural rule");
  return found;
}

describe("catalogs", () => {
  it.each(Object.keys(catalogs))("%s is complete", (language) => {
    expect(problems(catalogs[language])).toEqual([]);
  });

  it("would catch a missing key, a lost placeholder and a stray key", () => {
    const { "common.yes": _yes, ...rest } = en.strings;
    expect(
      problems({
        name: "Broken",
        one: "n = 1",
        strings: { ...rest, "totals.keptWithin": "Dentro?", "totals.old": "x" },
      }),
    ).toEqual(["missing common.yes", "placeholders differ in totals.keptWithin", "unknown totals.old"]);
  });
});

describe("resolveLanguage", () => {
  const available = ["en", "es", "pt-BR"];
  it("takes the first preferred language we have", () => {
    expect(resolveLanguage(["fr-FR", "es-MX", "en-US"], available)).toBe("es");
  });
  it("prefers the exact regional file", () => {
    expect(resolveLanguage(["pt-BR"], available)).toBe("pt-BR");
  });
  it("falls back to English", () => {
    expect(resolveLanguage(["ja-JP"], available)).toBe("en");
    expect(resolveLanguage([], available)).toBe("en");
  });
});

describe("translate", () => {
  it("fills in values", () => {
    expect(translate("en", "totals.progress", { confirmed: 1, total: 3 })).toBe("1 of 3 confirmed.");
  });
  it("picks the plural form from count", () => {
    expect(translate("en", "count.times", { count: 1 })).toBe("1 time");
    expect(translate("en", "count.times", { count: 0 })).toBe("0 times");
  });
  it("follows the language's own plural rule", () => {
    const french: Catalog = {
      name: "Français", one: "n < 2",
      strings: { "count.times_one": "{count} fois (s)", "count.times_other": "{count} fois (p)" },
    };
    expect(fillTemplate(french, "count.times", { count: 0 })).toBe("0 fois (s)");
    expect(fillTemplate(french, "count.times", { count: 2 })).toBe("2 fois (p)");
  });
  it("uses English for an unknown language", () => {
    expect(translate("xx", "common.yes")).toBe("Yes");
  });
});
