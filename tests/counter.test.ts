import { describe, expect, it } from "vitest";
import { countText } from "../lib/counter";

describe("countText", () => {
  it("texte vide", () => {
    expect(countText("")).toEqual({ words: 0, chars: 0, charsNoSpaces: 0, lines: 0 });
  });
  it("compte mots, caractères, lignes", () => {
    expect(countText("السلام عليكم\nورحمة الله")).toEqual({ words: 4, chars: 22, charsNoSpaces: 20, lines: 2 });
  });
  it("compte les harakat comme des caractères", () => {
    expect(countText("مَرْحَبًا").chars).toBe(9);
  });
  it("ignore CRLF, saut final et ponctuation isolée", () => {
    expect(countText("نعم ، لا\r\n")).toEqual({ words: 2, chars: 8, charsNoSpaces: 6, lines: 1 });
  });
});
