---
title: "Samenvatting – Structuur van Computerprogramma's (Les 1–12)"
vak: Structuur van Computerprogramma's
type: samenvatting
lessen: 1-12
datum: 2026-11-09
tags:
  - structuur-van-computerprogrammas
  - samenvatting
  - scheme
  - evaluator
  - recursie
  - lijsten
  - hogere-orde-procedures
  - imperatief-programmeren
  - adt
---

> [!abstract] De volledige cursus in één oogopslag
> - **H1–H2 · Expressies, Evaluator & Omgeving:** Alles in Scheme is een **S-expressie** in **prefix-notatie**. De evaluator rekent uit met 3 basisregels, behalve bij **special forms** (`define`, `if`, `cond`, `lambda`, `let`, `do`, `set!`, `begin`). Namen leven in de **omgeving**.
> - **H3 · Procedures & Scope:** Elke oproep maakt een **tijdelijke uitbreiding** op de omgeving (omgevingsmodel). Scheme gebruikt **lexicale scope**: vrije variabelen zoek je in de programmatekst van binnen naar buiten op.
> - **H4 · Processen & Efficiëntie:** Een *recursieve procedure* (code) kan een **recursief proces** (uitgestelde bewerkingen, geheugen $\mathcal{O}(n)$) of een **iteratief proces** (staartpositie + accumulator, geheugen $\mathcal{O}(1)$) genereren. Met `do` dwing je een iteratief proces af.
> - **H5 · Samengestelde Data:** Met `cons`, `car` en `cdr` bouw je **paren**, **lijsten** (eindigend op `'()`) en **bomen**. **Vectoren** staan aaneengesloten in het geheugen (snelle toegang, maar vaste lengte).
> - **H6 · Hogere Orde Procedures:** Procedures zijn **eersterangsburgers**. Met `lambda` maak je naamloze procedures; `let`, `let*` en `letrec` maken lokale bindingen. Op lijsten abstraheren `map`, `filter` en `accumulate` bijna alle recursiepatronen.
> - **H7 · Imperatief Programmeren & ADT's:** Met `set!` wijzig je een binding, met `set-car!`/`set-cdr!` wijzig je een conscel **destructief** in het geheugen (let op **aliassen** en **headed lists** wegens *call-by-value*). Met **R7RS-libraries** scherm je de representatie van een **ADT** af van de gebruiker.

```mermaid
flowchart LR
    H1["H1–H2<br/>Evaluator &<br/>Omgeving"] --> H3["H3<br/>Procedures &<br/>Lexicale scope"]
    H3 --> H4["H4<br/>Recursie, Iteratie<br/>& Groeiordes"]
    H4 --> H5["H5<br/>Paren, Lijsten<br/>& Vectoren"]
    H5 --> H6["H6<br/>Hogere Orde<br/>& lambda/let"]
    H6 --> H7["H7<br/>Mutatie (set!)<br/>& ADT's"]
```

