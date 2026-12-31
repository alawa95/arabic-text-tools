// Suite à lire de gauche à droite : mots latins et nombres, avec leur ponctuation interne.
const CORE = "\\p{Script=Latin}\\p{Nd}";
const LTR_RUN = new RegExp(
  `[%$#+]*[${CORE}](?:[${CORE}\\s.,:;/\\\\@_+\\-'%$#&=?!\\u066B\\u066C]*[${CORE}])?[%$#+]*`,
  "gu",
);

const MIRROR: Record<string, string> = {
  "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", "«": "»", "»": "«",
};

const reverse = (s: string) => [...s].reverse().join("");

function fixLine(line: string): string {
  let out = reverse(line);
  // Si la première parenthèse est fermante, le texte avait été retourné "visuellement".
  const first = out.match(/[()[\]{}<>«»]/)?.[0];
  if (first && ")]}>»".includes(first)) {
    out = out.replace(/[()[\]{}<>«»]/g, (c) => MIRROR[c]);
  }
  out = out.replace(LTR_RUN, reverse);
  // Formes de présentation (copie depuis un PDF) : après inversion, pour que لا reste dans l'ordre.
  return out.replace(/[\uFB50-\uFDFF\uFE70-\uFEFC]/g, (c) => c.normalize("NFKC").trimStart());
}

export function fixReversed(text: string): string {
  return text
    .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "")
    .split(/\r\n?|\n/)
    .map(fixLine)
    .join("\n");
}
