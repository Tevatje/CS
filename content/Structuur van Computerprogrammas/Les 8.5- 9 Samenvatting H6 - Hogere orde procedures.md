---
title: "Hoofdstuk 6: Hogere orde procedures en anonieme procedures"
vak: Structuur van Computerprogramma's
les: 9
type: samenvatting
hoofdstuk: 6
datum: 2026-10-15
sicp: "1.3.1 – 1.3.4, 2.2.1"
tags:
  - structuur-van-computerprogrammas
  - unief
  - samenvatting
  - scheme
  - hogere-orde-procedures
  - lambda
  - let
  - map-filter-accumulate
  - sicp
---

> [!abstract] H6 in één oogopslag
> - Procedures zijn in Scheme **eersterangsburgers**: je kan ze doorgeven als argument en teruggeven als resultaat, net als getallen.
> - Een **hogere orde procedure** neemt een procedure als argument of geeft er een terug. Het gemeenschappelijke patroon schrijf je één keer, de **verschillen worden parameters**.
> - Met **`lambda`** maak je een procedure **zonder naam**. `(define (f x) ...)` is gewoon syntactische suiker voor `(define f (lambda (x) ...))`.
> - **`let`**, **`let*`** en **`letrec`** maken lokale namen. `let` en `let*` zijn syntactische suiker voor lambda's die je meteen oproept.
> - Wiskundige toepassingen: **nulpunten** (half-interval), **dekpunten**, **wortels** en **demping**.
> - De drie bekende hogere orde procedures op lijsten: **`map`**, **`filter`** en **`accumulate`**.

