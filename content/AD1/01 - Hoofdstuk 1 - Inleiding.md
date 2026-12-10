---
title: "Hoofdstuk 1: Inleiding"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 1
tags:
  - AD1
  - H1
  - ADT
  - complexiteit
  - genericiteit
aliases:
  - Hoofdstuk 1
  - Inleiding
---

[[00 - Voorblad & Studiestrategie]] | Volgende: [[02 - Hoofdstuk 2 - Strings en Patroonherkenning]] | [[08 - Woordenlijst (Glossary)|Woordenlijst]] | [[09 - Core Procedures & Code Analyse|Core Procedures]] | [[10 - Cheatsheet|Cheatsheet]]

---

# Hoofdstuk 1: Inleiding

> [!NOTE] Doel van Hoofdstuk 1
> Dit hoofdstuk bouwt het fundament voor heel de cursus: de precieze taal rond **data en algoritmen**, **abstractie via ADT's** in R7RS Scheme, **genericiteit**, het **Dictionary ADT** als rode draad, en het wiskundige kader ($O, \Omega, \Theta$) om **snelheid en geheugengebruik** te analyseren.

---

## 1.1 Terminologie

### 1.1.1 Data, Dataconstructoren en Datatypes

| Begrip | Definitie | Voorbeelden in Scheme |
| :--- | :--- | :--- |
| **Primitieve datawaarden** | Datawaarden die **niet afbreekbaar** zijn in dezelfde programmeertaal. | `3`, `3.14`, `22/7`, `#t`, `'a-symbol`, `#\a`, `#\newline`, `abs` |
| **Samengestelde data (Datastructuur)** | Data opgebouwd met behulp van een **dataconstructor** uit primitieve of andere samengestelde data. Wél afbreekbaar. | `(cons 1 2)`, `#("one" "two")`, `"tekst"` |
| **Dataconstructor** | Reserveert geheugen en initialiseert de onderdelen. Kan *letterlijk* of *procedureel* zijn. | Letterlijk: `"abc"`, `#(1 2)` <br> Procedureel: `cons`, `vector`, `make-vector`, `make-string` |
| **Accessor (Getter)** | Procedure om de samenstellende delen van een datastructuur uit te lezen. | `car`, `cdr`, `vector-ref`, `string-ref` |
| **Mutator (Setter)** | Procedure die een onderdeel in een datastructuur overschrijft. Ontbreken maakt een structuur **immutable** (zoals standaard strings). | `set-car!`, `set-cdr!`, `vector-set!` |
| **Operatie** | Procedure die op de datastructuur inwerkt **zonder** interne details bloot te leggen. | `reverse`, `member` |
| **Datatype** | **Naam + verzameling toepasbare operaties** (en een type-predicaat). Bepaalt welke procedures geldig zijn op een waarde. | `number?`, `boolean?`, `symbol?`, `character?`, `procedure?`, `pair?`, `vector?`, `string?` |

### 1.1.2 Algoritmen en Algoritmische Constructoren
Een **algoritme** (genoemd naar de 9e-eeuwse wiskundige *Abu Abdullah Muhammad ibn Musa al-Khwarizmi*) is een **algemene en berekenbare procedure** om een probleem op te lossen:
1. **Algemeenheid (Generality)**: moet werken op alle geldige invoerwaarden van het beoogde datatype (bv. een `fac` die faalt op oneven getallen is géén algoritme).
2. **Berekenbaarheid (Computability)**: moet stap voor stap mechanisch uitvoerbaar zijn door een computer (geen "orakel van Delphi").

Net als bij data onderscheiden we:
- **Primitieve algoritmen**: niet afbreekbaar in de taal zelf (bv. `+`, `*`, `=`, `abs`).
- **Samengestelde algoritmen**: samengesteld uit primitieve en/of samengestelde algoritmen via **algoritmische constructoren**: `if`, `cond`, `lambda`, `let`, `let*`, `letrec`, `do`.

