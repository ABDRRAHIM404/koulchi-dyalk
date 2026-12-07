# Kolchi Dyalk

Portail local de Belfaa et de la région Souss-Massa : produits, services, transport, emplois, événements et initiatives citoyennes, tout en un.

## Utiliser le header, la nav et le footer dans une page

Le header, la navbar et le footer sont des composants partagés, dans `components/`. Il y a deux façons de les utiliser dans une page.

### 1. La façon facile (recommandée) : le script les charge tout seul

Copie le fichier `pages/modele.html` et renomme-le pour ta page, puis écris ton contenu dans `<main>`. Tu n'as rien d'autre à copier : le header et le footer se chargent tout seuls.

La page a juste besoin de 3 choses :

```html
<!-- 1. Le CSS, dans <head> -->
<link rel="stylesheet" href="../css/styles.css">
<link rel="stylesheet" href="../css/components/header.css">
<link rel="stylesheet" href="../css/components/navbar.css">
<link rel="stylesheet" href="../css/components/footer.css">

<!-- 2. Un emplacement vide, là où le header et le footer vont apparaître -->
<div id="site-header" data-file="../components/header.html"></div>
<div id="site-footer" data-file="../components/footer.html"></div>

<!-- 3. Le script, à la fin de la page -->
<script src="../js/components.js"></script>
```

Le script (`js/components.js`) va chercher `components/header.html` et `components/footer.html` et les met dans la page. Si tu changes le header une fois, toutes les pages qui l'utilisent changent aussi, sans rien recopier.

Ouvre la page avec Live Server dans VS Code : le chargement ne marche pas si tu ouvres le fichier directement (double-clic), parce que le navigateur bloque ce genre de chargement sans serveur.

### 2. Copier-coller

Si tu préfères ne pas utiliser le script :

1. Ouvre `components/header.html` (ou `components/navbar.html`, `components/footer.html`) et copie la partie `<header>...</header>` (ou `<nav>`, `<footer>`).
2. Colle-la dans ta page, à l'endroit voulu.
3. Dans le `<head>` de ta page, ajoute les liens CSS du composant, par exemple :
   ```html
   <link rel="stylesheet" href="../css/components/header.css">
   <link rel="stylesheet" href="../css/components/navbar.css">
   ```
4. Copie aussi le sprite SVG (les icônes `<use href="#i-home"/>`...) qui est en haut du fichier du composant : sans lui, les icônes s'affichent vides.
5. Corrige les chemins : depuis une page dans `pages/`, le logo est `../assets/logo/logo.png` et les liens sont `../index.html`, `../pages/souk-local.html`, etc.
6. Pour la ligne orange qui glisse sous les liens du menu, ajoute à la fin de ta page :
   ```html
   <script src="../js/components.js"></script>
   ```

## Structure du projet

- `index.html` — page d'accueil (son header est écrit dedans, avec les liens `#accueil`, `#souk`... de la page d'accueil)
- `components/` — header, navbar, footer partagés
- `pages/` — les pages des 5 modules (Souk Local, Hirfa, Opportunités, Transport, Sawtna)
- `css/` — `styles.css` (page d'accueil) et `css/components/` (header, navbar, footer)
- `js/` — `main.js` (vidéo hero de la page d'accueil), `components.js` (charge le header/footer + ligne du menu)
- `assets/` — logo et vidéos
- `locales/` — traductions (fr, ar, shi, en)

## Note de Hind — maquette Sawtna

Hello friends raH thyd dak conflict f design colors, je pense tqad ozdt wahd échantillon dyal sawtna ghir tkun 3ndna fikra osf kifach ghaykun ya3ni btabi3t lhal aykono bzaf T3dilat ghi fikra awaliya osf
