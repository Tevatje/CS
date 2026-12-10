---
title: "Structuur van Computerprogramma's"
vak: Structuur van Computerprogramma's
type: samenvatting
lessen: 1-5
datum: 2026-10-03
tags:
  - structuur-van-computerprogrammas
  - unief
  - samenvatting
  - scheme
  - evaluator
  - scope
  - recursie
  - sicp
---

> [!abstract] Les 1 – 5 in één oogopslag
> - **Scheme** heeft maar twee syntaxregels: atomaire en samengestelde uitdrukkingen (*S-expressies*), altijd in **prefix-notatie**.
> - De **evaluator** rekent alles uit met drie regels, behalve bij **special forms** (`define`, `if`, `cond`).
> - De **omgeving** is het notitieblokje met bindingen *naam → waarde*. Elke procedure-oproep legt er een **tijdelijk blad** bovenop.
> - Scheme gebruikt **lexicale scope**: je zoekt een variabele op door in de code van binnen naar buiten te kijken.
> - Een recursieve procedure kan een **recursief** proces (geheugen groeit) of een **iteratief** proces (constant geheugen) genereren.

```mermaid
flowchart LR
    A["Expressies"] --> B["Evaluator en<br/>omgeving"] --> C["Procedures"] --> D["if en cond"] --> E["Scope en<br/>blokstructuur"] --> F["Recursie vs<br/>iteratie"]
```

