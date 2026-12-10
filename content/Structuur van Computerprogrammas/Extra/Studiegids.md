---
title: "Studiegids: Structuur van Computerprogramma's"
vak: Structuur van Computerprogramma's
type: gids
tags:
  - structuur-van-computerprogrammas
  - unief
  - studiegids
  - scheme
  - sicp
---

Deze gids is een volledige, stapsgewijze handleiding gebaseerd op de eerste vijf lessen van het vak. Het is ontworpen om je niet alleen de theorie te geven, maar ook om te dienen als referentiewerk tijdens het studeren en programmeren.

---

## Hoofdstuk 1: Introductie en Mindset

Het vak "Structuur van computerprogramma's" (gebaseerd op het befaamde MIT-boek *SICP*) vereist een fundamenteel andere manier van denken. Het is **strikt incrementeel**: je moet concept A snappen om concept B te kunnen volgen.

*   **De taal: Scheme / Racket**
    We gebruiken Scheme omdat het een taal is met extreem weinig syntaxregels. Hierdoor leer je focussen op *hoe* je een probleem structureert (de semantiek en logica) in plaats van te vechten met complexe spellingsregels.
*   **Het Examen:** 100% schriftelijk. Je programmeert op papier. De focus ligt op correct redeneren en het begrijpen van de mechanismen achter de code.
*   **Syntax vs. Semantiek:**
    *   *Syntax:* De grammaticale regels van de taal (bv. waar de haakjes staan).
    *   *Semantiek:* De betekenis en het gedrag van het programma (wat de code daadwerkelijk doet).

---

## Hoofdstuk 2: De Basisbouwstenen van Scheme

### 2.1 Prefix-notatie en S-expressies
In Scheme werk je uitsluitend met **prefix-notatie**. De operator staat altijd vooraan, onmiddellijk na het eerste haakje:
```scheme
(+ 3 4)             ; Telt 3 en 4 op
(+ (* 12 3) 43)     ; Geneste uitdrukking: (12 * 3) + 43
```
Alles in Scheme is opgebouwd uit **S-expressies** (Symbolische expressies). Er zijn er twee:
1.  **Atomaire uitdrukkingen:** Ondeelbare waarden (zoals het getal `5`, een string `"hallo"`, of een variabele `x`). Ze evalueren vaak naar zichzelf.
2.  **Samengestelde uitdrukkingen:** Een lijst van S-expressies omgeven door haakjes `(...)`.

### 2.2 Datatypes en Predicaten
Elke waarde heeft een type. Je controleert het type met een **predicaat** (een procedure die altijd een boolean, `#t` of `#f`, teruggeeft).
*   **Getallen:** `(number? x)`, `(real? x)`, `(integer? x)`
*   **Booleans:** `#t` (true) en `#f` (false). *Let op: in Scheme is alles `true`, tenzij expliciet `#f`.*
*   **Strings & Chars:** `"tekst"` `(string? x)` en `#\f` `(char? x)`
*   **Procedures:** `(procedure? x)`

---

## Hoofdstuk 3: Hoe de Computer Denkt (De Evaluator)

Wanneer je code in de **REPL** (Read-Eval-Print Loop) typt, treedt de **Evaluator 1.0** in werking. Hij volgt strikte regels:

1.  **Atomaire expressies (getallen, strings):** Evalueren naar zichzelf.
2.  **Variabelen:** De evaluator zoekt de variabele op in de **omgeving** (een soort notitieblok in het geheugen) en retourneert de gebonden waarde. Vindt hij niks? Dan krijg je een `undefined` error.
3.  **Samengestelde expressies:**
    *   Evalueer eerst het allereerste element (de operator/procedure).
    *   Evalueer dan alle andere elementen (de operanden/argumenten).
    *   Pas de operator toe op de operanden.

### 3.1 Twee Modellen van Uitvoering
*   **Substitutiemodel (basis):** Je rekent argumenten uit en vervangt ze in de body van de procedure (uitrekenen en invullen).
*   **Omgevingsmodel (juister en belangrijker):** Elke keer als je een procedure aanroept, maakt Scheme een **nieuw tijdelijk blad** (scope) aan in het geheugen. Hierop worden de formele parameters (de namen in de definitie) gebonden aan de actuele parameters (de meegegeven waarden). Zodra de procedure klaar is, verdwijnt dit blad.

---

## Hoofdstuk 4: Variabelen, Omgevingen en Scope

Je slaat data op met de `define` procedure. Dit is een **Special Form** — het volgt *niet* de standaard evaluatieregels (het argument wordt niet eerst geëvalueerd voordat de naam wordt toegekend).
```scheme
(define pi 3.14159)
```

### 4.1 Vrij vs. Gebonden
*   **Gebonden variabele:** Een parameter binnen een procedure. Hij heeft pas een waarde als de procedure wordt opgeroepen.
*   **Vrije variabele:** Een variabele zonder omringende definitie. Hij moet in een hogere (globale) scope te vinden zijn.

