---
publish: true
title: Programmeertips
description: Enkele tips voor het schrijven van efficiënte, leesbare en onderhoudbare code.
date: 2026-12-11
created: 2026-12-11
modified: 2026-12-11T12:47:28.000Z
tags:
  - blog
  - tech
  - CS
---

Vandaag wil ik kort enkele tips bespreken die mij helpen bij het schrijven van efficiënte code die later nog onderhouden kan worden.

Eerst en vooral is het superbelangrijk om de **fundamenten van je programmeertaal** te kennen: syntax, keywords en de procedures die je regelmatig gebruikt, zijn altijd nodig en je kan geen programma schrijven als je telkens moeite hebt met de syntax. Het klinkt echt banaal, maar het bestuderen van de basis is essentieel voor succes.

Verder is het enorm handig om **comments** achter te laten: niemand wil 200 regels code lezen zonder enig idee waarover het gaat. Bovendien zijn comments ook erg nuttig als je de code later wil aanpassen. Ook tijdens het leren van nieuwe syntax of procedures is het handig om met comments in je eigen woorden uit te leggen wat een bepaald stuk code doet en hoe het dat doet.

Nog iets dat belangrijk is voor leesbare code, zijn **goedgekozen variabelenamen**: maak het niet onduidelijk voor jezelf en anderen, en volg de naamconventies van de taal. In Scheme is `x?` een predicaat en `x!` een mutator; in een andere taal is dat iets helemaal anders.

Programmeerproblemen los je **stap voor stap** op. In plaats van te proberen alles in één keer op te lossen, is het handig om ten eerste een plan te maken met pseudocode en ten tweede je probleem onder te verdelen in deelproblemen.

Tijdens het onderverdelen van je problemen leer je iets heel interessants bij, namelijk dat **code herbruikbaar** is. Je kan kleine procedures maken en die hergebruiken, en soms kan je ook gewoon een hogere-ordeprocedure maken die meerdere problemen in één keer oplost. Hierbij is het wel belangrijker dat je leesbare code schrijft dan code die theoretisch wat sneller of korter is. Als niemand die kan lezen of (her)gebruiken, dan heeft het geen zin.

**Andere goede gewoontes zijn:**

- de globale omgeving niet vervuilen
- code modulair maken
- algemene oplossingen vinden voor een probleem
- niets hardcoden voor bepaalde situaties als het niet nodig is
