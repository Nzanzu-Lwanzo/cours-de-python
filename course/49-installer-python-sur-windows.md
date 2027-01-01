# Installer Python sous Windows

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

Le lanceur `py` est fourni par l'installateur officiel Windows. `PATH` est une liste d'emplacements où Windows cherche les programmes quand tu tapes leur nom ; l'option d'installation aide Windows à trouver Python.

Si `py` n'est pas reconnu, fermez le terminal puis rouvrez-le. Essayez `python`. Si le problème persiste, vérifier que l'installation s'est terminée.

## Vérifier Python

Sous Windows :

```bash
py --version
```

La sortie doit indiquer une **version** Python, par exemple `Python 3.12.2`. Une version est un numéro qui distingue une édition du logiciel d'une autre ; le numéro exact peut différer.
