# 1. Installer Python et écrire son premier programme

Avant d'aller plus loin, voici quelques concepts importants qu'il faudrait comprendre.

## Programming : donner une recette à l'ordinateur

**Programming** (« programmation ») signifie écrire des instructions assez précises pour qu'un ordinateur les suive. Imagine que tu expliques à un robot comment préparer un sandwich : « prends le pain », « ajoute le fromage », « referme le pain ». Si tu sautes une étape importante, le robot ne peut pas deviner ce que tu voulais.

---

Un **program** (« programme ») est une suite de ces instructions. Un **code** est le texte dans lequel on écrit les instructions. Le code Python est la recette ; Python est le langage choisi pour l'écrire.

---
**Runtime** signifie « temps d'exécution ». C'est le moment où le programme fonctionne : comme le moment où l'on suit une recette, après avoir fini de l'écrire. Quand tu appuies sur le bouton d'exécution ou tapes la commande dans le terminal, le programme entre dans son runtime.

---
**Interpreter** signifie « interpréteur ». C'est le programme qui lit les instructions Python et organise leur exécution. Imagine une personne qui lit une recette à voix haute, une étape après l'autre, et vérifie que chaque étape est compréhensible.

L'ordinateur possède des pièces qui font les calculs, mais il ne devine pas le sens du texte écrit par une personne. L'interpréteur sert d'intermédiaire : il comprend les règles de Python et déclenche les actions correspondantes. Il peut aussi s'arrêter et expliquer qu'une instruction n'est pas écrite correctement.

Par exemple, une faute dans la structure du code peut provoquer `SyntaxError`. Si le code est valide mais utilise une variable inexistante, Python peut commencer à l'exécuter puis signaler `NameError`.

---
**Terminal** signifie « terminal ». C'est une application où l'on écrit des commandes sous forme de texte. On y lance Python, on exécute un fichier, on installe des packages et on lit les messages du programme. Imagine un guichet : tu tapes une demande précise et l'ordinateur affiche la réponse.

