---
publish: true
title: Les 4 – Types, Racket-bibliotheken & afbeeldingen
created: 2026-11-09T11:01:50.936Z
modified: 2026-12-10T12:13:36.460Z
tags:
  - structuur-van-computerprogrammas
  - hoorcollege
  - scheme
  - racket
  - datatypes
  - libraries
  - afbeeldingen
---


## 1. Herhaling vorige lessen

- **Samengestelde uitdrukkingen**: Dit zijn combinaties van andere uitdrukkingen. In Scheme gebruiken we haakjes `()` om een uitdrukking te vormen.
- **Special Forms**: We hebben tot nu toe 3 *special forms* gezien:
 - `define`
 - `cond`
 - `if`
- **Procedures definiëren en oproepen**:
 - Er zijn 2 soorten `define`. Een procedure definieer je als volgt:
    ```scheme
    (define (naam parameters)
      (body))
    ```
 - **Levenscyclus van een procedure**:
    1. **Schrijven** (coderen)
    2. **Opslaan** (in het geheugen plaatsen)
    3. **Oproepen** (uitvoeren)

---

## 2. Nieuwe leerstof

### Types & Predicaten
- Iedere waarde heeft een bepaald **type**. Je moet weten wat het type is om te weten welke bewerkingen je erop mag uitvoeren.
- Om het type van een waarde te controleren, maken we gebruik van **predicaten**.

### Racket vs. R5RS
- **R5RS**: Is de standaard en makkelijker om mee te beginnen/leren.
- **Racket**: Is moderner en *'batteries included'*. Het biedt standaard veel extra functionaliteit en leuke toepassingen.

### Bibliotheken (Libraries) in Racket
Bibliotheken bevatten vooraf geschreven code die bepaalde zaken sterk vergemakkelijkt.
- Je voegt een bibliotheek toe met behulp van de `require` procedure.
- **Voorbeeld**:
 ```scheme
  (require 2htdp/image)
 ```

> [!important] Lees de Documentatie!
> Het is cruciaal om de documentatie te lezen. Dit helpt je om precies te weten hoe je een bepaalde library en de procedures daarin correct moet gebruiken.

### Werken met Afbeeldingen
Wanneer je de image-library gebruikt, krijg je toegang tot diverse grafische procedures:
- Er bestaan specifieke **procedures voor afbeeldingen**.
- Je kunt afbeeldingen **combineren** tot nieuwe composities.
- Je kunt afbeeldingen opslaan in **variabelen** (met `define`).
- **`empty-scene`**: Een procedure die een 'leegte' of leeg canvas creëert.
- **Afbeeldings-predicaten**: Er zijn ook predicaten speciaal voor afbeeldingen (om te controleren of een variabele inderdaad een afbeelding bevat).