> [!info]- Bronnen: de lesnotities
> - [[Les 1 21-09-2026 notities|Les 1]]: praktische info, syntax, notaties
> - [[Les 2 21-09-2026|Les 2]]: evaluator 1.0, `define`, globale omgeving
> - [[Les 3 24-09-2026|Les 3]]: ingebouwde procedures, predicaten, substitutie- vs omgevingsmodel
> - [[Les 3 24-09-2026 deel 2|Les 3 (deel 2)]]: scope, procedurele abstractie, strings
> - [[Les 3.5 deel 3|Les 3 (deel 3)]]: `if` en `cond`
> - [[Les 4 (29-09-2026) - Structuur van Computerprogramma's|Les 4]]: types, Racket vs R5RS, libraries, afbeeldingen
> - [[Les 4 deel 2 H3  29-09-2026 Complexe procedures|Les 4 (deel 2)]]: `cond`/`else`, lokale definities, recursie, Newton
> - [[Les 5 1-10-2026|Les 5]]: blokstructuur, vrije/gebonden variabelen, scoping
> - [[Les 5 1-10-2026 deel 2|Les 5 (deel 2)]]: recursie vs iteratie, profiling

---

## 1. Het vak in een notendop

| Wat | Details |
| --- | --- |
| Studielast | 255 uur in totaal, reken op **± 8 uur zelfstudie per week** |
| Opbouw | Strikt **incrementeel**: elk concept bouwt voort op het vorige |
| Materiaal | 12 hoofdstukken (slides op Canvas) + handboek **SICP**. De slides alleen volstaan niet! |
| Taal | **Scheme** (R5RS) in **DrRacket** |
| Hulpmiddelen | **Geen AI** gebruiken |

**Evaluatie**

| Onderdeel | Vorm | Gewicht |
| --- | --- | --- |
| Eindexamen | Schriftelijk, 3 uur, programmeren **op papier**; formularium beschikbaar | de rest |
| Tussentijdse evaluatie (week 7) | Doel: minstens 10/20 | 20% (1BA), enkel als het beter is dan je examen |
| WPO-oefeningen op Dodona | Regelmatig werken, hoeft niet meteen perfect | 5% |

> [!tip] Tips van de lesgever
> - Woorden die **paars** staan op de slides moet je kennen → zie de [[#Begrippenlijst]].
> - Kom naar alle lessen: het formularium vervangt de lessen niet.
> - Icoontjes op de slides: groen lopend mannetje = commando in de terminal, λ-icoon = Scheme-code.

---

## 2. Programmeren en Scheme

Elk programma steunt op twee bouwstenen:
1. **Data**: de gegevens (bij Spotify: de nummers en hun metadata).
2. **Procedures**: de bewerkingen op die data (afspelen, organiseren).

**Waarom Scheme?** Programmeertrends komen en gaan. Daarom leer je een fundamentele taal met **heel weinig syntaxregels**, zodat al je aandacht naar *het structureren van een probleem* gaat. Wie Scheme snapt, leert nadien vlot andere talen.

**Historiek:** **LISP** (1958, MIT) → **Scheme** (1975, vereenvoudigde LISP) → **R5RS** (de standaard die we gebruiken) → **Racket** (moderne variant, in DrRacket)

**SICP** (*Structure and Interpretation of Computer Programs*, MIT) is "de bijbel van CS": 5 hoofdstukken, waarvan 3 over **structuur** en 2 over **interpretatie**.

| | Compiler | Interpreter (= evaluator) |
| --- | --- | --- |
| Werkwijze | Vertaalt de broncode vooraf in één keer naar machinecode | Voert het programma stap voor stap uit, als een tolk |
| Voorbeeld | C | Scheme in DrRacket, Python |

| | R5RS | Racket |
| --- | --- | --- |
| Wat | De standaard van Scheme | Moderne afstammeling van Scheme |
| Voordeel | Klein en eenvoudig om mee te leren | *Batteries included*: veel extra functionaliteit |
| Library laden | `(#%require ...)` | `(require ...)` |

> [!quote] "A Programmable Programming Language" (*Communications of the ACM*, 2018)
> De concepten zijn zo sterk uitgedacht dat je nadien vlot andere talen leert: een compacte, maar bijzonder krachtige taal.

---

## 3. Syntax: S-expressies

| Syntax | Semantiek |
| --- | --- |
| De **schrijfregels** van de taal: hoe je correct schrijft | De **betekenis**: wat het programma doet |
| Verschilt sterk per taal; de computer is uiterst strikt | Moet zinvol zijn |

> [!important] De enige twee syntaxregels van Scheme
> 1. Een **atomaire uitdrukking** (ondeelbaar: `42`, `"hallo"`, `x`) is een geldige S-expressie.
> 2. Een **lijst van geldige S-expressies tussen haakjes** `( … )` is zelf ook een geldige S-expressie: een **samengestelde uitdrukking**.

| Notatie | Operator staat… | Voorbeeld | Waar? |
| --- | --- | --- | --- |
| Infix | tussen de operanden | `3 + 4` | wiskunde, de meeste talen (vraagt voorrangsregels) |
| **Prefix** | vooraan | `(+ 3 4)` | **Scheme** |
| Postfix | achteraan | `3 4 +` | PostScript (printertaal) |

```scheme
(+ 1 2 3 4 5)        ; → 15  (+ aanvaardt willekeurig veel argumenten)
(+ (* 12 3) 43)      ; → 79  geneste uitdrukking: van binnen naar buiten
(- 10 5 2)           ; → 3   = (10 - 5) - 2
(- 10 (- 5 2))       ; → 7   aftrekken is NIET associatief!
```

> [!note] Goed om te weten
> - **Nesting** (iets in iets anders steken) is een kernidee in de informatica.
> - Volgens R5RS is Scheme hoofdletterongevoelig; Racket is wél hoofdlettergevoelig. Schrijf namen dus altijd consequent.

---

## 4. De evaluator en de omgeving

**REPL** = **R**ead → **E**val → **P**rint → **L**oop: "Geef me iets te doen, ik lees het en ik doe het", en dat telkens opnieuw.

> [!note] De omgeving = het notitieblokje van de evaluator
> Een verzameling **bindingen** *naam → waarde*. Je kunt erin bijschrijven (`define`) en opzoeken (een variabele evalueren). De **globale omgeving** bevat van bij de start alle ingebouwde procedures (`+`, `sqrt`, …). Zie het als een woordenlijst.

```scheme
(define appel 5)    ; bindt de naam appel aan 5
appel               ; → 5
(* appel 2)         ; → 10
peer                ; → fout: peer is niet gedefinieerd
```

> [!important] Evaluator 1.0: de drie regels
> 1. **Atomaire uitdrukkingen** zoals getallen evalueren naar zichzelf.
> 2. **Variabelen** worden opgezocht in de omgeving; hun waarde is hun binding.
> 3. **Samengestelde uitdrukkingen**: evalueer de operator, evalueer de operanden (in een niet-gespecificeerde volgorde) en pas de operator toe op de operanden.

```mermaid
flowchart TD
    start(["Expressie"]) --> q1{"Wat voor expressie?"}
    q1 -->|"getal, string, boolean"| r1["Evalueert naar zichzelf"]
    q1 -->|"variabele"| r2["Opzoeken in de omgeving"]
    q1 -->|"( ... )"| q2{"Special form?"}
    q2 -->|"ja: define, if, cond"| r3["Eigen evaluatieregel"]
    q2 -->|"nee"| r4["1 · evalueer de operator<br/>2 · evalueer de operanden<br/>3 · pas toe"]
```

> [!warning] Special forms breken de regels
> Een **special form** heeft een eigen evaluatieregel. Scheme heeft er een dertigtal; tot nu toe zagen we `define`, `if` en `cond`.
> Waarom? Bij `(define appel 5)` mag `appel` niet eerst geëvalueerd worden, want die naam bestaat nog niet. Bij `if` mag maar één van de twee takken uitgerekend worden.

| Foutmelding | Betekenis |
| --- | --- |
| `cannot reference an identifier before its definition` | Je gebruikt een naam die (nog) niet in de omgeving staat |
| `bad syntax` | Een special form (bv. `define`, `if`) is verkeerd opgebouwd |
| `read-syntax: unexpected …` | Je haakjes kloppen niet (bv. een sluithaakje te veel) |

---

## 5. Data: types, predicaten en ingebouwde procedures

Iedere waarde heeft een **type**, en het type bepaalt welke bewerkingen je erop mag doen. Een **predicaat** test een waarde en geeft **altijd** `#t` of `#f` terug (de naam eindigt op `?`).

| Type | Voorbeeld | Predicaat |
| --- | --- | --- |
| Getal | `42`, `3.14` | `number?`, `real?`, `integer?` |
| Boolean | `#t`, `#f` | `boolean?` |
| String | `"hallo"` | `string?` |
| Karakter | `#\a` | `char?` |
| Procedure | `+`, `sqrt` | `procedure?` |
| Afbeelding (2htdp/image) | `(circle 10 "solid" "red")` | `image?` |

> [!warning] Alles is waar, behalve `#f`
> In Scheme is élke waarde *truthy* (ook `0` en `""`), behalve de boolean `#f`.

- **Relationele operatoren** `=`, `<`, `>`, `<=`, `>=` nemen 2 of meer getallen en geven een boolean: `(< 1 2 3)` → `#t`.
- **Logische connectieven** `and`, `or`, `not` rekenen met booleans.

| Procedure | Betekenis | Voorbeeld |
| --- | --- | --- |
| `sqrt`, `abs` | wortel, absolute waarde | `(abs -7)` → `7` |
| `cos`, `sin`, `asin` | goniometrie (`asin` = boogsinus) | `(asin 1)` → `1.5707…` |
| `log` | 1 argument: natuurlijke log; 2 argumenten: het 2e is het grondtal | `(log 100 10)` → `2.0` |
| `expt` | macht | `(expt 2 10)` → `1024` |
| `quotient` | gehele deling ("div") | `(quotient 17 5)` → `3` |
| `remainder`, `modulo` | rest bij deling ("mod") | `(modulo 17 5)` → `2` |
| `gcd`, `lcm` | ggd, kgv | `(gcd 12 18)` → `6` |
| `max`, `min` | grootste, kleinste | `(max 3 9 4)` → `9` |

> [!info] Ariteit
> Het aantal argumenten dat een procedure verwacht: unair (1), binair (2), ternair (3), … Sommige procedures hebben een **variabele ariteit**, zoals `+`, `max` en `min`.

**Strings en karakters**

```scheme
(string-append "struc" "tuur")   ; → "structuur"
(substring "scheme" 0 3)         ; → "sch"   (index 3 zelf niet inbegrepen)
(string-ref "scheme" 0)          ; → #\s    (een karakter)
(string #\o #\k)                 ; → "ok"
(char? #\f)                      ; → #t
```

---

## 6. Eigen procedures

| Vorm | Doel |
| --- | --- |
| `(define naam expressie)` | **variabele**: bindt een naam aan een waarde |
| `(define (naam parameters) body)` | **procedure**: bindt een naam aan een procedure |

```scheme
(define (kwadraat x)   ; naam + formele parameter x
  (* x x))             ; body

(kwadraat 5)           ; → 25   (5 is de actuele parameter)
```

- **Formele parameter** = de naam in de definitie (`x`). **Actuele parameter** = de waarde bij de oproep (`5`).
- Levenscyclus van een procedure: **schrijven** → **opslaan** (in de omgeving) → **oproepen**.

### Twee modellen om een oproep te begrijpen

| | Substitutiemodel | Omgevingsmodel |
| --- | --- | --- |
| Idee | Reken de argumenten uit en vervang de formele parameters in de body | Elke oproep legt een **nieuw, tijdelijk blad** op de omgeving met de bindingen formele → actuele parameters |
| Kwaliteit | Eenvoudig, maar niet volledig accuraat | Veel juister en krachtiger |
| Na afloop | – | Het tijdelijke blad verdwijnt zodra de procedure klaar is |

```text
Substitutiemodel:
(kwadraat (+ 2 3))
→ (kwadraat 5)     ; 1. reken de argumenten uit
→ (* 5 5)          ; 2. vervang x door 5 in de body
→ 25               ; 3. reken verder
```

```mermaid
flowchart BT
    blad["Tijdelijk blad voor (kwadraat 5)<br/>x → 5"] -->|"zoekt verder in"| glob["Globale omgeving<br/>kwadraat → procedure<br/>+, *, sqrt, … → ingebouwd"]
```

> [!tip] Procedurele abstractie
> Gebruik een procedure als **black box**: je moet weten *wat* ze doet, niet *hoe*. Dezelfde procedure kan dus verschillende implementaties hebben: `(* x x)` en `(expt x 2)` geven allebei een kwadraat. Maak kleine, herbruikbare bouwstenen met **betekenisvolle namen**.

---

## 7. Beslissingen: `if` en `cond`

```scheme
(if <test> <consequent> <alternatief>)

(define (absoluut x)
  (if (< x 0)
      (- x)     ; consequent: test is waar
      x))       ; alternatief: test is onwaar
```

`cond` is een "if op steroïden": de clausules worden van boven naar onder geprobeerd, en de evaluatie stopt bij de eerste ware test.

```scheme
(define (teken n)
  (cond ((> n 0) "positief")
        ((< n 0) "negatief")
        (else    "nul")))
```

> [!example] `if` geeft gewoon een waarde terug, zelfs een procedure!
> `((if (= 1 1) + -) 10 20)`: de `if` levert de procedure `+` op, dus dit wordt `(+ 10 20)` → `30`.

> [!warning] Vergeet `else` niet
> Is geen enkele test waar en ontbreekt `else`, dan geeft `cond` de onzichtbare waarde `void` terug. `else` staat altijd als **laatste** clausule.

> [!tip] Leesbaarheid
> Vermijd geneste `if`'s en gebruik dan liever `cond`.

---

## 8. Blokstructuur en scope

### Lokale definities

Definieer hulpprocedures en hulpvariabelen **lokaal**, binnen de procedure die ze nodig heeft. Zo blijft de globale omgeving proper. Een body mag meerdere expressies bevatten; de waarde van de laatste wordt teruggegeven.

```scheme
(define (ring-oppervlakte buiten binnen)
  (define pi 3.14159)                  ; lokale constante
  (define (cirkel r) (* pi r r))       ; lokale hulpprocedure
  (- (cirkel buiten) (cirkel binnen)))

(ring-oppervlakte 2 1)   ; ≈ 9.42
```

### Vrij of gebonden?

> [!example] Voorbeeld
> ```scheme
> (define (f x)
>   (* x y))
> ```
> - `x` is **gebonden**: het is een formele parameter van `f`.
> - `y` (en ook `*`) zijn **vrij**: `f` bindt ze niet zelf, dus hun betekenis moet uit een omliggende scope komen. Bestaat `y` nergens, dan krijg je een `undefined`-fout.

- **Statisch gebonden**: de binding staat in de programmacode zelf (lexicaal of globaal).
- **Dynamisch gebonden**: de binding ontstaat pas tijdens het uitvoeren.
- Een variabele kan statisch vrij zijn en toch dynamisch gebonden raken tijdens de uitvoering.

### Scope levels

Geneste procedures vormen geneste **blokken** (scope levels). Binnen een blok zie je alles uit de omliggende blokken. Je zoekt een variabele op **van binnen naar buiten**, tot in de globale omgeving.

| | Lexicale (statische) scope | Dynamische scope |
| --- | --- | --- |
| Betekenis hangt af van… | **waar** de variabele in de code staat | de **volgorde van oproepen** tijdens het uitvoeren |
| Opzoeken | "omhoog lezen" in de code | "achterstevoren lezen" in de reeks opgeroepen procedures |
| Analogie | een woord opzoeken in één specifiek woordenboek | – |
| Scheme? | **Ja** | Nee |

```scheme
(define x 10)
(define (toon-x) x)          ; x is hier vrij
(define (test x) (toon-x))

(test 99)   ; Scheme (lexicaal) → 10
            ; dynamische scope zou 99 geven
```

> [!info] Shadowing
> Een lokale variabele kan een globale met dezelfde naam **verbergen**:
> ```scheme
> (define x 10)
> (define (verdubbel x) (* 2 x))
> (verdubbel 3)   ; → 6: de lokale x (3) verbergt de globale x (10)
> ```

---

## 9. Recursie, iteratie en efficiëntie

> [!important] Elke recursieve (inductieve) definitie heeft twee delen
> 1. **Basisclausule** (*base case*): het eenvoudigste geval, waar de recursie stopt.
> 2. **Inductieclausule** (*recursive step*): de procedure roept zichzelf op met een **kleinere** invoer, zodat ze dichter bij de basisclausule komt.
>
> Zonder stopconditie krijg je een oneindige lus.

> [!warning] Recursieve procedure ≠ recursief proces
> - **Recursieve procedure** is *syntactisch*: de code verwijst naar zichzelf.
> - Het **proces** gaat over wat er *tijdens het uitvoeren* in het geheugen gebeurt.
>
> Een recursieve procedure kan zowel een **recursief** als een **iteratief** proces genereren.

### Recursief proces

```scheme
(define (fac n)
  (if (= n 0)
      1                      ; basisclausule
      (* n (fac (- n 1)))))  ; inductieclausule
```

```text
(fac 4)
(* 4 (fac 3))
(* 4 (* 3 (fac 2)))
(* 4 (* 3 (* 2 (fac 1))))
(* 4 (* 3 (* 2 (* 1 (fac 0)))))   ← diepste punt: 4 uitgestelde vermenigvuldigingen
(* 4 (* 3 (* 2 (* 1 1))))
(* 4 (* 3 (* 2 1)))
(* 4 (* 3 2))
(* 4 6)
24
```

Het proces **zwelt eerst op** (afdalen en uitgestelde bewerkingen opstapelen) en **krimpt daarna** (backtracken).

### Iteratief proces

```scheme
(define (fac-iter n)
  (define (iter teller resultaat)
    (if (= teller 0)
        resultaat
        (iter (- teller 1) (* resultaat teller))))  ; laatste stap = oproep
  (iter n 1))
```

```text
(fac-iter 4)
(iter 4 1)
(iter 3 4)
(iter 2 12)
(iter 1 24)
(iter 0 24)
24
```

| | Recursief proces | Iteratief proces |
| --- | --- | --- |
| Uitgestelde bewerkingen | Ja: de computer moet onthouden wat nog moet gebeuren | Nee |
| Toestand | Verspreid over alle wachtende oproepen | Volledig in een vaste set **toestandsvariabelen** (bv. teller + resultaat) |
| Backtracken | Ja, na het bereiken van de basisclausule | Nee |
| Geheugen | Groeit mee: $\mathcal{O}(n)$ | Constant: $\mathcal{O}(1)$ |
| Aantal stappen | $\mathcal{O}(n)$ | $\mathcal{O}(n)$ |
| Oude omgevingen | Moeten bewaard blijven | Kunnen meteen weg (*garbage collection*) |

> [!tip] Staartrecursie
> Is de recursieve oproep de **allerlaatste stap** (daarna moet er niets meer mee gebeuren), dan spreken we van **staartrecursie**. Scheme voert zo'n procedure uit als een iteratief proces met constant geheugen.

### Profiling

> [!info] Profiling = experimenteel de uitvoeringstijd meten
> - Meet de tijd voor steeds grotere invoer en zet het resultaat in een grafiek.
> - Gebruik **zeer grote** invoer: kleine berekeningen zijn zo snel dat achtergrondprocessen je meting verstoren.
> - `fac` groeit **lineair** in tijd: $\mathcal{O}(n)$. Een zelfgeschreven macht ($b^n = b \cdot b^{n-1}$) ook.
> - De absolute tijd hangt af van de **hardware**, de vorm van de curve van het **algoritme**. Een andere implementatie geeft een heel ander profiel.

> [!question]- Waarom is C sneller dan Python?
> - **Python** wordt *geïnterpreteerd*: tijdens het uitvoeren gebeurt veel extra werk (dynamische typecontrole, garbage collection).
> - **C** wordt *gecompileerd* naar machinecode die de processor rechtstreeks uitvoert, met statische types en manueel geheugenbeheer. Dat geeft veel minder overhead, maar is foutgevoeliger voor de programmeur.

---

## 10. Numerieke benadering: de wortel van Newton

Soms kan je een antwoord niet exact berekenen, dus **benader** je het (*numerical approximation*).

> [!quote] Wat vs. hoe
> Een **definitie** zegt *wat* iets is: $\sqrt{x}$ is het getal $y \geq 0$ met $y^2 = x$. Een **algoritme** zegt *hoe* je het uitrekent.

**Het algoritme:**
1. Start met een gok $g$ (bv. 1).
2. Ligt $g^2$ dicht genoeg bij $x$ (verschil kleiner dan $\varepsilon$)? Dan ben je klaar.
3. Anders: nieuwe gok = het gemiddelde van $g$ en $\frac{x}{g}$, en terug naar stap 2.

Voorbeeld: $\sqrt{144}$

| Stap | Gok $g$ | $144 / g$ | Nieuwe gok (gemiddelde) |
| --- | --- | --- | --- |
| 1 | 1 | 144 | 72.5 |
| 2 | 72.5 | 1.9862 | 37.2431 |
| 3 | 37.2431 | 3.8665 | 20.5548 |
| 4 | 20.5548 | 7.0057 | 13.7802 |
| 5 | 13.7802 | 10.4498 | 12.1150 |
| 6 | 12.1150 | 11.8861 | 12.0005 |
| 7 | 12.0005 | 11.9995 | **12.0000** (goed genoeg) |

```scheme
(define (wortel x)
  (define epsilon 0.001)
  (define (goed-genoeg? gok)
    (< (abs (- (* gok gok) x)) epsilon))
  (define (verbeter gok)
    (/ (+ gok (/ x gok)) 2))
  (define (probeer gok)
    (if (goed-genoeg? gok)
        gok
        (probeer (verbeter gok))))
  (probeer 1.0))

(wortel 144)   ; ≈ 12.00000001
```

> [!note] Wat valt hier op?
> - **Blokstructuur**: alle hulpprocedures staan lokaal in `wortel`.
> - `x` en `epsilon` zijn **vrije variabelen** in `goed-genoeg?`; dankzij lexicale scope vindt Scheme ze in de omliggende `wortel`.
> - `probeer` roept zichzelf op als laatste stap, dus dit is een **iteratief proces**.
> - De methode is gevoelig voor de **startwaarde**; we zoeken het minimale aantal stappen voor een goede benadering.

---

## 11. Gereedschap: trace, libraries en I/O

**Debuggen met trace:** toont elke oproep en elk resultaat, ideaal om te zien of je proces recursief of iteratief is.

```scheme
(#%require racket/trace)
(trace fac)
(fac 3)
```

**Afbeeldingen met `2htdp/image`**

```scheme
(require 2htdp/image)                  ; in R5RS: (#%require 2htdp/image)
(define bal  (circle 20 "solid" "red"))
(define veld (empty-scene 200 100))    ; leeg canvas van 200 × 100
(place-image bal 50 30 veld)           ; bal op x = 50, y = 30
(image? bal)                           ; → #t
```

Combineer afbeeldingen met o.a. `beside`, `above` en `overlay`.

> [!warning] De y-as staat op zijn kop
> Op een scherm ligt $(0,0)$ **linksboven** en neemt $y$ toe **naar beneden**, omgekeerd aan de wiskunde.

> [!tip] Lees de documentatie!
> Daar staat precies hoe je een library en haar procedures correct gebruikt.

**Invoer en uitvoer**

| Procedure | Ariteit | Doet |
| --- | --- | --- |
| `(display x)` | 1 | Toont `x` op het scherm |
| `(newline)` | 0 | Nieuwe regel in de uitvoer |
| `(read)` | 0 | Vraagt input aan de gebruiker |
| `(random n)` | 1 | Willekeurig geheel getal van 0 tot n (n zelf niet inbegrepen) |

---

## 12. Gouden regels voor goede code

> [!success] Modulair programmeren
> - Kies **betekenisvolle namen** voor variabelen en procedures.
> - Definieer constanten en beginwaarden **bovenaan**, met duidelijke namen.
> - Zet hulpprocedures **lokaal**: vervuil de globale omgeving niet met specifieke "brol".
> - Hergebruik niet te vaak dezelfde naam voor formele parameters.
> - Vervang geneste `if`'s door een `cond` en sluit af met `else`.
> - Weet wat het **hart** van je programma is en wat slechts deel-expressies zijn.
> - Wat prutsen tot het juist is, is normaal.

---

## Begrippenlijst

| Begrip                     | Betekenis                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------- |
| Actuele parameter          | De waarde die je bij een oproep meegeeft, bv. `5` in `(kwadraat 5)`                    |
| Ariteit                    | Aantal argumenten dat een procedure verwacht (soms variabel)                           |
| Atomaire uitdrukking       | Ondeelbare expressie: getal, string, boolean, variabele                                |
| Basisclausule              | Het stopgeval van een recursieve definitie                                             |
| Binding                    | Koppeling tussen een naam en een waarde in de omgeving                                 |
| Blokstructuur              | Lokale definities nesten binnen een procedure                                          |
| Compiler                   | Vertaalt broncode vooraf volledig naar machinecode                                     |
| Dynamische scope           | Betekenis van een variabele hangt af van de volgorde van oproepen                      |
| Evaluator (interpreter)    | Programma dat code stap voor stap uitvoert                                             |
| Formele parameter          | De parameternaam in de definitie, bv. `x` in `(define (kwadraat x) …)`                 |
| Gebonden variabele         | Variabele die door de procedure zelf gebonden wordt (formele parameter)                |
| Globale omgeving           | De basisomgeving met alle ingebouwde en globale definities                             |
| Inductieclausule           | De stap waarin een definitie naar zichzelf verwijst met een kleinere invoer            |
| Iteratief proces           | Proces zonder uitgestelde bewerkingen; toestand in vaste variabelen, constant geheugen |
| Lexicale (statische) scope | Betekenis van een variabele hangt af van waar ze in de code staat                      |
| Omgeving                   | "Notitieblokje" met bindingen naam → waarde                                            |
| Predicaat                  | Procedure die altijd `#t` of `#f` teruggeeft, bv. `number?`                            |
| Prefix-notatie             | Notatie met de operator vooraan: `(+ 3 4)`                                             |
| Procedurele abstractie     | Een procedure gebruiken als black box: *wat* ze doet telt, niet *hoe*                  |
| Profiling                  | Experimenteel meten van de uitvoeringstijd                                             |
| Recursief proces           | Proces met uitgestelde bewerkingen; het geheugen groeit mee                            |
| Recursieve procedure       | Procedure die in haar code naar zichzelf verwijst                                      |
| REPL                       | Read-Eval-Print Loop: lees, evalueer, print, herhaal                                   |
| S-expressie                | Symbolische expressie: de bouwsteen van alle Scheme-code                               |
| Samengestelde uitdrukking  | Lijst van S-expressies tussen haakjes                                                  |
| Semantiek                  | De betekenis van code: wat ze doet                                                     |
| Shadowing                  | Een lokale naam verbergt een gelijknamige globale naam                                 |
| Special form               | Uitdrukking met een eigen evaluatieregel (`define`, `if`, `cond`)                      |
| Staartrecursie             | De recursieve oproep is de allerlaatste stap, wat een iteratief proces oplevert        |
| Syntax                     | De schrijfregels van een taal                                                          |
| Uitgestelde bewerking      | Bewerking die moet wachten op het resultaat van een recursieve oproep                  |
| Vrije variabele            | Variabele die niet door de procedure zelf gebonden wordt                               |

---

## Test jezelf

> [!question]- Wat geeft `(- 10 (- 5 2))`, en wat geeft `(- 10 5 2)`?
> `7` en `3`. Aftrekken is niet associatief: de nesting bepaalt de volgorde.

> [!question]- Waarom is `define` een special form?
> Volgens de standaardregel worden alle operanden eerst geëvalueerd, maar de naam die je definieert bestaat dan nog niet. `define` evalueert dus enkel de expressie en bindt het resultaat aan de naam.

> [!question]- Wat is de waarde van `((if (= 1 1) + -) 10 20)`?
> `30`. De `if` geeft de procedure `+` terug, die wordt toegepast op `10` en `20`.

> [!question]- Wat geeft `(cond ((> 3 5) "a") ((< 3 1) "b"))`?
> Geen enkele test is waar en er is geen `else`, dus het resultaat is `void` (er wordt niets getoond).

> [!question]- Welke variabelen zijn vrij in `(define (f x) (+ x y))`?
> `y` en `+`. Enkel `x` is gebonden (formele parameter).

> [!question]- Wat is het verschil tussen het substitutie- en het omgevingsmodel?
> Substitutie: argumenten uitrekenen en invullen in de body. Omgevingsmodel: elke oproep maakt een tijdelijk blad met bindingen formele → actuele parameters, dat na de oproep verdwijnt. Het omgevingsmodel is het juistere model.

> [!question]- Genereert `fac` een recursief of een iteratief proces? Waarom?
> Een recursief proces: na elke recursieve oproep moet nog `(* n …)` gebeuren, een uitgestelde bewerking. Daardoor groeit het geheugen lineair.

> [!question]- Waarom heeft een iteratief proces maar constant geheugen nodig?
> De volledige toestand zit in de argumenten (bv. teller en resultaat). Er zijn geen uitgestelde bewerkingen, dus oude omgevingen hoeven niet bewaard te worden.

> [!question]- Waarom profile je met heel grote invoer?
> Kleine berekeningen zijn zo snel dat achtergrondprocessen de meting verstoren. Pas bij grote invoer zie je de groeicurve van het algoritme.

> [!question]- Wat geeft `(g 5)` in Scheme?
> ```scheme
> (define y 1)
> (define (g y) (h))
> (define (h) (* y 100))
> (g 5)
> ```
> `100`. Scheme gebruikt lexicale scope: de `y` in `h` is de globale `y` (= 1). Met dynamische scope zou het `500` zijn.

---

> [!tip] Klaar voor het examen?
> - Het examen is **op papier**: oefen code schrijven zónder computer.
> - Teken het **omgevingsmodel** (de tijdelijke blaadjes) voor recursieve procedures.
> - Kun je voor elke procedure zeggen of ze een **recursief** of **iteratief** proces genereert, en waarom?
> - Maak alle WPO-oefeningen op **Dodona** (telt voor 5%).
> - Ken de **paarse termen**: zie de [[#Begrippenlijst]].
> - Passief begrijpen is niet genoeg: je moet code kunnen **lezen én zelf schrijven** voor nieuwe problemen.
