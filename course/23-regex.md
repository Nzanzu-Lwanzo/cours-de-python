# Expressions régulières

## Regular expression : un patron pour trouver du texte

Une **regular expression**, ou **regex**, est un patron de caractères. C'est comme un pochoir : on le pose sur un texte pour trouver ceux qui ont la bonne forme, par exemple un identifiant qui commence par `ID-` et finit par des chiffres.

## Regular expressions

**Regular expression**, ou **regex**, signifie « expression régulière ». C'est un motif décrivant quelle forme doit avoir un texte.

Une regex doit être lue caractère par caractère. Par exemple, `\d+` signifie « un ou plusieurs chiffres ». `\d` représente un chiffre unique ; `+` demande une répétition d'au moins une fois.

## Principe

Une expression régulière décrit un motif dans du texte.

```python
import re

text = "Email : awa@example.com"
result = re.search(r"[\w.-]+@[\w.-]+\.\w+", text)
print(result.group())
```

Préfixer le motif avec `r` crée une raw string.

## Motifs courants

- `\d` : chiffre ;
- `\w` : lettre, chiffre ou underscore ;
- `\s` : espace ;
- `.` : presque tout caractère ;
- `+` : une répétition ou plus ;
- `*` : zéro répétition ou plus ;
- `?` : zéro ou une répétition ;
- `[]` : ensemble autorisé ;
- `^` : début ;
- `$` : fin.

## Recherche

```python
phone = "Le numéro est 771234567"
match = re.search(r"\d+", phone)
print(match.group())
```

## Remplacement

```python
text = "Prix : 12,50 €"
cleaned = re.sub(r"[^\d,]", "", text)
print(cleaned)
```

## Séparation

```python
text = "Awa, Moussa; Jean"
names = re.split(r"[;,]\s*", text)
print(names)
```

## Exemple Data Science

```python
codes = ["SN-123", "CI-456", "SNX-789"]
sn_codes = [code for code in codes if re.fullmatch(r"SN-\d+", code)]
print(sn_codes)
```

## Limites

Une regex peut devenir difficile à lire. Pour une adresse e-mail complexe ou une donnée métier sensible, utiliser une bibliothèque dédiée ou une validation Pydantic.

## Exercices

1. Trouver tous les nombres d'une phrase.
2. Remplacer une adresse e-mail par `[email]`.
3. Valider un code commençant par `ID-` puis quatre chiffres.

**Résultat attendu :** les nombres sont extraits, l'adresse est masquée, `ID-2026` est accepté et `ID-26` est rejeté.
