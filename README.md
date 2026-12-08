# Simulateur hypothécaire suisse

Une page web pour simuler l'achat d'un logement en Suisse et jouer avec les chiffres : revenus du couple, enfants et allocations, fonds propres (épargne, 2e et 3e pilier, donation), frais d'achat, hypothèque en 1er et 2e rang.

**En ligne :** https://gerome12.github.io/simulateur-hypotheque/

## Ce que fait la page

- Guide la saisie en 7 étapes : type d'achat (résidence principale ou secondaire), revenus, fonds propres par personne, bien, hypothèses bancaires, coût réel, résultat.
- Applique les règles usuelles des banques : 20 % de fonds propres dont 10 % hors 2e pilier, charges théoriques à 5 % plafonnées à un tiers du revenu, 2e rang amorti en 15 ans ou avant la retraite ; à la retraite, pas de 2e rang.
- Calcule en direct le prix maximum, le revenu nécessaire et les fonds propres nécessaires pour un prix donné.
- Montre la structure du financement, les charges calculées par la banque et le coût réel par mois, et un graphique du taux d'effort selon le prix.
- Exporte un résumé en PDF, ou les données de la simulation en JSON, à reprendre avec « Importer ».

Les chiffres saisis restent dans le navigateur (`localStorage`). Rien n'est envoyé à un serveur.

## Utilisation

Ouvrir `index.html` dans un navigateur. Aucune installation. Sans internet, la page fonctionne avec les polices du système, et l'export PDF passe par l'impression du navigateur.

## Sans internet (iPhone, Android, ordinateur)

La version en ligne s'installe comme une application et marche ensuite hors ligne. Ouvrez le site une fois avec internet : la page, la configuration, les polices et le générateur de PDF sont gardés en cache. Sur iPhone, dans Safari : bouton Partager, puis « Sur l'écran d'accueil ». Quand internet est là, la page reprend toute seule la dernière version.

Cela ne concerne que la version en ligne (https), pas un fichier `index.html` ouvert directement depuis l'ordinateur.

## Personnaliser

Les valeurs réglables sont dans le dossier [`config/`](config/), un fichier par sujet, commentés en français :

- [`configs.js`](config/configs.js) : la liste des fichiers chargés par la page, et le mode d'emploi ;
- [`valeurs-par-defaut.js`](config/valeurs-par-defaut.js) : les valeurs d'exemple au premier affichage ;
- [`hypotheses-bancaires.js`](config/hypotheses-bancaires.js) : les hypothèses de la banque (taux théorique, charges maximales, 1er rang, financement maximal…) ;
- [`cantons.js`](config/cantons.js) : frais d'achat en % et allocations familiales ;
- [`geneve.js`](config/geneve.js) : barème genevois des frais d'achat et Casatax (montants revus chaque année au 1er mars) ;
- [`curseurs.js`](config/curseurs.js) : bornes des curseurs.
- [`langues/fr.js`](config/langues/fr.js) : textes explicatifs (titre, étapes, bulles (i), règles appliquées, avertissement du PDF), en texte simple. C'est leur seule source : sans ce fichier, ces textes n'apparaissent pas.
- [`langues/de.js`](config/langues/de.js) et [`langues/en.js`](config/langues/en.js) : traductions allemande et anglaise.

## Langues

La page existe en français, en allemand et en anglais (menu Français / Deutsch / English avec un globe, tout à droite des boutons). Elle s'ouvre dans la langue du navigateur ; une langue choisie dans le menu est gardée dans le navigateur et passe avant. Si aucune des deux n'est l'allemand ou l'anglais, la page est en français. Changer de langue garde la saisie.

Le français est la langue source et fait foi : en allemand et en anglais, un bandeau et le PDF le rappellent. Chaque fichier de traduction reprend les textes explicatifs de `fr.js`, puis, dans sa section `interface`, les phrases de la page : la phrase française exacte à gauche, sa traduction à droite. Une phrase sans traduction s'affiche en français. Pour retirer une langue, supprimez son fichier et sa ligne dans `configs.js`.

Les traductions n'ont pas été relues par un traducteur ni par un juriste.

Modifiez un fichier en local ou directement sur GitHub, puis rechargez la page. Les nouvelles valeurs d'exemple ne remplacent pas les chiffres déjà saisis dans un navigateur : cliquez « Réinitialiser » pour les voir. Si un fichier manque, la page utilise ses propres valeurs par défaut.

## Avertissement

Simulation indicative. Les frais d'achat par canton, les allocations familiales et l'impôt sur les retraits sont des ordres de grandeur à vérifier. Cette page ne remplace pas une offre bancaire.
