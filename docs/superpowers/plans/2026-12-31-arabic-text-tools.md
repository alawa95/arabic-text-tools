# Arabic Text Tools Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (exécution dans la session, validée par l'utilisateur).

**Goal:** Page statique avec 4 outils de texte arabe, 100 % dans le navigateur.
**Architecture:** fonctions pures dans `lib/`, interface dans `app/`, export statique dans `out/`.
**Tech Stack:** Next.js, TypeScript, Tailwind, Vitest.
**Spec:** docs/superpowers/specs/2026-12-31-arabic-text-tools-design.md

## Global Constraints
- Aucune requête réseau à l'exécution, aucun traceur, compte ni pub ; police Cairo auto-hébergée.
- UI arabe RTL, une ligne en français sous chaque outil, bouton « نسخ » par résultat.
- Couleurs #12475a et #f28c28 ; « Alawasoft » en haut, sans prénom. Rien sur GitHub/Vercel.

## Review Focus
- Texte vide : résultat vide, compteurs à 0.
- Fins de ligne Windows (CRLF) : non comptées, lignes conservées.
- « أ » décomposé (alef + U+0654) : la hamza ne doit pas disparaître.
- Plusieurs mots latins/nombres consécutifs dans un texte inversé : ordre conservé.
- Parenthèses : correctes que l'inversion ait été littérale ou visuelle.

### Task 1: Projet + logique (TDD)
**Files:** package.json, tsconfig.json, next.config.ts, postcss.config.mjs ; lib/{tashkeel,digits,counter,reverse}.ts ; tests/{tashkeel,digits,counter,reverse}.test.ts
**Interfaces (Produces):**
- `removeTashkeel(text: string): string`
- `convertDigits(text: string, to: "western" | "arabic" | "persian"): string`
- `countText(text: string): { words: number; chars: number; charsNoSpaces: number; lines: number }`
- `fixReversed(text: string): string`
- [ ] Tests (exemples arabes réels + Review Focus), échec constaté
- [ ] Implémentation, `npm test` vert, commit

### Task 2: Interface
**Files:** app/{layout.tsx,page.tsx,globals.css}, app/ToolCard.tsx
**Interfaces (Consumes):** les 4 fonctions de Task 1.
- [ ] Page RTL, 4 cartes, copie avec message d'échec
- [ ] `npm run build` produit `out/`, commit
- [ ] Vérification dans le navigateur, puis serveur local pour l'utilisateur
