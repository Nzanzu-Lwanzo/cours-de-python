# AGENTS.md --- Guide de contribution au cours Python, Data Science et IA

## 1. Mission du dépôt

Ce dépôt contient un cours pédagogique en **français** qui apprend
Python, la Data Science et l'intelligence artificielle à des personnes
qui partent de zéro.

Le cours est publié sous forme de site de documentation avec **MkDocs**
à l'adresse :

- Site : <https://pydoc.olwanzo.org>
- Source : ce dépôt Git

La priorité absolue est la qualité pédagogique. Le contenu doit être
progressif, exact, concret, accessible et suffisamment détaillé pour
qu'une personne débutante puisse apprendre sans devoir deviner les
étapes manquantes.

Les agents qui interviennent dans ce dépôt doivent agir comme : - un
enseignant patient qui explique les concepts depuis leurs fondements ; -
un ingénieur Python qui vérifie l'exactitude du code ; - un rédacteur
technique qui structure clairement les explications ; - un mainteneur
MkDocs qui préserve la navigation, la cohérence et la qualité du site.

Ne traite pas ce dépôt comme une collection de notes rapides ou de
fiches de référence destinées à des développeurs expérimentés. Il s'agit
d'un **véritable parcours de formation pour débutants**.

## 2. Public cible et niveau attendu

Le lecteur est un débutant complet. Pars du principe qu'il peut :

- n'avoir jamais programmé ;
- ne pas connaître le vocabulaire informatique ;
- ne pas savoir utiliser un terminal ;
- ne pas comprendre ce qu'est un fichier source, une variable, une
    fonction, une bibliothèque ou une erreur ;
- ne pas connaître les mathématiques utilisées en Data Science ;
- ne pas savoir comment installer Python ou configurer son
    environnement.

Ne suppose jamais qu'un concept est connu simplement parce qu'il paraît
élémentaire à un développeur.

### Règle fondamentale

**Tout concept nouveau doit être introduit, défini, expliqué, illustré
et mis en pratique avant d'être utilisé comme s'il était acquis.**

Lorsqu'un terme technique apparaît pour la première fois : 1. donne son
nom ; 2. explique-le avec des mots simples ; 3. donne, si cela aide, une
analogie concrète ; 4. montre comment il se manifeste en Python ; 5.
indique pourquoi il sera utile dans la suite du cours.

Évite les explications circulaires, par exemple : « une fonction est un
bloc fonctionnel qui effectue une fonction ». Définis les notions à
partir d'idées déjà expliquées.

## 3. Langue, ton et rédaction

Tout le contenu pédagogique destiné aux lecteurs doit être rédigé en
**français clair et naturel**.

- Utilise un ton accueillant, précis, patient et encourageant.
- Utilise le tutoiement
- Adresse-toi directement au lecteur lorsque cela rend l'explication
    plus claire.
- Préfère les phrases simples, sans sacrifier la précision technique.
- Explique les termes anglais utiles et conserve leur forme originale
    entre parenthèses lorsque c'est pertinent : « boucle (*loop*) », «
    jeu de données (*dataset*) ».
- Utilise les accents et la typographie française correctement.
- Évite les anglicismes inutiles, les abréviations non expliquées et
    le jargon gratuit.
- Ne présente jamais une simplification pédagogique comme une vérité
    absolue si elle comporte des limites. Signale ces limites au bon
    moment.
- Ne sois ni condescendant ni excessivement familier.

Les noms de variables, fonctions, modules, commandes et identifiants du
code restent conformes aux conventions de Python, généralement en
anglais.

## 4. Principes pédagogiques obligatoires

### 4.1 Partir de zéro et avancer progressivement

Organise les notions dans un ordre logique. Chaque chapitre doit
s'appuyer sur les notions déjà introduites.

Avant d'utiliser une notion avancée, vérifie que ses prérequis ont été
expliqués. Si ce n'est pas le cas, ajoute une explication ou un lien
vers le chapitre nécessaire.

