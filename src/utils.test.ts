import { describe, expect, it } from "vitest";
import { escapeHtml, formatArchetypeLabel } from "./utils.js";

describe("guidelines-export utils", () => {
  it("escapeHtml encodes unsafe characters", () => {
    expect(escapeHtml(`Tom & Jerry <script>"'>`)).toBe(
      "Tom &amp; Jerry &lt;script&gt;&quot;&#39;&gt;"
    );
  });

  it("formatArchetypeLabel title-cases archetype tokens", () => {
    expect(formatArchetypeLabel("everyman")).toBe("Everyman");
    expect(formatArchetypeLabel("care_giver")).toBe("Care Giver");
    expect(formatArchetypeLabel("  ")).toBeNull();
    expect(formatArchetypeLabel(undefined)).toBeNull();
  });
});
