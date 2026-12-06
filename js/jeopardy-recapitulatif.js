// Banque de questions du Jeopardy : récapitulatif de la session A26 de STT-2902.
// Chaque catégorie correspond à une station du rallye statistique (semaine 14).
//
// - "label" : petite ligne affichée au-dessus du nom de la catégorie (facultatif).
// - "questions" doit être dans l'ordre croissant de valeur.
// - "value" : points gagnés (ou perdus, si la pénalité est activée).
// - "time" : durée du minuteur, en secondes. Il n'a aucun effet sur les points.
// - "text" et "answer" acceptent du LaTeX entre $...$ ou $$...$$
//   (chaque backslash doit être doublé dans la chaîne JavaScript).
window.JEOPARDY_BANKS = window.JEOPARDY_BANKS || [];
window.JEOPARDY_BANKS.push({
  id: 'recapitulatif-a26',
  title: "STT-2902 — Récapitulatif de la session",
  categories: [
    {
      label: "Station 1 · Sous l'océan",
      name: "Échantillonnage",
      questions: [
        {
          value: 100,
          time: 30,
          text: "Dans un sondage auprès de $500$ étudiants de l'Université, $62\\,\\%$ disent travailler la fin de semaine. Ce $62\\,\\%$ est-il un paramètre ou une statistique ?",
          answer: "Une <strong>statistique</strong> : elle est calculée sur l'échantillon. Le paramètre est la proportion (inconnue) de <em>tous</em> les étudiants de l'Université qui travaillent la fin de semaine."
        },
        {
          value: 200,
          time: 45,
          text: "Pour sonder les étudiants d'un cours de première année, on numérote ses $40$ groupes-classes, on en tire $5$ au hasard et on interroge <em>tous</em> les étudiants de ces $5$ groupes. Quel est ce plan d'échantillonnage ? Est-il probabiliste ?",
          answer: "Un échantillonnage <strong>par grappes</strong> (les grappes sont les groupes-classes). Il est <strong>probabiliste</strong> : les grappes sont tirées au hasard."
        },
        {
          value: 300,
          time: 60,
          text: "Pour chaque étudiant, on note : son programme d'études, le nombre de cours suivis cette session, sa taille (en cm) et sa satisfaction (très insatisfait, insatisfait, satisfait, très satisfait). Donnez le type de chaque variable.",
          answer: "Programme : <strong>qualitative nominale</strong>.<br>Nombre de cours : <strong>quantitative discrète</strong>.<br>Taille : <strong>quantitative continue</strong>.<br>Satisfaction : <strong>qualitative ordinale</strong>."
        },
        {
          value: 400,
          time: 75,
          text: "Un questionnaire sur la vie étudiante est envoyé par courriel à $4\\,000$ étudiants. Seulement $600$ y répondent, et $70\\,\\%$ d'entre eux se disent satisfaits de la vie étudiante. Quel biais menace ce résultat ? Dans quel sens risque-t-il de fausser l'estimation ?",
          answer: "Un <strong>biais de non-réponse</strong> : seulement $15\\,\\%$ ont répondu, et les répondants (souvent plus engagés dans la vie étudiante) peuvent différer des non-répondants. Le $70\\,\\%$ risque donc de <strong>surestimer</strong> la satisfaction de l'ensemble des étudiants."
        },
        {
          value: 500,
          time: 90,
          text: "Une résidence compte trois pavillons de $500$, $300$ et $200$ étudiants. Un échantillon stratifié (un EAS dans chaque pavillon) donne des moyennes d'heures d'étude par semaine de $12$, $15$ et $20$ h. Estimez le nombre moyen d'heures d'étude de tous les résidents.",
          answer: "On pondère chaque strate par sa taille : $$\\bar{x}_{st} = \\frac{500(12) + 300(15) + 200(20)}{1\\,000} = \\frac{14\\,500}{1\\,000} = 14{,}5 \\text{ h}.$$ La moyenne simple $(12+15+20)/3 \\approx 15{,}7$ h serait fausse, car les pavillons n'ont pas la même taille."
        },
        {
          value: 600,
          time: 150,
          text: "Pour estimer le revenu moyen des ménages de la ville de Québec, une équipe tire au hasard $20$ pâtés de maisons et interroge <em>tous</em> les ménages de ces pâtés. Une collègue propose plutôt de stratifier par quartier et de faire un EAS de ménages dans chaque quartier. Comparez les deux plans : avantages, inconvénients, et lequel donne habituellement l'estimation la plus précise ?",
          answer: "<strong>Grappes (pâtés de maisons)</strong> : moins coûteux (peu de déplacements) et n'exige qu'une liste des pâtés, pas de tous les ménages. Mais les ménages d'un même pâté se ressemblent (revenus semblables) : chaque grappe apporte peu d'information nouvelle, donc l'estimation est <strong>moins précise</strong>.<br><strong>Strates (quartiers)</strong> : exige une liste complète des ménages et coûte plus cher, mais garantit que chaque quartier est représenté. Comme le revenu varie beaucoup d'un quartier à l'autre et peu à l'intérieur d'un quartier, l'estimation est <strong>plus précise</strong>."
        }
      ]
    },
    {
      label: "Station 2 · Portrait de groupe",
      name: "Statistiques descriptives",
      questions: [
        {
          value: 100,
          time: 30,
          text: "Quel graphique utilise-t-on pour représenter la répartition d'une variable qualitative nominale, comme le programme d'études ?",
          answer: "Un <strong>diagramme à barres</strong> (ou un diagramme circulaire). L'histogramme est réservé aux variables quantitatives."
        },
        {
          value: 200,
          time: 45,
          text: "Pour le revenu annuel des diplômés d'un programme, la moyenne vaut $48\\,000$ dollars et la médiane, $41\\,000$ dollars. Quelle est la forme de la distribution ? Pourquoi ?",
          answer: "<strong>Asymétrique à droite</strong> (étalée vers les grandes valeurs) : quelques revenus très élevés tirent la moyenne au-dessus de la médiane."
        },
        {
          value: 300,
          time: 60,
          text: "À l'examen 1, la moyenne du groupe est de $68$ et l'écart type, de $8$ ; Julie obtient $80$. À l'examen 2, la moyenne est de $72$ et l'écart type, de $5$ ; elle obtient $82$. À quel examen a-t-elle le mieux réussi par rapport au groupe ?",
          answer: "On compare les cotes $z$ : $$z_1 = \\frac{80 - 68}{8} = 1{,}5 \\qquad z_2 = \\frac{82 - 72}{5} = 2.$$ Elle a mieux réussi à l'<strong>examen 2</strong>, même si son écart à la moyenne y est plus petit ($10$ points contre $12$)."
        },
        {
          value: 400,
          time: 75,
          text: "Nombre de frères et sœurs de $20$ étudiants :<br>$0$ : $4$ étudiants ; $1$ : $8$ étudiants ; $2$ : $5$ étudiants ; $3$ : $3$ étudiants.<br>Calculez la moyenne, la médiane et le mode.",
          answer: "Moyenne : $\\dfrac{0(4) + 1(8) + 2(5) + 3(3)}{20} = \\dfrac{27}{20} = 1{,}35$.<br>Médiane : moyenne des $10$<sup>e</sup> et $11$<sup>e</sup> valeurs ; les effectifs cumulés sont $4$, $12$, $17$, $20$, donc les deux valent $1$ et la <strong>médiane est $1$</strong>.<br>Mode : $1$ (l'effectif le plus grand)."
        },
        {
          value: 500,
          time: 90,
          text: "Les températures quotidiennes d'un mois ont une moyenne de $20\\,°\\text{C}$ et un écart type de $4\\,°\\text{C}$. On les convertit en degrés Fahrenheit avec $F = 1{,}8\\,C + 32$. Donnez la moyenne, l'écart type et la variance en °F.",
          answer: "Moyenne : $1{,}8(20) + 32 = 68\\,°\\text{F}$.<br>Écart type : $1{,}8 \\times 4 = 7{,}2\\,°\\text{F}$ (l'ajout de $32$ ne change pas la dispersion).<br>Variance : $1{,}8^2 \\times 16 = 7{,}2^2 = 51{,}84\\,(°\\text{F})^2$."
        },
        {
          value: 600,
          time: 240,
          text: "Deux groupes ont fait le même examen.<br>Groupe 1 : $n_1 = 20$, $\\bar{x}_1 = 72$, $s_1 = 6$.<br>Groupe 2 : $n_2 = 30$, $\\bar{x}_2 = 66$, $s_2 = 8$.<br>Calculez la moyenne et l'écart type des $50$ notes réunies.<br><small>Rappel : $\\sum x_i^2 = (n-1)s^2 + n\\bar{x}^2$</small>",
          answer: "Moyenne : $\\dfrac{20(72) + 30(66)}{50} = \\dfrac{1\\,440 + 1\\,980}{50} = 68{,}4$.<br>Sommes des carrés : groupe 1 : $19(36) + 20(72^2) = 104\\,364$ ; groupe 2 : $29(64) + 30(66^2) = 132\\,536$ ; total $236\\,900$.<br>$$s^2 = \\frac{236\\,900 - 50(68{,}4)^2}{49} = \\frac{2\\,972}{49} \\approx 60{,}65, \\quad s \\approx 7{,}79.$$ L'écart type combiné dépasse les deux écarts types, car l'écart entre les moyennes des groupes ajoute de la dispersion."
        }
      ]
    },
    {
      label: "Station 3 · Loi mystère",
      name: "Variables aléatoires et distributions",
      questions: [
        {
          value: 100,
          time: 30,
          text: "$X$ suit une loi binomiale de paramètres $n = 10$ et $p = 0{,}3$. Calculez $E(X)$ et $V(X)$.",
          answer: "$E(X) = np = 3$ et $V(X) = np(1-p) = 10(0{,}3)(0{,}7) = 2{,}1$."
        },
        {
          value: 200,
          time: 45,
          text: "Une variable aléatoire $X$ a une espérance de $5$ et une variance de $4$. Calculez l'espérance et l'écart type de $Y = 3X - 2$.",
          answer: "$E(Y) = 3(5) - 2 = 13$. $V(Y) = 3^2 \\times 4 = 36$, donc l'écart type de $Y$ vaut $6$ (la constante $-2$ ne change pas la dispersion)."
        },
        {
          value: 300,
          time: 180,
          text: "Le temps de trajet d'un étudiant suit une loi normale de moyenne $25$ min et d'écart type $5$ min. Quelle est la probabilité qu'un trajet dure plus de $32$ min ?<br><small>$P(Z \\le 1{,}4) = 0{,}9192$</small>",
          answer: "$$P(X > 32) = P\\left(Z > \\frac{32 - 25}{5}\\right) = P(Z > 1{,}4) = 1 - 0{,}9192 = 0{,}0808.$$"
        },
        {
          value: 400,
          time: 180,
          text: "La masse d'une boîte de céréales suit une loi normale de moyenne $500$ g et d'écart type $12$ g. On prélève $16$ boîtes au hasard. Donnez la loi de la masse moyenne $\\bar{X}$ (nom et paramètres), puis calculez $P(\\bar{X} < 495)$.<br><small>$P(Z \\le 1{,}67) = 0{,}9525$</small>",
          answer: "$\\bar{X} \\sim N\\left(500,\\ \\dfrac{12^2}{16}\\right)$, soit une loi normale de moyenne $500$ et d'écart type $12/\\sqrt{16} = 3$ g.<br>$$P(\\bar{X} < 495) = P\\left(Z < \\frac{495 - 500}{3}\\right) = P(Z < -1{,}67) = 1 - 0{,}9525 = 0{,}0475.$$"
        },
        {
          value: 500,
          time: 120,
          text: "Le nombre de courriels reçus par jour par une professeure a une moyenne de $40$ et un écart type de $15$, avec une distribution très asymétrique. Sur $36$ jours choisis au hasard, quelle est la probabilité que le nombre moyen de courriels par jour dépasse $44$ ? Pourrait-on utiliser la loi normale pour calculer la probabilité de recevoir plus de $44$ courriels un jour donné ?<br><small>$P(Z \\le 1{,}6) = 0{,}9452$</small>",
          answer: "Comme $n = 36 > 30$, le <strong>TCL</strong> permet d'approximer la loi de $\\bar{X}$ par une normale de moyenne $40$ et d'écart type $15/\\sqrt{36} = 2{,}5$ : $$P(\\bar{X} > 44) \\approx P\\left(Z > \\frac{44 - 40}{2{,}5}\\right) = P(Z > 1{,}6) = 0{,}0548.$$ <strong>Non</strong> pour un seul jour : le TCL porte sur la moyenne, et la distribution d'une seule journée reste très asymétrique."
        },
        {
          value: 600,
          time: 90,
          text: "Un quiz compte $8$ questions à choix multiples, chacune ayant $4$ choix de réponse. Un étudiant répond complètement au hasard. Combien de bonnes réponses obtient-il en moyenne ? Quelle est la probabilité qu'il n'en obtienne <strong>aucune</strong> ?",
          answer: "Le nombre de bonnes réponses $X$ suit une loi binomiale de paramètres $n = 8$ et $p = 0{,}25$, donc $E(X) = 8(0{,}25) = 2$.<br>$$P(X = 0) = 0{,}75^8 \\approx 0{,}1001.$$"
        }
      ]
    },
    {
      label: "Station 4 · Viser juste",
      name: "Estimation et intervalles de confiance",
      questions: [
        {
          value: 100,
          time: 30,
          text: "Quel estimateur ponctuel utilise-t-on pour une proportion $p$ ? Est-il sans biais ?",
          answer: "La proportion échantillonnale $\\hat{p} = X/n$, où $X$ est le nombre de succès. Elle est <strong>sans biais</strong> : $E(\\hat{p}) = p$."
        },
        {
          value: 200,
          time: 45,
          text: "Un intervalle de confiance à $95\\,\\%$ pour une moyenne $\\mu$ est $[42\\,;\\ 50]$. Quelle est l'estimation ponctuelle de $\\mu$ et la marge d'erreur ? Avec les mêmes données, un intervalle à $99\\,\\%$ serait-il plus large ou plus étroit ?",
          answer: "Estimation ponctuelle : le centre, $\\bar{x} = 46$. Marge d'erreur : la demi-largeur, $4$.<br>À $99\\,\\%$, l'intervalle serait <strong>plus large</strong> : la valeur critique augmente (par ex. $2{,}576$ au lieu de $1{,}96$)."
        },
        {
          value: 300,
          time: 120,
          text: "Pour $n = 16$ étudiants, le temps de sommeil moyen est de $\\bar{x} = 6{,}8$ h, avec $s = 1{,}2$ h. En supposant que le temps de sommeil suit une loi normale, construisez un intervalle de confiance à $95\\,\\%$ pour le temps de sommeil moyen $\\mu$ de tous les étudiants.<br><small>$t_{0{,}025;15} = 2{,}131$ ; $z_{0{,}025} = 1{,}96$</small>",
          answer: "$\\sigma$ est inconnu et la loi est normale : on utilise la loi de Student à $n - 1 = 15$ degrés de liberté. $$6{,}8 \\pm 2{,}131 \\cdot \\frac{1{,}2}{\\sqrt{16}} = 6{,}8 \\pm 0{,}639$$ soit $[6{,}161\\,;\\ 7{,}439]$ h."
        },
        {
          value: 400,
          time: 120,
          text: "Parmi $400$ étudiants choisis au hasard, $88$ font du covoiturage pour venir au campus. Construisez un intervalle de confiance à $95\\,\\%$ pour la proportion $p$ de tous les étudiants qui font du covoiturage.<br><small>$z_{0{,}025} = 1{,}96$</small>",
          answer: "$\\hat{p} = 88/400 = 0{,}22$ et $n = 400 > 30$. $$0{,}22 \\pm 1{,}96\\sqrt{\\frac{0{,}22(0{,}78)}{400}} = 0{,}22 \\pm 1{,}96(0{,}0207) = 0{,}22 \\pm 0{,}041$$ soit environ $[0{,}179\\,;\\ 0{,}261]$."
        },
        {
          value: 500,
          time: 120,
          text: "Avant un sondage, on n'a aucune idée de la valeur de la proportion $p$ à estimer. Quelle taille d'échantillon faut-il pour que la marge d'erreur d'un intervalle de confiance à $95\\,\\%$ soit d'au plus $3$ points de pourcentage ?<br><small>$z_{0{,}025} = 1{,}96$</small>",
          answer: "Sans information, on prend $\\hat{p} = 0{,}5$ (le cas le plus défavorable) : $$n \\ge \\left(\\frac{1{,}96}{0{,}03}\\right)^2 (0{,}5)(0{,}5) = 1\\,067{,}1$$ donc <strong>$n = 1\\,068$</strong> (on arrondit vers le haut)."
        },
        {
          value: 600,
          time: 210,
          text: "Temps (en minutes) pour remplir un formulaire, mesuré chez $5$ étudiants : $$12 \\quad 15 \\quad 9 \\quad 14 \\quad 10$$ En supposant que ce temps suit une loi normale, construisez un intervalle de confiance à $95\\,\\%$ pour le temps moyen $\\mu$.<br><small>$t_{0{,}025;4} = 2{,}776$ ; $z_{0{,}025} = 1{,}96$</small>",
          answer: "$\\bar{x} = 60/5 = 12$. Écarts : $0, 3, -3, 2, -2$, donc $s^2 = \\dfrac{26}{4} = 6{,}5$ et $s \\approx 2{,}550$.<br>Comme $n$ est petit et $\\sigma$ est inconnu, on utilise la loi de Student : $$12 \\pm 2{,}776 \\cdot \\frac{2{,}550}{\\sqrt{5}} = 12 \\pm 3{,}165$$ soit $[8{,}83\\,;\\ 15{,}17]$ min."
        }
      ]
    },
    {
      label: "Station 5 · Le tribunal des hypothèses",
      name: "Tests d'hypothèses",
      questions: [
        {
          value: 100,
          time: 30,
          text: "Qu'est-ce qu'une erreur de type I ? Quelle est sa probabilité ?",
          answer: "Rejeter $H_0$ alors que $H_0$ est vraie. Sa probabilité est le <strong>seuil $\\alpha$</strong> du test."
        },
        {
          value: 200,
          time: 45,
          text: "Un test donne une valeur-$p$ de $0{,}032$. Quelle est la décision au seuil de $5\\,\\%$ ? Au seuil de $1\\,\\%$ ?",
          answer: "À $5\\,\\%$ : $0{,}032 < 0{,}05$, on <strong>rejette $H_0$</strong>.<br>À $1\\,\\%$ : $0{,}032 > 0{,}01$, on <strong>ne rejette pas $H_0$</strong>."
        },
        {
          value: 300,
          time: 60,
          text: "Un fabricant affirme que ses piles durent en moyenne <strong>au moins</strong> $500$ heures. Une association de consommateurs veut démontrer le contraire. Formulez $H_0$ et $H_1$ en définissant le paramètre.",
          answer: "$\\mu$ : durée de vie moyenne (en heures) de toutes les piles du fabricant.<br>$H_0 : \\mu = 500$ (ou $\\mu \\ge 500$) contre $H_1 : \\mu < 500$.<br>Ce qu'on veut démontrer va dans $H_1$."
        },
        {
          value: 400,
          time: 120,
          text: "Selon un rapport, $30\\,\\%$ des étudiants travaillent plus de $15$ h par semaine. Dans un échantillon de $200$ étudiants, $72$ travaillent plus de $15$ h. Au seuil de $5\\,\\%$, peut-on conclure que la proportion dépasse $30\\,\\%$ ?<br><small>$z_{0{,}05} = 1{,}645$ ; $z_{0{,}025} = 1{,}96$</small>",
          answer: "$H_0 : p = 0{,}3$ contre $H_1 : p > 0{,}3$. $\\hat{p} = 72/200 = 0{,}36$. $$z = \\frac{0{,}36 - 0{,}3}{\\sqrt{0{,}3(0{,}7)/200}} = \\frac{0{,}06}{0{,}0324} \\approx 1{,}85.$$ Comme $1{,}85 > 1{,}645$, on <strong>rejette $H_0$</strong> : au seuil de $5\\,\\%$, la proportion d'étudiants qui travaillent plus de $15$ h par semaine dépasse $30\\,\\%$."
        },
        {
          value: 500,
          time: 150,
          text: "Un échantillon de $n = 16$ mesures, issues d'une loi normale, donne $\\bar{x} = 52{,}3$ et $s = 4$. Testez $H_0 : \\mu = 50$ contre $H_1 : \\mu \\neq 50$ au seuil de $5\\,\\%$.<br><small>$t_{0{,}025;15} = 2{,}131$ ; $t_{0{,}05;15} = 1{,}753$ ; $z_{0{,}025} = 1{,}96$</small>",
          answer: "$\\sigma$ est inconnu et $n$ est petit : test $t$ à $15$ degrés de liberté. $$t = \\frac{52{,}3 - 50}{4/\\sqrt{16}} = \\frac{2{,}3}{1} = 2{,}3.$$ Test bilatéral : région critique $|t| > 2{,}131$. Comme $2{,}3 > 2{,}131$, on <strong>rejette $H_0$</strong> : la moyenne diffère de $50$."
        },
        {
          value: 600,
          time: 150,
          text: "Un intervalle de confiance à $95\\,\\%$ pour $\\mu$ est $[3{,}2\\,;\\ 4{,}8]$. Sans faire de calcul, dites si un test bilatéral au seuil de $5\\,\\%$ rejette (a) $H_0 : \\mu = 5$ ; (b) $H_0 : \\mu = 4$.<br>Puis : pour une taille d'échantillon fixe, qu'arrive-t-il à la probabilité d'une erreur de type II si on diminue $\\alpha$ ?",
          answer: "(a) $5$ n'est <strong>pas dans</strong> l'IC : on <strong>rejette</strong> $H_0$.<br>(b) $4$ est <strong>dans</strong> l'IC : on <strong>ne rejette pas</strong> $H_0$.<br>Si on diminue $\\alpha$, la région critique rétrécit : il devient plus difficile de rejeter $H_0$, donc la probabilité d'erreur de type II ($\\beta$) <strong>augmente</strong> (et la puissance diminue)."
        }
      ]
    },
    {
      label: "Station 6 · Lien ou coïncidence ?",
      name: "Régression et test d'indépendance",
      questions: [
        {
          value: 100,
          time: 30,
          text: "On ajuste la droite $\\hat{y} = 52 + 3x$, où $x$ est le nombre d'heures d'étude et $y$ la note à l'examen. Interprétez la pente.",
          answer: "Chaque heure d'étude supplémentaire est associée à une hausse moyenne de <strong>$3$ points</strong> de la note prédite."
        },
        {
          value: 200,
          time: 45,
          text: "Entre le nombre d'heures passées sur les réseaux sociaux et la moyenne cumulative, on obtient un coefficient de corrélation $r = -0{,}85$. Interprétez-le.",
          answer: "Une relation <strong>linéaire forte et négative</strong> : plus le temps passé sur les réseaux sociaux est élevé, plus la moyenne cumulative tend à être faible. Une corrélation ne prouve toutefois pas une causalité."
        },
        {
          value: 300,
          time: 75,
          text: "Dans un tableau croisé de $300$ étudiants, la ligne « Résidence » a un total de $120$ et la colonne « Mange à la cafétéria » a un total de $90$. Calculez l'effectif attendu de cette case sous l'hypothèse d'indépendance. Combien de degrés de liberté aurait le test pour un tableau de $3$ lignes et $4$ colonnes ?",
          answer: "Effectif attendu : $\\dfrac{120 \\times 90}{300} = 36$.<br>Degrés de liberté : $(3 - 1)(4 - 1) = 6$."
        },
        {
          value: 400,
          time: 150,
          text: "Données de $5$ étudiants : $x$ = heures d'étude, $y$ = note sur $10$. $$\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 3 & 5 & 4 & 7 & 8 \\end{array}$$ avec $\\sum x = 15$, $\\sum y = 27$, $\\sum xy = 93$ et $\\sum x^2 = 55$. Calculez la droite des moindres carrés.",
          answer: "$S_{xy} = 93 - \\dfrac{15(27)}{5} = 12$ et $S_{xx} = 55 - \\dfrac{15^2}{5} = 10$.<br>$\\hat{\\beta}_1 = \\dfrac{12}{10} = 1{,}2$ et $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x} = 5{,}4 - 1{,}2(3) = 1{,}8$.<br>$$\\hat{y} = 1{,}8 + 1{,}2x$$"
        },
        {
          value: 500,
          time: 120,
          text: "À partir de $30$ jours d'été où la température $x$ variait entre $10$ et $25\\,°\\text{C}$, un glacier obtient la droite $\\hat{y} = 2{,}1 + 0{,}8x$, où $y$ est le nombre de cornets vendus (en centaines). Prédisez les ventes à $20\\,°\\text{C}$ et à $40\\,°\\text{C}$. Laquelle de ces prédictions est douteuse, et pourquoi ?",
          answer: "À $20\\,°\\text{C}$ : $2{,}1 + 0{,}8(20) = 18{,}1$, soit environ $1\\,810$ cornets.<br>À $40\\,°\\text{C}$ : $2{,}1 + 0{,}8(40) = 34{,}1$, soit environ $3\\,410$ cornets.<br>La prédiction à $40\\,°\\text{C}$ est douteuse : c'est une <strong>extrapolation</strong>, loin de l'étendue observée ($10$ à $25\\,°\\text{C}$). Rien ne garantit que la relation reste linéaire à cette température."
        },
        {
          value: 600,
          time: 240,
          text: "On interroge $100$ étudiants : habitent-ils en résidence, et déjeunent-ils tous les matins ? $$\\begin{array}{l|cc|c} & \\text{Déjeune} & \\text{Ne déjeune pas} & \\text{Total} \\\\ \\hline \\text{Résidence} & 30 & 20 & 50 \\\\ \\text{Hors résidence} & 20 & 30 & 50 \\\\ \\hline \\text{Total} & 50 & 50 & 100 \\end{array}$$ Testez l'indépendance entre le lieu de résidence et le fait de déjeuner, au seuil de $5\\,\\%$.<br><small>$\\chi^2_{0{,}05;1} = 3{,}841$ ; $\\chi^2_{0{,}05;2} = 5{,}991$</small>",
          answer: "$H_0$ : les deux variables sont indépendantes ; $H_1$ : elles sont liées.<br>Effectifs attendus : $\\dfrac{50 \\times 50}{100} = 25$ dans chaque case.<br>$$\\chi^2 = \\frac{(30-25)^2}{25} + \\frac{(20-25)^2}{25} + \\frac{(20-25)^2}{25} + \\frac{(30-25)^2}{25} = 4 \\times 1 = 4.$$ Degrés de liberté : $(2-1)(2-1) = 1$. Comme $4 > 3{,}841$, on <strong>rejette $H_0$</strong> : au seuil de $5\\,\\%$, le lieu de résidence et le fait de déjeuner sont liés."
        }
      ]
    }
  ]
});