Le terminal n'est pas Python lui-même : c'est un outil pour demander au **operating system** (« système d'exploitation ») de lancer Python ou une autre commande. Le système d'exploitation, comme Windows, macOS ou Linux, est le grand programme qui fait fonctionner l'ordinateur et ses applications.

---
Un **package** (« paquet logiciel ») est un outil supplémentaire écrit par d'autres personnes, que l'on peut installer pour éviter de tout programmer soi-même. Par exemple, NumPy fournit des outils de calcul sur des tableaux ; son usage est présenté au chapitre 27.

### Ouvrir un terminal sous Windows

1. Ouvrir le menu **Démarrer**, chercher **PowerShell** ou **Terminal**, puis ouvrir l'application.
2. Dans VS Code, ouvrir le menu **Terminal → New Terminal**.
3. Raccourci VS Code : **Ctrl+`** (Ctrl et la touche accent grave, souvent située sous Échap).

### Ouvrir un terminal sous macOS ou Linux

- macOS : ouvrir **Terminal** depuis Spotlight ou **Applications → Utilitaires**.
- Linux : chercher **Terminal** dans le menu des applications ; **Ctrl+Alt+T** fonctionne sur beaucoup de distributions.
- Dans VS Code, **Terminal → New Terminal** fonctionne également.

Le terminal affiche une invite avant le curseur. Taper la commande après cette invite et appuyer sur **Entrée**. Ne pas recopier le symbole `$` ou `>` que certains tutoriels utilisent pour représenter l'invite.

## Pourquoi apprendre Python ?

**Data Science** (« science des données ») signifie utiliser des grandes quantités d'informations pour répondre à des questions. Par exemple, supposons une entreprise qui vend des habits et qui veut répondre à la question : quelle est la période où les clients achètent plus de caleçons ?

L'entreprise peut prendre toutes ses factures, les donner à un programme informatique qui utilise la science des données et ce programme va déterminer la période où les caleçons se vendent le plus.

**AI**, ou **artificial intelligence** (« intelligence artificielle »), désigne des programmes qui réalisent des tâches comme reconnaître une image ou proposer une estimation. Ces programmes, on les appelle **modèle**. Les exemples de modèles commencent au [chapitre 41](41-machine-learning.md).

Pour vous qui souhaitez apprendre ces domaines, Python peut servir à :

- lire un fichier Excel ou CSV : un CSV est un tableau simple enregistré en texte ;
- repérer ou traiter les cases vides d'un tableau de données ;
- calculer une moyenne, c'est-à-dire partager un total équitablement entre les valeurs ;
- tracer un graphique pour voir les différences ou l'évolution ;
- apprendre à un modèle à faire une estimation à partir d'exemples, comme apprendre à reconnaître des fruits en observant leur couleur et leur forme ;
- recevoir une demande d'un autre programme et lui répondre par une API, c'est-à-dire une porte d'échange entre deux programmes (voir le chapitre 45).

## Les outils nécessaires

Trois outils suffisent pour démarrer :

1. **Python** fournit l'interpréteur qui exécute les programmes.
2. **Un terminal** permet de lancer Python et de voir les messages affichés.
3. **Un éditeur de code** facilite l'écriture et la lecture des fichiers Python. Nous utiliserons **VS Code**.

Ces outils ont des rôles différents : VS Code sert à écrire le fichier, le terminal sert à lancer une commande, et Python exécute le fichier.

## Installer Python

### Windows

1. Ouvrir la page officielle [python.org/downloads/windows](https://www.python.org/downloads/windows/).
2. Télécharger une version stable de Python 3 pour Windows.
3. Ouvrir le fichier téléchargé.
4. Dans la première fenêtre de l'installateur, cocher **Add python.exe to PATH** si l'option est proposée.
5. Cliquer sur **Install Now**, attendre la fin de l'installation, puis fermer l'installateur.
6. Fermer et rouvrir le terminal pour qu'il détecte la nouvelle installation.
7. Vérifier Python :

```powershell
py --version
```

Le lanceur `py` est fourni par l'installateur officiel Windows. `PATH` est une liste d'emplacements où Windows cherche les programmes quand tu tapes leur nom ; l'option d'installation aide Windows à trouver Python. Si `py` n'est pas reconnu, rouvrir le terminal ; si le problème persiste, vérifier que l'installation s'est terminée.

## Installer VS Code

1. Ouvrir le site officiel [code.visualstudio.com](https://code.visualstudio.com/).
2. Télécharger l'installateur pour Windows, macOS ou Linux.
3. Lancer l'installateur et suivre les étapes recommandées.
4. Ouvrir VS Code.
5. Ouvrir l'onglet **Extensions** dans la barre latérale.
6. Chercher **Python** et installer l'extension publiée par **Microsoft**.

Une **extension** est un petit complément qui ajoute des fonctions à VS Code. L'extension Python colore les mots du code, aide à lancer les fichiers et permet de choisir Python. Elle ne remplace pas l'installation de Python : Python doit être installé séparément.

## Préparer le dossier du programme

1. Dans VS Code, choisir **File → Open Folder** (Windows/Linux) ou **File → Open…** (macOS), puis ouvrir le dossier où ranger le cours.
2. Dans l'explorateur de fichiers VS Code, créer le fichier `hello.py`.
3. Pour ouvrir le terminal intégré, choisir **Terminal → New Terminal**. Le raccourci est **Ctrl+`** sous Windows/Linux et **Ctrl+`** ou **Cmd+J** selon la configuration VS Code sur macOS.
4. Dans ce terminal, vérifier que le dossier affiché est celui où se trouve `hello.py`.
5. Pour choisir l'interpréteur dans VS Code, ouvrir la palette avec **Ctrl+Shift+P** (Windows/Linux) ou **Cmd+Shift+P** (macOS), lancer **Python: Select Interpreter**, puis sélectionner l'installation Python voulue.

Le choix dans VS Code indique quel Python l'éditeur et son bouton d'exécution utiliseront. Un **interpreter** est le programme Python expliqué plus haut. Le choix ne télécharge ni n'installe Python.

## Vérifier Python

Sous Windows :

```bash
py --version
```

La sortie doit indiquer une **version** Python, par exemple `Python 3.12.2`. Une version est un numéro qui distingue une édition du logiciel d'une autre ; le numéro exact peut différer.

## Exécuter son premier programme

Créer un fichier `hello.py` et coller le contenu suivant dedans :

```python
print("Bonjour")
name = "Amina"
print("Bienvenue,", name)
```

Puis exécuter dans le terminal, selon le système :

```powershell
py hello.py
```

La première commande convient à Windows ; la seconde à macOS et Linux. Sur certaines installations, `python hello.py` fonctionne également.

Le programme exécute ses lignes dans l'ordre :

1. `print("Bonjour")` affiche le texte `Bonjour`.
2. `name = "Amina"` associe le texte `"Amina"` au nom `name`.
3. `print("Bienvenue,", name)` affiche le texte puis la valeur de `name`.

Sortie attendue :

```text
Bonjour
Bienvenue, Amina
```

La commande `python` lance l'interpréteur, et `hello.py` lui indique quel fichier exécuter.

## Choisir Python dans VS Code

Si l'extension Python est installée, ouvrir la palette de commandes (**Ctrl+Shift+P** sous Windows/Linux ou **Cmd+Shift+P** sous macOS), lancer **Python: Select Interpreter**, puis choisir la version installée.

Si plusieurs versions existent, cette sélection indique à VS Code laquelle utiliser pour ses fonctions Python. Elle peut différer de la commande d'un terminal déjà ouvert ; ouvrir un nouveau terminal si nécessaire.

## En cas de problème

- **`py` n'est pas reconnu sous Windows** : rouvrir le terminal ; si le problème persiste, vérifier l'installation de Python depuis l'installateur officiel.
- **VS Code ne trouve pas Python** : lancer **Python: Select Interpreter** et choisir l'interpréteur installé.
- **`hello.py` est introuvable** : vérifier que le terminal se trouve dans le dossier contenant le fichier. Ouvrir ce dossier dans VS Code peut simplifier cela.
- **Le programme semble bloqué** : il peut attendre une saisie. Pour interrompre un programme en cours, appuyer sur **Ctrl+C** dans le terminal.

## Erreurs (errors) : quand Python ne peut pas continuer

Une **error** (« erreur ») est un problème rencontré par Python. Le message indique souvent le type du problème et l'endroit où il a été repéré. C'est comme un voyant qui indique qu'une étape de la recette ne peut pas être effectuée.

Python indique le type d'erreur, sa ligne et souvent sa cause. Commencer par lire la dernière ligne, puis vérifier l'indentation et le nom utilisé. Une explication plus complète se trouve dans le chapitre 18 sur les exceptions.

```python
print(age)  # NameError si age n'a pas été créé
```

## Lire une trace d'erreur

Une **traceback** (« trace d'erreur ») est un chemin de messages montrant où Python était quand le problème s'est produit. Imagine une carte qui retrace les étapes jusqu'au problème. Les fonctions et appels de fonctions seront expliqués au chapitre 14.

Prenons :

```python
quantity = "deux"
print(quantity * 3)
```

Ce code ne calcule pas une opération numérique : Python répète la chaîne `"deux"` et affiche `deuxdeuxdeux`. Pour effectuer une conversion :

```python
quantity = int("2")
print(quantity * 3)
```

La dernière ligne de la trace donne généralement le type d'erreur. Ces noms anglais sont les étiquettes que Python affiche. Pour l'instant, il suffit de lire l'étiquette puis le message. Le [chapitre 18 sur les exceptions](18-exceptions.md) explique plus tard comment réagir à ces erreurs.

- `SyntaxError` : le code ne respecte pas les règles d'écriture (voir [Syntaxe](03-syntaxe-commentaires.md)) ;
- `NameError` : Python cherche une variable qui n'a pas été créée (voir [Variables](01-variables-types.md)) ;
- `TypeError` : l'action demandée ne convient pas à la sorte de valeur reçue (voir [Types intégrés](02-types-valeurs.md)) ;
- `ValueError` : le genre de valeur convient, mais son contenu n'est pas utilisable, par exemple lire `"beaucoup"` comme un nombre ;
- `FileNotFoundError` : le fichier demandé n'existe pas à l'adresse indiquée (voir [Fichiers et chemins](19-fichiers-erreurs.md)).

## Exercices

1. Vérifier la version de Python dans le terminal.
2. Installer l'extension Python de Microsoft dans VS Code.
3. Créer puis exécuter `hello.py`.
4. Créer `profile.py` affichant votre prénom, votre ville et votre activité.
5. Ajouter une variable `project_name` et afficher une phrase complète.
6. Créer volontairement une erreur `NameError`, lire sa trace, puis corriger le nom.

**Résultat attendu :** le terminal affiche une version Python, `hello.py` affiche `Bonjour` puis `Bienvenue, Amina`, et `profile.py` affiche trois informations sur trois lignes sans erreur après correction.
