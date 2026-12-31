# Glossaire bilingue : reconnaître les concepts anglais

Ce glossaire est un dictionnaire de secours, pas une liste à mémoriser. Chaque mot anglais est suivi d'une explication française courte. Si une définition est trop compacte, ouvrir le chapitre indiqué dans le sommaire pour voir un exemple pas à pas.

## Fondamentaux

- **Variable** : nom faisant référence à une valeur.
- **Assignment** : affectation d'une valeur à un nom avec `=`.
- **Data type** : catégorie déterminant les valeurs possibles et opérations autorisées.
- **Expression** : calcul ou combinaison produisant une valeur.
- **Statement** : instruction exécutée par Python.
- **Operator** : symbole produisant une opération, comme `+`, `==` ou `and`.
- **Operand** : valeur sur laquelle agit un opérateur.
- **Indentation** : espaces placés au début d'une ligne pour définir un bloc.
- **Block** : ensemble d'instructions appartenant à une même structure.
- **Comment** : texte destiné au lecteur et ignoré par Python.
- **Input** : donnée reçue depuis un utilisateur ou un autre système.
- **Output** : donnée affichée ou retournée par un programme.
- **Format string** : chaîne utilisant `f""` pour insérer des valeurs.
- **Truthiness** : comportement indiquant si une valeur est considérée vraie ou fausse.

## Conditions et boucles

- **Conditional** : instruction choisissant un chemin selon une condition.
- **Branch** : chemin d'exécution.
- **Boolean expression** : expression produisant `True` ou `False`.
- **Short-circuit evaluation** : évaluation arrêtée dès que le résultat est connu.
- **Loop** : répétition d'instructions.
- **Iteration** : un tour particulier d'une boucle.
- **Iterable** : objet pouvant être parcouru élément par élément.
- **Iterator** : objet fournissant les éléments suivants avec `next()`.
- **Comprehension** : syntaxe concise créant une collection.
- **Break** : arrêt immédiat d'une boucle.
- **Continue** : passage immédiat au tour suivant.
- **Pass** : instruction ne faisant rien, utilisée comme emplacement temporaire.

## Collections

- **Sequence** : collection ordonnée dont les éléments ont une position.
- **List** : collection ordonnée et modifiable.
- **Tuple** : collection ordonnée généralement immuable.
- **Slice** : partie extraite d'une séquence.
- **Unpacking** : affectation simultanée de plusieurs éléments à plusieurs variables.
- **Dictionary** : structure associant des clés uniques à des valeurs.
- **Key** : identifiant utilisé pour récupérer une valeur dans un dictionnaire.
- **Value** : donnée associée à une clé.
- **Set** : collection sans ordre garanti contenant des valeurs uniques.
- **Union** : rassemblement de toutes les valeurs présentes dans plusieurs ensembles.
- **Intersection** : valeurs présentes dans tous les ensembles.
- **Difference** : valeurs présentes dans un ensemble mais pas dans un autre.

## Fonctions et modules

- **Function** : bloc nommé de code réutilisable.
- **Parameter** : nom reçu par une fonction.
- **Argument** : valeur donnée à un paramètre lors d'un appel.
- **Positional argument** : argument reconnu selon sa position.
- **Keyword argument** : argument fourni avec son nom.
- **Default parameter** : valeur utilisée lorsque aucun argument n'est fourni.
- **Return value** : résultat envoyé à l'appelant par `return`.
- **Scope** : zone du programme où un nom est accessible.
- **Local variable** : variable créée dans une fonction.
- **Global variable** : variable créée au niveau du module.
- **Closure** : fonction conservant les variables de sa fonction englobante.
- **Decorator** : fonction modifiant ou enveloppant une autre fonction.
- **Lambda** : fonction anonyme courte.
- **Generator** : objet produisant des valeurs paresseusement, une à une.
- **Docstring** : chaîne documentant une fonction ou une classe.
- **Type hint** : annotation indiquant un type attendu.

## Erreurs et fichiers

- **Exception** : erreur détectée pendant l'exécution.
- **Error handling** : traitement explicite d'une erreur.
- **Traceback** : historique des appels ayant mené à une erreur.
- **Syntax error** : erreur dans la structure du code.
- **Runtime error** : erreur apparaissant pendant l'exécution.
- **File** : fichier texte ou binaire.
- **Context manager** : structure comme `with` qui gère automatiquement l'ouverture et fermeture d'une ressource.
- **Path** : emplacement d'un fichier ou dossier.
- **Encoding** : méthode représentant les caractères en octets.
- **CSV** : données séparées par des virgules.

## Programmation orientée objet

- **Object** : instance contenant des données et comportements.
- **Class** : modèle décrivant des objets.
- **Instance** : objet concret créé à partir d'une classe.
- **Constructor** : méthode `__init__` initialisant un objet.
- **Attribute** : donnée conservée dans un objet.
- **Method** : fonction liée à un objet.
- **Inheritance** : mécanisme permettant à une classe de recevoir les propriétés d'une autre.
- **Superclass** : classe parente.
- **Subclass** : classe enfant.
- **Override** : redéfinition d'une méthode héritée.
- **Property** : interface contrôlant l'accès à un attribut.
- **Encapsulation** : regroupement des données et de leurs règles d'accès.
- **Polymorphism** : possibilité d'utiliser différentes classes selon une interface commune.
- **Dataclass** : classe spécialisée dans le stockage de données.
- **Enum** : ensemble fini de valeurs nommées.

## NumPy

