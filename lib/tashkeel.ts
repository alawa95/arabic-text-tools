// tanwin, harakat, shadda, sukun (U+064B–U+0652), alef suscrit, tatweel.
// Les hamzas et madda combinantes (U+0653–U+0655) sont volontairement gardées.
export function removeTashkeel(text: string): string {
  return text.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
}
