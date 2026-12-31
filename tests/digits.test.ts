import { describe, expect, it } from "vitest";
import { convertDigits } from "../lib/digits";

describe("convertDigits", () => {
  it("arabes orientaux et persans vers occidentaux", () => {
    expect(convertDigits("ولدت سنة ١٩٩٠ والسعر ۴۵۶", "western")).toBe("ولدت سنة 1990 والسعر 456");
  });
  it("vers arabes orientaux", () => {
    expect(convertDigits("الغرفة 1024 و ۷", "arabic")).toBe("الغرفة ١٠٢٤ و ٧");
  });
  it("vers persans", () => {
    expect(convertDigits("0123456789 ٠", "persian")).toBe("۰۱۲۳۴۵۶۷۸۹ ۰");
  });
});
