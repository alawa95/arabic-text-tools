export type Counts = { words: number; chars: number; charsNoSpaces: number; lines: number };

export function countText(text: string): Counts {
  // Marques de direction invisibles : ni des caractères ni des mots.
  const clean = text
    .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n$/, "");
  const inline = clean.replace(/\n/g, "");
  return {
    words: clean.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length,
    chars: [...inline].length,
    charsNoSpaces: [...inline.replace(/\s/g, "")].length,
    lines: clean === "" ? 0 : clean.split("\n").length,
  };
}