> [!WARNING] Let op!
> `define` is **géén** algoritmische constructor — `define` stelt geen code samen, maar bindt enkel een naam aan een waarde of procedure.

---

## 1.2 Abstractie & Abstracte Datatypes (ADT's)

### Procedurele Abstractie & Proceduretypes
- **Procedurele abstractie**: een betekenisvolle naam geven aan een samengestelde procedure (bv. `fib`). Dit scheidt programmeurs in **gebruikers** en **implementatoren**.
- **Proceduretype**: notatie *(géén geldige Scheme-syntax!)* die de in- en uitvoerdatatypes van een procedure vastlegt:
  - `(argtype1 ... argtypen -> result-type)`
  - Voorbeeld: `sin`: `(number -> number)`, `car`: `(pair -> any)`, `append`: `(pair pair -> pair)`.
  - **Hogere-orde proceduretype**: bv. `zero`: `((number -> number) number number number -> number)`.

### Data Abstractie: Het ADT
> **Definitie (ADT):** Een **Abstract Datatype** bestaat uit een **naam** voor een datatype en een reeks **proceduretypes** voor alle constructoren, accessoren, mutatoren en operaties die op dat datatype mogen inwerken — **volledig los van de concrete representatie**.

Dit realiseert het principe van **Separation of Concerns** (Edsger Dijkstra, 1974) en **Programming with Abstract Data Types** (Barbara Liskov, 1974). De grens tussen gebruiker en implementator noemen we de **abstractiebarrière** (*abstraction barrier*).

| Concept | Data | Algoritmen |
| :--- | :--- | :--- |
| **Primitief** | Primitieve data | Ingebouwde procedures |
| **Samengesteld** | Datastructuur | Zelf geschreven procedures |
| **Abstractie** | **ADT's** | **Procedurenamen & Proceduretypes** |

### 3 Manieren om een ADT te implementeren in Scheme (Voorbeeld: `complex`)

ADT-specificatie: `new (number number -> complex)`, `complex?`, `+`, `-`, `*`, `/`, `modulus`, `argument`, `real`, `imag`.

1. **Procedureel met getagde lijsten (`complex-1`)**:
   - Representatie: `(list 'complex r i)`. Predicaat controleert `(and (pair? any) (eq? (car any) 'complex))`.
   - Operaties `+`, `-`, `*`, `/` gebruiken zoveel mogelijk `real`, `imag` en `new` (*zo abstract mogelijk*), en dus zo min mogelijk `cadr`/`caddr`.
2. **Procedureel met R7RS Records & Libraries (`complex-2`)**:
   - Gebruikt `(define-library (complex) (export ...) (import ...) (begin ...))` voor **afgedwongen inkapseling** (*enforced encapsulation*) en `(define-record-type complex (new r i) complex? (r real) (i imag))`.
   - Voordeel: veranderen van representatie (van lijst naar record) verandert **niets** aan de abstract geschreven operaties `+`, `-`, `*`, `/`, `modulus`, `argument`!
3. **Objectgebaseerd via Dispatcher-functies (`complex-3`)**:
   - `(define (make-complex r i) ... (lambda (message . args) (cond ((eq? message '+) ...) ...)))`.
   - Verandert de programmeerstijl van procedureel (`(complex:+ cpx1 cpx2)`) naar *message passing* (`(cpx1 '+ cpx2)`).

---

## 1.3 Opslagdatastructuren, Genericiteit & Dictionary

### Opslagdatastructuren & Genericiteit
- Een **opslagdatastructuur** (*storage data structure*) dient om datawaarden op te slaan zodat ze later weer opgevraagd kunnen worden (bv. telefoonboek, matrix, bibliotheekcatalogus).
- Een **generische datastructuur** (of generisch ADT `DT<T>`) is **onafhankelijk van het datatype `T`** van de opgeslagen elementen.
- In Scheme bereiken we genericiteit door een **hogere-orde constructor**: we geven de nodige vergelijkingsoperatoren (`<<?`, `==?`) mee als argument bij `new`.

