import { describe, expect, it } from "vitest";
import {
  buildGoogleFontsStylesheetHref,
  cssFontFamilyName,
  googleFontFamiliesToLoad,
} from "./google-fonts-stylesheet.js";

describe("googleFontFamiliesToLoad", () => {
  it("filters system-ui and deduplicates", () => {
    expect(googleFontFamiliesToLoad("Poppins", "system-ui")).toEqual([
      "Poppins",
    ]);
    expect(googleFontFamiliesToLoad("Poppins", "Poppins")).toEqual(["Poppins"]);
  });
});

describe("buildGoogleFontsStylesheetHref", () => {
  it("returns null when only system-ui fonts", () => {
    expect(buildGoogleFontsStylesheetHref("system-ui", "system-ui")).toBeNull();
  });

  it("builds CSS2 URL for Google fonts", () => {
    const href = buildGoogleFontsStylesheetHref("Poppins", "Inter");
    expect(href).toContain("fonts.googleapis.com/css2");
    expect(href).toContain("family=Poppins");
    expect(href).toContain("family=Inter");
  });
});

describe("cssFontFamilyName", () => {
  it("quotes multi-word Google font names", () => {
    expect(cssFontFamilyName("Poppins")).toBe('"Poppins"');
    expect(cssFontFamilyName("system-ui")).toBe("system-ui");
    expect(cssFontFamilyName("")).toBe("system-ui");
    expect(cssFontFamilyName("sans-serif")).toBe("sans-serif");
    expect(cssFontFamilyName('Say "Hello"')).toBe('"Say \\"Hello\\""');
  });
});
