# FastAPI 1 : comprendre une API HTTP

## API : un menu de demandes pour deux programmes

Une **API** (« interface de programmation ») est une façon convenue pour deux programmes de se parler. Imagine le menu d'un restaurant : le client choisit une demande connue, le serveur la transmet à la cuisine et rapporte la réponse.

## HTTP : les règles du message

**HTTP** est le nom des règles souvent utilisées pour envoyer ces demandes sur le Web. Une demande dit ce que l'on veut ; la réponse indique si cela a réussi et peut contenir des données. Dans cette leçon, imagine HTTP comme les règles d'un jeu de société : les deux côtés doivent utiliser les mêmes règles pour se comprendre.

Un **URL** est l'adresse d'une ressource sur le Web, comme l'adresse d'une maison. Une **request** (« requête ») est la demande envoyée à cette adresse ; une **response** (« réponse ») est ce que le serveur renvoie.

La requête peut contenir une méthode, des en-têtes et un corps. Imagine une enveloppe : les en-têtes sont les informations écrites à l'extérieur, et le corps est la lettre à l'intérieur. **JSON** est une façon d'écrire des données en texte avec des noms et des valeurs, par exemple `{"name": "Awa"}`.

## Les morceaux d'une demande Web

Un programme qui attend des demandes s'appelle ici un **server** (« serveur »). Il ressemble au comptoir d'un restaurant : il attend une commande, la traite et rapporte une réponse. Dans les exemples ci-dessous, le serveur FastAPI tourne sur ton ordinateur.

Une demande contient généralement :

- une **method** (« méthode »), qui indique l'action voulue : `GET` demande une information, `POST` envoie une nouvelle information, `PUT` demande un remplacement ou une mise à jour, et `DELETE` demande une suppression ;
- une **URL**, l'adresse de la porte à contacter ;
- des **parameters** (« paramètres »), des informations qui précisent la demande ;
- parfois un **body** (« corps »), le contenu principal envoyé, par exemple les caractéristiques d'une maison ;
- parfois des **headers** (« en-têtes »), des informations supplémentaires sur la demande, comme une étiquette sur l'enveloppe.

Une réponse contient :

- un **status code** (« code de statut »), un nombre qui résume le résultat ;
- des en-têtes ;
- éventuellement un corps JSON.

Exemple :

```text
GET /customers/123

HTTP 200
{"customer_id": 123, "name": "Awa"}
```

Le nombre `200` signifie que la demande a réussi. Le JSON est le contenu de la réponse : un texte structuré avec le nom d'un champ et sa valeur.

## FastAPI

Un **framework** est une boîte à outils qui propose déjà une organisation pour construire un programme. FastAPI est un framework pour créer des API en Python.

FastAPI construit une API Python avec :

- validation automatique : elle vérifie que les informations ont le bon format (la leçon suivante, [Pydantic](46-fastapi-pydantic.md), montre comment définir ces règles) ;
- documentation interactive : une page Web qui liste les portes de l'API et permet de les essayer ;
- annotations de types (petites indications sur les sortes de valeurs, vues au chapitre 16) ;
- gestion des opérations qui attendent une réponse, comme une lecture sur Internet.

Le fonctionnement « asynchrone » permet au serveur d'attendre une réponse lente sans rester inactif. C'est une notion avancée utilisée dans les chapitres FastAPI suivants ; elle n'est pas nécessaire pour le premier endpoint.

## Installer

```bash
python -m pip install fastapi "uvicorn[standard]"
```

## Première application

Créer `main.py` :

```python
from fastapi import FastAPI

app = FastAPI(
    title="Course API",
    description="API d'exemple pour apprendre FastAPI",
    version="1.0.0"
)

@app.get("/")
def read_root():
    return {"message": "Hello"}
```

- `FastAPI()` crée l'application ;
- `@app.get("/")` associe une route au verbe GET ;
- `read_root()` calcule la réponse ;
- le dictionnaire devient une réponse JSON.

