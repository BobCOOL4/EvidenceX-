import { afterEach, beforeEach, describe, expect, it } from "vitest";
import i18n, { changeAppLanguage, LANGUAGE_STORAGE_KEY, languages, storedLanguage } from "./i18n";
import { formatDemoDate } from "./demo/localize";
import { evidence, initialExperts, services } from "./demo/model";

describe("EvidenceX internationalization", () => {
  beforeEach(() => localStorage.clear());
  afterEach(async () => {
    await i18n.changeLanguage("zh-CN");
    localStorage.clear();
  });

  it("defaults to Simplified Chinese unless a supported preference was saved", () => {
    expect(storedLanguage(null)).toBe("zh-CN");
    expect(storedLanguage("fr")).toBe("zh-CN");
    expect(storedLanguage("zh-TW")).toBe("zh-TW");
    expect(storedLanguage("en")).toBe("en");
    expect(storedLanguage("ja")).toBe("ja");
    expect(storedLanguage("ko")).toBe("ko");
  });

  it("has a complete, non-empty resource bundle with identical keys in all five languages", () => {
    const base = i18n.getResourceBundle("zh-CN", "translation");
    for (const { code } of languages) {
      const bundle = i18n.getResourceBundle(code, "translation");
      expect(Object.keys(bundle).sort()).toEqual(Object.keys(base).sort());
      for (const [key, value] of Object.entries(bundle)) {
        expect(value, `${code}:${key}`).not.toBe("");
      }
    }
  });

  it("persists a language choice without clearing Demo business data", async () => {
    localStorage.setItem("evidencex-demo-v1", JSON.stringify({ research: ["keep-me"] }));
    await changeAppLanguage("ko");
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("ko");
    expect(localStorage.getItem("evidencex-demo-v1")).toContain("keep-me");
    expect(i18n.resolvedLanguage).toBe("ko");
  });

  it("translates every fixed evidence, expert, service, and research type", () => {
    const serviceKeys = ["instant", "scheduled", "metric", "contract", "report", "custom"];
    const researchKeys = ["project", "contract", "wallet", "token", "custom"];
    for (const { code } of languages) {
      for (const item of evidence) {
        for (const field of ["title", "source", "description"]) {
          expect(
            i18n.getResource(code, "translation", `data.evidence.${item.id}.${field}`),
            `${code}:${item.id}:${field}`,
          ).toBeTruthy();
        }
      }
      for (const expert of initialExperts) {
        expect(
          i18n.getResource(code, "translation", `data.experts.${expert.id}.title`),
        ).toBeTruthy();
        expect(i18n.getResource(code, "translation", `data.experts.${expert.id}.bio`)).toBeTruthy();
      }
      expect(services).toHaveLength(serviceKeys.length);
      serviceKeys.forEach((key) =>
        expect(i18n.getResource(code, "translation", `data.service.${key}`)).toBeTruthy(),
      );
      researchKeys.forEach((key) =>
        expect(i18n.getResource(code, "translation", `data.researchType.${key}`)).toBeTruthy(),
      );
    }
  });

  it("formats stable Demo dates for the active locale", () => {
    expect(formatDemoDate("2026-12-04 10:36", "en")).toContain("2026");
    expect(formatDemoDate("2026-12-04 10:36", "zh-CN")).toContain("2026");
    expect(formatDemoDate("free-form user input", "en")).toBe("free-form user input");
  });
});
