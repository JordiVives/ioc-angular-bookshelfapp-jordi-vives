# BookShelfApp

## Autor
Jordi Vives

## Descripció
Aplicació desenvolupada amb Angular per gestionar una biblioteca virtual. Permet consultar llibres, filtrar-los per títol i categoria, visualitzar-ne els detalls i afegir nous llibres.

En aquesta EAC4 s'ha incorporat la navegació entre pàgines, rutes amb paràmetres, autenticació simulada, lazy loading i millores de rendiment amb Angular CDK, OnPush i @defer.

## Versions utilitzades
- Node.js: 24.21.0
- npm: 11.19.0
- Angular CLI: 22.1.8
- Angular: 22.1.8
- Git: 2.47.0

## Instal·lació i execució

Instal·lar les dependències:

`npm install`

Iniciar l'API REST:

`npm run api`

L'API estarà disponible a http://localhost:3000/books.

En un altre terminal, iniciar Angular:

`ng serve`

Obrir http://localhost:4200.

## Components principals
- App: component principal que gestiona la navegació i el breadcrumb.
- BooksPage: gestiona el catàleg, les cerques i el formulari.
- BookInfoPage: mostra els detalls del llibre seleccionat.
- Library: mostra els llibres llegits de la biblioteca personal.
- Statistics: mostra les estadístiques de lectura.
- Login: permet iniciar sessió amb credencials simulades.
- BookList: mostra els llibres i els resultats dels filtres.
- BookCard: mostra la informació resumida de cada llibre.
- BookBadge: identifica la categoria del llibre.
- BookFilterBar: permet cercar llibres per títol i categoria.
- BookForm: formulari reactiu per afegir llibres.

Els components es comuniquen amb @Input, @Output i esdeveniments.

## API REST i serveis
S'utilitza JSON Server com a API REST local, amb les dades emmagatzemades a db.json.

El servei BookService utilitza HttpClient per fer peticions:
- GET /books: consultar i filtrar llibres.
- GET /books/:id: consultar un llibre concret.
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

## Navegació i rutes
S'ha implementat la navegació amb Angular Router, utilitzant RouterLink, RouterLinkActive i RouterOutlet.

Mapa de rutes:
- /books: catàleg de llibres.
- /books/:id: detall d'un llibre.
- /library: biblioteca personal protegida.
- /statistics: estadístiques amb lazy loading.
- /login: inici de sessió.
- /: redirecció al catàleg.
- **: ruta comodí que redirigeix al catàleg.

El component App mostra un breadcrumb amb el nom de la pàgina actual.

## Paràmetres de navegació
S'utilitza ActivatedRoute per recuperar l'identificador del llibre seleccionat.

Les pestanyes del detall es controlen amb el queryParam tab, amb els valors description i info.

Els filtres del catàleg es conserven a la URL mitjançant els queryParams title i category.

La navegació programàtica es fa utilitzant Router.

## Autenticació simulada
S'ha creat un servei Auth que utilitza un signal per guardar l'estat d'autenticació.

Credencials de prova:
- Usuari: admin
- Contrasenya: 1234

La ruta /library està protegida amb un guard funcional CanActivateFn.

Si l'usuari no està autenticat, es redirigeix a /login i es conserva la ruta original amb returnUrl. Després d'iniciar sessió correctament, es retorna a la ruta sol·licitada.

## Arquitectura i estructura de carpetes
El projecte separa les pàgines, els components, els serveis i els models.

Estructura principal:
- src/app/pages: pàgines de l'aplicació.
- src/app/components: components reutilitzables.
- src/app/services: serveis de dades i autenticació.
- src/app/models: models de dades.
- src/app/adapters: adaptació de dades de l'API.
- src/app/guards: protecció de rutes.
- src/app/config: configuració de l'API.

Les rutes principals es defineixen a app.routes.ts.

## Lazy loading i preloading
La secció d'estadístiques es carrega amb lazy loading mitjançant loadChildren i el fitxer statistics.routes.ts.

A app.config.ts s'ha configurat withPreloading(PreloadAllModules) per precarregar les seccions lazy.

## Optimització del rendiment
Els components BookList i BookCard utilitzen ChangeDetectionStrategy.OnPush.

La llista de llibres està virtualitzada amb Angular CDK i cdk-virtual-scroll-viewport.

També s'utilitza @defer per carregar el formulari BookForm quan es necessita, evitant incloure'l a la càrrega inicial.

## Resultat del build
La compilació s'ha completat correctament amb ng build.

Mida inicial:
- Raw size: 396,37 kB.
- Estimated transfer size: 102,09 kB.

Chunks lazy generats:
- book-form-component: 5,61 kB.
- statistics-component: 884 bytes.
- statistics-routes: 118 bytes.

## Proves
Per comprovar la compilació del projecte:

`ng build`

Per executar les proves unitàries:

`ng test --watch=false`

Cal comprovar que les proves finalitzen correctament abans del lliurament.

## Estat del projecte
- EAC1: configuració inicial i model de llibres.
- EAC2: components, filtres, comunicació i accessibilitat.
- EAC3: API REST, serveis HTTP, RxJS, formularis reactius, validació asíncrona i persistència local.
- EAC4: navegació, rutes parametritzades, autenticació simulada, lazy loading, preloading i optimització del rendiment.

## Branca de treball
ra4-navegacio

## Repositori
https://github.com/JordiVives/ioc-angular-bookshelfapp-jordi-vives