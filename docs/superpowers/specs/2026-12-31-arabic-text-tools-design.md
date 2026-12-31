# أدوات النص العربي — design (validé le 2026-12-31)

**But** : appli web gratuite pour le public de la chaîne Alawasoft. Une page, 4 outils, tout dans le navigateur (aucune donnée envoyée, compte, pub ni traceur).

**Stack** : Next.js + TypeScript + Tailwind, export statique. Tests Vitest.

**Approches** : une seule retenue — page unique, logique en fonctions pures séparées de l'interface (testables). Pas de serveur ni de bibliothèque de traitement : inutiles ici.

**UI** : arabe RTL, une ligne d'explication en français sous chaque outil, zone de texte + résultat + bouton « نسخ ». Mention « Alawasoft » en haut, sans prénom. Bleu-vert #12475a, accent orange #f28c28, police Cairo auto-hébergée.

**Outils**
1. Retrait : harakat, shadda, sukun, tanwin (U+064B–U+0652), alef suscrit (U+0670), tatweel. Hamzas et madda conservées.
2. Chiffres : vers 123, vers ١٢٣, vers ۱۲۳.
3. Compteur : mots, caractères avec/sans espaces (harakat comptées, retours à la ligne non), lignes.
4. Texte à l'envers : inverser chaque ligne, remettre les suites latines/chiffres, réparer les formes de présentation (PDF) et les parenthèses. Avertissement « peut être imparfait sur les textes mélangés ».

**Hors périmètre** : GitHub, Vercel, tout déploiement (à demander d'abord).
