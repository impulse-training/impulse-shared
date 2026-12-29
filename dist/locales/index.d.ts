import en from "./en.json";
/** One language's copy. See README.md in this folder. */
export type Catalog = {
    name: string;
    /** Which counts take the `_one` form: "n = 1" or "n < 2". */
    one: string;
    strings: Record<string, string>;
};
/** Every language offered. A file joins this list once it is complete. */
export declare const catalogs: Record<string, Catalog>;
type StringKey = keyof typeof en.strings;
/** A key as callers write it: plural pairs drop their `_one` / `_other`. */
export type CopyKey = StringKey extends infer K ? K extends `${infer Base}_one` | `${infer Base}_other` ? Base : K : never;
export type CopyValues = Record<string, string | number>;
/** The first preferred language we have (es-MX is served by es), or English. */
export declare function resolveLanguage(preferred: readonly string[], available?: readonly string[]): string;
export declare function fillTemplate(catalog: Catalog, key: string, values?: CopyValues): string | undefined;
export declare function translate(language: string, key: CopyKey, values?: CopyValues): string;
export {};
