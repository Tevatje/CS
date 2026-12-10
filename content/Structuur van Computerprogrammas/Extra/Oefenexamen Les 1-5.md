---
title: "Oefenexamen Structuur van Computerprogramma's (Les 1 – 5)"
vak: Structuur van Computerprogramma's
type: oefenexamen
lessen: 1-5
datum: 2026-10-06
tags:
  - structuur-van-computerprogrammas
  - unief
  - oefenexamen
  - examen
  - scheme
---

> [!info] Instructies
> - **Duur:** ± 2 uur · **Totaal:** 50 punten (deel door 2,5 voor je score op 20)
> - Werk **op papier**, net zoals op het echte examen: geen DrRacket, geen AI.
> - Schrijf bij codevragen nette Scheme-code met correcte haakjes en betekenisvolle namen.
> - De **oplossingen** staan onderaan in ingeklapte blokken. Open ze pas als je klaar bent!
> - Leerstof: [[Samenvatting Les 1-5]]

| Deel | Onderwerp | Vragen | Punten |
| --- | --- | --- | --- |
| A | Theorie en begrippen | 1 – 6 | 10 |
| B | Code lezen en evalueren | 7 – 12 | 15 |
| C | Processen en efficiëntie | 13 – 16 | 11 |
| D | Zelf programmeren | 17 – 20 | 14 |
| | | **Totaal** | **50** |

---

## Deel A: Theorie en begrippen (10 punten)

### Vraag 1 (1 pt)

Welke van de volgende is **geen** geldige S-expressie?

- a) `42`
- b) `(+ 1 (* 2 3))`
- c) `((+ 1 2)`
- d) `(a b (c d) e)`

### Vraag 2 (1 pt)

Waarom is `if` een **special form** en geen gewone procedure?

- a) Omdat `if` een ingebouwde procedure uit de globale omgeving is.
- b) Omdat maar één van de twee takken geëvalueerd mag worden.
- c) Omdat de test altijd `#t` of `#f` moet opleveren.
- d) Omdat `if` geen waarde teruggeeft.

### Vraag 3 (4 pt)

Juist of fout? Verbeter de foute stellingen.

- a) Een recursieve procedure genereert altijd een recursief proces.
- b) Een predicaat geeft altijd `#t` of `#f` terug.
- c) Een compiler voert een programma stap voor stap uit, zoals een tolk.
- d) Scheme gebruikt lexicale scope: de betekenis van een vrije variabele hangt af van waar ze in de code staat.
- e) Volgens het substitutiemodel krijgt elke procedure-oproep een eigen tijdelijk blad met bindingen.
- f) In R5RS laad je een library met `(require 2htdp/image)`.
- g) Bij `2htdp/image` ligt het punt $(0,0)$ linksboven en neemt $y$ toe naar beneden.
- h) Voor `fac` hebben zowel het recursieve als het iteratieve proces $\mathcal{O}(n)$ stappen nodig, maar het iteratieve proces gebruikt slechts constant geheugen.

### Vraag 4 (1 pt)

Leg het verschil uit tussen een **formele** en een **actuele** parameter. Duid ze aan in deze code:

```scheme
(define (oppervlakte lengte breedte)
  (* lengte breedte))

(oppervlakte 3 4)
```

### Vraag 5 (2 pt)

a) Waar staat **REPL** voor?
b) Geef de **drie evaluatieregels** van evaluator 1.0.

### Vraag 6 (1 pt)

Wat is **ariteit**? Geef de ariteit van `newline`, `abs` en `expt`, en geef een voorbeeld van een procedure met een **variabele** ariteit.

---

## Deel B: Code lezen en evalueren (15 punten)

### Vraag 7 (3 pt)

Geef de waarde van elke uitdrukking.

- a) `(- 20 (- 10 3) 2)`
- b) `(* (+ 1 2) (- 8 (/ 6 3)))`
- c) `(quotient 23 4)`
- d) `(modulo 23 4)`
- e) `(< 1 3 2)`
- f) `(substring "programma" 3 7)`

### Vraag 8 (2 pt)

Geef de waarde van elke uitdrukking.

- a) `((if (> 2 3) * -) 10 4)`
- b) `(if 0 "ja" "nee")`
- c) `(if (and (> 5 1) (not #f)) (+ 1 2) (/ 1 0))`. Waarom krijg je hier **geen** fout door de deling door nul?

### Vraag 9 (3 pt)

```scheme
(define (beoordeel score)
  (cond ((>= score 16) "onderscheiding")
        ((>= score 10) "geslaagd")
        ((>= score 8)  "tolereerbaar")
        (else          "niet geslaagd")))
```

