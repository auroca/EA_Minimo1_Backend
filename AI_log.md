# AI_LOG.md

## Eina i model IA usats

- Eina: ChatGPT
- Model: GPT-5.4 Thinking

---

## Consulta 1

### Pregunta

Com enfocar la nova entitat de planificació dins del backend seguint el patró del projecte (per veure si jo la havia enfocat be).

### Prompt

Com plantejaries l'exercici al backend i quins fitxers creus que s'haurien de tocar o afegir?

### Incoherències

La primera proposta inicial no encaixava del tot amb l'estructura que demana, perquè partia d'una relació amb una entitat que després es va veure que no era la que es volia.

### Solució

Es va revisar manualment l'estructura del backend i es va decidir relacionar `Planning` amb `Route`, adaptant el model i la resta de capes a aquest criteri.

---

## Consulta 2

### Pregunta

Com havia de ser el model de dades de `Planning`.

### Prompt

Per al model de Planning, quins camps recomanes posar per guardar un vector de fites amb descripció i estat?

### Incoherències

La resposta inicial era massa genèrica i no acabava d'ajustar-se a la forma com ja estaven definits els models del projecte.

### Solució

Es va adaptar manualment el model perquè seguís el mateix estil que la resta de models del backend, amb `routeId` i un array `milestones` amb `description` i `status`.

—

## Consulta 3

### Pregunta

Com organitzar les rutes de `Planning`.

### Prompt

Seguint el patró del projecte, com dividiries routes per a la nova entitat Planning?

### Incoherències

-

### Solució

- ***

## Consulta 4

### Pregunta

Com afegiries la relació amb planning al model de rutes.

### Prompt

Necessito afegir dins el model de rutes la relació amb planning

### Incoherències

-

### Solució

- ***

## Consulta 5

### Pregunta

Afegir el fitxer de services de planning

### Prompt

Necessito afegir dins de services el fitxer Planning.ts que contingui la lògica CRUD

### Incoherències

-

### Solució

-
