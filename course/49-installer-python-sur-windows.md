# Installer Python sous Windows

Dans ce guide, tu vas installer Python, puis vérifier que Windows peut le
lancer depuis un terminal. Python est le programme qui exécute les
instructions écrites dans un fichier `.py`.

## Objectifs

À la fin, tu sauras télécharger Python depuis le site officiel, terminer son
installation et afficher le numéro de version installé.

## Installer Python

1. Ouvre la page officielle des [téléchargements Python pour
   Windows](https://www.python.org/downloads/windows/).
2. Choisis une version stable de Python 3 et télécharge l'installateur
   Windows adapté à ton ordinateur. Si tu ne sais pas quelle architecture
   choisir, l'installateur recommandé sur la page convient à la plupart des
   ordinateurs Windows récents.
3. Ouvre le fichier téléchargé. Si Windows demande une autorisation, vérifie
   que le fichier vient bien de Python Software Foundation avant de
   continuer.
4. Dans la première fenêtre, coche **Add python.exe to PATH** si cette
   option est proposée. `PATH` est une liste d'emplacements où Windows
   cherche les programmes lorsque tu tapes une commande. Cette option aide
   Windows à retrouver Python.
5. Clique sur **Install Now** et attends le message de fin d'installation.
6. Ferme l'installateur, puis ferme et rouvre PowerShell ou l'Invite de
   commandes. Un terminal déjà ouvert peut ne pas connaître les changements
   apportés pendant l'installation.

## Vérifier l'installation

Ouvre PowerShell depuis le menu Démarrer. À l'invite de commande, saisis :

```powershell
py --version
```

La sortie ressemble à ceci :

```text
Python 3.12.2
```

Le numéro affiché dépend de la version installée. Il n'a pas besoin d'être
exactement `3.12.2`. Le lanceur `py` trouve Python et peut lui transmettre
un fichier à exécuter. La commande `python --version` peut également
fonctionner, selon les options choisies pendant l'installation.

## Si la vérification échoue

- **`py` n'est pas reconnu** : ferme et rouvre le terminal. Si le message
  persiste, relance l'installateur officiel et vérifie que l'installation
  s'est terminée. Tu peux aussi essayer `python --version`.
- **Le terminal ouvre le Microsoft Store** : Windows a peut-être associé la
  commande `python` à un raccourci du Store. Essaie `py --version`, qui est
  le lanceur installé avec Python sous Windows.
- **Plusieurs versions sont installées** : `py --list` peut afficher les
  versions trouvées. Pour le moment, utilise celle que VS Code sélectionne
  dans le [guide suivant](50-installer-vs-code-sur-windows.md).

Ne télécharge pas Python depuis un site tiers qui n'est pas nécessaire : le
téléchargement officiel réduit le risque d'installer un fichier modifié.

## Exercices

### Niveau 1 — Comprendre

Avec tes mots, explique ce que fait `py` dans la commande `py --version`.

### Niveau 2 — Appliquer

Dans PowerShell, exécute `py --version` et note la version affichée.

### Niveau 3 — Résoudre

Si la commande échoue, identifie le message affiché, ferme puis rouvre le
terminal et réessaie. Si l'erreur reste présente, reprends les étapes
d'installation et note à quelle étape tu bloques.

**Résultat attendu :** une commande affiche `Python` suivi du numéro de la
version installée.

## Étape suivante

Une fois Python installé, passe au guide [Installer et préparer VS Code sous
Windows](50-installer-vs-code-sur-windows.md), puis reviens à la page
[Commencer avec Python](00-demarrer.md) pour lancer ton premier programme.
