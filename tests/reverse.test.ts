import { describe, expect, it } from "vitest";
import { fixReversed } from "../lib/reverse";

const flip = (s: string) => [...s].reverse().join("");

describe("fixReversed", () => {
  it("remet une phrase arabe à l'endroit", () => {
    expect(fixReversed("مكيلع مالسلا")).toBe("السلام عليكم");
  });
  it("traite chaque ligne sans changer leur ordre", () => {
    expect(fixReversed(flip("صباح الخير") + "\r\n" + flip("مساء النور"))).toBe("صباح الخير\nمساء النور");
  });
  it("garde plusieurs mots latins et nombres dans l'ordre", () => {
    expect(fixReversed(`${flip("اليوم")} Windows 11 ${flip("أستخدم")}`)).toBe("أستخدم Windows 11 اليوم");
    expect(fixReversed(`50% ${flip("خصم")}`)).toBe("خصم 50%");
    expect(fixReversed(`www.example.com ${flip("الموقع")}`)).toBe("الموقع www.example.com");
    expect(fixReversed(`C++ ${flip("لغة")}`)).toBe("لغة C++");
    expect(fixReversed(`١٢٣ ${flip("رقم")}`)).toBe("رقم ١٢٣");
  });
  it("garde les harakat sur leur lettre", () => {
    expect(fixReversed(flip("مَرْحَبًا"))).toBe("مَرْحَبًا");
  });
  it("répare les lettres détachées des PDF, lam-alef compris", () => {
    // "سلام" en formes de présentation, ordre visuel : mim, ligature lam-alef, sin
    expect(fixReversed("\uFEE1\uFEFC\uFEB3")).toBe("سلام");
  });
  it("parenthèses : inversion littérale ou visuelle", () => {
    expect(fixReversed(flip("مرحبا (أخي)"))).toBe("مرحبا (أخي)");
    expect(fixReversed(`(${flip("أخي")}) ${flip("مرحبا")}`)).toBe("مرحبا (أخي)");
  });
  it("texte vide", () => expect(fixReversed("")).toBe(""));
});