a) Wat geven `(beoordeel 17)`, `(beoordeel 10)` en `(beoordeel 9)`?
b) Een medestudent verwisselt de eerste twee clausules. Wat geeft `(beoordeel 17)` nu? Leg uit waarom.
c) Je verwijdert de `else`-clausule (in de originele code). Wat geeft `(beoordeel 3)` dan?

### Vraag 10 (3 pt)

```scheme
(define n 2)
(define (schaal x) (* n x))
(define (test n) (+ n (schaal 10)))

(test 7)
```

a) Wat is de waarde van `(test 7)` in Scheme? Leg uit.
b) Wat zou de waarde zijn als Scheme **dynamische scope** gebruikte?
c) Binnen `test` verbergt de parameter `n` de globale `n`. Hoe heet dit fenomeen?

### Vraag 11 (2 pt)

```scheme
(define korting 0.25)

(define (prijs-na-korting prijs aantal)
  (define (totaal) (* prijs aantal))
  (- (totaal) (* (totaal) korting)))
```

a) Welke variabelen zijn **gebonden** en welke **vrij** in `totaal`?
b) Welke variabelen zijn gebonden en welke vrij in `prijs-na-korting`?
c) Waar vindt Scheme de waarde van `prijs` wanneer `totaal` opgeroepen wordt?
d) Wat is de waarde van `(prijs-na-korting 50 2)`?

### Vraag 12 (2 pt)

```scheme
(define (kwadraat x) (* x x))
(define (som-kwadraten a b)
  (+ (kwadraat a) (kwadraat b)))
```

Schrijf stap voor stap de evaluatie van `(som-kwadraten (+ 1 1) 3)` uit volgens het **substitutiemodel**.

---

## Deel C: Processen en efficiëntie (11 punten)

### Vraag 13 (4 pt)

Beide procedures berekenen $1 + 2 + \dots + n$.

```scheme
(define (som-a n)
  (if (= n 0)
      0
      (+ n (som-a (- n 1)))))

(define (som-b n)
  (define (iter i acc)
    (if (> i n)
        acc
        (iter (+ i 1) (+ acc i))))
  (iter 1 0))
```

a) Genereert elke procedure een **recursief** of een **iteratief** proces? Leg uit.
b) Schrijf de procesevolutie van `(som-a 3)` en `(som-b 3)` uit.
c) Vergelijk het aantal stappen en het geheugengebruik van beide in $\mathcal{O}$-notatie.

### Vraag 14 (3 pt)

Gebruik de code van vraag 12.

a) Teken het **omgevingsmodel** bij de oproep `(som-kwadraten 2 3)`: de globale omgeving en alle tijdelijke blaadjes, met hun bindingen.
b) Het blad voor `(kwadraat 2)` wordt aangemaakt tijdens de uitvoering van `som-kwadraten`. Wijst het naar het blad van `som-kwadraten` of naar de globale omgeving? Leg uit.
c) Wat gebeurt er met de tijdelijke blaadjes nadat de oproep afgelopen is?

### Vraag 15 (2 pt)

Welke procedures zijn **staartrecursief**, en genereren dus een iteratief proces? (Meerdere antwoorden mogelijk.) Verklaar telkens kort.

```scheme
; (a)
(define (tel-a n)
  (if (= n 0)
      0
      (+ 1 (tel-a (- n 1)))))

; (b)
(define (tel-b n acc)
  (if (= n 0)
      acc
      (tel-b (- n 1) (+ acc 1))))

; (c)
(define (dubbel-c n)
  (if (= n 0)
      1
      (* 2 (dubbel-c (- n 1)))))

; (d)
(define (aftellen n)
  (cond ((= n 0) "klaar")
        (else (aftellen (- n 1)))))
```

### Vraag 16 (2 pt)

Je onderzoekt het tijdsgedrag van `fac` via **profiling**. Je meet de uitvoeringstijd voor `n` = 5, 10 en 15, maar de metingen springen alle kanten op.

a) Wat loopt er mis, en hoe los je het op?
b) Welke vorm verwacht je voor de curve? Waarvan hangt de **absolute** tijd af, en waarvan de **vorm** van de curve?

---

## Deel D: Zelf programmeren (14 punten)

### Vraag 17 (3 pt)

Schrijf een procedure `(max-van-drie a b c)` die het grootste van drie getallen teruggeeft. Gebruik **`cond`** en **niet** de ingebouwde `max`.

```scheme
(max-van-drie 4 9 2)   ; → 9
(max-van-drie 7 7 3)   ; → 7
```

### Vraag 18 (4 pt)