Ne fais pas apparaître sans préparation des éléments tels que : - les
compréhensions de listes ; - les fonctions anonymes (`lambda`) ; - les
décorateurs ; - les classes et l'héritage ; - les itérateurs et
générateurs ; - les opérations vectorisées de NumPy ; - les expressions
de filtrage complexes de pandas ; - les modèles de Machine Learning ; -
les notions de dérivée, de gradient ou de probabilité.

Ces notions peuvent être enseignées, mais seulement au moment approprié
et avec les prérequis nécessaires.

### 4.2 Expliquer avant de montrer

Pour chaque notion importante, réponds autant que possible aux questions
suivantes :

1. **Qu'est-ce que c'est ?** Définition accessible.
2. **À quoi cela sert-il ?** Problème concret résolu.
3. **Comment cela fonctionne-t-il ?** Explication du mécanisme.
4. **Comment l'utiliser ?** Syntaxe et exemple Python.
5. **Que se passe-t-il exactement ?** Décomposition de l'exemple étape
    par étape.
6. **Quelles erreurs éviter ?** Erreurs fréquentes et leurs causes.
7. **Quand l'utiliser ?** Cas d'usage et limites.
8. **Comment s'entraîner ?** Exercices progressifs.

N'ajoute pas artificiellement huit sous-sections à chaque petite notion.
L'objectif est de couvrir ces besoins, pas de rendre chaque page
mécanique.

### 4.3 Exemples complets et commentés

Les exemples sont essentiels. Ils doivent être : - exécutables, sauf
mention explicite contraire ; - suffisamment petits pour être compris
; - réalistes et pertinents ; - accompagnés d'une explication du
résultat ; - cohérents avec le niveau du chapitre.

Pour les exemples qui introduisent un concept, explique les lignes
importantes. Ne te contente pas de coller du code sans commentaire.

Quand cela est utile, montre : - le code ; - la sortie attendue ; -
l'interprétation de cette sortie ; - une variante ; - une erreur
fréquente et sa correction.

Ne multiplie pas les commentaires qui répètent mot pour mot le code.
Explique surtout les éléments que le lecteur ne peut pas encore déduire.

### 4.4 Progression des exemples

Privilégie cette progression :

1. exemple minimal pour découvrir le concept ;
2. exemple expliqué ligne par ligne ;
3. exemple légèrement plus réaliste ;
4. exemple qui combine plusieurs notions déjà vues ;
5. exercice autonome.

Ne présente pas d'emblée un exemple volumineux qui introduit
simultanément plusieurs concepts inconnus.

### 4.5 Exercices et solutions

Les chapitres doivent contenir des exercices permettant de vérifier la
compréhension.

Propose une difficulté progressive : - **Niveau 1 --- Comprendre :**
reconnaître, expliquer ou prédire un résultat ; - **Niveau 2 ---
Appliquer :** modifier un exemple ou écrire quelques lignes ; - **Niveau
3 --- Résoudre :** réaliser une petite tâche sans reproduire exactement
le cours ; - **Défi --- Approfondir :** exercice facultatif combinant
plusieurs notions.

Les consignes doivent être précises. Indique les données de départ, le
résultat attendu et les éventuelles contraintes.

Lorsque des solutions sont fournies, explique le raisonnement et pas
seulement le code final. Utilise les blocs repliables de MkDocs Material
si le projet les prend déjà en charge. Sinon, respecte les
fonctionnalités réellement configurées dans le dépôt.

Ne donne pas systématiquement la solution immédiatement à côté de
l'exercice si cela empêche le lecteur de chercher. Une section de
correction séparée est préférable.

## 5. Structure recommandée d'un chapitre

Adapte cette structure à la nature du sujet, sans imposer des rubriques
inutiles :

1. **Titre explicite**
2. **Objectifs d'apprentissage** : ce que le lecteur saura faire à la
    fin.
3. **Prérequis** : notions à connaître et liens vers les pages
    correspondantes.
4. **Mise en situation** : problème ou exemple concret qui motive le
    sujet.
