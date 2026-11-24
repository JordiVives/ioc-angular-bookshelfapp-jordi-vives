# API REST

## Configuració

S'utilitza JSON Server per simular una API REST local. Les dades es troben al fitxer db.json.

Per iniciar el servidor:

npm run api

URL base: http://localhost:3000

## Endpoints

- GET /books: obtenir tots els llibres.
- GET /books?category=Fantasia: filtrar per categoria.
- GET /books?title:contains=Harry: cercar per títol.
- POST /books: afegir un llibre.

## Servei HTTP

El servei BookService centralitza les peticions HTTP mitjançant HttpClient.

S'utilitza HttpParams per construir els paràmetres de cerca i map per adaptar les dades rebudes al model intern.

## Gestió de cerques i errors

S'utilitzen els operadors switchMap, debounceTime, distinctUntilChanged i catchError per gestionar les cerques i els possibles errors.

L'aplicació mostra missatges de càrrega i error, amb un botó per tornar a carregar els llibres.