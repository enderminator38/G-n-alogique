# Famille Herpson — Atlas généalogique (1676–2026)

Application web généalogique interactive en français, pensée mobile-first et inspirée de l'atlas familial de Tyler Beauchamp, construite à partir des archives publiques françaises pour **Tom Herpson (Grenoble)**.

## Les 5 vues

1. **Arbre** — Éventail généalogique interactif (*fan chart*) zoomable/déplaçable au doigt ou à la souris, mode **Lignées** adapté aux petits écrans, recherche globale (`⌘K`) et fiche latérale (*Histoire, Famille, Sources, Notes*).
2. **Archives** — Visionneuse sombre plein écran avec manuscrits diplomatiques, panneau **Texte analysé** synchronisé (surlignage interactif) et extrait filtrable du registre officiel INSEE / MatchID.
3. **Chronologie** — Fil historique de **1636 à 2026** filtrable par récits clés et par branches familiales.
4. **Lieux** — Carte interactive Leaflet des communes familiales (berceau du Laonnois dans l'Aisne, Nord / Pas-de-Calais, Île-de-France, Haute-Savoie et Grenoble / Meylan) avec lieux proches et personnes liées.
5. **Récit** — Chronique familiale en 5 chapitres illustrés, accompagnée d'une carte schématique du Laonnois et d'un graphique démographique RNIPP / INSEE (1891–1990).

## Compléter ta lignée & exporter en GEDCOM

Par respect du délai légal de 75 ans sur l'état civil français, aucune filiation contemporaine n'a été inventée. Clique sur **+ Ma lignée** dans l'application pour :
- confirmer tes parents et saisir tes 4 grands-parents (prénoms, noms de jeune fille, communes),
- sauvegarder tes ajouts et notes personnelles localement,
- exporter ton arbre au format standard **GEDCOM (`.ged`)** ou **JSON**.

## Lancer en local sur ton ordinateur

Aucune installation ni build nécessaire (HTML / CSS / ES Modules natifs) :

```bash
git clone https://github.com/enderminator38/G-n-alogique.git
cd G-n-alogique
python3 -m http.server 8080
```

Puis ouvre `http://localhost:8080` dans ton navigateur (ou `npx serve .`).

## Sources publiques utilisées

- **INSEE / MatchID** — Fichier officiel des personnes décédées (1970–2026) : 82 personnes `HERPSON` et 42 `HERPSONT`.
- **Geneanet** — Fonds publics recoupés (`herpsontpm`, `chantalpahon`, `cathcath3`, `jacky60`, `cousine`, `ulysse78jh`, `danypa`, `malonepallaro`, `rollei1959`, `plbilot`).
- **Généalogie Aisne** — Minutes notariales de Me Ancelet (La Fère, 1787–1789), fiches communales de Noyales, Anguilcourt-le-Sart et Crépy, relevé du cimetière RN 44 de Crépy.
- **Filae / RNIPP INSEE** — Répartition patronymique nationale (1891–1990).