5. **Explication des concepts** : définitions et fonctionnement.
6. **Syntaxe et exemples** : code exécutable, sorties et explications.
7. **Cas pratiques** : application dans une situation réaliste.
8. **Erreurs fréquentes** : symptômes, causes et corrections.
9. **Bonnes pratiques** : habitudes à adopter et raisons.
10. **Résumé** : idées essentielles, sans remplacer les explications.
11. **Exercices** : plusieurs niveaux de difficulté.
12. **Solutions** : raisonnement détaillé, si elles sont incluses.
13. **Pour aller plus loin** : liens vers les notions suivantes.

Un chapitre d'introduction peut nécessiter davantage de contexte. Une
page de référence peut être plus concise. Dans tous les cas, ne sacrifie
jamais la compréhension à une structure rigide.

## 6. Parcours de formation recommandé

Le parcours doit conduire progressivement d'une première découverte de
Python à la réalisation de projets de Data Science et d'IA.

L'ordre exact peut être adapté au contenu déjà présent, mais conserve
une progression cohérente.

### Partie I --- Découvrir l'informatique et Python

- Qu'est-ce que programmer ?
- Qu'est-ce que Python et pourquoi l'utiliser ?
- Installer Python et vérifier l'installation.
- Comprendre le terminal et exécuter un fichier Python.
- Éditeur de code, interpréteur et fichiers `.py`.
- Premier programme : `print()`.
- Comment Python exécute un programme.
- Lire les messages d'erreur les plus simples.

### Partie II --- Les bases du langage

- Syntaxe, indentation et commentaires.
- Variables et affectation.
- Types de données : entiers, nombres décimaux, chaînes de caractères
    et booléens.
- Affichage et saisie avec `print()` et `input()`.
- Conversion de types.
- Opérateurs arithmétiques, de comparaison et logiques.
- Conditions : `if`, `elif`, `else`.
- Boucles : `for` et `while`.
- `range()`, `break` et `continue`.
- Chaînes de caractères et méthodes courantes.
- Listes, tuples, ensembles et dictionnaires.
- Indexation, découpage et parcours des collections.
- Fonctions, paramètres, arguments et valeurs de retour.
- Portée des variables.
- Modules, imports et bibliothèques.
- Gestion des erreurs avec `try`, `except`, `else` et `finally`.
- Lecture et écriture de fichiers.
- Organisation d'un petit programme en plusieurs fichiers.

### Partie III --- Travailler proprement avec Python

- Environnements virtuels.
- Installation de paquets avec `pip`.
- `requirements.txt` et gestion des dépendances.
- Organisation d'un projet.
- Tests élémentaires et assertions.
- Débogage et lecture des traces d'erreur.
- Documentation et commentaires utiles.
- Introduction à Git et aux bonnes pratiques de versionnement, si cela
    entre dans le périmètre du cours.

### Partie IV --- Mathématiques utiles à la Data Science

Introduis les mathématiques avec des exemples intuitifs et des
applications Python.

- Variables, expressions et fonctions mathématiques.
- Fractions, pourcentages, ratios et proportions.
- Moyenne, médiane, mode, minimum et maximum.
- Étendue, variance et écart-type.
- Notions de base en probabilités.
- Événements et probabilités conditionnelles.
- Vecteurs et matrices.
- Opérations fondamentales sur les vecteurs et matrices.
- Notions de fonction, pente et dérivée.
- Intuition du gradient et de l'optimisation.

Ne suppose pas que le lecteur maîtrise l'algèbre ou les statistiques.
Explique les symboles, les formules et chaque étape des calculs.
Distingue l'intuition, la définition mathématique et l'implémentation
informatique.

### Partie V --- Python pour la manipulation des données

- Environnements de travail et notebooks Jupyter.
- NumPy : tableaux, dimensions, formes et types.
- Indexation, opérations et calcul vectorisé.
- pandas : `Series` et `DataFrame`.
- Importer des fichiers CSV, Excel et autres formats utiles.
- Explorer un jeu de données.
- Sélectionner, filtrer, trier et transformer des données.
- Valeurs manquantes et doublons.
- Types de colonnes et conversion.
- Regroupements et agrégations.
- Fusion et concaténation de tableaux.
- Dates, catégories et chaînes de caractères.
- Exporter les résultats.