a) Schrijf een procedure `(macht b n)` die $b^n$ berekent voor een natuurlijk getal $n \geq 0$, zonder `expt`. Ze mag een **recursief proces** genereren. Gebruik $b^0 = 1$ en $b^n = b \cdot b^{n-1}$.
b) Schrijf een tweede versie `(macht-iter b n)` die een **iteratief proces** genereert. Gebruik een lokale hulpprocedure.

```scheme
(macht 2 10)        ; → 1024
(macht-iter 3 4)    ; → 81
```

### Vraag 19 (3 pt)

a) Schrijf een procedure `(som-cijfers n)` die de som van de cijfers van een natuurlijk getal berekent.
   *Hint:* `(modulo 1234 10)` → `4` en `(quotient 1234 10)` → `123`.
b) Genereert jouw procedure een recursief of een iteratief proces? Waarom?

```scheme
(som-cijfers 1234)   ; → 10
(som-cijfers 7)      ; → 7
```

### Vraag 20 (4 pt)

Net zoals de wortel van Newton kun je ook de **derdemachtswortel** benaderen. Is $g$ een gok voor $\sqrt[3]{x}$, dan is een betere gok:

$$\frac{\dfrac{x}{g^2} + 2g}{3}$$

a) Schrijf een procedure `(derdemachtswortel x)` met **blokstructuur**: definieer `epsilon`, `goed-genoeg?`, `verbeter` en `probeer` lokaal. De gok is goed genoeg als $|g^3 - x| < \varepsilon$, met $\varepsilon = 0.001$. Start met gok `1.0`.
b) Welke variabele(n) zijn **vrij** in `verbeter`, en waar vindt Scheme ze? Genereert `probeer` een recursief of een iteratief proces?

```scheme
(derdemachtswortel 27)   ; ≈ 3.0
```

---

## Oplossingen

> [!warning] Stop!
> Open de oplossingen pas als je het hele examen gemaakt hebt.

> [!success]- Vraag 1: c
> `((+ 1 2)` heeft een openingshaakje te veel, dus de haakjes kloppen niet (`read-syntax`-fout).
> Let op: `(a b (c d) e)` is **syntactisch** geldig. Of het iets zinnigs oplevert bij evaluatie, is een kwestie van **semantiek**.

> [!success]- Vraag 2: b
> Volgens de standaardregel worden alle operanden eerst geëvalueerd. Bij `if` mag maar één tak uitgerekend worden, dus heeft het een eigen evaluatieregel.
> c is fout omdat alles behalve `#f` als waar telt, en d is fout omdat `if` gewoon een waarde teruggeeft.

> [!success]- Vraag 3 (0,5 pt per stelling)
> - a) **Fout.** Een recursieve procedure kan ook een iteratief proces genereren (staartrecursie).
> - b) **Juist.**
> - c) **Fout.** Dat doet een *interpreter*. Een compiler vertaalt de code vooraf in één keer naar machinecode.
> - d) **Juist.**
> - e) **Fout.** Dat is het *omgevingsmodel*. Het substitutiemodel vervangt de formele parameters door de argumenten in de body.
> - f) **Fout.** In R5RS is het `(#%require 2htdp/image)`. `(require ...)` is Racket.
> - g) **Juist.**
> - h) **Juist.**

> [!success]- Vraag 4
> - **Formele parameters**: de namen in de definitie, hier `lengte` en `breedte`.
> - **Actuele parameters**: de waarden bij de oproep, hier `3` en `4`.

> [!success]- Vraag 5
> a) **R**ead → **E**val → **P**rint → **L**oop.
> b)
> 1. Atomaire uitdrukkingen zoals getallen evalueren naar zichzelf.
> 2. Variabelen worden opgezocht in de omgeving.
> 3. Samengestelde uitdrukkingen: evalueer de operator en de operanden, en pas de operator toe op de operanden.

> [!success]- Vraag 6
> Ariteit = het aantal argumenten dat een procedure verwacht.
> - `newline`: 0 · `abs`: 1 (unair) · `expt`: 2 (binair)
> - Variabele ariteit: bv. `+`, `max`, `min`.

> [!success]- Vraag 7 (0,5 pt per deel)
> - a) `11`, want $20 - 7 - 2$
> - b) `18`, want $3 \cdot (8 - 2)$
> - c) `5`
> - d) `3`
> - e) `#f`, want 3 < 2 klopt niet (alle opeenvolgende paren moeten kloppen)
> - f) `"gram"`, de indices 3 tot en met 6 (index 7 niet inbegrepen)