- **Array** : tableau NumPy d'éléments homogènes.
- **Dimension** : nombre d'axes d'un tableau.
- **Shape** : taille du tableau selon chaque axe.
- **Axis** : direction d'une opération dans un tableau multidimensionnel.
- **Indexing** : sélection d'un élément exact.
- **Slicing** : sélection d'une partie selon des bornes.
- **Boolean mask** : tableau de booléens sélectionnant des éléments.
- **Fancy indexing** : sélection avec un tableau d'indices.
- **View** : tableau partageant la mémoire d'un autre tableau.
- **Copy** : tableau indépendant possédant sa propre mémoire.
- **Vectorization** : application d'une opération à tous les éléments sans boucle Python explicite.
- **Broadcasting** : extension automatique de tableaux compatibles.
- **Aggregation** : réduction de plusieurs valeurs à un résultat.

## Pandas

- **Series** : colonne indexée.
- **DataFrame** : table à lignes et colonnes nommées.
- **Index** : étiquettes identifiant les lignes.
- **Column** : variable représentée verticalement.
- **Missing value** : donnée absente ou non disponible.
- **Filtering** : conservation des lignes satisfaisant une condition.
- **Grouping** : séparation des lignes en sous-ensembles.
- **Aggregation** : calcul résumé par groupe.
- **Merge** : fusion de deux tables par des clés communes.
- **Join** : type de fusion selon les lignes conservées.
- **Concatenation** : empilement vertical ou horizontal de tables.
- **Pivot** : transformation des catégories en colonnes.
- **Melt** : transformation des colonnes en lignes.
- **Resampling** : regroupement temporel selon une fréquence.
- **Rolling window** : fenêtre glissante sur des observations voisines.

## Visualisation

- **Plot** : graphique ou courbe.
- **Figure** : conteneur complet du graphique.
- **Axes** : zone où les données sont dessinées.
- **Scatter plot** : nuage de points.
- **Histogram** : distribution d'une variable numérique.
- **Bar chart** : comparaison de catégories.
- **Line chart** : évolution d'une valeur dans le temps.
- **Box plot** : résumé de la médiane, dispersion et extrêmes.
- **Legend** : liste expliquant les séries représentées.
- **Annotation** : texte ou flèche ajoutée à un graphique.

## Statistiques

- **Mean** : moyenne.
- **Median** : valeur centrale.
- **Mode** : valeur la plus fréquente.
- **Variance** : dispersion autour de la moyenne.
- **Standard deviation** : racine de la variance.
- **Percentile** : seuil sous lequel tombe une proportion des données.
- **Correlation** : relation linéaire entre deux variables.
- **Covariance** : mesure conjointe des variations.
- **Outlier** : valeur atypique.
- **Probability** : chance qu'un événement se produise.
- **Confidence interval** : intervalle estimant une valeur inconnue.
- **Hypothesis test** : procédure évaluant une affirmation statistique.
- **P-value** : mesure indiquant la compatibilité des données avec une hypothèse.

## Machine Learning

- **Dataset** : ensemble organisé d'observations.
- **Observation** : une ligne ou exemple.
- **Feature** : variable d'entrée.
- **Target** : variable de sortie à prédire.
- **Training set** : données utilisées pour apprendre.
- **Test set** : données utilisées pour mesurer la généralisation.
- **Split** : séparation des données.
- **Model** : fonction apprenant une relation entre features et target.
- **Fit** : ajustement du modèle aux données.
- **Prediction** : sortie produite pour de nouvelles données.
- **Regression** : prédiction d'une valeur continue.
- **Classification** : prédiction d'une catégorie.
- **Overfitting** : surapprentissage des données d'entraînement.
- **Underfitting** : modèle trop simple pour apprendre la relation.
- **Pipeline** : suite ordonnée de transformations et de modèle.
- **Cross-validation** : mesure sur plusieurs découpages.
- **Hyperparameter** : réglage choisi avant ou pendant la recherche du modèle.
- **Metric** : mesure de performance.
- **Confusion matrix** : tableau comparant classes réelles et prédites.
- **Precision** : proportion de positives prévues réellement positives.
- **Recall** : proportion de vraies positives détectées.
- **F1 score** : compromis entre précision et rappel.
- **Data leakage** : utilisation involontaire d'information du test pendant l'entraînement.

## FastAPI

- **API** : interface permettant à des programmes de communiquer.
- **Endpoint** : association d'une route, d'une méthode HTTP et d'une fonction.
- **Route** : chemin URL.
- **HTTP method** : type d'opération : GET, POST, PUT, DELETE.
- **Request** : appel envoyé au serveur.
- **Response** : résultat renvoyé par le serveur.
- **Status code** : nombre décrivant le résultat HTTP.
- **JSON** : format texte structuré utilisé dans les échanges.
- **Schema** : description d'une structure de données.
- **Pydantic model** : modèle Python validant les données reçues.
- **Dependency** : ressource ou logique injectée dans une route.
- **Middleware** : traitement appliqué autour de toutes les requêtes.
- **Authentication** : vérification de l'identité.
- **Authorization** : vérification des droits.
- **CORS** : règles autorisant les navigateurs à appeler une autre origine.

## Exercices

1. Associer dix termes anglais du glossaire à leur traduction française.
2. Choisir un terme dans chacune des sections NumPy, Pandas, Machine Learning et FastAPI.
3. Pour chaque terme choisi, expliquer son objectif, son fonctionnement et un exemple d'utilisation.
4. Lire une documentation externe et retrouver dans la page les termes de ce glossaire.

**Résultat attendu :** les termes sont correctement associés, chaque explication distingue objectif et fonctionnement, et au moins quatre notions sont reconnues dans une documentation anglaise avec leur traduction française.