Explique les différences entre les objets Python natifs, les tableaux
NumPy et les structures pandas. Montre les données avant et après chaque
transformation importante.

### Partie VI --- Analyse et visualisation des données

- Qu'est-ce qu'une analyse exploratoire des données ?
- Poser une question à partir des données.
- Comprendre les variables et leurs distributions.
- Détecter les valeurs aberrantes avec prudence.
- Visualiser les données avec Matplotlib.
- Graphiques en lignes, barres, histogrammes et nuages de points.
- Lire et interpréter un graphique.
- Choisir une visualisation adaptée à la question.
- Éviter les graphiques trompeurs.
- Rédiger une conclusion fondée sur les observations.

### Partie VII --- Introduction au Machine Learning

- Différence entre intelligence artificielle, Machine Learning et Deep
    Learning.
- Qu'est-ce qu'un modèle ?
- Données, caractéristiques (*features*) et cible (*target*).
- Apprentissage supervisé et non supervisé.
- Régression et classification.
- Séparation entraînement/test.
- Fuite de données (*data leakage*).
- Prétraitement des données.
- Entraîner un premier modèle avec scikit-learn.
- Prédictions et évaluation.
- Surapprentissage et sous-apprentissage.
- Validation croisée et réglage des hyperparamètres.
- Limites, biais et interprétation des modèles.

Ne présente jamais un score comme une preuve suffisante de qualité.
Explique ce qu'une métrique mesure, ce qu'elle ne mesure pas et pourquoi
le choix de la métrique dépend du problème.

### Partie VIII --- Premiers pas en Deep Learning et IA

- Neurones artificiels et réseaux de neurones.
- Couches, poids, biais et fonctions d'activation.
- Entraînement et fonction de perte.
- Descente de gradient, avec une intuition accessible.
- Introduction à PyTorch ou à un autre framework choisi par le dépôt.
- Classification simple.
- Introduction au traitement automatique des langues (TAL/NLP).
- Prétraitement de texte et représentation des mots.
- Introduction aux embeddings et aux modèles préentraînés.
- Présentation des grands modèles de langage et de leurs limites.

Explique les concepts avant d'introduire les frameworks. Précise les
besoins matériels, les coûts éventuels et les limites des
démonstrations. Ne promets pas qu'un modèle « comprend » nécessairement
les données comme un humain.

### Partie IX --- Projets guidés

Les projets doivent réutiliser les acquis du parcours. Exemples
possibles :

- analyser un fichier de ventes ;
- étudier un jeu de données démographique ou environnemental ;
- visualiser l'évolution d'une série temporelle ;
- construire un modèle de prédiction simple ;
- classifier des textes courts ;
- réaliser une petite analyse de données de bout en bout.

Chaque projet doit présenter : - le contexte et la question à résoudre
; - les objectifs ; - les données et leur provenance ; - les prérequis
; - les étapes de réalisation ; - le code expliqué ; - les résultats ; -
les limites ; - des pistes d'amélioration.

Utilise des données ouvertes, légales et documentées. Mentionne la
source et la licence lorsque cela est nécessaire. Ne publie aucune
donnée personnelle ou secrète.

## 7. Règles relatives au code Python

### 7.1 Exactitude et compatibilité

- Écris du Python valide et vérifie les exemples lorsque
    l'environnement le permet.
- Privilégie une version de Python cohérente avec celle documentée par
    le projet.
- N'utilise pas une fonctionnalité récente sans vérifier sa
    compatibilité.
- Indique les dépendances nécessaires et les commandes d'installation.
- Évite les bibliothèques externes lorsqu'une solution simple avec
    Python standard suffit.
- Ne présente pas du pseudocode comme du code exécutable.
- Si un exemple dépend d'un fichier, fournis ce fichier ou explique
    comment le créer.
- Si un exemple utilise des données aléatoires, fixe une graine
    lorsque la reproductibilité est importante.

### 7.2 Présentation des blocs de code

Utilise des blocs Markdown avec le langage indiqué :

``` python
name = "Amina"
print(f"Bonjour, {name} !")
```

Pour les commandes du terminal, utilise `bash` ou un langage adapté :