> [!success]- Vraag 8
> - a) `6`. De test is `#f`, dus de `if` levert de procedure `-` op: `(- 10 4)`.
> - b) `"ja"`. `0` is *truthy*: alles behalve `#f` telt als waar.
> - c) `3`. De test is waar, dus enkel `(+ 1 2)` wordt geëvalueerd. Omdat `if` een **special form** is, wordt het alternatief `(/ 1 0)` nooit uitgerekend.

> [!success]- Vraag 9
> a) `"onderscheiding"`, `"geslaagd"`, `"tolereerbaar"`
> b) `"geslaagd"`. `cond` probeert de clausules van boven naar onder en stopt bij de **eerste** ware test. `(>= 17 10)` is al waar, dus `"onderscheiding"` wordt nooit bereikt.
> c) Geen enkele test is waar en er is geen `else`, dus `cond` geeft de onzichtbare waarde **`void`** terug (er wordt niets getoond).

> [!success]- Vraag 10
> a) **27.** In `test` is `n` = 7. `schaal` werd globaal gedefinieerd, dus de vrije `n` in `schaal` wordt **lexicaal** opgezocht in de globale omgeving: `n` = 2. Dus `(schaal 10)` = 20, en $7 + 20 = 27$.
> b) **77.** Met dynamische scope zoekt `schaal` `n` op in de omgeving van wie haar opriep (`test`, waar `n` = 7): `(schaal 10)` = 70, en $7 + 70 = 77$.
> c) **Shadowing.**

> [!success]- Vraag 11 (0,5 pt per deel)
> a) In `totaal`: **geen** gebonden variabelen (geen parameters). **Vrij**: `prijs`, `aantal` en `*`.
> b) In `prijs-na-korting`: **gebonden**: `prijs` en `aantal` (formele parameters); `totaal` is er lokaal gedefinieerd. **Vrij**: `korting`, `-` en `*`.
> c) In het tijdelijke blad van de oproep van `prijs-na-korting`. Dankzij **lexicale scope** zoekt Scheme van binnen naar buiten: eerst in `totaal`, dan in de omliggende procedure.
> d) `75.0`. Het totaal is 100, de korting $100 \cdot 0.25 = 25.0$, dus $100 - 25.0 = 75.0$.

> [!success]- Vraag 12
> ```text
> (som-kwadraten (+ 1 1) 3)
> → (som-kwadraten 2 3)                 ; argumenten uitrekenen
> → (+ (kwadraat 2) (kwadraat 3))       ; a → 2, b → 3 invullen in de body
> → (+ (* 2 2) (* 3 3))                 ; x invullen in de body van kwadraat
> → (+ 4 9)
> → 13
> ```

> [!success]- Vraag 13
> a)
> - `som-a` → **recursief proces**: na elke recursieve oproep moet nog `(+ n …)` gebeuren, een **uitgestelde bewerking**.
> - `som-b` → **iteratief proces**: de recursieve oproep van `iter` is de laatste stap (staartrecursie). De volledige toestand zit in `i` en `acc`.
>
> b)
> ```text
> (som-a 3)
> (+ 3 (som-a 2))
> (+ 3 (+ 2 (som-a 1)))
> (+ 3 (+ 2 (+ 1 (som-a 0))))
> (+ 3 (+ 2 (+ 1 0)))
> (+ 3 (+ 2 1))
> (+ 3 3)
> 6
>
> (som-b 3)
> (iter 1 0)
> (iter 2 1)
> (iter 3 3)
> (iter 4 6)
> 6
> ```
> c) Beide hebben $\mathcal{O}(n)$ stappen. `som-a` gebruikt $\mathcal{O}(n)$ geheugen (het proces zwelt op en krimpt weer), `som-b` gebruikt **constant** geheugen: $\mathcal{O}(1)$.

> [!success]- Vraag 14
> a)
> ```mermaid
> flowchart BT
>     E1["E1: (som-kwadraten 2 3)<br/>a → 2, b → 3"] --> G["Globale omgeving<br/>kwadraat → procedure<br/>som-kwadraten → procedure<br/>+, * → ingebouwd"]
>     E2["E2: (kwadraat 2)<br/>x → 2"] --> G
>     E3["E3: (kwadraat 3)<br/>x → 3"] --> G
> ```
> b) Naar de **globale omgeving**. Een nieuw blad hangt aan de omgeving waarin de procedure **gedefinieerd** werd, niet waar ze **opgeroepen** wordt. `kwadraat` werd globaal gedefinieerd. Dat is precies lexicale scope: `kwadraat` kan `a` en `b` dus niet zien.
> c) Ze verdwijnen zodra de oproep afgelopen is; het geheugen wordt vrijgemaakt (*garbage collection*).

