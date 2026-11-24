# Models de dades – BookShelfApp

## 1. Descripció

L'aplicació utilitza dos models de dades: `BookApi`, que representa les dades rebudes de l'API REST, i `Book`, que és el model intern de l'aplicació.

Per convertir les dades entre els dos models, he creat la funció `adaptBook()`.

## 2. Taula de mapatge API → model intern

| Propietat API | Tipus API | Propietat interna | Tipus intern | Transformació |
|---|---|---|---|---|
| id | string | id | number | `Number()` |
| title | string | title | string | `.trim()` |
| description | string | description | string | Sense transformació |
| author | string | author | string | Sense transformació |
| category | string | category | string | Sense transformació |
| publishedDate | string | publishedDate | Date | `new Date()` |
| numberOfPages | number | numberOfPages | number | Assignació directa |
| isRead | boolean | isRead | boolean | Assignació directa |

## 3. Normalitzacions aplicades

He aplicat tres normalitzacions:

1. **Identificador:** conversió de `string` a `number` mitjançant `Number()`.
2. **Data de publicació:** conversió de `string` a `Date` mitjançant `new Date()`.
3. **Títol:** eliminació dels espais en blanc inicials i finals mitjançant `.trim()`.

## 4. Fitxers utilitzats

- Model API: `src/app/models/book-api.ts`
- Model intern: `src/app/models/book.ts`
- Adaptador: `src/app/adapters/book.adapter.ts`

## 5. Utilització de l'adaptador

El servei `BookService` obté els llibres de l'API mitjançant `HttpClient`.

Després utilitza l'operador `map()` de RxJS i el mètode `.map()` dels arrays per aplicar `adaptBook()` a cada llibre.

D'aquesta manera, els components reben les dades adaptades al model intern `Book`.