# BookShelfApp

## Autor
Jordi Vives

## Descripció
Aplicació desenvolupada amb Angular per gestionar una biblioteca virtual. Permet consultar llibres, filtrar-los per títol i categoria, visualitzar-ne els detalls i afegir nous llibres.

En aquesta EAC3 s'ha incorporat una API REST local amb JSON Server, serveis HTTP, formularis reactius i operadors RxJS.

## Versions utilitzades
- Node.js: 24.21.0
- npm: 11.19.0
- Angular CLI: 22.1.8
- Angular: 22.1.8
- Git: 2.47.0

## Instal·lació i execució

Instal·lar les dependències:

npm install

Iniciar l'API REST:

npm run api

L'API estarà disponible a `http://localhost:3000/books`.

En un altre terminal, iniciar Angular:

ng serve

Obrir http://localhost:4200.

## Components principals
- **App:** component principal, gestiona els llibres, les cerques i els estats de càrrega i error.
- **BookList:** mostra els llibres i els resultats dels filtres.
- **BookCard:** mostra la informació resumida de cada llibre.
- **BookBadge:** identifica la categoria del llibre.
- **BookFilterBar:** permet cercar llibres per títol i categoria.
- **BookForm:** formulari reactiu per afegir llibres.

Els components es comuniquen amb @Input, @Output i esdeveniments.

## API REST i serveis
S'utilitza JSON Server com a API REST local, amb les dades emmagatzemades a db.json.

El servei BookService utilitza HttpClient per fer peticions:
- GET /books: consultar i filtrar llibres.
- POST /books: afegir un llibre nou.

S'han separat el model de l'API (BookApi) i el model intern (Book) mitjançant la funció adaptBook().

## RxJS i gestió d'errors
S'han utilitzat els operadors següents:
- map: transformar les dades de l'API.
- switchMap: gestionar les cerques HTTP.
- debounceTime: retardar el processament de les cerques.
- distinctUntilChanged: evitar cerques consecutives iguals.
- catchError: gestionar errors HTTP.

L'aplicació mostra missatges de càrrega i error, i incorpora una opció per tornar a carregar els llibres.

## Formularis i validacions
El formulari per afegir llibres utilitza Reactive Forms.

Inclou validacions síncrones per comprovar els camps obligatoris, la longitud mínima del títol i el nombre de pàgines.

També s'ha implementat un validador asíncron que consulta l'API per comprovar si ja existeix un llibre amb el mateix títol.

## Historial de cerques
Les últimes cinc cerques es guarden a localStorage, evitant duplicats.

S'utilitzen try/catch per gestionar possibles errors de lectura i escriptura. L'historial es conserva quan es refresca la pàgina.

## Proves

Per comprovar la compilació del projecte:

npm run build

Per executar les proves unitàries:

npm test

Cal comprovar el resultat de les proves abans de donar-les per superades.

## Estat del projecte
- EAC1: configuració inicial i model de llibres.
- EAC2: components, filtres, comunicació i accessibilitat.
- EAC3: API REST, serveis HTTP, RxJS, formularis reactius, validació asíncrona i persistència local.

## Branca de treball
ra3-serveis

## Repositori
https://github.com/JordiVives/ioc-angular-bookshelfapp-jordi-vives
