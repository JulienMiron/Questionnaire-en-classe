# Jeux en classe

La page d'accueil (`index.html`) propose trois jeux :

- **Questionnaire en classe** (`questionnaire.html`) — décrit ci-dessous ;
- **Jeu du dictionnaire** (`dictionnaire.html`) — voir la section [Jeu du dictionnaire](#jeu-du-dictionnaire) ;
- **Jeopardy** (`jeopardy.html`) — voir la section [Jeopardy](#jeopardy) à la fin.

## Codes de partie (communs aux jeux)

Le questionnaire et le jeu du dictionnaire utilisent la même façon de créer
les codes, dans `js/room-code.js` :

- chaque partie reçoit un code à 4 chiffres et est enregistrée dans Firebase
  avec son type de jeu ;
- un code déjà pris par une partie de moins de 12 heures n'est jamais
  redonné, peu importe le jeu. On peut donc faire jouer un questionnaire et
  un jeu du dictionnaire en même temps (dans deux onglets ou deux classes)
  sans conflit ;
- le bouton **Rejoindre une partie avec un code** de la page d'accueil
  (`rejoindre.html`) demande seulement le code et envoie l'étudiant vers le
  bon jeu. Si un étudiant entre son code dans la page d'un autre jeu, il est
  redirigé automatiquement.

Pour ajouter un nouveau jeu avec code, il suffit d'ajouter une ligne dans
`GAME_TYPES` (dans `js/room-code.js`) et de créer la partie avec
`createRoom('mon-jeu', {...})`.


# Questionnaire en classe

Un jeu-questionnaire par équipes : chaque équipe joue sur son propre appareil
(cellulaire, tablette, ordinateur), et un écran "animateur" projeté en classe
affiche les questions, le déroulement et le pointage de toutes les équipes en
temps réel.

- `index.html` — choix du jeu
- `questionnaire.html` — accueil du questionnaire (choisir Animateur ou Équipe)
- `host.html` — écran de l'animateur (à projeter)
- `play.html` — écran d'une équipe (sur son propre appareil)
- `js/questions.js` — **la banque de questions à modifier**
- `js/firebase-config.js` — la connexion à ta base de données (à configurer)

## Comment ça marche

Les appareils doivent se synchroniser entre eux (les réponses des équipes
doivent arriver à l'animateur, et le pointage doit s'afficher partout).
GitHub Pages n'héberge que des fichiers statiques, il ne peut pas faire ça
tout seul : ce site utilise donc **Firebase Realtime Database**, un service
gratuit de Google, comme "tableau partagé" entre les appareils. Il te faut un
compte Google et environ 5 minutes pour le configurer — voir ci-dessous.

## Étape 1 — Créer un projet Firebase (gratuit)

1. Va sur [console.firebase.google.com](https://console.firebase.google.com)
   et connecte-toi avec un compte Google.
2. Clique **Ajouter un projet**, donne-lui un nom (ex. `quiz-classe`), et
   termine la création (tu peux désactiver Google Analytics, il n'est pas
   nécessaire).
3. Dans le menu de gauche, va dans **Build > Realtime Database**, clique
   **Créer une base de données**, choisis un emplacement, puis démarre
   **en mode test** (règles ouvertes pendant 30 jours — largement assez pour
   un projet de classe ; tu peux resserrer les règles plus tard).
4. Une fois créée, clique l'onglet **Règles** et remplace le contenu par :
   ```json
   {
     "rules": {
       "games": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```
   Ces règles sont volontairement ouvertes pour que ce soit simple à faire
   fonctionner sans authentification. C'est adapté à un jeu en classe, mais
   ne t'en sers pas pour quelque chose à enjeu élevé (comme un examen noté) :
   n'importe qui connaissant l'URL de ta base pourrait théoriquement lire ou
   modifier les données.
5. Retourne dans **Paramètres du projet** (icône d'engrenage) > onglet
   **Général** > section **Vos applications**. Clique l'icône `</>` (Web),
   donne un surnom à l'application, puis clique **Enregistrer l'application**.
6. Firebase affiche un bloc de code contenant `firebaseConfig = { ... }`.
   Copie ces valeurs dans `js/firebase-config.js`, à la place des valeurs
   `"TON-PROJET"` / `"COLLE_TA_CLE_ICI"`.

## Étape 2 — Modifier les questions

Ouvre `js/questions.js` et remplace la liste `QUESTIONS` par les tiennes.
Chaque question a un texte, une liste de choix, l'index (0, 1, 2…) de la
bonne réponse, et un nombre de points. Le fichier contient des exemples que
tu peux directement écraser.

## Étape 3 — Mettre le site en ligne avec GitHub Pages

1. Crée un nouveau dépôt GitHub (public) et mets-y tous les fichiers de ce
   dossier (`index.html`, `host.html`, `play.html`, `css/`, `js/`, ce
   `README.md`).
2. Dans le dépôt sur GitHub : **Settings > Pages**.
3. Sous **Build and deployment**, choisis la branche `main` (dossier `/root`),
   puis **Save**.
4. Après une minute ou deux, GitHub affiche l'adresse du site (quelque chose
   comme `https://tonnomdusager.github.io/nom-du-depot/`). C'est cette
   adresse que tu partages avec ta classe.

## Utilisation en classe

1. Sur ton ordinateur/projecteur, ouvre **Questionnaire en classe > Je suis
   l'animateur**, puis **Créer la partie**. Un code à 4 chiffres apparaît.
2. Chaque équipe ouvre le site sur son propre appareil, clique **Rejoindre
   une partie avec un code** (ou **Questionnaire en classe > Je suis une
   équipe**), entre le code et un nom d'équipe.
3. Une fois toutes les équipes présentes, clique **Commencer la partie** sur
   l'écran animateur.
4. Pour chaque question, un chrono se lance automatiquement. La bonne réponse
   est révélée dès que toutes les équipes présentes ont répondu, ou dès que
   le temps est écoulé — pas besoin de cliquer, sauf si tu veux forcer la
   révélation plus tôt (bouton **Révéler la réponse maintenant**). Clique
   ensuite **Question suivante**.
5. À la fin, le classement final s'affiche sur tous les écrans.

## Écrire des mathématiques en LaTeX

Le texte d'une question et ses choix de réponse peuvent contenir du LaTeX,
rendu automatiquement par KaTeX. Entoure ta formule de `$...$` pour du texte
en ligne, ou `$$...$$` pour une formule centrée sur sa propre ligne. Comme
c'est écrit dans une chaîne JavaScript, double chaque backslash du LaTeX :
`\frac` devient `\\frac`, `\int` devient `\\int`, etc. Exemple, dans
`js/questions.js` :
```js
text: "$$F(x) = \\int_{-\\infty}^{x} f(t)\\,dt$$"
```

## Consulter les questions sans créer de partie

Le bouton **Consulter les questions** sur la page d'accueil ouvre `preview.html` :
une navigation Précédente/Suivante à travers toutes les questions, avec un
bouton pour afficher la bonne réponse. Utile pour relire ou répéter le
questionnaire seul, sans passer par Firebase ni créer de code de partie.

## Reconnexion d'une équipe

Si une équipe ferme accidentellement sa fenêtre (ou change d'appareil), elle
peut rejoindre à nouveau avec le code de la partie en tapant **exactement le
même nom d'équipe** — elle reprend alors son score et sa progression
(question en cours, réponse déjà envoyée le cas échéant), même si la partie
est déjà commencée. Un nom différent, une fois la partie commencée, n'est
plus accepté. Évite donc que deux équipes choisissent le même nom : la
reconnexion se fait sur la base du nom exact, et un doublon rendrait la
reprise ambiguë.

## Chrono et pointage selon la rapidité

Chaque question a une limite de temps (`timeLimit`, en secondes, réglable
dans `js/questions.js`). Une bonne réponse rapporte entre 50 % et 100 % des
points maximum de la question (`points` dans `js/questions.js`), selon la
vitesse de réponse : répondre instantanément rapporte le plein montant,
répondre juste avant la fin du chrono rapporte la moitié. Une équipe qui ne
répond pas à temps ne reçoit aucun point pour cette question.

## Limites à connaître (et pistes d'amélioration)

- Les équipes ne peuvent rejoindre qu'avant le début de la partie (pas en
  cours de route).
- Les règles Firebase en mode test expirent après 30 jours ; il suffit d'y
  retourner et de les remettre (voir Étape 1.4) si tu réutilises le projet
  plus tard.

# Jeu du dictionnaire

C'est le jeu du dictionnaire, appliqué aux concepts de statistique. À chaque
manche, un concept s'affiche (par exemple « Puissance d'un test »). Chaque
joueur écrit, sur son propre appareil, une **fausse définition crédible**. Un
joueur choisi au hasard reçoit plutôt la **vraie définition**, qu'il ne peut
pas modifier. Toutes les définitions sont ensuite mélangées et affichées au
tableau, et chacun vote pour celle qu'il croit vraie.

- `dictionnaire.html` : accueil du jeu (choisir Animateur ou Joueur)
- `dictionnaire-animateur.html` / `js/dico-host.js` : écran de l'animateur (à projeter)
- `dictionnaire-joueur.html` / `js/dico-play.js` : écran d'un joueur (sur son appareil)
- `js/concepts.js` : **la banque de concepts à modifier**
- `js/dico-settings.js` : chronos et pointage
- `js/firebase-config.js` : la connexion à la base de données Firebase

## Déroulement

1. Sur l'ordinateur relié au projecteur, ouvre **Jeu du dictionnaire > Je suis
   l'animateur**, puis clique **Créer la partie**. Un code à 4 chiffres apparaît.
2. Chaque étudiant ouvre **Je suis un joueur** sur son appareil et s'inscrit
   avec le code et son nom. Il faut au moins 2 joueurs.
3. Clique **Commencer la partie** quand tout le monde est inscrit. Le nombre
   de manches est alors fixé pour que **chaque joueur ou équipe reçoive la
   vraie définition le même nombre de fois**, le plus souvent possible avec
   les concepts de la banque. Avec 18 concepts et 6 équipes, chaque équipe la
   reçoit 3 fois (18 manches) ; avec 7 équipes, 2 fois (14 manches). Les
   concepts sont tirés au hasard, et l'ordre est organisé en tours : chaque
   équipe passe une fois par tour, jamais deux manches de suite. Après le
   début, on ne peut plus s'inscrire (seulement reprendre sa place).
   - À chaque manche, le concept s'affiche sur tous les écrans. Le joueur
     dont c'est le tour voit la vraie définition. Il peut la copier-coller
     telle quelle ou la **réécrire dans ses mots**, sans en changer le sens,
     puis il l'envoie. S'il n'envoie rien, l'originale est utilisée telle
     quelle et il ne marque pas de points.
   - Les autres écrivent leur fausse définition dans l'encadré, puis cliquent
     **Envoyer**. Ils peuvent la modifier jusqu'au début du vote.
   - L'écran de l'animateur affiche le nombre de définitions reçues, sans
     montrer qui détient la vraie.
4. Clique **Passer au vote** (le passage se fait aussi automatiquement à la
   fin du chrono). Les définitions sont mélangées et identifiées par A, B, C…
   Chaque joueur vote sur son appareil. Personne ne peut voter pour sa propre
   définition, et le joueur qui détient la vraie ne vote pas. Un vote ne peut
   pas être changé.
5. La révélation se fait dès que tout le monde a voté, à la fin du chrono, ou
   quand tu cliques **Révéler la vraie définition**. Le tableau montre alors la
   vraie définition, l'auteur de chaque fausse définition et qui a voté pour
   quoi. Il affiche aussi le commentaire prévu dans `concepts.js` pour lancer
   la discussion.
6. Clique **Manche suivante**, ou **Terminer la partie** pour afficher le
   classement final. Pendant l'écriture, **Changer de concept** remplace le
   concept en cours par un autre concept inutilisé de la banque. Le détenteur
   reste le même.

## Correction automatique des fautes

Pour qu'on ne reconnaisse pas les fausses définitions à leurs fautes :

- pendant l'écriture, l'encadré active le correcteur du navigateur (les
  fautes sont soulignées en direct) ;
- au passage au vote, **toutes** les définitions, y compris la vraie, sont
  corrigées de la même façon : espaces, majuscule initiale, point final, puis
  orthographe et grammaire avec le service gratuit LanguageTool (une seule
  requête par manche). Le LaTeX entre `$...$` et le vocabulaire de la banque
  de concepts ne sont jamais modifiés ;
- l'écran de l'animateur indique combien de fautes ont été corrigées. Si
  LanguageTool ne répond pas, le jeu continue avec la mise en forme seulement.

Les réglages (désactiver la correction, mots à protéger) sont au début de
`js/dico-correct.js`.

## Pointage

Le pointage se règle dans `js/dico-settings.js` :

- 2 points pour un vote sur la vraie définition ;
- 1 point à l'auteur d'une fausse définition pour chaque vote qu'elle reçoit ;
- au détenteur de la vraie définition : 1 point par joueur qui trouve sa
  réécriture, **à condition que certains la trouvent, mais pas tous**. Si
  personne ne la trouve (trop déformée) ou si tout le monde la trouve (trop
  évidente), il ne reçoit rien. Il doit donc viser le plus de votes possible,
  sauf un.

À la révélation, la réécriture est affichée avec l'originale en dessous. Le
bouton **Réécriture incorrecte** retire au détenteur ses points de la manche
si sa réécriture a changé le sens de la définition (un second clic annule).
Ceux qui ont voté pour elle gardent leurs points.

L'écran de l'animateur affiche par défaut le **top 5**, avec tous les ex æquo
(par ex. s'il y a égalité au 5e rang, tous les joueurs à égalité sont affichés). Le bouton **Afficher le
classement complet** (à côté du pointage et au classement final) montre tout
le monde ; **Revenir au top 5** le cache de nouveau. Chaque joueur voit en tout
temps, en haut de son écran, son pointage et son rang (par ex. « 4 points ·
3e sur 18 »).

Les boutons **−1 / +1** permettent un ajustement manuel : à côté des joueurs
du top 5, et, à la révélation, à côté de l'auteur de chaque fausse
définition (par exemple pour récompenser un joueur dont la « fausse »
définition était en fait juste).

## Modifier les concepts

Dans `js/concepts.js`, chaque concept a un `word`, une `definition` (la vraie)
et, si tu le souhaites, une `explanation` affichée à la révélation. La banque
contient 18 concepts, tirés au hasard à chaque partie. Le LaTeX est accepté entre
`$...$`, avec les backslashs doublés (`\\alpha`). Les joueurs peuvent aussi
écrire du LaTeX dans leurs définitions.

Conseil : rédige les vraies définitions dans un style simple, que les
étudiants peuvent imiter. Sinon, la vraie se repère à sa formulation de
manuel.

## Reconnexion

- **Joueur :** s'il rafraîchit la page, il reprend automatiquement sa place.
  Sur un autre appareil, il s'inscrit à nouveau avec le même code et
  **exactement le même nom** (les majuscules ne comptent pas).
- **Animateur :** tout l'état de la partie est dans Firebase. Quand tu rouvres
  `dictionnaire-animateur.html`, un bouton **Reprendre la partie** apparaît.

## Firebase

Le jeu utilise le projet Firebase déjà configuré dans `js/firebase-config.js`,
avec les règles suivantes (onglet **Règles** de la Realtime Database) :
```json
{
  "rules": {
    "games": {
      ".read": true,
      ".write": true
    }
  }
}
```
Ces règles sont ouvertes : un étudiant habile qui fouille les outils de
développement de son navigateur pourrait voir quelle définition est la vraie.
C'est sans conséquence pour un jeu en classe, mais ne t'en sers pas pour une
évaluation notée. Les règles en « mode test » expirent après 30 jours. Il
suffit de les remettre si le jeu cesse de fonctionner.

# Jeopardy

Un tableau de Jeopardy à projeter en classe. Tout se passe sur l'écran de
l'animateur : **pas de connexion, pas de code de partie, pas de Firebase**.

- `jeopardy.html` / `js/jeopardy.js` — le jeu
- les **banques de questions**, une par fichier :
  - `js/jeopardy-recapitulatif.js` — récapitulatif de la session A26 de
    STT-2902 : six catégories, une par station du rallye statistique
    (échantillonnage ; statistiques descriptives ; variables aléatoires et
    distributions ; estimation et intervalles de confiance ; tests
    d'hypothèses ; régression et test d'indépendance), six questions chacune ;
  - `js/jeopardy-questions.js` — révision de l'examen 1 A26 de STT-2902, en
    quatre catégories (échantillonnage, statistiques descriptives, estimation
    ponctuelle, intervalles de confiance)

## Déroulement

1. Sur la page d'accueil, choisis **Jeopardy**, choisis la banque de
   questions dans la liste **Questions**, indique le nombre d'équipes
   (2 à 8) et, si tu veux, leurs noms.
2. Coche **Une mauvaise réponse fait perdre la valeur de la question** si tu
   veux la règle du vrai Jeopardy ; sinon, une mauvaise réponse vaut 0.
3. Clique une case : la question s'affiche et son minuteur démarre. Le temps
   alloué (`time`, en secondes) dépend de la difficulté et du nombre de
   calculs ; il **n'a aucun effet sur les points**. Un signal sonore retentit
   quand il est écoulé. Barre d'espace : pause/reprise.
4. **Afficher la réponse**, puis clique **✓ Réussi** ou **✗ Raté** pour
   chaque équipe concernée (un second clic annule). Plusieurs équipes
   peuvent réussir la même question.
5. **Retour au tableau** (ou Échap) : la case devient grise, avec une pastille
   de la couleur de chaque équipe qui l'a réussie. On peut la rouvrir pour
   corriger un résultat.

Les boutons **−100 / +100** sous chaque équipe permettent un ajustement
manuel, et **Classement** affiche le classement en tout temps. La partie est
enregistrée dans le navigateur : un rafraîchissement accidentel ne fait rien
perdre (**Nouvelle partie** remet tout à zéro).

## Modifier les questions

Dans chaque fichier de banque, chaque catégorie a un nom (`name`), une
petite étiquette facultative affichée au-dessus (`label`, par ex.
« Station 1 · Sous l'océan ») et une liste de questions avec `value`, `time`,
`text` et `answer`.

Pour ajouter une banque, copie un de ces fichiers, change son `id` et son
`title`, puis ajoute une ligne `<script src="js/mon-fichier.js"></script>`
dans `jeopardy.html`, avant `js/jeopardy.js`. La première banque chargée est
celle proposée par défaut. Le texte et la réponse
acceptent du LaTeX (`$...$`, `$$...$$`, backslashs doublés) et un peu de HTML
(`<strong>`, `<br>`, `<small>`).