## Lancer le serveur

```bash
uvicorn main:app --reload
```

Les informations :

- `main` : module `main.py` ;
- `app` : variable FastAPI ;
- `--reload` : redémarre après une modification.

Ouvrir :

```text
http://127.0.0.1:8000
http://127.0.0.1:8000/docs
http://127.0.0.1:8000/redoc
```

## Route, endpoint et paramètres

Une **route** est un chemin dans l'adresse, comme `/customers`. Un **endpoint** est une porte précise de l'API : il combine ce chemin, une méthode telle que GET et la fonction qui répond.

Un **path parameter** (« paramètre de chemin ») est une partie variable dans l'adresse, comme le numéro d'un client. Un **query parameter** (« paramètre de requête ») est une option écrite après `?` dans l'adresse.

## Paramètre de chemin

```python
@app.get("/customers/{customer_id}")
def get_customer(customer_id: int):
    return {"customer_id": customer_id}
```

`customer_id: int` indique que l'identifiant doit être un entier.

Avec `/customers/123`, la valeur devient `123`.

Avec `/customers/abc`, FastAPI retourne une erreur de validation 422.

## Paramètre de requête

```python
@app.get("/sales")
def get_sales(limit: int = 10):
    return {"limit": limit}
```

L'URL :

```text
/sales?limit=5
```

produit `limit = 5`.

Sans paramètre :

```text
/sales
```

produit `limit = 10`.

## Paramètre obligatoire

```python
@app.get("/search")
def search(query: str):
    return {"query": query}
```

Sans `query`, FastAPI demande le paramètre et retourne 422.

## Query avec validation

```python
from typing import Annotated
from fastapi import Query

@app.get("/rankings")
def rankings(
    limit: Annotated[int, Query(ge=1, le=100)] = 10
):
    return {"limit": limit}
```

`ge=1` exige une valeur supérieure ou égale à 1. `le=100` exige une valeur inférieure ou égale à 100.

## Endpoint POST

```python
from pydantic import BaseModel

class House(BaseModel):
    size: float
    rooms: int

@app.post("/predict")
def predict(house: House):
    prediction = house.size * 2 + house.rooms * 10
    return {"predicted_price": prediction}
```

FastAPI lit automatiquement le corps JSON :

```json
{
  "size": 75,
  "rooms": 3
}
```

## Pydantic

Pydantic transforme et vérifie les données reçues. `House` décrit le contrat d'entrée.

## Codes HTTP

- `200` : succès ;
- `201` : création réussie ;
- `204` : succès sans corps ;
- `400` : requête invalide ;
- `401` : authentification absente ou invalide ;
- `403` : accès interdit ;
- `404` : ressource absente ;
- `422` : données structurées invalides ;
- `500` : erreur interne.

## Erreur personnalisée

```python
from fastapi import HTTPException

@app.get("/customers/{customer_id}")
def get_customer(customer_id: int):
    if customer_id < 1:
        raise HTTPException(
            status_code=404,
            detail="Client introuvable"
        )
    return {"customer_id": customer_id}
```

Ne pas exposer le chemin complet d'un fichier, une clé API ou une pile d'erreur interne.

## Documentation interactive

Dans `/docs`, Swagger UI permet :

- de lire les routes ;
- de lire les schémas ;
- d'envoyer une requête ;
- de voir le code HTTP ;
- de voir le JSON de réponse.

## Exercices

1. Créer une application avec `/` et `/health`.
2. Ajouter une route `/customers/{customer_id}`.
3. Ajouter une route `/sales?limit=...`.
4. Créer une classe Pydantic `House`.
5. Ajouter `POST /predict`.
6. Tester avec `/docs`.

**Résultat attendu :** `/` répond sans authentification, `/health` indique un statut, les paramètres numériques sont validés, une taille correcte produit une prédiction, une saisie incorrecte retourne une erreur de validation visible.