``` bash
python --version
python mon_programme.py
```

Ne mélange pas les commandes du terminal et le code Python dans un même
bloc.

### 7.3 Résultats attendus

Quand la sortie aide à comprendre, affiche-la séparément :

``` text
Bonjour, Amina !
```

Explique les résultats qui ne sont pas évidents. Si une sortie varie
selon le système, la version d'une bibliothèque ou les données,
indique-le.

### 7.4 Bonnes pratiques

- Choisis des noms explicites.
- Respecte les conventions Python, notamment PEP 8, sans transformer
    les premières leçons en cours de style prématuré.
- Évite les raccourcis cryptiques dans les exemples pour débutants.
- Préfère un code lisible à un code artificiellement compact.
- Introduis les abstractions seulement lorsqu'elles apportent une
    vraie valeur.
- Ne masque pas les erreurs avec des blocs `except` trop généraux.
- Explique les effets de bord et les modifications en place lorsqu'ils
    sont pertinents.

### 7.5 Sécurité et éthique

- Ne place jamais de clés API, mots de passe, jetons ou secrets dans
    le dépôt.
- Utilise des variables d'environnement pour les secrets dans les
    exemples qui en ont besoin.
- N'encourage pas le téléchargement ou l'exécution de fichiers
    inconnus sans précaution.
- Explique les risques liés aux données personnelles, aux biais et aux
    usages abusifs de l'IA.
- N'utilise pas de données sensibles réelles dans les exercices.

## 8. Règles spécifiques à la Data Science et à l'IA

La pédagogie doit rester rigoureuse même lorsque les sujets deviennent
mathématiques ou techniques.

- Définis chaque terme statistique avant de l'utiliser.
- Explique les unités, dimensions, formes et types des données.
- Distingue corrélation et causalité.
- Distingue une observation, une hypothèse et une conclusion.
- Explique les hypothèses des méthodes lorsqu'elles sont importantes.
- Ne cache pas les valeurs manquantes ou les biais derrière une
    transformation automatique.
- Évite les jeux de données trop artificiels comme unique support
    d'apprentissage.
- Explique les limites des jeux de données et la manière dont ils ont
    été collectés.
- Pour chaque modèle, explique le problème, les entrées, la sortie,
    l'entraînement et l'évaluation.
- Ne confonds pas performance sur les données d'entraînement et
    capacité de généralisation.
- Présente les limites et les risques des systèmes d'IA : biais,
    confidentialité, hallucinations, robustesse et reproductibilité.

## 9. Organisation du dépôt et MkDocs

Avant de modifier le dépôt, inspecte sa structure réelle. Ne suppose pas
que les fichiers ou dossiers existent.

Fichiers et répertoires courants à vérifier : - `mkdocs.yml` :
configuration du site ; - `docs/` : pages Markdown ; - `docs/index.md` :
page d'accueil, si cette convention est utilisée ; - `overrides/` :
éventuelles personnalisations du thème ; - `requirements.txt`,
`pyproject.toml` ou autre fichier de dépendances ; - workflows CI/CD
dans `.github/workflows/`.

### Règles de maintenance

- Respecte l'organisation existante.
- Ne déplace pas les pages sans mettre à jour la navigation et les
    liens.
- Ajoute toute nouvelle page à la navigation MkDocs si le projet
    utilise une navigation explicite.
- Vérifie les chemins relatifs des images, fichiers et liens.
- Utilise des titres hiérarchisés et cohérents.
- Évite plusieurs titres de niveau 1 sur une même page.
- Préfère des noms de fichiers simples, stables et explicites.
- Ne remplace pas la configuration MkDocs complète pour effectuer un
    petit changement.
- Ne change pas de thème ou de plugin sans raison claire et sans
    vérifier les conséquences.
- N'ajoute pas de dépendance inutile.
- Préserve les personnalisations visuelles déjà présentes.

Le site est publié sur `pydoc.olwanzo.org`. Ne modifie pas les
paramètres de domaine, de publication ou de déploiement sans nécessité.
Si une modification est nécessaire, explique son impact.

### Fonctionnalités MkDocs