**Voorbeeld `max-o-mem<T>`** (onthoudt steeds de grootste waarde):
- ADT: `new ((T T -> boolean) T -> max-o-mem<T>)`, `max-o-mem?`, `write!`, `read`.
- Werkt zowel voor getallen `(mom:new < 0)`, strings `(mom:new string<? "")` als complexe getallen `(mom:new complex< (complex:new 0 0))`.

### Het Centrale ADT: `dictionary<K V>`
Een **dictionary** (*associatief geheugen*) beheert **key-value paren** (associaties) met sleutels van type `K` en waarden van type `V`.

```text
ADT dictionary<K V>
  new         ( (K K -> boolean) -> dictionary<K V> )
  dictionary? ( any -> boolean )
  insert!     ( dictionary<K V> K V -> dictionary<K V> )
  delete!     ( dictionary<K V> K -> dictionary<K V> )
  find        ( dictionary<K V> K -> V ∪ {#f} )
  empty?      ( dictionary<K V> -> boolean )
  full?       ( dictionary<K V> -> boolean )
```
> *Het zo snel mogelijk implementeren van `insert!`, `delete!` en `find` is de hoofdvraag die leidt naar Bomen (H6) en Hashing (H7).*

---

## 1.4 Performantie van Algoritmen

### Experimenteel vs. Analytisch
- **Experimenteel** (`time-it` / `chronometer.rkt`): meet echte seconden/nanoseconden op één machine — **niet veralgemeenbaar**.
- **Analytisch**: bepaalt de **performantiekarakteristiek** $f_A(n)$ = het aantal computationele stappen in functie van invoergrootte $n$. **Technologie-onafhankelijk en algemeen.**

### Vier Soorten Analyse
1. **Worst-case analyse**: slechtst mogelijke invoer (garandeert: *slechter dan dit wordt het nooit*). Dit is de standaardfocus van deze cursus.
2. **Best-case analyse**: best mogelijke invoer (*beter dan dit wordt het nooit*).
3. **Average-case analyse**: gemiddelde invoer (vereist kansrekening).
4. **Amortised analyse**: gemiddelde kost over een reeks opeenvolgende operaties *(onderwerp van AD2)*.

---

### De Asymptotische Notaties: Grote $\Theta$, Grote $O$ en Grote $\Omega$

> [!IMPORTANT] Exacte Wiskundige Definities
> - **Grote Theta (Strakke grens / "Sandwichen")**:
>   $$\Theta(g(n)) = \{ f \mid \exists c_1, c_2 > 0, n_0 \ge 0 : \forall n \ge n_0 : 0 \le c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n) \}$$
>   *Gebruik*: wanneer het algoritme geen apart worst/best-case gedrag heeft maar altijd hetzelfde aantal stappen doet.
> - **Grote O (Bovengrens / Worst-case)**:
>   $$O(g(n)) = \{ f \mid \exists c > 0, n_0 \ge 0 : \forall n \ge n_0 : 0 \le f(n) \le c \cdot g(n) \}$$
>   *Gebruik*: $f$ blijft onder een veelvoud van $g$ vanaf $n_0$.
> - **Grote Omega (Ondergrens / Best-case of theoretische ondergrens)**:
>   $$\Omega(g(n)) = \{ f \mid \exists c > 0, n_0 \ge 0 : \forall n \ge n_0 : 0 \le c \cdot g(n) \le f(n) \}$$
>   *Gebruik*: $f$ blijft boven een veelvoud van $g$ vanaf $n_0$.

#### Rekenregels & Groeihiërarchie
- **Equivalentieregel**: $f \in \Theta(g) \iff f \in \Omega(g) \land f \in O(g)$.
- **Constanten vallen weg**: $O(c \cdot f) = O(f)$, $O(c) = O(1)$, $O(\log_a n) = O(\log_b n)$ (idem voor $\Omega$ en $\Theta$).
- **Dominante term**:
  - $O(t_1(n) + t_2(n)) = O(\max(t_1(n), t_2(n)))$
  - $\Omega(t_1(n) + t_2(n)) = \Omega(\min(t_1(n), t_2(n)))$