> [!info]- Bronnen & deeloverzichten in deze map
> - **Deelsamenvattingen:** [[Samenvatting Les 1-5]] · [[Les 8.5- 9 Samenvatting H6 - Hogere orde procedures|Samenvatting H6 – Hogere orde procedures]] · [[Studiegids]] · [[Oefenexamen Les 1-5]]
> - **Lesnotities:** [[Les 1 21-09-2026 notities|Les 1]] · [[Les 2 21-09-2026|Les 2]] · [[Les 3 24-09-2026|Les 3]] · [[Les 3 24-09-2026 deel 2|Les 3 (deel 2)]] · [[Les 3.5 deel 3|Les 3 (deel 3)]] · [[Les 4 (29-09-2026) - Structuur van Computerprogramma's|Les 4]] · [[Les 4 deel 2 H3  29-09-2026 Complexe procedures|Les 4 (deel 2)]] · [[Les 5 1-10-2026|Les 5]] · [[Les 5 1-10-2026 deel 2|Les 5 (deel 2)]] · [[Les 6 6-10-2026|Les 6]] · [[Les 6 deel 2|Les 6 (deel 2)]] · [[Les 7 8-10-2026|Les 7]] · [[Les 9 15-10-2026|Les 9]] · [[Les 9 deel 2|Les 9 (deel 2)]] · [[Les 10 22-10-2026|Les 10]] · [[Les 11 4-11-2026|Les 11]] · [[Les 12 5-11-2026|Les 12]] · [[Les 12.5 5-11-2026|Les 12 (deel 2)]]

---

## 1. Basisbouwstenen: S-expressies, Evaluator & Omgeving (H1–H2)

### Syntax vs. semantiek en S-expressies
- **Syntax** = de vorm- en schrijfregels van de taal. **Semantiek** = de betekenis (wat de expressie doet).
- Scheme gebruikt uitsluitend **prefix-notatie**: de operator staat altijd vooraan na het openingshaakje, bv. `(+ (* 12 3) 43)`.
- Er zijn slechts **twee syntaxregels** (*S-expressies*):
  1. **Atomaire uitdrukkingen:** ondeelbare elementen zoals getallen (`42`), booleans (`#t`, `#f`), karakters (`#\a`), strings (`"hallo"`) en variabelen (`x`).
  2. **Samengestelde uitdrukkingen:** een reeks S-expressies tussen haakjes `(<operator> <operand1> ...)`.

### Dialecten & uitvoering
| Concept | Betekenis |
|---|---|
| **Compiler vs. Interpreter** | Een *compiler* (bv. C) vertaalt broncode vooraf volledig naar machinecode. Een *interpreter / evaluator* (bv. Scheme) voert expressies stap voor stap uit in een **REPL** (*Read-Eval-Print Loop*). |
| **R5RS** | De compacte standaard van Scheme die we als basis gebruiken (`(#%require ...)`). |
| **Racket** | Moderne afstammeling met veel ingebouwde bibliotheken (`(require 2htdp/image)`). |
| **R7RS** | Recenter Scheme-dialect dat we gebruiken voor **libraries** (`import` / `export`) en abstracte datatypes. |

### De Evaluator (1.0) en de Omgeving
De **omgeving** is het "notitieblokje" van de evaluator met **bindingen** (*naam → waarde*). De **globale omgeving** bevat bij opstart alle ingebouwde primitieven (`+`, `*`, `cons`, …).

> [!important] De 3 evaluatieregels van Evaluator 1.0
> 1. **Zelf-evaluerende atomen** (getallen, strings, booleans, karakters) evalueren naar zichzelf.
> 2. **Variabelen** worden opgezocht in de omgeving en evalueren naar hun gebonden waarde.
> 3. **Samengestelde uitdrukkingen** (die géén special form zijn):
>    - Evalueer de operator (het eerste element).
>    - Evalueer alle operanden (argumenten).
>    - Pas de geëvalueerde procedure toe op de geëvalueerde argumenten.

### Datatypes en predicaten
Een **predicaat** is een procedure die altijd `#t` of `#f` teruggeeft (eindigt conventioneel op `?`).

| Datatype | Voorbeeld | Predicaat / Opmerking |
|---|---|---|
| Getal | `42`, `3.14`, `1/3` | `number?`, `integer?`, `real?`, `zero?`, `even?`, `odd?` |
| Boolean | `#t`, `#f` | `boolean?` — **Alles behalve `#f` is waar (*truthy*)!** |
| Karakter & String | `#\a`, `"scheme"` | `char?`, `string?` (`string-ref`, `substring`, `string-append`) |
| Symbool | `'appel` | `symbol?` — efficiënter te vergelijken dan strings |
| Paar & Lijst | `(cons 1 2)`, `'(1 2 3)` | `pair?`, `null?` (lege lijst `'()`) |
| Vector | `#(1 2 3)` | `vector?` (vaste lengte, aaneengesloten in geheugen) |
| Procedure | `+`, `(lambda (x) x)` | `procedure?` |

---

## 2. Procedures, Beslissingen & Lexicale Scope (H2–H3)

### Variabelen vs. procedures definiëren
`define` is een **special form** omdat het eerste argument (de naam) niet geëvalueerd mag worden.

```scheme
(define pi 3.14159)                ; bindt naam 'pi' aan een waarde
(define (kwadraat x) (* x x))      ; syntactische suiker voor:
(define kwadraat (lambda (x) (* x x)))
```

- **Formele parameter:** de parameternaam in de definitie (`x`).
- **Actuele parameter (argument):** de geëvalueerde waarde bij de oproep (`5` in `(kwadraat 5)`).
- **Ariteit:** het aantal argumenten dat een procedure verwacht (unair = 1, binair = 2, ternair = 3, of *variabele ariteit* zoals `+`).

### Substitutiemodel vs. Omgevingsmodel
1. **Substitutiemodel:** vervang de formele parameters in de body door de argumentwaarden en reken uit. Handig om eenvoudige zuivere functies te volgen, maar schiet tekort bij complexe scoping en mutatie (`set!`).
2. **Omgevingsmodel (Evaluator 2.0):** elke procedure-oproep maakt een **tijdelijke uitbreiding (nieuw blad)** bovenop de omgeving waarin de procedure gedefinieerd werd. Daarop worden de formele parameters gebonden aan de actuele parameters. Zodra de oproep klaar is, verdwijnt dit blad (*garbage collection*).

### Conditionele special forms: `if` en `cond`
Waarom zijn `if` en `cond` special forms? Omdat **enkel de gekozen tak** geëvalueerd mag worden!

```scheme
(if <test> <consequent> <alternatief>)

(cond (<test1> <exp1>)
      (<test2> <exp2>)
      (else    <exp-default>)) ; zonder else en zonder ware test → void!
```

### Blokstructuur, Vrije Variabelen & Lexicale Scope
Door hulpprocedures **lokaal** te definiëren binnen een procedure (blokstructuur), vervuil je de globale omgeving niet.

```scheme
(define (wortel x)
  (define epsilon 0.001)                         ; lokaal in wortel
  (define (goed-genoeg? gok)
    (< (abs (- (* gok gok) x)) epsilon))         ; x en epsilon zijn hier VRIJ
  (define (verbeter gok)
    (/ (+ gok (/ x gok)) 2))
  (define (probeer gok)
    (if (goed-genoeg? gok) gok (probeer (verbeter gok))))
  (probeer 1.0))
```

- **Gebonden variabele:** komt voor als formele parameter van de procedure zelf (bv. `gok` in `goed-genoeg?`).
- **Vrije variabele:** niet lokaal gebonden in de procedure; wordt opgezocht in de omliggende omgevingen (bv. `x`, `epsilon`, `<`, `abs`, `-`, `*`).
- **Lexicale (statische) scope (Scheme):** waar een vrije variabele naar verwijst, wordt bepaald door **waar de procedure in de programmatekst geschreven staat** (van binnen naar buiten lezen).
- **Dynamische scope:** kijkt naar de meest recente oproep tijdens uitvoering (niet gebruikt in Scheme).
- **Shadowing:** een lokale variabele of parameter met dezelfde naam als een variabele in een hogere scope **verbergt** die buitenste variabele binnen het lokale blok.

---

## 3. Processen, Recursie, Iteratie & Groeiordes (H4)

### Procedure vs. Proces
> [!warning] Cruciale onderscheiding
> - Een **procedure** is de statische *programmatekst* (syntactisch).
> - Een **proces** is wat er *tijdens de uitvoering* in het geheugen gebeurt (dynamisch).

Een **recursieve procedure** (die zichzelf direct of indirect oproept) heeft altijd:
1. Een **basisclausule** (*base case*): stopconditie die geen recursieve oproep meer doet.
2. Een **inductieclausule** (*recursive step*): brengt het probleem dichter bij de basisclausule.

### Recursief proces vs. Iteratief proces (Staartrecursie)

```scheme
;; 1. RECURSIEF PROCES: (* n ...) wacht op het resultaat van (fac (- n 1))
(define (fac n)
  (if (= n 0)
      1
      (* n (fac (- n 1)))))

;; 2. ITERATIEF PROCES: (iter ...) staat in STAARTPOSITIE; acc is de accumulator
(define (fac-iter n)
  (define (iter n acc)
    (if (= n 0)
        acc
        (iter (- n 1) (* acc n))))
  (iter n 1))
```

| Eigenschap | Recursief proces | Iteratief proces |
|---|---|---|
| **Positie van recursieve oproep** | Deelexpressie (niet het laatste wat gebeurt) | **Staartpositie** (*tail position*: allerlaatste stap) |
| **Uitgestelde bewerkingen** | Ja, stapelen zich op tijdens het afdalen | Nee |
| **Resultaat wordt opgebouwd…** | Tijdens het **backtracken** (terugkeren) | Tijdens het **afdalen** in een **accumulator** |
| **Geheugengebruik** | Groeit met de diepte, bv. $\mathcal{O}(n)$ (risico op *stack overflow*) | **Constant** $\mathcal{O}(1)$ (oude omgevingen meteen opgeruimd) |

### Soorten recursie en Groeiordes
- **Boomrecursie:** een procedure roept zichzelf **2 of meer keer** op (bv. naïeve Fibonacci `(+ (fib (- n 1)) (fib (- n 2)))`). Genereert een recursieboom met exponentieel veel knopen. Met twee accumulators (`fast-fib`) maak je er een lineair iteratief proces van.
- **Indirecte / Mutuele recursie:** procedure A roept B op en B roept A op (bv. `my-even?` en `my-odd?`). Als beide oproepen in staartpositie staan, is het proces nog steeds **iteratief**!
- **Groeiordes van tijdscomplexiteit** (van snel naar traag):
  $$\mathcal{O}(1) < \mathcal{O}(\log n) \text{ (bv. snelle macht)} < \mathcal{O}(n) \text{ (bv. fac, fast-fib)} < \mathcal{O}(2^n) \text{ (bv. boom-fib)}$$
- **Profiling:** experimenteel de uitvoeringstijd meten voor **grote invoer** (of met `sleep`) om de groeicurve te zien.

### Iteratie afdwingen met de special form `do` (Evaluator 3.0)
Een procedure met `do` is een **iteratieve procedure** en genereert *altijd* een iteratief proces:

```scheme
(do ((<naam1> <init1> <update1>)
     (<naam2> <init2> <update2>))
  (<end-test> <result-exp1> ... <result-expK>) ; bij ware test: geef laatste result-exp terug
  <body-exp1> ... <body-expM>)                 ; uitgevoerd bij elke iteratie (voor neveneffecten)
```

> [!tip] Valkuil bij `do`
> Alle `<update>`-expressies worden berekend met de **oude waarden** uit de huidige iteratie (alsof alle lusvariabelen *tegelijk* geüpdatet worden). Na afloop wordt de tijdelijke `do`-omgeving weggegooid.

```scheme
(define (fac-do n)
  (do ((nmbr n (- nmbr 1))
       (res  1 (* res nmbr)))   ; gebruikt de OUDE nmbr!
    ((= nmbr 0) res)))
```

---

## 4. Samengestelde Data: Paren, Lijsten, Bomen & Vectoren (H5 & Les 10)

### Paren (`cons`, `car`, `cdr`)
- `(cons a b)` reserveert een **conscel** in het geheugen met twee vakjes (pointers):
  - `(car p)` haalt het eerste element op (*contents of address register*).
  - `(cdr p)` haalt het tweede element op (*contents of decrement register*).
- Ongebruikte paren waar geen enkele variabele of pointer meer naar wijst, worden automatisch vrijgegeven door de **garbage collector**.

### Lijsten en Bomen
- Een **lijst** is óf de lege lijst `'()`, óf een paar waarvan de `cdr` zelf een lijst is:
  ```scheme
  (cons 1 (cons 2 (cons 3 '())))   ; = (list 1 2 3) = '(1 2 3)
  ```
- **Gewone lijst vs. dotted pair:** `(1 2)` is `(cons 1 (cons 2 '()))`, terwijl `(1 . 2)` het paar `(cons 1 2)` is (de `cdr` is géén lijst, vandaar de punt).
- **Afkortingen (`cxr`-library):** `(cadr lst)` = `(car (cdr lst))` (het 2e element), `(caddr lst)` = `(car (cdr (cdr lst)))` (het 3e element), enzovoort.
- Een **boom** is een geneste lijst (een lijst waarvan de elementen zelf lijsten zijn).

| Lijstprocedure | Betekenis | Voorbeeld |
|---|---|---|
| `(null? lst)` | Test of `lst` de lege lijst `'()` is | `(null? '())` → `#t` |
| `(length lst)` | Aantal elementen op het hoogste niveau | `(length '(a b c))` → `3` |
| `(append l1 l2)` | Plakt lijsten achter elkaar | `(append '(1 2) '(3 4))` → `'(1 2 3 4)` |
| `(reverse lst)` | Keert de volgorde om | `(reverse '(1 2 3))` → `'(3 2 1)` |
| `(flatten lst)` | Maakt een geneste lijst (boom) plat | `(flatten '((1 2) (3)))` → `'(1 2 3)` |
| `(list-ref lst k)` | Element op index `k` (0-gebaseerd) | `(list-ref '(a b c) 1)` → `'b` |

### Vectoren (Arrays)
In tegenstelling tot lijsten (waar conscellen verspreid in het geheugen liggen en je via `cdr`-pointers moet wandelen), plaatst een **vector** zijn elementen **naast elkaar in het geheugen**, plus een verborgen veld met zijn lengte.

- **Voordeel:** véél snellere toegang ($\mathcal{O}(1)$ voor element op positie $i$ en voor de lengte).
- **Nadeel:** de lengte van een vector **staat vast** bij aanmaak (kan niet groeien of krimpen).
- **Operaties:** `(make-vector k init)`, `(vector-ref v i)`, `(vector-set! v i val)` (ariteit 3!), `(vector-length v)`.

---

## 5. Hogere Orde Procedures, `lambda` & `let` (H6)

### Procedures als eersterangsburgers
In Scheme zijn procedures **eersterangsburgers** (*first-class citizens*): je kunt ze aan variabelen binden, **doorgeven als argument** aan een procedure, en **teruggeven als resultaat** van een procedure.
- Een **hogere orde procedure** neemt minstens één procedure als parameter of geeft een procedure terug.
- **Doel:** gemeenschappelijke patronen één keer programmeren en de **verschillen als procedure-parameters** meegeven (*declaratief programmeren*).

### Anonieme procedures: `lambda` (Evaluator 4.0)
```scheme
(lambda (<param1> ... <paramN>) <body>)
```
- Maakt een procedure-object **zonder naam**.
- Handig om eenmalige hulpfuncties rechtstreeks mee te geven of als resultaat terug te geven:
  ```scheme
  (define (maak-schaler factor)
    (lambda (x) (* x factor)))

  ((maak-schaler 3) 10)   ; → 30  (let op de dubbele haakjes!)
  ```

### Lokale bindingen: `let`, `let*` en `letrec` (Evaluator 4.1–4.3)
Waarom niet altijd lokale `define`? Omdat `define` enkel helemaal bovenaan een procedure-body mag staan, niet midden in bv. een `if`-tak.

| Special form | Evaluatie van de uitdrukkingen | Mag binding $i$ naar binding $j$ verwijzen? | Syntactische suiker voor… |
|---|---|---|---|
| **`let`** | In de **originele** omgeving ("allemaal tegelijk") | ✖ **Nee** | Direct opgeroepen `lambda`: `((lambda (x y) body) e1 e2)` |
| **`let*`** | Sequentieel, telkens in de **vorige uitbreiding** | ✔ Enkel naar **eerdere** bindingen ($i > j$, van boven naar onder) | Geneste `lambda`'s |
| **`letrec`** | In de **nieuwe uitbreiding zelf** | ✔ **Ja, allemaal**, ook (wederzijds) **recursief** | (Vereist mutatie onder de motorkap) |

> [!tip] Onthoud
> **`lambda` is sterker dan `let`**: elke `let` of `let*` is gewoon syntactische suiker voor `lambda`, maar niet elke `lambda` (bv. eentje die je teruggeeft) is te schrijven als een `let`.

### Wiskundige hogere orde procedures
1. **Half-intervalmethode (`zero f a b`):** zoekt een nulpunt van $f$ op $[a,b]$ (waar $f(a)$ en $f(b)$ een tegengesteld teken hebben) door het interval telkens te halveren.
2. **Dekpunt (`fixpoint f`):** zoekt $x$ zodat $f(x) = x$ door herhaald $f(f(f(\dots)))$ toe te passen vanaf een startgok tot $|x - f(x)| < \varepsilon$.
3. **Demping (`average-damp f`):** neemt een procedure $f$ en geeft een **nieuwe procedure** $\lambda y.\, \frac{y + f(y)}{2}$ terug om oscillatie tegen te gaan (bv. bij $\sqrt{x}$ als dekpunt van $y \mapsto x/y$).

### De Grote Drie op lijsten: `map`, `filter` en `accumulate`

| Procedure | Doel | Definitie / Patroon |
|---|---|---|
| **`(map f lst)`** | **Transformeer** elk element met `f` (zelfde lengte) | `(if (null? lst) '() (cons (f (car lst)) (map f (cdr lst))))` |
| **`(filter pred lst)`** | **Selecteer** enkel de elementen waarvoor `(pred el)` waar is | Houdt `(car lst)` enkel als `(pred (car lst))` `#t` geeft |
| **`(accumulate lst op zero)`** | **Combineer (vouw)** alle elementen met binaire operator `op` en basiswaarde `zero` | `(if (null? lst) zero (op (car lst) (accumulate (cdr lst) op zero)))` |

```scheme
(map (lambda (x) (* x x)) '(1 2 3 4))          ; → '(1 4 9 16)
(filter even? '(1 2 3 4 5 6))                  ; → '(2 4 6)
(accumulate '(1 2 3 4) + 0)                    ; → 10
(accumulate '(1 2 3) (lambda (x rest) (cons (* 2 x) rest)) '()) ; → '(2 4 6)
```

---

## 6. Imperatief Programmeren & Destructieve Mutatie (H7, Les 10–12)

### Functioneel vs. Imperatief programmeren
- **Functioneel programmeren** (H1–H6): berekenen door expressies te evalueren en nieuwe waarden terug te geven, **zonder bestaande data of bindingen aan te passen** (geen neveneffecten, *niet-destructief*).
- **Imperatief programmeren** (H7): expliciet een reeks **instructies in volgorde** uitvoeren die het geheugen / de toestand wijzigen. Beide paradigma's zijn **Turing-equivalent** (even krachtig), maar de volgorde van uitvoering wordt bij imperatief programmeren cruciaal.

### Variabelen overschrijven met `set!` en sequenties met `begin`
- **`(set! naam expressie)`** (special form): evalueert `expressie` en **overschrijft de bestaande binding** van `naam` in de omgeving.
  - De variabele `naam` **moet al gedefinieerd zijn** (anders foutmelding).
  - Andere variabelen die eerder met `naam` berekend werden, veranderen **niet** automatisch mee!
  - Geeft zelf geen bruikbare waarde terug (`void`, wordt niet geprint door de REPL).
- **`(begin exp1 exp2 ... expN)`** (special form met variabele ariteit): evalueert alle expressies strikt **van links naar rechts** en geeft de waarde van de **laatste expressie** (`expN`) terug.
  - Nodig in bv. een tak van een `if` als je meerdere acties (zoals `display` + `set!` + resultaat) na elkaar wilt doen.
  - De body van een `define`, `lambda`, `let` en `cond`-tak heeft al een **impliciete `begin`**.

### Destructieve operaties op paren: `set-car!` en `set-cdr!`
Waar `set!` een **variabelebinding** in de omgeving verlegt, passen `set-car!` en `set-cdr!` **rechtstreeks de inhoud van een bestaande conscel** in het geheugen aan:

```scheme
(define p (cons 1 2))
(set-car! p 99)   ; p is nu (99 . 2) — er werd GEEN nieuw paar aangemaakt!
(set-cdr! p p)    ; maakt een CIRCULAIRE datastructuur!
```

- **Destructief:** het oorspronkelijke paar (en elke lijst waar dit paar deel van uitmaakt) wordt gewijzigd.
- Ze maken **geen nieuwe paren** aan (de garbage collector hoeft niets extra te doen).

### Aliassen, Call-by-Value en Headed Lists
1. **Alias:** twee of meer variabelen (of datastructuren) die naar **dezelfde plaats (conscel) in het geheugen** wijzen. Pas je via de ene naam de conscel aan met `set-car!` of `set-cdr!`, dan verandert de andere mee!
2. **Call-by-value:** Scheme geeft bij een procedure-oproep altijd de **waarde** (de pointer naar de conscel) door, niet de variabele zelf (*geen call-by-reference*).
   - Gevolg: doe je binnen een procedure `(set! lst ...)`, dan wijzig je enkel de **lokale parameter** `lst` op het tijdelijke omgevingsblad, **niet** de globale variabele van de oproeper!
3. **Headed lists (`make-headed`):** hoe kun je een lijst dan toch via een procedure destructief aanpassen (ook als je vooraan een element wilt invoegen of als de lijst leeg is)?
   - Door een **extra eerste conscel** (*header* / dummy-knoop) vooraan te zetten die als vaste aanknopingsplaats dient. De procedure past dan met `set-cdr!` de pointer *binnen* die vaste header-conscel aan.

---

## 7. Libraries & Abstracte Datatypes (ADT) (Les 9 deel 2 & Les 12.5)

### R7RS Libraries
Voor grotere projecten gebruiken we het **R7RS**-dialect om code op te splitsen in modulaire **libraries** en een **main**-programma:
- Een library groepeert verwante procedures, kan zelf andere libraries importeren (`import`) en bepaalt met **`export`** welke procedurenamen naar buiten toe zichtbaar zijn.
- **Name clash:** je mag niet twee keer dezelfde procedurenaam importeren/definiëren in dezelfde naamruimte.

### Abstracte Datatypes (ADT)
> [!definition] Abstract Datatype (ADT)
> Een **ADT** is een abstract concept dat bepaalt *welke operaties* op een soort data mogelijk zijn, los van hoe die data in het geheugen wordt voorgesteld.
> - De **implementator** kiest een concrete **representatie** (bv. lijsten of vectoren) en schrijft de **implementatie** van de operaties. Hij verstopt de representatie achter een *abstractiebarrière* door enkel de ADT-operaties in de `export`-lijst van de library te zetten.
> - De **gebruiker** van het ADT werkt op een hogere abstractielaag en mag **uitsluitend de geëxporteerde ADT-procedures** gebruiken — nooit rechtstreeks inbreken in de onderliggende representatie (bv. geen `car`/`cdr` doen als de implementator dat niet geëxporteerd heeft).

---

## 8. Overzicht van alle Evaluator-versies & Special Forms

| Evaluator / Special form | Wat doet het? |
|---|---|
| **1.0 · Basis** | Atomen → zichzelf; variabelen → opzoeken in omgeving; `(op arg1 ...)` → evalueer alles en pas toe. |
| **`define`** | Maakt een nieuwe binding *naam → waarde* in de huidige omgeving. |
| **`if` / `cond`** | Evalueert de voorwaarde(n) en voert **enkel** de gekozen tak uit. |
| **2.0 · Procedures** | Procedure-oproep maakt een tijdelijk omgevingsblad met `formele param → actuele waarde`. |
| **3.0 · `do`** | Tijdelijke omgeving met lusvariabelen; herhaalt `<body>` en herberekent `<update>` met de **oude** waarden tot `<end-test>` waar is. |
| **4.0 · `lambda`** | Maakt een naamloos procedure-object in het geheugen. |
| **4.1 · `let`** | Tijdelijke omgeving; alle binding-expressies worden **in de originele omgeving** geëvalueerd (= directe `lambda`-oproep). |
| **4.2 · `let*`** | Ketting van tijdelijke omgevingen van boven naar onder (= geneste `lambda`'s). |
| **4.3 · `letrec`** | Tijdelijke omgeving waarbij de expressies **in de nieuwe uitbreiding zelf** geëvalueerd worden (voor recursie). |
| **`set!`** | Overschrijft een **bestaande** variabelebinding in de omgeving (`void`). |
| **`begin`** | Evalueert een reeks expressies van links naar rechts en geeft de waarde van de laatste terug. |

---

## 9. Complete Begrippenlijst (Les 1–12)

| Begrip | Betekenis |
|---|---|
| **Accumulator** | Parameter waarin een iteratief proces het tussenresultaat opbouwt tijdens het afdalen |
| **ADT (Abstract Datatype)** | Datatype gedefinieerd door zijn operaties (`export`), waarbij de interne representatie verborgen blijft voor de gebruiker |
| **Alias** | Twee variabelen of pointers die naar exact dezelfde conscel/datastructuur in het geheugen wijzen |
| **Ariteit** | Het aantal argumenten dat een procedure verwacht (1, 2, 3, … of variabel) |
| **Boomrecursie** | Recursie waarbij een procedure zichzelf meerdere keren oproept per stap (vaak $\mathcal{O}(2^n)$) |
| **Call-back functie** | Procedure die je meegeeft aan een hogere orde procedure zodat die haar later oproept (bv. bij `animate`) |
| **Call-by-value** | Parametermechanisme waarbij waarden (of kopieën van pointers) worden doorgegeven, niet de variabele zelf |
| **Conscel (paar)** | Geheugenblokje van twee vakjes (`car` en `cdr`), aangemaakt met `cons` |
| **Dekpunt (fixpunt)** | Waarde $x$ waarvoor $f(x) = x$ |
| **Demping** | Gemiddelde nemen van $y$ en $f(y)$ om oscillatie bij numerieke benadering tegen te gaan |
| **Destructieve operatie** | Operatie die een bestaande datastructuur in het geheugen wijzigt (`set-car!`, `set-cdr!`, `vector-set!`) |
| **Eersterangsburger** | Waarde die als argument doorgegeven, als resultaat teruggegeven en aan een variabele gebonden kan worden |
| **Garbage collection** | Automatisch opruimen van geheugen (omgevingen, conscellen) waar niets meer naar verwijst |
| **Headed list** | Lijst met een extra eerste dummy-conscel vooraan, zodat destructieve wijzigingen aan het begin mogelijk zijn |
| **Hogere orde procedure** | Procedure die een procedure als argument aanvaardt en/of als resultaat teruggeeft |
| **Imperatief programmeren** | Programmeren met toestandsveranderingen (`set!`) en expliciete uitvoeringsvolgorde (`begin`) |
| **Indirecte / Mutuele recursie** | Procedures die elkaar in een cyclus oproepen (bv. `even?` ↔ `odd?`) |
| **Iteratief proces** | Proces zonder uitgestelde bewerkingen (dankzij staartpositie of `do`); gebruikt constant geheugen $\mathcal{O}(1)$ |
| **Lexicale (statische) scope** | Vrije variabelen worden opgezocht volgens hun positie in de geschreven broncode (van binnen naar buiten) |
| **Predicaat** | Procedure die altijd een boolean (`#t` of `#f`) teruggeeft |
| **Recursief proces** | Proces met uitgestelde bewerkingen dat eerst opzwelt en pas bij het backtracken uitrekent |
| **Shadowing** | Een lokale binding verbergt een binding met dezelfde naam in een omliggende omgeving |
| **Staartpositie / Staartrecursie** | De recursieve oproep is de allerlaatste handeling; er hoeft achteraf niets meer met het resultaat te gebeuren |
| **Syntactische suiker** | Handige schrijfwijze die rechtstreeks vertaald wordt naar fundamentelere taalconstructies (bv. `let` → `lambda`) |
| **Vector** | Rij met vaste lengte waarvan de elementen aaneengesloten in het geheugen liggen ($\mathcal{O}(1)$ toegang) |