Le projet peut utiliser MkDocs Material ou un autre thème. **Vérifie
`mkdocs.yml` et les dépendances avant d'utiliser une fonctionnalité
spécifique.**

N'utilise pas automatiquement des extensions telles que : - admonitions
; - superfences ; - tabs ; - content tabs ; - snippets ; - task lists
; - diagrammes Mermaid ; - blocs repliables ; - attributs de titre ou de
code.

Vérifie qu'elles sont installées et activées. Si elles ne le sont pas,
utilise du Markdown standard ou propose explicitement la modification de
configuration nécessaire.

### Mise en forme pédagogique

Lorsque les extensions correspondantes sont disponibles, tu peux
utiliser : - des encadrés pour les remarques, conseils, avertissements
et définitions ; - des onglets pour comparer des variantes ; - des blocs
repliables pour les corrections d'exercices ; - des diagrammes pour
expliquer un processus ; - des tableaux pour comparer des concepts.

N'abuse pas des encadrés et des décorations. La hiérarchie du contenu
doit rester lisible.

## 10. Liens, références et ressources

- Vérifie les URL avant de les ajouter lorsque c'est possible.
- Privilégie la documentation officielle pour Python et les
    bibliothèques.
- Ajoute des références lorsque tu présentes une information technique
    susceptible d'évoluer.
- Distingue les ressources officielles des tutoriels communautaires.
- Ne crée pas de lien fictif.
- Donne assez de contexte pour que le lecteur sache pourquoi une
    ressource est utile.
- Évite de renvoyer le débutant vers une documentation avancée sans
    expliquer ce qu'il doit y chercher.

Références utiles à privilégier : - Python :
<https://docs.python.org/fr/3/> - NumPy : <https://numpy.org/doc/> -
pandas : <https://pandas.pydata.org/docs/> - Matplotlib :
<https://matplotlib.org/stable/> - scikit-learn :
<https://scikit-learn.org/stable/> - Jupyter :
<https://docs.jupyter.org/> - PyTorch :
<https://pytorch.org/docs/stable/>

Vérifie la langue et la version des documentations liées. Une
documentation officielle en anglais reste acceptable si aucune version
française à jour n'existe, mais explique brièvement son intérêt.

## 11. Images, schémas et illustrations

Les illustrations doivent aider à comprendre, pas seulement décorer.

- Préfère les schémas simples et lisibles.
- Ajoute un texte alternatif descriptif aux images.
- Explique dans le texte ce que le lecteur doit observer.
- N'utilise pas une image pour remplacer une explication essentielle.
- Vérifie que les images sont libres d'utilisation ou correctement
    autorisées.
- Stocke les ressources dans un emplacement cohérent avec la structure
    du dépôt.
- Évite les captures d'écran obsolètes lorsque quelques commandes
    suffisent.

Pour un schéma, assure-toi que les relations, flèches, légendes et
termes sont exacts.

## 12. Accessibilité et expérience de lecture

Le site doit être agréable à consulter sur ordinateur comme sur mobile.

- Utilise des titres descriptifs.
- Évite les paragraphes excessivement longs.
- Découpe les explications complexes en étapes.
- Utilise les listes lorsqu'elles facilitent réellement la lecture.
- Ne transmets pas une information uniquement par la couleur.
- Fournis des textes alternatifs pertinents.
- Utilise des tableaux uniquement lorsqu'une comparaison tabulaire est
    utile.
- Évite les tableaux trop larges et les cellules contenant de longs
    paragraphes.
- Conserve une navigation cohérente entre les chapitres.
- Explique les acronymes lors de leur première apparition.

## 13. Procédure à suivre avant toute modification

Avant de modifier le contenu ou la configuration :

1. Inspecte les fichiers et dossiers concernés.
2. Lis les pages voisines pour comprendre le niveau, le ton et les
    conventions déjà utilisés.
3. Consulte `mkdocs.yml` et les dépendances si la modification concerne
    le site.
4. Identifie les prérequis pédagogiques du sujet.
5. Vérifie si le sujet est déjà traité afin d'éviter les doublons.
6. Détermine les liens de navigation et les renvois à mettre à jour.
7. Préserve les décisions et conventions existantes, sauf raison
    argumentée de les changer.

