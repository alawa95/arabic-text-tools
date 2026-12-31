export type DigitSet = "western" | "arabic" | "persian";

const ZERO: Record<DigitSet, number> = { western: 0x30, arabic: 0x660, persian: 0x6f0 };

export function convertDigits(text: string, to: DigitSet): string {
  return text.replace(/[0-9\u0660-\u0669\u06F0-\u06F9]/g, (d) => {
    const code = d.charCodeAt(0);
    const from = code >= 0x6f0 ? ZERO.persian : code >= 0x660 ? ZERO.arabic : ZERO.western;
    return String.fromCharCode(ZERO[to] + code - from);
  });
}