### 4.2 Scoping (Statisch/Lexicaal)
Scheme gebruikt **Lexicale Scope**. Dat betekent dat de betekenis van een variabele wordt bepaald door *waar deze in de code geschreven staat* (en niet door de volgorde van uitvoering).
*   **Scope levels:** Lokale procedures vormen "blokjes". Je kijkt altijd van binnen naar buiten.
*   **Shadowing:** Als een globale variabele `x` bestaat, maar je maakt een lokale parameter `x`, zal de lokale `x` de globale verbergen (shadowen) zolang je in die procedure zit.

---

## Hoofdstuk 5: Logica en Special Forms

Naast `define` zijn er nog twee onmisbare Special Forms voor conditionele logica:

### 5.1 De `if`-expressie
Neemt exact 3 parameters: `(if <test> <consequent> <alternatief>)`
```scheme
(define (is-even? n)
  (if (= (modulo n 2) 0)
      #t          ; Consequent (uitgevoerd als test klopt)
      #f))        ; Alternatief (uitgevoerd als test faalt)
```

### 5.2 De `cond`-expressie
Een "if op steroids" voor meerdere gevallen. Hij test alles van boven naar onder en stopt bij de eerste die `#t` is.
```scheme
(define (evalueer-getal n)
  (cond ((> n 0) "Positief")
        ((< n 0) "Negatief")
        (else "Nul")))       ; else vangt alles op en voorkomt 'void'
```

---

## Hoofdstuk 6: Modulair Programmeren (Zelf Procedures Schrijven)

Goeie code is modulair. Je breekt een groot probleem op in kleine, abstracte procedures.
*   **Syntaxis:**
    ```scheme
    (define (naam param1 param2)
      (body-expressie))
    ```
*   **Ariteit:** Het aantal argumenten dat een procedure verwacht. Bv. `(sqrt x)` is unair, `(+ x y z ...)` is variabel.
*   **Procedurele abstractie:** Verstop de complexiteit in kleinere hulpprocedures, en geef ze duidelijke namen. Definieer deze lokaal om je globale scope schoon te houden!

---

## Hoofdstuk 7: Recursie vs. Iteratie (Kernconcept!)

Dit is misschien wel het belangrijkste onderdeel van de cursus. Je werkt met **inductieve definities**: procedures die zichzelf oproepen om een probleem op te lossen. Dit heeft altijd een **basisclausule** (stopconditie) en een **inductieclausule** (recursieve stap) nodig.

Maar let op het verschil in *uitvoering* in het RAM-geheugen:

### 7.1 Recursief Proces
De computer moet onthouden wat hij later nog moet uitrekenen. Hij bouwt een lange keten op van uitgestelde berekeningen (*deferred operations*). Zodra de stopconditie bereikt is, keert hij terug (*backtracking*) om alles uit te rekenen.
*   **Geheugen:** Groeit lineair ($\mathcal{O}(n)$). Bij enorme getallen crasht je RAM (Stack Overflow).

### 7.2 Iteratief Proces (Staartrecursie)
De hele 'toestand' van het programma wordt bewaard in variabelen (bijv. een teller en een lopend totaal). Er zijn géén uitgestelde berekeningen. Zodra de functie zichzelf opnieuw oproept, kan de oude geheugen-omgeving vernietigd worden door de *garbage collector*.
*   **Geheugen:** Blijft constant ($\mathcal{O}(1)$). Véél efficiënter!

---

## Hoofdstuk 8: Profiling & Toepassingen

### 8.1 Profiling
Het experimenteel meten van de efficiëntie (uitvoeringstijd) van je code.
*   **Hoe?** Test met extreem grote getallen. Kleine getallen worden in nanoseconden berekend, waardoor achtergrondprocessen van je pc de meting verstoren.
*   **Waarom?** Om de **tijdscomplexiteit** (bv. een lineaire grafiek $\mathcal{O}(n)$) van je algoritme aan te tonen.

### 8.2 Numerieke Benadering (Wortel van Newton)
In CS is exact berekenen soms onmogelijk of inefficiënt. We gebruiken recursieve/iteratieve algoritmes om een beginwaarde (guess) steeds verder te verbeteren tot we "dicht genoeg" (binnen *epsilon*) bij het antwoord zijn.

### 8.3 Tools in Racket
*   **Trace library:** `(#%require racket/trace)`. Toont stap voor stap wat de evaluator doet (perfect om te zien of je proces recursief of iteratief loopt!).
*   **Image library:** `(require 2htdp/image)`. Voor grafische bewerkingen. Let op: de y-as op schermen loopt omgekeerd ten opzichte van wiskunde (0 is bovenaan, neemt toe naar onder).
*   **I/O:** `(display x)` (printen naar scherm), `(newline)` (enter), `(read)` (input van gebruiker vragen).

---

> **💡 Examentip:** Begrijp *waarom* een iteratief proces geheugen bespaart ten opzichte van een recursief proces. Oefen het uitschrijven van het omgevingsmodel (het tekenen van de "blokjes/blaadjes") op papier voor complexe recursieve functies.
