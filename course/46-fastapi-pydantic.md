# FastAPI 2 : Pydantic, réponses et validation détaillée

## Validation and schema : vérifier la forme d'un formulaire

La **validation** vérifie que les informations reçues sont acceptables : par exemple, qu'un âge est un nombre positif. Un **schema** (« schéma ») est le plan d'un formulaire, avec ses champs et les genres de réponses autorisés.

## Modèle Pydantic

```python
from pydantic import BaseModel, Field

class PredictionInput(BaseModel):
    size: float = Field(gt=0)
    rooms: int = Field(ge=1, le=20)
    region: str = Field(min_length=2)
```

Les contraintes :

- `gt=0` : strictement supérieur à zéro ;
- `ge=1` : supérieur ou égal à 1 ;
- `le=20` : inférieur ou égal à 20 ;
- `min_length=2` : au moins deux caractères.

## Types optionnels

```python
from typing import Optional

class Customer(BaseModel):
    name: str
    email: Optional[str] = None
```

Python moderne peut aussi utiliser `str | None`.

```python
class Customer(BaseModel):
    name: str
    email: str | None = None
```

Ce type signifie que l'information peut être absente. `None` ne signifie pas une chaîne vide.

## Liste imbriquée

```python
class BatchPredictionInput(BaseModel):
    houses: list[PredictionInput]
```

Pydantic vérifie chaque élément de la liste.

## Modèle de sortie

```python
class PredictionOutput(BaseModel):
    predicted_price: float
    model_name: str
```

Dans l'endpoint :

```python
@app.post("/predict", response_model=PredictionOutput)
def predict(house: PredictionInput):
    return {
        "predicted_price": house.size * 2,
        "model_name": "house_model_v1"
    }
```

`response_model` filtre ou valide la réponse. Les champs non déclarés ne sont pas retournés.

## Status code

```python
from fastapi import status

@app.post("/items", status_code=status.HTTP_201_CREATED)
def create_item():
    return {"status": "created"}
```

## Validateur personnalisé

```python
from pydantic import field_validator

class Customer(BaseModel):
    name: str

    @field_validator("name")
    @classmethod
    def name_must_not_be_blank(cls, value):
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Le nom ne peut pas être vide")
        return cleaned
```

Pydantic attend une exception pour invalider le champ.

## Validateur de plusieurs champs

```python
from pydantic import model_validator

class PredictionInput(BaseModel):
    size: float
    rooms: int

    @model_validator(mode="after")
    def check_consistency(self):
        if self.rooms > 10 and self.size < 100:
            raise ValueError(
                "Une maison de plus de 10 pièces doit dépasser 100 m²"
            )
        return self
```

## En-têtes

```python
from fastapi import Header

@app.get("/request")
def read_request(
    user_agent: str | None = Header(default=None)
):
    return {"user_agent": user_agent}
```

## Cookies

```python
from fastapi import Cookie

@app.get("/session")
def read_session(
    session_id: str | None = Cookie(default=None)
):
    return {"session_id": session_id}
```

## Upload de fichier

```python
from fastapi import UploadFile, File

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    content = await file.read()
    return {
        "filename": file.filename,
        "size": len(content)
    }
```

Les fonctions `async` peuvent attendre des opérations asynchrones sans bloquer tout le serveur.

Ne pas lire un fichier immense entièrement en mémoire sans limites.

## Async vs def

Utiliser `def` pour des opérations rapides ou bloquantes prises en charge par FastAPI.

Utiliser `async def` pour une opération réellement asynchrone :

- client HTTP asynchrone ;
- base de données asynchrone ;
- lecture réseau.

Ne pas utiliser `async def` avec une opération CPU bloquante comme un gros calcul NumPy.

## Exercices

1. Ajouter trois contraintes Pydantic.
2. Ajouter un modèle de sortie.
3. Ajouter un validateur empêchant un nom vide.
4. Ajouter une validation cohérente entre taille et pièces.
5. Ajouter un endpoint acceptant un fichier CSV.

**Résultat attendu :** des données hors limites retournent 422, la réponse utilise seulement les champs autorisés, un nom vide est nettoyé ou rejeté, une maison incohérente est rejetée, et un fichier retourné indique son nom et sa taille.
