# Proves de l'aplicació

## Proves funcionals

- Consulta de llibres mitjançant l'API REST.
- Filtratge per títol i categoria.
- Creació de nous llibres.
- Validació dels camps obligatoris.
- Validació asíncrona de títols duplicats.
- Persistència de l'historial de cerques.
- Gestió d'errors de connexió amb l'API.

## Proves unitàries

S'han adaptat les proves unitàries generades per Angular als components actuals de l'aplicació.

Per executar les proves:

npm test

Resultat: 8 proves superades en 7 fitxers de proves.

## Compilació

Per comprovar la compilació del projecte:

npm run build