> [!success]- Vraag 15: b en d
> - (a) **Niet**: na de oproep moet nog `(+ 1 …)` gebeuren.
> - (b) **Wel**: de recursieve oproep is de allerlaatste stap; de toestand zit in `acc`.
> - (c) **Niet**: na de oproep moet nog `(* 2 …)` gebeuren.
> - (d) **Wel**: de oproep in de `else`-clausule is de laatste stap; er is niets uitgesteld.

> [!success]- Vraag 16
> a) De invoer is **te klein**. Zulke berekeningen zijn zo snel dat achtergrondprocessen de meting verstoren. Gebruik **zeer grote** waarden van `n` en meet voor steeds grotere invoer.
> b) Een **lineaire** curve: $\mathcal{O}(n)$. De absolute tijd hangt af van de **hardware**, de vorm van de curve van het **algoritme**.

> [!success]- Vraag 17
> ```scheme
> (define (max-van-drie a b c)
>   (cond ((and (>= a b) (>= a c)) a)
>         ((>= b c) b)
>         (else c)))
> ```
> **Puntenverdeling:** correcte `cond`-structuur (1), juiste logica, ook bij gelijke waarden: gebruik `>=` en niet `>` (1), `else` als laatste clausule (1).
> Geneste `if`'s werken ook, maar zijn minder leesbaar.

> [!success]- Vraag 18
> a) Recursief proces:
> ```scheme
> (define (macht b n)
>   (if (= n 0)
>       1                            ; basisclausule
>       (* b (macht b (- n 1)))))    ; inductieclausule
> ```
> b) Iteratief proces:
> ```scheme
> (define (macht-iter b n)
>   (define (iter teller resultaat)
>     (if (= teller 0)
>         resultaat
>         (iter (- teller 1) (* resultaat b))))
>   (iter n 1))
> ```
> Controle: `(iter 4 1)` → `(iter 3 3)` → `(iter 2 9)` → `(iter 1 27)` → `(iter 0 81)` → `81`.
> **Puntenverdeling:** per versie basisclausule (0,5), correcte recursieve stap (1), correcte startwaarden of oproep (0,5).

> [!success]- Vraag 19
> a)
> ```scheme
> (define (som-cijfers n)
>   (if (< n 10)
>       n
>       (+ (modulo n 10) (som-cijfers (quotient n 10)))))
> ```
> b) Een **recursief** proces: na de recursieve oproep moet nog `(+ (modulo n 10) …)` gebeuren.
>
> Iteratieve versie (ook goed):
> ```scheme
> (define (som-cijfers-iter n)
>   (define (iter rest som)
>     (if (= rest 0)
>         som
>         (iter (quotient rest 10) (+ som (modulo rest 10)))))
>   (iter n 0))
> ```
> `(iter 1234 0)` → `(iter 123 4)` → `(iter 12 7)` → `(iter 1 9)` → `(iter 0 10)` → `10`

> [!success]- Vraag 20
> a)
> ```scheme
> (define (derdemachtswortel x)
>   (define epsilon 0.001)
>   (define (goed-genoeg? gok)
>     (< (abs (- (* gok gok gok) x)) epsilon))
>   (define (verbeter gok)
>     (/ (+ (/ x (* gok gok)) (* 2 gok)) 3))
>   (define (probeer gok)
>     (if (goed-genoeg? gok)
>         gok
>         (probeer (verbeter gok))))
>   (probeer 1.0))
> ```
> b) In `verbeter` is `x` vrij (en ook `/`, `+` en `*`). Scheme vindt `x` via **lexicale scope** in de omliggende procedure `derdemachtswortel`; de operatoren in de globale omgeving. `probeer` genereert een **iteratief** proces: de recursieve oproep is de laatste stap.
>
> **Puntenverdeling:** (a) 3 punten: blokstructuur en `epsilon`, `goed-genoeg?`, `verbeter` en `probeer`. (b) 1 punt.

---

## Puntentabel

| Deel | Max | Mijn score |
| --- | --- | --- |
| A: Theorie | 10 | |
| B: Code lezen | 15 | |
| C: Processen | 11 | |
| D: Programmeren | 14 | |
| **Totaal** | **50** | |
| **Op 20** (totaal ÷ 2,5) | **20** | |

> [!tip] Na het examen
> - Fouten in **deel B of C**? Herlees hoofdstukken 4, 8 en 9 van de [[Samenvatting Les 1-5|samenvatting]].
> - Fouten in **deel D**? Typ je oplossing over in DrRacket en test ze met `trace`.
> - Oefen elke iteratieve procedure ook eens als recursieve versie, en omgekeerd.