- **Ordehiërarchie** (van traagst groeiend = snelst naar snelst groeiend = traagst):
  $$1 < \log(n) < \sqrt{n} < n < n\log(n) < n^{k-1} < n^k < 2^n < n! < n^n$$

> [!WARNING] Caveat
> Soms verbergen $O, \Omega, \Theta$ enorme constante factoren. Bovendien is één $O(n)$-algoritme in de praktijk soms veel sneller dan een ander $O(n)$-algoritme.

---

### Analyse van Scheme Expressies & Procedures

#### Expressieregels
- `define`, `set!`, `set-car!`, `set-cdr!`, `let`, `begin`, `cond`, `if`: kost $O(1 + \text{som van de deelexpressies})$ = het **maximum** van de complexiteit van de deelexpressies.
- `(lambda args body)`: creëren van de closure is **$O(1)$** (het *oproepen* ervan hangt af van `body`).
- Primitieven in **$O(1)$**: `+`, `-`, `eq?`, `car`, `cdr`, `vector-ref`, `vector-set!`, `string-ref`, `string-length`, `vector-length`.
- Primitieven in **$O(n)$**: `list->vector`, `vector->list`, `string->list`, `list->string`, `string-append`, `append` (op eerste argument).

#### Procedures & Vuistregels
- **Niet-recursieve procedure**: neem de som (= het maximum) van alle deelexpressies in de body.
- **Vuistregel (versie 1 — Constante body per oproep)**:
  Als de body (exclusief de recursieve oproep) $O(b(n))$ kost en het aantal recursieve oproepen $O(r(n))$ is, dan is de procedure:
  $$O(b(n) \cdot r(n))$$
  *Voorbeelden*: `fac` ($b=O(1), r=O(n) \implies O(n)$), boomrecursieve `fib1` ($b=O(1), r=O(2^n) \implies O(2^n)$, exact $\Theta(\varphi^n)$ met $\varphi \approx 1.618$), iteratieve `fib2` ($b=O(1), r=O(n) \implies O(n)$).
- **Addendum 1 — `named let`**: herschrijf mentaal naar een lokale `define` + oproep, pas dan de vuistregel toe.
- **Addendum 2 — Meerdere argumenten**: complexiteit hangt af van **alle** argumenten (bv. `(times n m)` roept `sum` in $O(n)$ aan voor $m$ iteraties $\implies O(n \cdot m)$). *Beschouw `m` nooit als constante!*
- **Addendum 3 — Geneste lussen (Vuistregel versie 2)**:
  Als het werk in de $i$-de stap van de outer loop afhangt van $i$ (nl. $O(b(i))$), sommeer dan over alle $r(n)$ stappen:
  $$O\left(\sum_{i=1}^{r(n)} b(i)\right)$$
  *Voorbeeld*: `sum-three-to-the` geeft $\sum_{i=1}^{n} i = \frac{n(n+1)}{2} \in O(n^2)$.

### Geheugenverbruik (Ruimtecomplexiteit)
- Uitgedrukt in **geheugencellen** (1 variabele = 1 cel; 1 pair = 2 cellen; vector grootte $n$ = $n$ cellen; record = aantal velden).
- **In-place**: het algoritme verbruikt naast het geheugen van de invoer hoogstens $O(1)$ extra cellen.
- **Recursief proces vs. Iteratief proces**:
  - `fib1` (recursief proces): onthoudt maximaal $n$ uitgestelde bewerkingen op de runtime-stack $\implies \Theta(n)$ geheugen.
  - `fib2` (iteratief proces / tail-recursief): constant aantal cellen $\implies \Theta(1)$ geheugen (in-place).

---

[[00 - Voorblad & Studiestrategie|⬅️ Terug naar Voorblad]] | [[02 - Hoofdstuk 2 - Strings en Patroonherkenning|Hoofdstuk 2 ➡️]]
