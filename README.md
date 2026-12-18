# TPE La Lumière

**Français** | [English](README.en.md)

[tpe-lumiere.fr](https://tpe-lumiere.fr/)

Mon tout premier site web, créé au lycée en Première S (2009-2010) avec Raphaël et Maxime pour notre TPE sur la lumière et la mesure de sa vitesse.

[![Aperçu du site TPE - Vitesse de la lumière](.github/screenshot.png)](https://tpe-lumiere.fr/)

## Un peu d'histoire

- **Travail réalisé :** environ 100 heures de travail, pour une note finale de **20/20**.
- **Conception d'origine :** écrit à la main en XHTML 1.0 Strict, CSS et PHP, et hébergé initialement sur `tpe-lumiere.e4y.fr`.
- **Lecteur audio d'origine :** un lecteur Flash **Dewplayer Playlist** sur la page d'accueil, accompagné de sa note d'époque (*« Pour pouvoir continuer à écouter la musique pendant votre visite, privilégiez les onglets. »*) et de la playlist suivante :
  1. *Star wars*
  2. *Bolero*
  3. *Also sprach Zarathustra*
  4. *Generique The big bang theory*
- **Lecteur vidéo d'origine :** la vidéo de notre expérience au micro-ondes (`experience3.flv`) diffusée dans un lecteur Flash (`player_flv_maxi.swf`), et le bandeau collector *« Veuillez ouvrir ce site uniquement avec Firefox »* en haut de l'accueil.

## Chronologie de l'archive (2010)

Les dates des fichiers conservés dans l'archive d'origine permettent de retracer la naissance du site :

- **6 février 2010 :** date présente dans les métadonnées internes de la vidéo `experience3.flv`.
- **12 février 2010 (dès 01h10 du matin) :** premiers fichiers datés de l'archive (`dewplayer-playlist.swf`, les scripts de menu, `player_flv_maxi.swf`, `style_index.css` et les images). Ce sont très probablement les dates de dernière modification conservées sur le serveur d'origine lors de l'aspiration (déduction).
- **13 février 2010 (12h52 à 12h54) :** feuilles de style des différentes sections du site.
- **7 juillet 2010 (23h39 à 23h40, heure locale) :** aspiration du site dynamique PHP en pages HTML statiques à l'aide de HTTrack, avant la mise en ligne sur [tpe-lumiere.fr](https://tpe-lumiere.fr).
- **24 juillet 2010 (17h05 à 17h09) :** ajout à la main de `playlist.xml`, des 4 fichiers MP3 et de `experience3.flv`. C'est la date du fichier le plus récent de l'archive, retenue comme date du premier commit de ce dépôt pour figer l'état complet de 2010.

Le site est volontairement conservé dans son style d'époque (2010) par nostalgie. En 2026, les deux lecteurs Flash ont été reconstruits à l'identique en HTML5 afin de fonctionner sur les navigateurs modernes.

## Modernisation technique (2026)

L'objectif de la remise à niveau de 2026 était simple : garder intact le design de 2010 tout en rendant le site propre, sécurisé en HTTPS et entièrement fonctionnel sur les navigateurs actuels.

- **Nettoyage d'anciens vestiges :** suppression de l'ancien compteur **ABCompteur** (chargé en HTTP et devenu source de pop-ups publicitaires) ainsi que des commentaires HTML laissés par HTTrack. En revanche, les liens externes cassés de `sources.html` ont été volontairement laissés tels quels pour le côté archive d'époque.
- **Hygiène web et hébergement :** ajout d'un `robots.txt`, d'un `sitemap.xml` (listant les 28 vraies pages), d'un favicon rétro (un « c » en Garamond pêche sur fond indigo, clin d'œil à la vitesse de la lumière), et migration vers **Cloudflare Workers** avec déploiement automatique via GitHub Actions et statistiques **Cloudflare Web Analytics** sans cookies.
- **Reconstruction au pixel près des deux lecteurs Flash :** Flash n'étant plus supporté depuis 2020, les deux fichiers d'origine (`dewplayer-playlist.swf` et `player_flv_maxi.swf`, conservés dans le dépôt) ont été exécutés dans l'émulateur Flash **Ruffle** et décompilés pour extraire leurs dimensions, dégradés, icônes, couleurs de survol et comportements exacts, puis reconstruits en HTML5/CSS/JS :
  - **Lecteur audio (Dewplayer Playlist) :** lit directement `playlist.xml` et les 4 MP3 d'origine dans l'ordre exact, avec boucle automatique et affichage du temps. Comme les navigateurs modernes bloquent la lecture audio automatique sans interaction, le lecteur tente le lancement au chargement puis démarre automatiquement au tout premier clic ou à la première touche sur la page.
  - **Lecteur vidéo (`player_flv_maxi`) :** la vidéo `experience3.flv` a été convertie en `experience3.mp4` (H.264 avec `faststart`, tout en conservant le `.flv` d'origine dans le dépôt), et le lecteur HTML5 reproduit la bordure dégradée violette de 5 px, l'icône de lecture centrée à 50 % d'opacité, la barre de contrôle lavande, les séparateurs, le curseur et le survol orange d'époque. Petite entorse assumée à la règle de l'identique : le bouton plein écran d'origine de `player_flv_maxi.swf` (qui existait dans le lecteur mais n'était pas activé en 2010) a été ajouté en bas à droite de la barre de contrôle, en plus du double-clic sur la vidéo.
- **URL propre pour l'accueil :** le lien « Accueil » de toutes les pages pointe désormais vers `/` au lieu de `index-2.html` (la copie HTTrack de `index.php`, identique à `index.html`, conservée dans le dépôt pour l'archive), et le Worker Cloudflare redirige `/index-2.html` et `/index.html` en 301 vers `/`.
- **Police Garamond auto-hébergée :** la police `Garamond` utilisée sur le site en 2010 était fournie avec Microsoft Office sous Windows mais est absente des Mac récents, ce qui faisait basculer l'affichage sur `Verdana` (plus large, créant de grands espaces dans les textes justifiés). **EB Garamond** (licence SIL OFL, fichiers `.woff2` dans `public/fonts/`) est désormais hébergée directement dans le dépôt, sans aucun appel externe.
- **Menu accordéon sans clignotement :** en 2010, les sous-menus (`.subMenu`) n'étaient masqués qu'au `$(document).ready()` par `menu2.js`, ce qui les faisait apparaître ouverts une fraction de seconde au chargement de chaque page. L'ajout d'une seule ligne `display: none;` sur `#navigation .subMenu` dans les 5 feuilles de style supprime ce clignotement dès le premier affichage tout en gardant intact le comportement jQuery d'origine.
- **Boutons « + » du menu sans flash noir :** les feuilles de style d'origine pointaient vers `images/menu/%2b.png` (en minuscules), ce qui provoquait une redirection HTTP 307 non mise en cache vers `%2B.png` sur Cloudflare et laissait apparaître le fond noir `#000` le temps de l'aller-retour réseau. Le passage à `%2B.png` supprime ce flash.
- **Mise en cache longue des polices et médias :** le Worker Cloudflare ajoute un en-tête `Cache-Control` immuable sur `/fonts/` (1 an) et long sur `/images/` et les médias (7 jours), et les règles `@font-face` utilisent `font-display: block` afin d'éviter tout flash en Verdana lors de la navigation.
- **Factorisation et passage en Single Page Application (SPA) :** en 2010, le site n'avait pas été recopié à la main sur 28 pages : il était écrit en PHP avec des `include` partagés pour l'en-tête, le menu et le pied de page. C'est lors de son aspiration en HTML statique avec HTTrack (probablement après avoir perdu l'accès aux sources PHP d'origine, ou pour produire une copie hors ligne autonome sur CD à remettre aux professeurs sans serveur PHP local) que la mise en page s'est retrouvée dupliquée dans 28 fichiers HTML et 5 feuilles CSS. En 2026, tout en conservant au maximum le code HTML/CSS et l'esthétique de 2010, les 5 feuilles de style ont été fusionnées en un unique `style.css`, le squelette commun a été regroupé dans `index.html` et le contenu des 28 pages extrait en fragments dans `public/pages/`. Un petit routeur JavaScript sans dépendance (`router.js`) charge chaque page à la volée, synchronise automatiquement le menu accordéon de gauche avec la rubrique active et permet surtout au lecteur audio Dewplayer de continuer la musique sans interruption d'une page à l'autre. Les mentions devenues obsolètes (la bannière Firefox et la note invitant à ouvrir des onglets pour garder la musique) ont été retirées. Enfin, le Worker Cloudflare sert des URLs propres sans `.html`, redirige les anciennes adresses `.html` en 301, et injecte le contenu de chaque page côté serveur (SSR léger) pour les chargements directs et le référencement.
- **Alinéas de paragraphes corrigés :** en 2010, les alinéas étaient réalisés avec une astuce `<div id="al">L</div>a lumière...` en `float: left; margin-left: 30px;`, ce qui coupait la première lettre du mot lors de la sélection du texte. Les 244 occurrences ont été remplacées par un espacement `<span class="al"></span>` de 30 px devant le mot complet, conservant exactement le même rendu tout en rendant la sélection fluide.

## Structure du dépôt

```
.
├── .github/          # Workflow de déploiement Cloudflare + capture d'écran du README
├── public/           # Tous les fichiers statiques du site (HTML, CSS, JS, images, polices, médias)
│   ├── index.html    # Squelette commun (en-tête, menu, lecteur Dewplayer)
│   ├── pages/        # Fragments de contenu des 28 pages
│   ├── routes.json   # Correspondance URL propre -> fragment (utilisée par router.js)
│   ├── style.css
│   ├── fonts/
│   └── images/
├── worker/index.js   # Worker Cloudflare : URLs propres, redirections 301, SSR léger, support Range (206)
├── wrangler.jsonc    # Configuration Wrangler (assets servis depuis ./public)
├── README.md
├── README.en.md
└── .gitignore        # Ignore l'état local de Wrangler (.wrangler/)
```