> [!tip] Interactieve uitleg
> Snap je een stuk niet? In het [Interactief Lambda-lab H6 ↗](https://tevatje.github.io/CS/static/apps/lambda-lab-h6.html) zie je elk idee stap voor stap gebeuren, met een zelftest van 10 vragen.

```mermaid
flowchart LR
    A["6.1 Hogere orde<br/>procedures"] --> B["6.2 lambda"] --> C["6.3 let, let*<br/>en letrec"] --> D["6.4 Nulpunten<br/>en dekpunten"] --> E["6.5 Procedures die<br/>procedures maken"] --> F["6.6 map, filter<br/>en accumulate"] --> G["6.7 Toepassingen"]
```

> [!info]- Bronnen
> - Slides: [[Hoofdstuk 6 - Hogere Orde Procedures.key.pdf|Hoofdstuk 6 (slides)]]
> - Lesnotities: [[Les 9 15-10-2026|Les 9]]
> - Vorige samenvatting: [[Samenvatting Les 1-5]]
> - SICP: §1.3.1 – §1.3.4 en §2.2.1

---

## 1. Hogere orde procedures: wat en waarom? (6.1)

### Procedures zijn eersterangsburgers

```scheme
(define (square x) (* x x))
(define (id y) y)

(define kwadraat (id square))   ; square wordt doorgegeven: eerst als argument, dan als resultaat
(kwadraat 10)                   ; → 100
```

| Taal | Procedures zijn… | Wat kan je ermee? |
| --- | --- | --- |
| **C** | tweederangsburgers | opschrijven en oproepen, maar **niet doorgeven** |
| **Scheme** | **eersterangsburgers** | doorgeven als argument én teruggeven als resultaat (net als getallen, booleans, strings…) |

### De orde van een procedure

- **Eerste orde**: neemt een datawaarde (bv. een getal) en geeft een datawaarde terug.
- **Tweede orde**: neemt of geeft een eerste orde procedure. Enzovoort…
- **Hogere orde procedure** = de algemene naam voor elke procedure die een procedure neemt of teruggeeft. De exacte orde maakt niet uit.

### Motivatie: vier keer bijna dezelfde code

| Oproep | Berekening |
| --- | --- |
| `(sum-integers 5 9)` | $5 + 6 + 7 + 8 + 9 = 35$ |
| `(sum-squares 5 9)` | $5^2 + 6^2 + 7^2 + 8^2 + 9^2 = 255$ |
| `(sum-every-two-ints 5 9)` | $5 + 7 + 9 = 21$ |
| `(pi-sum a b)` | $\frac{1}{a(a+2)} + \frac{1}{(a+4)(a+6)} + \frac{1}{(a+8)(a+10)} + \dots$ (voor $a = 1$ benadert dit $\pi/8$) |

```scheme
(define (sum-ints a b)
  (if (> a b)
      0
      (+ a
         (sum-ints (+ a 1) b))))

(define (sum-sqrs a b)
  (if (> a b)
      0
      (+ (square a)
         (sum-sqrs (+ a 1) b))))
```

De vier oplossingen verschillen maar op twee plaatsen:

| Procedure | **term**: wat tel je op? | **next**: hoe ga je verder? |
| --- | --- | --- |
| `sum-ints` | `a` | `(+ a 1)` |
| `sum-sqrs` | `(square a)` | `(+ a 1)` |
| `sum-every-two-ints` | `a` | `(+ a 2)` |
| `pi-sum` | `(/ 1.0 (* a (+ a 2)))` | `(+ a 4)` |

> [!warning] Probleem
> Vier keer zoveel **leeswerk, onderhoudswerk en debugwerk** voor eigenlijk hetzelfde idee.

### De oplossing: abstraheer het patroon

We houden wat gemeenschappelijk is, en **de verschillen worden parameters**:

```scheme
(define (sum a b term next)
  (if (> a b)
      0
      (+ (term a)
         (sum (next a) b term next))))
```

Wiskundig is dit $\displaystyle\sum_{k=a,\ (\text{next } k)}^{b} \text{term}(k)$.

Met kleine **miniprocedures** om in de hogere orde procedure te pluggen:

```scheme
(define (id x) x)
(define (plus-one x) (+ 1 x))
(define (plus-two x) (+ 2 x))
(define (pi-term x) (/ 1 (* x (+ x 2))))
(define (pi-next x) (+ x 4))

(define (sum-ints2 a b)           (sum a b id plus-one))      ; (sum-ints2 5 9)           → 35
(define (sum-squares2 a b)        (sum a b square plus-one))  ; (sum-squares2 5 9)        → 255
(define (sum-every-two-ints2 a b) (sum a b id plus-two))      ; (sum-every-two-ints2 5 9) → 21
(define (pi-sum2 a b)             (sum a b pi-term pi-next))  ; (pi-sum2 5 13)            → 1973/45045
```

> [!tip] Voordelen van hogere orde procedures
> 1. **Eén keer schrijven, één keer debuggen.** Zit er een fout in het patroon zelf, dan pas je het op één plek aan in plaats van in elke procedure apart.
> 2. **Sneller programmeren.** Ken je de bekende hogere orde procedures vanbuiten, dan herken je ze meteen en plug je gewoon de juiste functies in.
> 3. **Korte, leesbare code.** Je ziet in één oogopslag *wat* de code doet, want je leest de naam van de hogere orde procedure. Je code gaat meer over het "wat" dan over het "hoe" → **declaratief programmeren**.

---

## 2. Anonieme procedures: `lambda` (6.2)

### Het probleem: te veel namen

`pi-term` en `pi-next` worden maar **één keer** gebruikt, maar vervuilen de omgeving met hun naam. Lokaal definiëren is al beter:

```scheme
(define (pi-sum3 a b)
  (define (pi-term x) (/ 1 (* x (+ x 2))))
  (define (pi-next x) (+ x 4))
  (sum a b pi-term pi-next))
```

…maar het blijft jammer dat je een naam moet verzinnen voor iets dat je maar één keer gebruikt.

> [!question] Kunnen we een procedure maken en meteen doorgeven, zonder naam?
> Ja, met **`lambda`** (een *anonieme procedure*).

### `lambda` in de praktijk

```scheme
> (lambda (x) (* 2 x))                  ; procedure maken (meteen opgeruimd na het printen)
#<procedure>
> ((lambda (x) (* 2 x)) 5)              ; procedure maken én meteen oproepen
10
> (define double (lambda (x) (* 2 x)))  ; variabele double binden aan een procedure
> (double 5)
10
```

**Zo lees je een lambda:** `(lambda (x y) (+ x (square y)))` = "maak een functie van 2 parameters `x` en `y` die $x + y^2$ uitrekent".

Typisch gebruik: naamloze procedures **direct als argument doorgeven**.

```scheme
(define (pi-sum4 a b)
  (sum a b
       (lambda (x) (/ 1 (* x (+ x 2))))   ; naamloze term
       (lambda (x) (+ x 4))))             ; naamloze next
```

### De `lambda` special form

```scheme
(lambda (<naam1> <naam2> ... <naamn>)
  <uitdrukking1>
  ...
  <uitdrukkingm>)
```

- Neemt een **lijst van parameters** en een **reeks body-expressies**.
- De waarde van een lambda is een **procedure-object**.
- Een naam is niet nodig, **tenzij de body recursief is** (de procedure moet zichzelf dan kunnen oproepen).

> [!important] De 3 "levens" van een Scheme procedure
> 1. **Opschrijven**: de lambda-form (de tekst).
> 2. **Evalueren**: op basis van de form wordt een procedure-object gemaakt.
> 3. **Oproepen**: de body wordt uitgevoerd met de juiste bindingen.

> [!note]- Evaluator 4.0 (= versie 3.1 + `lambda`)
> De special form `(lambda (<naam1> ... <naamn>) <uitdrukking1> ... <uitdrukkingm>)` wordt uitgevoerd door een **procedure-object te maken in het geheugen**.
>
> Om dit volledig correct uit te leggen moet het omgevingsmodel met "atomaschriftjes" verfijnd worden tot het omgevingsmodel met **omgevingsdiagrammen** → zie **hoofdstuk 9**.

### Syntactische suiker: er bestaat maar één `define`

In hoofdstuk 2 vertelde de prof een "leugentje om bestwil". De procedure-`define` is eigenlijk een gewone `define` met een lambda:

```scheme
(define (<naam> <parameters>) <uitdrukkingen>)
;; is precies hetzelfde als
(define <naam> (lambda (<parameters>) <uitdrukkingen>))
```

> [!info] Definitie: syntactische suiker
> Syntax die te herleiden valt tot samenstellingen van **meer fundamentele constructies** van de taal. Handig voor de programmeur, en je hoeft er **geen nieuwe concepten** voor te begrijpen.

### Tweede typisch gebruik: procedures teruggeven uit procedures

```scheme
(define (global1 x)       ; geeft een GETAL terug
  (define local 20)
  (+ x local 30))
(global1 10)              ; → 60

(define (global2 x)       ; geeft een PROCEDURE terug
  (define local 20)
  (lambda (y)
    (+ x local y)))
((global2 10) 30)         ; → 60   ← let op de dubbele haakjes ((
```

**Wat gebeurt er als je de teruggegeven procedure oproept?** Met het substitutiemodel:

```
((global2 10) 30)
⇒ ([(define local 20) (lambda (y) (+ 10 local y))] 30)
⇒ ((lambda (y) (+ 10 20 y)) 30)
⇒ (+ 10 20 30)
⇒ 60
```

- Bij de oproep `(global2 10)` ontstaat er conceptueel een **kopie** van `(lambda (y) ...)` waarin `x = 10` al ingevuld is.
- Met `(global2 50)` krijg je een kopie met `x = 50` → `((global2 50) 30)` ⇒ `100`.
- De teruggegeven procedure **gebruikt dus de variabelen van `global2`**.

> [!warning] Let op
> Zowel het substitutiemodel als het vereenvoudigde omgevingsmodel zijn hier eigenlijk **niet helemaal correct**. Het juiste model volgt in H9.

---

## 3. Lokale definities met `let`, `let*` en `letrec` (6.3)

### Motivatie: deelexpressies "buiten haakjes" brengen

$$f(x) = \frac{x^2 + 1}{x^2 - 1}$$

```scheme
(define (f1 x)              ; x² wordt 2 keer berekend
  (/ (+ (square x) 1)
     (- (square x) 1)))

(define (f2 x)              ; x² een lokale naam y geven en 2 keer gebruiken
  (define y (square x))
  (/ (+ y 1) (- y 1)))
```

Maar dat lukt niet altijd: **`define` kan alleen vooraan in een procedure staan**. Bij de Sierpinski-driehoek heeft de deelexpressie alleen zin in de else-tak van de `if`, en daar mag geen `define` staan:

```scheme
(define (sierpinski-triangle size level)
  (if (zero? level)
      (triangle size "solid" "purple")
      (above (sierpinski-triangle (/ size 2) (- level 1))           ; 3 keer exact
             (beside (sierpinski-triangle (/ size 2) (- level 1))   ; dezelfde
                     (sierpinski-triangle (/ size 2) (- level 1)))))) ; recursieve oproep!
```

### De oplossing: `let`

```scheme
(define (f x)
  (let ((y (square x)))
    (/ (+ y 1) (- y 1))))

(define (sierpinski-triangle2 size level)
  (if (zero? level)
      (triangle size "solid" "purple")
      (let ((subtriangle (sierpinski-triangle2 (/ size 2) (- level 1))))
        (above subtriangle
               (beside subtriangle subtriangle)))))
```

**Sneller én leesbaarder.** Lees een `let` zoals in een wiskundige stelling: "*zij* $y = x^2$ in de volgende uitspraak…".

Omgevingen bij `(f 10)`: de `let` maakt een nieuwe uitbreiding bovenop de omgeving van de oproep.

```mermaid
flowchart BT
    L["let-uitbreiding<br/>y → 100"] --> P["oproep (f 10)<br/>x → 10"] --> G["globale omgeving<br/>+, *, abs, f, ..."]
```

> [!note]- Evaluator 4.1 (= 4.0 + `let`)
> `(let ((<naam1> <uitdr1>) ... (<naamn> <uitdrn>)) <body1> ... <bodym>)` uitvoeren in een omgeving betekent:
> 1. Er wordt een **nieuwe tijdelijke uitbreiding** van die omgeving gemaakt met de nieuwe namen `<naami>` erin.
> 2. Die namen worden gebonden aan de waarden van de `<uitdri>`, geëvalueerd in de **originele** omgeving.
> 3. De body-uitdrukkingen worden één na één uitgevoerd in die tijdelijke uitbreiding.
> 4. De uitbreiding wordt ge-garbage-collect. De waarde van de **laatste** body-uitdrukking is de waarde van de hele `let`.

### Inzicht: het verband tussen `lambda` en `let`

Naast `f1` en `f2` zijn er nog drie versies, allemaal met **dezelfde uitkomst**:

```scheme
(define (f3 x)                                ; met een hulpprocedure
  (define (f-help y) (/ (+ y 1) (- y 1)))
  (f-help (square x)))

(define (f4 x)                                ; met een lambda die meteen opgeroepen wordt
  ((lambda (y) (/ (+ y 1) (- y 1)))
   (square x)))

(define (f x)                                 ; met let
  (let ((y (square x)))
    (/ (+ y 1) (- y 1))))
```

- Een **`let` uitvoeren**: namen binden aan waarden, dan de body uitvoeren.
- Een **`lambda` oproepen**: parameters (= namen) binden aan argumenten (= waarden), dan de body uitvoeren.

> [!important] `let` is syntactische suiker: een `let` is een lambda die meteen wordt opgeroepen
> ```scheme
> (let ((<naam1> <uitdr1>)
>       ...
>       (<naamn> <uitdrn>))
>   <body>)
>
> ;; =
>
> ((lambda (<naam1> ... <naamn>)
>    <body>)
>  <uitdr1> ... <uitdrn>)
> ```

### Valkuil: `let`-bindingen gebeuren "allemaal tegelijk"

Lees de bindingen van een `let` **niet van boven naar onder**, maar als **allemaal tegelijk**:

```scheme
(define (f x)
  (let ((sq (square x))
        (numerator (+ sq 1))       ; ✖ sq bestaat hier nog niet!
        (denominator (- sq 1)))
    (/ numerator denominator)))

(f 10)  ; ✖✖ sq: undefined; cannot reference an identifier before its definition
```

> [!warning] Regel
> In een `let` mag je **geen gebruik maken van de variabelen die je aan het binden bent**. De uitdrukkingen worden in de originele omgeving geëvalueerd. Logisch als je naar de lambda-vertaling kijkt: de argumenten worden geëvalueerd *voor* de lambda opgeroepen wordt.

Je kan het nabootsen met **geneste `let`s**, maar dat is minder leesbaar, kort en elegant:

```scheme
(define (f x)
  (let ((sq (square x)))
    (let ((numerator (+ sq 1))
          (denominator (- sq 1)))
      (/ numerator denominator))))

(f 10)  ; → 101/99 (DrRacket toont dit als 1 2/99)
```

### De oplossing: `let*`

Zelfde idee, maar de bindingen gebeuren **van boven naar onder**:

```scheme
(define (f x)
  (let* ((sq (square x))
         (numerator (+ sq 1))       ; ✔ mag sq gebruiken
         (denominator (- sq 1)))    ; ✔ mag sq (en numerator) gebruiken
    (/ numerator denominator)))

(f 10)  ; → 101/99
```

In een `let*` mag je in de $i$-de binding de $j$-de binding gebruiken als $i > j$. Elke binding krijgt haar **eigen uitbreiding**:

```mermaid
flowchart BT
    D["denominator → 99"] --> N["numerator → 101"] --> S["sq → 100"] --> X["oproep (f 10)<br/>x → 10"] --> G["globale omgeving"]
```

> [!note]- Evaluator 4.2 (= 4.1 + `let*`)
> 1. Er wordt een tijdelijke uitbreiding gemaakt met `<naam1>` gebonden aan de waarde van `<uitdr1>` in de **originele** omgeving.
> 2. Daarvan wordt een uitbreiding gemaakt met `<naam2>` gebonden aan de waarde van `<uitdr2>` in de **eerste uitbreiding**, enzovoort tot `<naamn>`.
> 3. De body wordt één na één uitgevoerd in de **laatste** van die uitbreidingen.
> 4. De uitbreidingen worden ge-garbage-collect. De waarde van de laatste body-uitdrukking is de waarde van de hele `let*`.

> [!important] `let*` is ook syntactische suiker: geneste lambda's
> ```scheme
> (let* ((<naam1> <uitdr1>)
>        (<naam2> <uitdr2>)
>        ...
>        (<naamn> <uitdrn>))
>   <body>)
>
> ;; =
>
> ((lambda (<naam1>)
>    ((lambda (<naam2>)
>       ...
>         ((lambda (<naamn>)
>            <body>)
>          <uitdrn>)
>       ...)
>     <uitdr2>))
>  <uitdr1>)
> ```
> Het argument van de $i$-de applicatie staat genest in de $j$-de lambda ($i > j$). Door **lexicale scoping** ziet de body alle variabelen.

### Valkuil: de afhankelijkheid mag niet recursief zijn

Met `let*` ziet een latere binding een eerdere, maar **niet omgekeerd**. Twee procedures die *elkaar* oproepen lukt dus niet:

```scheme
(let* ((even-1? (lambda (n) (if (= n 0) #t (odd-1? (- n 1)))))   ; ✖ ziet odd-1? niet
       (odd-1?  (lambda (n) (if (= n 0) #f (even-1? (- n 1))))))  ; ✔ ziet even-1? wel
  (odd-1? 2))
```

### De oplossing: `letrec`

Met `letrec` zijn **mutuele (recursieve) afhankelijkheden toegestaan**:

```scheme
(letrec ((even-1? (lambda (n)
                    (if (= n 0) #t (odd-1? (- n 1)))))
         (odd-1?  (lambda (n)
                    (if (= n 0) #f (even-1? (- n 1))))))
  (odd-1? 2))   ; → #f

(letrec ((fac (lambda (n)
                (if (= n 0)
                    1
                    (* n (fac (- n 1)))))))
  (fac 5))      ; → 120

fac             ; ✖✖ fac: undefined → fac bestaat alleen binnen de letrec
```

> [!note]- Evaluator 4.3 (= 4.2 + `letrec`)
> 1. Er wordt een nieuwe tijdelijke uitbreiding gemaakt met de nieuwe namen `<naami>` erin.
> 2. De namen worden gebonden aan de waarden van de `<uitdri>`, geëvalueerd in **deze uitgebreide omgeving** (niet in de originele!). Daardoor kunnen de uitdrukkingen naar elkaar en naar zichzelf verwijzen.
> 3. De body wordt één na één uitgevoerd in die uitbreiding.
> 4. De uitbreiding wordt ge-garbage-collect. De waarde van de laatste body-uitdrukking is de waarde van de hele `letrec`.
>
> `letrec` is ook syntactische suiker, maar dat kan nu nog niet uitgelegd worden.

### Overzicht: `let` vs `let*` vs `letrec`

| | Waar worden de uitdrukkingen geëvalueerd? | Mag een binding een andere gebruiken? | Syntactische suiker voor |
| --- | --- | --- | --- |
| `let` | in de **originele** omgeving | ✖ nee, alles "tegelijk" | een lambda die meteen opgeroepen wordt |
| `let*` | telkens in de **vorige uitbreiding** | ✔ alleen eerdere bindingen (boven → onder) | geneste lambda's |
| `letrec` | in de **nieuwe uitbreiding zelf** | ✔ alle bindingen, ook (wederzijds) recursief | (wordt later uitgelegd) |

> [!tip] Uit de les: "lambda is sterker dan let"
> Elke `let` en `let*` kan je herschrijven met `lambda` (ze zijn maar suiker). Omgekeerd lukt niet: een lambda die je doorgeeft of teruggeeft is geen `let`.

---

## 4. Wiskundige hogere orde functies (6.4)

> [!info] Hulpprocedures
> `square` en `average` zijn zelf gedefinieerd, bv. `(define (average a b) (/ (+ a b) 2))`. De traces hieronder maak je met `trace`.

### Nulpunten zoeken: de half-interval methode

**Idee:** als $f$ in $a$ en $b$ een **ander teken** heeft en voldoende "braaf" is (continu, …), dan moet ze ergens tussen $a$ en $b$ de x-as snijden. We **halveren telkens het interval** waarin we zoeken. Dit is alweer een **benaderingsmethode**.

```scheme
(define (zero f a b)
  (define (close-enough? x y)
    (< (abs (- x y)) 0.001))
  (let ((mid (average a b)))
    (if (close-enough? a b)
        mid
        (let ((value (f mid)))
          (cond ((> value 0) (zero f a mid))   ; nulpunt ligt links van mid
                ((< value 0) (zero f mid b))   ; nulpunt ligt rechts van mid
                (else mid))))))                ; precies raak
```

- **Type:** neemt een **procedure + 2 getallen** en geeft een **getal** terug.
- Voorbeeld met $f(x) = 2x + 3$ (nulpunt in $-1.5$):

```scheme
(define (f x) (+ (* x 2) 3))
(zero f -3 1)   ; → -1.5               geluk: na 3 oproepen precies op het nulpunt
(zero f -3 2)   ; → -1.50006103515625  14 oproepen, benadering
```

> [!warning] Let op de richting
> Deze versie gaat ervan uit dat $f(a) < 0$ en $f(b) > 0$. Is $f(mid) > 0$, dan zoekt ze links verder.

### Dekpunten zoeken

> [!info] Definitie: dekpunt (fixpunt)
> Een **dekpunt** van een functie $f$ is een waarde $x$ zodat $x = f(x)$.

Je benadert het dekpunt door $f$, vertrekkend van een startwaarde $x_0$, steeds opnieuw toe te passen op haar eigen output, tot het resultaat nog maar weinig verandert: $f(f(f(\dots f(x_0)\dots)))$. De functie moet opnieuw voldoende braaf zijn.

```scheme
(define (fixpoint f)
  (define (close-enough? x y)
    (< (abs (- x y)) 0.0001))
  (define (try guess)
    (let ((next (f guess)))
      (if (close-enough? guess next)
          next
          (try next))))
  (try 1.0))

(fixpoint cos)              ; → 0.7390547907469175
(cos 0.7390547907469175)    ; → 0.7391055719265361   inderdaad een vrij goede benadering
```

- **Type:** neemt een **procedure** en geeft een **getal** terug.
- De trace toont hoe `try` heen en weer springt rond 0.739 (1.0 → 0.540 → 0.858 → 0.654 → …) tot het verschil klein genoeg is.

### Wortels berekenen als dekpuntprobleem

$$y = \sqrt{x} \;\Rightarrow\; y^2 = x \;\Leftrightarrow\; y = \frac{x}{y}$$

We zoeken dus een dekpunt van $f(y) = \dfrac{x}{y}$:

```scheme
(define (sqrt3 x)
  (fixpoint (lambda (y) (/ x y))))   ; mooie code… maar convergeert niet!
```

`(sqrt3 5)` geeft `try 1.0 → 5.0 → 1.0 → 5.0 → …`: de iteratie **oscilleert oneindig lang** tussen 2 waarden. Waarom?

$$y_1 = \frac{x}{y_0} \;\Rightarrow\; y_2 = \frac{x}{y_1} = \frac{x}{\;x / y_0\;} = y_0$$

### Demping

**Demping** is een standaardtechniek in de numerieke wiskunde tegen "overshooting". In plaats van meteen naar de volgende waarde te springen, neem je het **gemiddelde van de huidige en de volgende waarde**:

$$y_1^{\text{gedempt}} = \frac{y_0 + y_1}{2} = \frac{y_0 + \frac{x}{y_0}}{2} \quad\Rightarrow\quad \text{dekpunt van } f(y) = \frac{y + \frac{x}{y}}{2}$$

```scheme
(define (sqrt4 x)
  (fixpoint (lambda (y) (average y (/ x y)))))

(sqrt4 5)   ; try 1.0 → 3.0 → 2.333 → 2.238 → 2.23607 → 2.236067977499978
```

> [!tip] Herkenning
> Dit is precies de `improve`-stap van Newton uit H3 (zie [[Les 4 deel 2 H3  29-09-2026 Complexe procedures|Les 4, deel 2]]). De slide zegt dat dit nog weinig bijbrengt over programmeren; het nut voor de structuur van je code zie je in 6.5.

---

## 5. Procedures die procedures maken (6.5)

### Generische versies van $x \cdot n$ en $x^n$

```scheme
(define (maak-schaler factor)           ; neemt een getal, geeft een procedure
  (lambda (x)
    (* x factor)))

(define (maak-machtsverheffer macht)    ; neemt een getal, geeft een procedure
  (lambda (x)
    (expt x macht)))

;; met namen voor de teruggegeven procedures…
(define dubbelaar  (maak-schaler 2))
(define trippelaar (maak-schaler 3))
(define kwadraat   (maak-machtsverheffer 2))
(define cubisch    (maak-machtsverheffer 3))
(dubbelaar 10)                  ; → 20
(cubisch 4)                     ; → 64

;; …of zonder ze een naam te geven
((maak-schaler 3) 10)           ; → 30
((maak-machtsverheffer 2) 4)    ; → 16
```

### Generische versie van `sqrt`

Je geeft een **precisie** (een getal) en er komt een **procedure** uit om wortels te berekenen:

```scheme
(define (make-sqrt p)
  (lambda (x)
    (define (good-enough? guess)
      (< (abs (- (square guess) x)) p))
    (define (improve guess)
      (average guess (/ x guess)))
    (define (sqrt-iter guess)
      (if (good-enough? guess)
          guess
          (sqrt-iter (improve guess))))
    (sqrt-iter 1.0)))

(define fast-sqrt    (make-sqrt 0.1))
(define precise-sqrt (make-sqrt 0.0000001))
(fast-sqrt 4)      ; → 2.000609756097561
(precise-sqrt 4)   ; → 2.000000000000002
```

Deze procedure heeft één **"magic constant"** minder (de precisie zit niet meer hard-coded in de code) en is dus **herbruikbaarder**.

### `average-damp`: demping als eigen procedure

Demping is een **algemeen toepasbaar** concept in de wiskunde, dus het verdient een eigen procedure. Deze procedure **neemt een procedure en geeft een procedure terug**:

```scheme
(define (average-damp f)
  (lambda (y)
    (average y (f y))))

(define (sqrt5 x)
  (fixpoint (average-damp (lambda (y) (/ x y)))))

(sqrt5 4)   ; try 1.0 → 2.5 → 2.05 → 2.0006 → … → 2.000000000000002
```

### Hergebruik: bijna gratis een derdemachtswortel

$$y = \sqrt[3]{x} \;\Rightarrow\; y^3 = x \;\Leftrightarrow\; y = \frac{x}{y^2}$$

```scheme
(define (cube-root x)
  (fixpoint (average-damp (lambda (y) (/ x (square y))))))

(cube-root 27)   ; → 3.000022143521597
```

```mermaid
flowchart TD
    FP["fixpoint<br/>procedure → getal"]
    AD["average-damp<br/>procedure → procedure"]
    S["sqrt5"]
    C["cube-root"]
    FP --> S
    AD --> S
    FP --> C
    AD --> C
```

> [!quote] Kernboodschap
> Hogere orde procedures laten ons toe om **zeer krachtige en zeer generieke codepatronen** op te schrijven en die nadien **maximaal te hergebruiken**.

---

## 6. Hogere orde procedures op lijsten (6.6)

In plaats van operaties op lijsten telkens van nul af recursief te programmeren, zoeken we naar **gemeenschappelijke recursieve patronen** en gieten we die in hogere orde procedures. (Basis over lijsten: zie [[Les 7 8-10-2026|Les 7]].)

### `map`: een lijst transformeren

`square-all`, `double-all`, `cube-all` en `sign-all` zijn allemaal hetzelfde, op de toegepaste functie na:

```scheme
(define (square-all lst)
  (if (null? lst)
      '()
      (cons (square (car lst))
            (square-all (cdr lst)))))
```

Abstraheren geeft **`map`** (zit ingebouwd in R5RS):

```scheme
(define (map2 f lst)
  (if (null? lst)
      '()
      (cons (f (car lst))
            (map2 f (cdr lst)))))
```

**Schema:** `(map f (e1 e2 … en))` → `((f e1) (f e2) … (f en))`

```scheme
(define a-list (list 1 -2 3 -4))
(map2 double a-list)                   ; → (2 -4 6 -8)
(map2 square a-list)                   ; → (1 4 9 16)
(map2 sgn a-list)                      ; → (1 -1 1 -1)
(map2 (lambda (x) (* x x x)) a-list)   ; → (1 -8 27 -64)   map gebruik je heel vaak met lambda's
```

> [!tip] Goede programmeerstijl: probeer toepassingen van hogere orde procedures te "spotten"
> ```scheme
> ;; ✖ nodeloze herhaling van wat je al weet: meer code, meer onderhoud, meer leeswerk
> (define (scale-list1 lst factor)
>   (if (null? lst)
>       '()
>       (cons (* (car lst) factor)
>             (scale-list1 (cdr lst) factor))))
>
> ;; ✔ zegt eenvoudig en declaratief wat herschalen inhoudt
> (define (scale-list2 lst factor)
>   (map (lambda (x) (* factor x)) lst))
> ```
> Zelfde functionaliteit: allebei geven ze `(10 -20 30 -40)` voor `(list 1 -2 3 -4)` en factor `10`.

### `accumulate`: de elementen "samen nemen" (vergaren)

```scheme
(define (sum-all lst)
  (if (null? lst)
      0
      (+ (car lst) (sum-all (cdr lst)))))

(define (mult-all lst)
  (if (null? lst)
      1
      (* (car lst) (mult-all (cdr lst)))))
```

Abstraheren geeft **`accumulate`**:

```scheme
(define (accumulate lst op zero)
  (if (null? lst)
      zero
      (op (car lst)
          (accumulate (cdr lst) op zero))))
```

**Schema:** `(accumulate (e1 e2 … en) op zero)` = `(op e1 (op e2 (… (op en zero))))`

Werkt niet alleen met getallen, je kan lijsten van van alles en nog wat samen nemen:

```scheme
(accumulate (list 1 2 3 4) + 0)                                ; → 10
(accumulate (list 1 2 3 4) * 1)                                ; → 24
(accumulate (list "scheme" "is" "plezant") string-append "")   ; → "schemeisplezant"
(accumulate (list "scheme" "is" "plezant")
            (lambda (x y) (string-append x " " y))
            "")                                                ; → "scheme is plezant "  (spatie op het einde!)
```

> [!tip] Tips voor `accumulate`
> - Kies `zero` als het **neutrale element** van `op`: `0` voor `+`, `1` voor `*`, `""` voor `string-append`, `'()` voor `append`/`cons`.
> - Lees de `op`-lambda als **(huidig element, resultaat van de rest)**: de eerste parameter is `(car lst)`, de tweede is wat al geaccumuleerd is uit de `cdr`.
> - In SICP staan de argumenten in een andere volgorde: `(accumulate op initial sequence)`. In deze cursus is het `(accumulate lst op zero)`.

#### `accumulate` is extreem krachtig

Je kan bewijzen dat **bijna alle functies op lijsten** met `accumulate` te schrijven zijn (zie later de Haskell-cursus):

```scheme
(define (length-1 lst)
  (accumulate lst (lambda (ignore count) (+ count 1)) 0))

(define (flatten-1 lst)
  (accumulate lst append '()))

(define (reverse-1 lst)
  (accumulate lst (lambda (fst rev) (append rev (list fst))) '()))

(define (map-1 f lst)
  (accumulate lst (lambda (x done) (cons (f x) done)) '()))

(define (maximum-1 lst)
  (accumulate lst (lambda (x old) (if (> x old) x old)) -inf.0))
```

| Oproep | Resultaat |
| --- | --- |
| `(length-1 (list 1 2 3 4))` | `4` |
| `(length-1 '())` | `0` |
| `(flatten-1 (list (list 1 2 3) (list "a" "b") (list #t #f)))` | `(1 2 3 "a" "b" #t #f)` |
| `(map-1 square (list 1 2 3))` | `(1 4 9)` |
| `(reverse-1 (list 1 2 3 4))` | `(4 3 2 1)` |
| `(maximum-1 (list -20 1 3 -600))` | `3` |

> [!example] Antwoord op de oefening uit Les 7
> In [[Les 7 8-10-2026|Les 7]] stond de vraag hoe je `reverse` zelf implementeert. `reverse-1` hierboven is één antwoord: zet het eerste element achteraan de omgekeerde rest.

### `filter`: elementen selecteren

```scheme
(define (even-numbers lst)
  (cond ((null? lst) '())
        ((even? (car lst))
         (cons (car lst) (even-numbers (cdr lst))))
        (else
         (even-numbers (cdr lst)))))
```

`five-folds` (veelvouden van 5) is identiek, maar met `(= 0 (remainder (car lst) 5))` als test. Abstraheren geeft **`filter`**:

```scheme
(define (filter pred lst)
  (cond ((null? lst)
         '())
        ((pred (car lst))
         (cons (car lst) (filter pred (cdr lst))))
        (else
         (filter pred (cdr lst)))))
```

**Schema:** `(filter pred (e1 e2 … en))` → enkel de `ei` waarvoor `(pred ei)` waar is.

```scheme
(filter even? (list 0 1 2 3 4 5 6 7 8 9 10))                               ; → (0 2 4 6 8 10)
(filter (lambda (x) (= (remainder x 5) 0)) (list 0 1 2 3 4 5 6 7 8 9 10))  ; → (0 5 10)
```

**Strings verwerken als lijsten van karakters:**

```scheme
(string->list "we")   ; → (#\w #\e)

(define is-consonant?
  (lambda (ch) (not (member ch (list #\a #\e #\i #\o #\u)))))

(define (devowel str)
  (list->string (filter is-consonant? (string->list str))))

(devowel "wolfgang")  ; → "wlfgng"
```

### Overzicht: de drie bekende hogere orde procedures op lijsten

| Procedure | Wat doet het? | Neemt | Geeft | Schema |
| --- | --- | --- | --- | --- |
| **`map`** | elk element **transformeren** | procedure + lijst | lijst van **dezelfde lengte** | `(e1 … en)` → `((f e1) … (f en))` |
| **`filter`** | elementen **selecteren** | predicaat + lijst | lijst die **even lang of korter** is | hou `ei` als `(pred ei)` waar is |
| **`accumulate`** | alle elementen **combineren** | lijst + procedure + startwaarde | **één waarde** | `(op e1 (op e2 … (op en zero)))` |

---

## 7. Toepassingen (6.7)

### Toepassing 1: een deliberatieprocedure

**Doel:** één procedure om alle programma's te delibereren, ook al hebben programma's een **verschillend aantal vakken** met een **verschillend gewicht** (ECTS).

**Data:** per student een lijst punten, per programma een lijst gewichten. (Vereenvoudiging: niemand is afwezig en niemand heeft vrijstellingen, dus aantal examens = aantal vakken.)

```scheme
(define jan (list 10 14 11 20 11 14 11 13 18 15))       ; punten per vak
(define ba-cw-gewichten (list 6 9 6 6 9 6 3 6 6 3))      ; ECTS per vak
(define ba-cw (list jan youssef françois jeaninne udo))  ; studenten van het programma
```

**Wat we willen kunnen schrijven:**

```scheme
(define proclameer-cw    (ba-proclamatie-proc ba-cw-gewichten))
(define proclameer-ai    (ba-proclamatie-proc ba-ai-gewichten))
(define proclameer-s-bio (sch-proclamatie-proc s-bio-gewichten))

(map proclameer-cw ba-cw)   ; → ("geslaagd" "geslaagd" "gebuisd" "gebuisd" "gebuisd")
```

Er zijn uiteindelijk 2 procedures, omdat de regels voor bachelors en schakelprogramma's verschillen.

**Hulpstukken:**

```scheme
(define (is-buis? punt)
  (< punt 10))

(define (laagste-punt punten)                 ; eerste orde, maar gebruikt een hogere orde procedure
  (accumulate punten min 21))

(define (maak-gemiddelde-functie gewichten)   ; neemt een lijst, geeft een lambda: punt × gewicht
  (lambda (punten)
    (define (iter ptn gew som tot)
      (if (and (null? ptn) (null? gew))
          (/ som tot)
          (iter (cdr ptn) (cdr gew)
                (+ som (* (car gew) (car ptn)))
                (+ tot (car gew)))))
    (iter punten gewichten 0.0 0.0)))

(define (maak-gpt-functie gewichten)          ; neemt een lijst, geeft een lambda: tekort × gewicht
  (lambda (punten)
    (define (iter ptn gew gpt)
      (if (and (null? ptn) (null? gew))
          gpt
          (iter (cdr ptn) (cdr gew)
                (+ gpt (if (< (car ptn) 10)
                           (* (- 10 (car ptn)) (car gew))
                           0)))))
    (iter punten gewichten 0)))

(define (aantal-die-voldoen-aan pred punten)  ; hogere orde procedure
  (length (filter pred punten)))
```

**De deliberatieregels als procedure (bachelor):**

```scheme
(define (ba-proclamatie-proc gewichten)
  (define gemiddelde (maak-gemiddelde-functie gewichten))
  (define gpt (maak-gpt-functie gewichten))
  (lambda (punten)
    (cond ((and (>= (gemiddelde punten) 10)
                (= (aantal-die-voldoen-aan is-buis? punten) 0))
           "geslaagd")
          ((and (>= (gemiddelde punten) 11)
                (<= (aantal-die-voldoen-aan is-buis? punten) 2)
                (<= (aantal-die-voldoen-aan (lambda (punt) (= punt 8)) punten) 1)
                (>= (laagste-punt punten) 8)
                (<= (gpt punten) 18))
           "geslaagd")
          (else
           "gebuisd"))))
```

| Regel | Voorwaarden |
| --- | --- |
| 1 | gemiddelde ≥ 10 (50%) en **geen** buizen |
| 2 | gemiddelde ≥ 11 (55%), maximaal 2 buizen, maximaal één 8, laagste punt ≥ 8, gpt ≤ 18 |
| anders | gebuisd |

**Schakelprogramma (`sch-proclamatie-proc`):** dezelfde structuur, maar de gpt-grens hangt af van de **omvang van het programma**: `(<= (gpt punten) (* programma (/ 18 90)))` met `(define programma (accumulate gewichten + 0))`.

> [!bug] Foutje op slide 59
> In `sch-proclamatie-proc` staat `(aantal-die-voldoen-aan (lambda (punt) is-buis?) punten)`. Die lambda geeft de *procedure* `is-buis?` terug in plaats van ze op te roepen. Een procedure is altijd truthy, dus elk punt telt als buis. Correct is gewoon `is-buis?`, zoals in de bachelorversie.

> [!tip] Waarom is dit mooi?
> - De gewichten zijn **niet hard-coded** in de deliberatieregels: de proclamatieprocedure **maakt** een procedure op basis van de gewichten.
> - De functies voor het gemiddelde en de gpt hangen af van de gewichten, dus ook die worden gemaakt door een hogere orde procedure.
> - `ba-proclamatie-proc` is een **hogere orde procedure, gebouwd met hogere orde procedures**.

### Toepassing 2: call-back functies

Aan sommige hogere orde procedures moet je een **call-back functie** meegeven: een functie die *zij* later zullen oproepen.

```scheme
(animate (lambda (time) ...image...))
```

- `animate` (Racket) roept de lambda op **elk tijdstip** op met de huidige tijd. De lambda moet een **prentje** teruggeven.
- Dat gaat door tot de gebruiker het venster sluit. Dan geeft `animate` het aantal tijdstippen terug.

Voorbeeld: een "film" van een vogel in een kooi.

```scheme
(define bird-imgs (list ...))   ; lijst van afbeeldingen (frames)
(define rate 5)

(define (replicate n el)
  (if (= n 0)
      '()
      (cons el (replicate (- n 1) el))))

;; elk frame 5 keer herhalen → tragere animatie
(define bird-frames (flatten (map (lambda (img) (replicate rate img)) bird-imgs)))
(define cage-frame (rectangle 460 400 "outline" (pen "black" 10 "solid" "round" "round")))

(animate (lambda (time)                                          ; ← de call-back
           (define a-bird (list-ref bird-frames (modulo time (length bird-frames))))
           (define left-offset (- (/ (image-width cage-frame) 2) (/ (image-width a-bird) 2)))
           (define top-offset 100)
           (underlay/xy cage-frame left-offset top-offset a-bird)))
```

Door `modulo` begint de film opnieuw als alle frames getoond zijn.

### Toepassing 3: het map/reduce-patroon

Bij heel grote datasets op een **cluster** van machines worden de datastromen op **elke machine apart gemapt** en nadien **samengeritst met reduce** (een variant van `accumulate`). Meer hierover in de mastercursus *Big Data Processing*.

```mermaid
flowchart LR
    D["Grote dataset"] --> M1["machine 1<br/>map"]
    D --> M2["machine 2<br/>map"]
    D --> M3["machine 3<br/>map"]
    M1 --> R["reduce<br/>variant van accumulate"]
    M2 --> R
    M3 --> R
    R --> O["Resultaat"]
```

---

## 8. Cheat sheet en zelftest

### Wat neemt en geeft elke procedure?

| Procedure | Neemt | Geeft |
| --- | --- | --- |
| `sum` | 2 getallen + 2 procedures (`term`, `next`) | getal |
| `zero` | procedure + 2 getallen | getal |
| `fixpoint` | procedure | getal |
| `maak-schaler`, `maak-machtsverheffer`, `make-sqrt` | getal | **procedure** |
| `average-damp` | procedure | **procedure** |
| `map`, `filter` | procedure + lijst | lijst |
| `accumulate` | lijst + procedure + startwaarde | waarde |
| `ba-proclamatie-proc` | lijst (gewichten) | **procedure** |

### Zelftest

> [!question]- Wat betekent het dat procedures in Scheme eersterangsburgers zijn?
> Je kan ze doorgeven als argument, teruggeven als resultaat en binden aan een naam, net als getallen, booleans en strings. In C kan dat niet: daar zijn procedures tweederangsburgers.

> [!question]- Herschrijf `(define (double x) (* 2 x))` zonder syntactische suiker.
> `(define double (lambda (x) (* 2 x)))`

> [!question]- Herschrijf `(let ((a 1) (b 2)) (+ a b))` met een lambda.
> `((lambda (a b) (+ a b)) 1 2)`

> [!question]- Waarom geeft `(let ((sq (square x)) (num (+ sq 1))) num)` een fout, en hoe los je het op?
> In een `let` worden alle uitdrukkingen in de **originele** omgeving geëvalueerd ("allemaal tegelijk"), dus `sq` bestaat nog niet als `(+ sq 1)` berekend wordt. Oplossing: `let*` (of geneste `let`s).

> [!question]- Wanneer heb je `letrec` nodig in plaats van `let*`?
> Als de bindingen **recursief** of **wederzijds recursief** naar elkaar verwijzen (bv. `even?` en `odd?` die elkaar oproepen, of een lokale `fac` die zichzelf oproept). Bij `let*` ziet een binding alleen de bindingen erboven.

> [!question]- Waarom convergeert `(fixpoint (lambda (y) (/ x y)))` niet, en hoe los je dat op?
> Na twee stappen kom je terug bij de startwaarde: $\frac{x}{x/y_0} = y_0$, dus de iteratie oscilleert. Oplossing: **demping**, het gemiddelde nemen van de huidige en de volgende waarde: `(fixpoint (average-damp (lambda (y) (/ x y))))`.

> [!question]- Wat is de waarde van `((maak-schaler 3) 10)`?
> `30`. `(maak-schaler 3)` geeft een procedure terug die haar argument met 3 vermenigvuldigt, en die wordt meteen opgeroepen met `10`.

> [!question]- Schrijf `sum-all` en "tel het aantal negatieve getallen" met hogere orde procedures.
> ```scheme
> (define (sum-all lst) (accumulate lst + 0))
> (define (count-negatives lst) (length (filter negative? lst)))
> ```

> [!question]- Wat geeft `(accumulate (list 1 2 3) (lambda (x rest) (cons (* 2 x) rest)) '())`?
> `(2 4 6)`: dit is een `map` met verdubbeling, geschreven met `accumulate`.

> [!question]- Wat is een call-back functie?
> Een functie die je meegeeft aan een hogere orde procedure, die *zij* later (eventueel herhaaldelijk) oproept. Bijvoorbeeld de lambda die je aan `animate` geeft en die op elk tijdstip een prentje teruggeeft.
