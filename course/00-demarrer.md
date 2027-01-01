# 1. Écrire son premier programme Python

Avant de débuter ce cours, il est important de se poser la question : **pourquoi apprendre Python ?**

Pour vous qui souhaitez apprendre la **Data Science**, le **Machine Learning** et l'**Intelligence Artificielle**, Python est le langage que l'on utilise dans ces domaines.

La **Data Science** (« science des données ») est un domaine de l'informatique qui consiste à manipuler de très grandes quantités de données pour obtenir des résultats synthétisés et exploitables. Ces résultats peuvent être utilisés pour aider une entreprise à prendre des décisions. C'est même la **Data Science** qui permet à ChatGPT de vous générer du contenu ou de vous recommander des albums quand vous lui demandez.

La **Data Science** est l'un des domaines informatiques sur lequels se fonde l'Intelligence Artificielle.

Connaître et maîtriser Python est donc une condition pour quiconque désire se spécialiser en Intelligence Artificielle.

## Outils nécessaires pour suivre ce cours

Pour bien suivre ce cours, utilisez un ordinateur qui fonctionne sur le système d'exploitation **Windows**. Python fonctionne sur les autres systèmes d'exploitation (Linux ou MacOs) aussi, mais ceux-ci demandent quelques configurations en plus.

Trois outils suffisent pour démarrer :

<!-- TODO : Link the 49 tutorial here -->
1. **Python** : installez Python sur votre ordinateur. Vous pouvez lire le tutoriel 49 ou regarder une vidéo sur Youtube pour apprendre à le faire.
2. **Un terminal** : c'est une interface qui vous permet de communiquer avec votre système et lui donner des instructions comme : lancer Python, exécuter un programme, créer un dossier, etc.

    Chaque ordinateur a un terminal intégré, pas besoin de l'installer. Sur Windows, cherchez **Powershell** ou **CMD**.
<!-- TODO : Link the 50 tutorial here -->
1. **Un éditeur de code** : c'est un logiciel (une application) qui vous facilite l'écriture et la lecture de votre code. Nous utiliserons **VS Code** parce qu'il est utilisé par tous les grands programmeurs du monde. Il faut vous habituer à l'utiliser dès le début. Pour apprendre à installer VS Code, lisez le tutoriel 50.

Ces outils ont des rôles différents : **VS Code** sert à écrire le programme (ensemble logique et structuré de votre code informatique), le **terminal** sert à lancer des commandes et **Python** exécute le programme.

## Exécuter son premier programme

Maintenant que vous avez Python et VS Code installés, vous allez créer un premier programme pour tester que tout fonctionne correctement.

Vous allez créer un fichier `hello.py` et coller le contenu suivant dedans :

```python
print("Bonjour")
name = "Amina"
print("Bienvenue,", name)
```

Puis exécuter dans le terminal, selon le système :

```powershell
py hello.py
```

La commande `py` lance l'interpréteur et `hello.py` lui indique quel fichier exécuter. Vous pouvez aussi utiliser la commande `python`.

Un programme Python s'exécute toujours ligne par ligne, dans l'ordre :

1. `print("Bonjour")` affiche le texte `Bonjour`.
2. `name = "Amina"` associe le texte `"Amina"` au nom `name`.
3. `print("Bienvenue,", name)` affiche le texte puis la valeur de `name`.

Ce qui doit s'afficher :

```text
Bonjour
Bienvenue, Amina
```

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

Une **traceback** (« trace d'erreur ») est un message montrant où Python était quand le problème s'est produit. Imaginez une carte qui retrace les étapes jusqu'au problème.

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
