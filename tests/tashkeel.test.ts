import { describe, expect, it } from "vitest";
import { removeTashkeel } from "../lib/tashkeel";

describe("removeTashkeel", () => {
  it("retire harakat, shadda, sukun, tanwin", () => {
    expect(removeTashkeel("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ")).toBe("بسم الله الرحمن الرحيم");
    expect(removeTashkeel("شُكْرًا جَزِيلًا، مُعَلِّمٌ")).toBe("شكرا جزيلا، معلم");
  });
  it("retire le tatweel", () => {
    expect(removeTashkeel("العـــربيـة")).toBe("العربية");
  });
  it("garde hamzas et madda, même décomposées", () => {
    expect(removeTashkeel("أَمَلٌ إِلَى آفَاق")).toBe("أمل إلى آفاق");
    expect(removeTashkeel("\u0627\u0654\u064E")).toBe("\u0627\u0654");
  });
  it("texte vide", () => expect(removeTashkeel("")).toBe(""));
});
