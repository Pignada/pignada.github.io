# pignada.github.io

Site vitrine de Pignada (nom commercial de Quentin Bertails) : création, refonte, maintenance, hébergement et traduction de sites web.
En ligne sur **https://pignada.github.io**, publié automatiquement par GitHub Pages à chaque modification de la branche `main`.

## Contenu du dépôt

| Fichier ou dossier | Rôle |
|---|---|
| `index.html` | Page d'accueil : démonstrations dans un téléphone, services, avant/après, formules, engagements, conseils, questions, contact. |
| `realisations/blade-runner-2049/` | Le projet d'étude (site d'analyse de fan), autonome, avec ses propres styles et scripts. Non indexé par Google. Aucune image ni réplique du film : à garder ainsi. |
| `diagnostic/` | Diagnostic gratuit en 10 questions (« Votre site est-il prêt pour la saison ? »), avec score et conseils. Les questions se modifient dans **Diagnostic gratuit** de l'interface d'édition. |
| `mentions-legales.html` | Mentions légales et politique de confidentialité. |
| `404.html` | Page affichée quand une adresse n'existe pas. |
| `assets/css/site.css` | Styles communs à toutes les pages. |
| `assets/js/site.js` | Scripts communs : menu mobile, menu qui suit la section affichée, apparitions au défilement, barre d'actions sur téléphone, barre de lecture des articles, comparateur avant/après, formulaire de contact (vérification champ par champ et champ piège anti-robots). |
| `assets/fonts/` | Police Schibsted Grotesk, hébergée sur le site (licence `OFL.txt`). |
| `assets/img/pins.svg`, `assets/img/pins-loin.svg` | Silhouettes de pins maritimes (motif répété) du paysage landais. |
| `favicon.svg`, `assets/icons/`, `assets/og-image.png` | Icônes et image affichée quand le lien est partagé. |
| `manifest.webmanifest`, `robots.txt`, `sitemap.xml` | Réglages pour les téléphones et les moteurs de recherche. |
| `feed.xml` | Flux RSS des articles de conseils, mis à jour automatiquement. |

## Modifier le site

### Avec l'interface d'édition (recommandé)

1. Aller sur **https://app.pagescms.org** et se connecter avec le compte GitHub `Pignada`.
2. Autoriser l'accès au dépôt `pignada.github.io`, puis l'ouvrir.
3. Choisir une rubrique dans le menu : Réglages du site, Page d'accueil, Formules, Questions fréquentes, Articles de conseils, Pages services.
4. Modifier, puis cliquer sur **Save**. Le site se met à jour en une à deux minutes.

Pour écrire un nouvel article : **Articles de conseils → Add an entry**. Il apparaît automatiquement sur la page Conseils, sur l'accueil, dans le pied de page et dans le plan du site.

### Organisation des fichiers

Le site est construit par Jekyll (intégré à GitHub Pages) :

| Dossier ou fichier | Contenu |
|---|---|
| `_data/reglages.yml` | Email, téléphone, secteur, SIRET, adresse, Formspree. |
| `_data/accueil.yml`, `_data/formules.yml`, `_data/faq.yml` | Textes de la page d'accueil. |
| `_conseils/*.md` | Un fichier par article. |
| `_services/*.md` | Un fichier par page service. |
| `_secteurs/*.md` | Une page par type d'activité (campings, restaurants, loisirs). |
| `_data/avis.yml`, `_data/realisations.yml` | Avis et sites clients. **Vides, leurs sections n'apparaissent pas** : à remplir dans l'interface d'édition dès les premiers clients. |
| `_includes/demo-*.html` | Les trois mini-sites fictifs (camping, restaurant, surf) affichés dans le téléphone. |
| `_data/engagements.yml`, `_data/diagnostic.yml` | Engagements et tableau comparatif de l'accueil ; questions du diagnostic. |
| `_layouts/`, `_includes/` | Gabarits (mise en page commune, en-tête, pied de page). |
| `index.html`, `conseils/index.html`, `mentions-legales.html`, `404.html` | Pages qui utilisent ces gabarits. |
| `.pages.yml` | Configuration de l'interface d'édition. |

La balise `google-site-verification` (dans `_includes/head.html`) ne doit jamais être supprimée.

## Positionnement face à la concurrence (novembre 2026)

- Les freelances et agences du secteur (Dax, Mont-de-Marsan, Hossegor, Capbreton) misent sur l'ancienneté, le nombre de clients et parfois un prix d'appel (« dès 800 € HT »).
- Pignada se distingue par la spécialisation tourisme et loisirs (pages par activité), la version anglaise relue, la transparence (engagements écrits, site à votre nom, pas de location) et des outils gratuits (diagnostic, audit, guides).
- Priorité continue : collecter des avis Google et ajouter les sites réalisés (sections prêtes, vides pour l'instant).

## À faire

- [ ] **SIRET** : une fois la micro-entreprise créée, le renseigner dans **Réglages du site**.
- [ ] **Adresse** : la loi demande une adresse dans les mentions légales d'un site professionnel. La renseigner dans **Réglages du site** (une domiciliation suffit).
- [ ] **Formspree** (facultatif) : créer un formulaire sur formspree.io, puis coller son adresse dans `FORM_ENDPOINT`, dans **Réglages du site** de l'interface d'édition (le texte des mentions légales s'adapte tout seul).
- [ ] **Réalisations** : compléter par de vrais sites clients dès qu'ils existent, avec l'accord du client.
- [ ] **Avis clients** : dès les premiers projets, demander un avis Google et l'ajouter au site (vrais avis uniquement).
- [ ] **Prix « à partir de »** (facultatif) : la plupart des concurrents en affichent un ; à décider.
- [ ] **Blade Runner, page Avis** : réécrire le texte avec ton propre ressenti (c'est présenté comme ton avis).
- [ ] **Google Business Profile** : créer la fiche en « zone desservie » (l'adresse n'est pas affichée).
- [ ] **Nom de domaine** (facultatif) : après achat, le renseigner dans Settings → Pages → Custom domain, puis remplacer `https://pignada.github.io` dans `_config.yml` et `robots.txt`.

## Identité visuelle

- **Idée** : Pignada, c'est la forêt de pins en gascon. Le haut de l'accueil montre la côte landaise en bandes : ciel, pins maritimes (cime en parasol), dune, océan. Les pages intérieures reprennent une lisière de pins plus discrète.
- **Couleurs** : encre `#102033`, océan `#0B6A87` (actions et liens), brume `#EEF5F8` (fonds alternés), soleil `#F2A93B` (rares touches chaudes), pin `#1F4036` (illustration seulement).
- **Typographie** : Schibsted Grotesk seule, très grasse et serrée pour les titres.
- **Sobriété** : un seul élément fort (le paysage et la démonstration). Pas d'animation au défilement ni de cartes qui bougent.
- Les mini-sites du téléphone (Camping du Lac, Le Comptoir des Dunes, Écume) ont volontairement leur propre identité : ce sont des clients fictifs, signalés comme tels.
