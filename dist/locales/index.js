"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.catalogs = void 0;
exports.resolveLanguage = resolveLanguage;
exports.fillTemplate = fillTemplate;
exports.translate = translate;
const en_json_1 = __importDefault(require("./en.json"));
/** Every language offered. A file joins this list once it is complete. */
exports.catalogs = { en: en_json_1.default };
/** The first preferred language we have (es-MX is served by es), or English. */
function resolveLanguage(preferred, available = Object.keys(exports.catalogs)) {
    for (const tag of preferred) {
        if (available.includes(tag))
            return tag;
        const base = tag.split("-")[0];
        if (available.includes(base))
            return base;
    }
    return "en";
}
function fillTemplate(catalog, key, values = {}) {
    var _a;
    const count = Number(values.count);
    const isOne = catalog.one === "n < 2" ? count >= 0 && count < 2 : count === 1;
    const template = (_a = catalog.strings[key]) !== null && _a !== void 0 ? _a : catalog.strings[`${key}_${isOne ? "one" : "other"}`];
    return template === null || template === void 0 ? void 0 : template.replace(/\{(\w+)\}/g, (whole, name) => name in values ? String(values[name]) : whole);
}
function translate(language, key, values) {
    var _a, _b, _c;
    return ((_c = (_b = fillTemplate((_a = exports.catalogs[language]) !== null && _a !== void 0 ? _a : exports.catalogs.en, key, values)) !== null && _b !== void 0 ? _b : fillTemplate(exports.catalogs.en, key, values)) !== null && _c !== void 0 ? _c : key);
}