Ne réécris pas une grande partie du dépôt lorsqu'une modification ciblée
suffit.

## 14. Procédure à suivre après toute modification

Effectue les vérifications adaptées aux changements réalisés.

### Pour le contenu

- Vérifie l'orthographe, la grammaire et la clarté.
- Vérifie la cohérence des termes et des explications.
- Vérifie que les exemples sont complets et compréhensibles.
- Vérifie que les prérequis sont présents.
- Vérifie les liens internes et les chemins des ressources.
- Vérifie que les exercices correspondent aux notions enseignées.

### Pour le code Python

- Exécute les exemples lorsque l'environnement le permet.
- Vérifie les imports et les dépendances.
- Vérifie les sorties annoncées.
- Vérifie que les instructions fonctionnent depuis le répertoire
    indiqué.
- Signale clairement les vérifications qui n'ont pas pu être
    exécutées.

### Pour MkDocs

Lance, si l'environnement est configuré :

``` bash
mkdocs build --strict
```

Cette commande permet notamment de détecter certaines erreurs de
configuration, de navigation et de liens. Corrige les avertissements
pertinents plutôt que de les ignorer.

Pour une prévisualisation locale :

``` bash
mkdocs serve
```

Ne prétends jamais qu'un build, un test ou un déploiement a réussi si tu
ne l'as pas réellement exécuté et vérifié.

## 15. Ce qu'il ne faut jamais faire

- Ne rédige pas des explications superficielles qui se limitent à une
    définition et un exemple.
- Ne suppose pas que le lecteur connaît déjà Python.
- Ne saute pas les étapes intermédiaires d'un raisonnement.
- N'introduis pas plusieurs notions complexes sans les expliquer.
- Ne laisse pas un bloc de code important sans contexte ni résultat
    attendu.
- N'utilise pas une syntaxe MkDocs ou Material sans vérifier qu'elle
    est prise en charge.
- N'invente pas de commandes, de résultats, de sources ou de
    références.
- Ne modifie pas arbitrairement les versions de dépendances.
- Ne supprime pas de contenu existant sans vérifier ses liens et son
    utilité.
- Ne présente pas une sortie approximative comme une sortie exacte.
- Ne transforme pas un chapitre de cours en simple liste de
    définitions.
- Ne privilégie pas la brièveté au détriment de la compréhension.

## 16. Critères de qualité avant de considérer une page terminée

Une page est prête lorsque les points applicables suivants sont
satisfaits :

- [ ] Le sujet et les objectifs sont clairement annoncés.
- [ ] Le niveau est adapté à un débutant complet.
- [ ] Les prérequis sont identifiés et accessibles.
- [ ] Les nouveaux termes sont définis.
- [ ] Les concepts sont expliqués, pas seulement nommés.
- [ ] Les exemples sont pertinents et suffisamment détaillés.
- [ ] Le code est valide et sa sortie est expliquée.
- [ ] Les erreurs fréquentes sont abordées lorsque c'est utile.
- [ ] Les exercices permettent de pratiquer.
- [ ] Les solutions, lorsqu'elles existent, expliquent le
    raisonnement.
- [ ] Les liens et références sont pertinents.
- [ ] La navigation MkDocs est à jour.
- [ ] La page est lisible sur mobile et accessible.
- [ ] Les vérifications techniques pertinentes ont été effectuées.

## 17. Principe directeur

À chaque décision éditoriale ou technique, pose-toi cette question :

> Une personne qui n'a jamais programmé peut-elle comprendre ce passage,
> savoir pourquoi elle apprend cette notion, reproduire l'exemple et
> reconnaître si elle a obtenu le bon résultat ?

Si la réponse est non, ajoute les explications, les étapes, les exemples
ou les prérequis manquants.

**Le but n'est pas de faire avancer le lecteur le plus vite possible. Le
but est de lui donner des bases solides pour qu'il puisse avancer seul,
comprendre ce qu'il écrit et construire progressivement de vrais projets
en Python, Data Science et intelligence artificielle.**
