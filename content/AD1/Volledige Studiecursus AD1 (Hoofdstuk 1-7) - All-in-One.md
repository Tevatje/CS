---
title: "Volledige Studiecursus AD1 (Hoofdstuk 1–7) — All-in-One"
vak: "Algoritmen en Datastructuren 1 (AD1)"
doelgroep: "Eerste keer studeren — volledig zelfstandig te lezen"
taal: "Nederlands / R7RS Scheme"
tags:
  - AD1
  - studieboek
  - all-in-one
  - obsidian
aliases:
  - Volledige Studiecursus AD1
  - AD1 All-in-One
---

# 📘 Algoritmen en Datastructuren 1 — Volledige Studiecursus (H1–H7)

> [!TIP] Welkom bij dit All-in-One Studieboek!
> Dit document is speciaal geschreven om de leerstof **voor de allereerste keer** grondig en intuïtief te bestuderen. Alles zit in één overzichtelijk Obsidian-bestand:
> - **Geen sprongen**: elk concept start bij de *intuïtie* ("waarom bestaat dit?") voordat we naar de wiskunde of code gaan.
> - **Uitgewerkte pen-en-papier voorbeelden**: elke techniek wordt eerst op concrete getallen, strings of bomen voorgedaan.
> - **Volledige R7RS Scheme-code**: elke belangrijke procedure staat er volledig in, met regel-voor-regel uitleg.
> - **Aparte secties achteraan**: een gids voor alle **Core Procedures**, een volledige **Woordenlijst**, en een **Master Cheatsheet**.

---

## 🗺️ Inhoudstafel

- [[#🎯 Voorblad & Studiestrategie (Voor een Eerste Keer Studeren)|🎯 Voorblad & Studiestrategie (Voor een Eerste Keer Studeren)]]
- [[#Hoofdstuk 1: Inleiding — Data, Abstractie & Performantie|Hoofdstuk 1: Inleiding — Data, Abstractie & Performantie]]
  - [[#1.1 Basisvocabulaire: Data & Algoritmen|1.1 Basisvocabulaire: Data & Algoritmen]]
  - [[#1.2 Abstractie & Abstracte Datatypes (ADT's)|1.2 Abstractie & Abstracte Datatypes (ADT's)]]
  - [[#1.3 Opslagdatastructuren, Genericiteit & het Dictionary ADT|1.3 Opslagdatastructuren, Genericiteit & het Dictionary ADT]]
  - [[#1.4 Performantie van Algoritmen (Tijd & Geheugen)|1.4 Performantie van Algoritmen (Tijd & Geheugen)]]
- [[#Hoofdstuk 2: Strings en Patroonherkenning|Hoofdstuk 2: Strings en Patroonherkenning]]
  - [[#2.1 Characters en Strings in Scheme|2.1 Characters en Strings in Scheme]]
  - [[#2.2 Het Patroonherkenningsprobleem|2.2 Het Patroonherkenningsprobleem]]
  - [[#2.3 Het Brutekracht Algoritme|2.3 Het Brutekracht Algoritme]]
  - [[#2.4 Het QuickSearch Algoritme (Sunday, 1990)|2.4 Het QuickSearch Algoritme (Sunday, 1990)]]
  - [[#2.5 Het Knuth-Morris-Pratt (KMP) Algoritme (1977)|2.5 Het Knuth-Morris-Pratt (KMP) Algoritme (1977)]]
- [[#Hoofdstuk 3: Lineaire Datastructuren|Hoofdstuk 3: Lineaire Datastructuren]]
  - [[#3.1 Naakte Structuren vs. Headed Structures|3.1 Naakte Structuren vs. Headed Structures]]
  - [[#3.2 Positionele Lijsten (4 Implementaties)|3.2 Positionele Lijsten (4 Implementaties)]]
  - [[#3.3 De Constructiefout & Variaties (`list-with-current` / `ranked-list`)|3.3 De Constructiefout & Variaties (Current / Ranked)]]
  - [[#3.4 Zoeken in Lineaire Datastructuren|3.4 Zoeken in Lineaire Datastructuren]]
  - [[#3.5 Ringen (`ring`)|3.5 Ringen]]
- [[#Hoofdstuk 4: Lineaire Abstracte Datatypes|Hoofdstuk 4: Lineaire Abstracte Datatypes]]
  - [[#4.1 Stacks (Stapels — LIFO)|4.1 Stacks (Stapels — LIFO)]]
  - [[#4.2 Queues (Wachtrijen — FIFO)|4.2 Queues (Wachtrijen — FIFO)]]
  - [[#4.3 Prioriteitenqueues (HPFO)|4.3 Prioriteitenqueues (HPFO)]]
  - [[#4.4 Heaps & Heapify|4.4 Heaps & Heapify]]
- [[#Hoofdstuk 5: Sorteren|Hoofdstuk 5: Sorteren]]
  - [[#5.1 Terminologie & Concepten|5.1 Terminologie & Concepten]]
  - [[#5.2 Simpele Sorteeralgoritmen ($O(n^2)$)|5.2 Simpele Sorteeralgoritmen ($O(n^2)$)]]
  - [[#5.3 Geavanceerde Sorteeralgoritmen ($O(n \log n)$)|5.3 Geavanceerde Sorteeralgoritmen ($O(n \log n)$)]]
  - [[#5.4 Theoretische Beperking: Ondergrens $\Omega(n \log n)$|5.4 Theoretische Beperking: Ondergrens $\Omega(n \log n)$]]
  - [[#5.5 Lineaire (Niet-Comparatieve) Sorteeralgoritmen|5.5 Lineaire (Niet-Comparatieve) Sorteeralgoritmen]]
- [[#Hoofdstuk 6: Bomen|Hoofdstuk 6: Bomen]]
  - [[#6.1 Structuur & Representaties van Bomen|6.1 Structuur & Representaties van Bomen]]
  - [[#6.2 Doorlopen van Bomen (*Traversals*)|6.2 Doorlopen van Bomen (Traversals)]]
  - [[#6.3 Binaire Zoekbomen (BST's)|6.3 Binaire Zoekbomen (BST's)]]
  - [[#6.4 AVL-Bomen (Zelfbalancerende Zoekbomen)|6.4 AVL-Bomen (Zelfbalancerende Zoekbomen)]]
- [[#Hoofdstuk 7: Hashing|Hoofdstuk 7: Hashing]]
  - [[#7.1 Basisidee, Load Factor & Funneling|7.1 Basisidee, Load Factor & Funneling]]
  - [[#7.2 Collision Resolution Strategieën|7.2 Collision Resolution Strategieën]]
  - [[#7.3 Hashfuncties|7.3 Hashfuncties]]
  - [[#7.4 Geordende vs. Ongeordende Dictionaries|7.4 Geordende vs. Ongeordende Dictionaries]]
- [[#⚙️ Aparte Sectie: De Core Procedures & Scheme-Idiomen Begrijpen|⚙️ Aparte Sectie: De Core Procedures & Scheme-Idiomen Begrijpen]]
- [[#📖 Aparte Sectie: Volledige Woordenlijst (Glossary H1–H7)|📖 Aparte Sectie: Volledige Woordenlijst (Glossary H1–H7)]]
- [[#⚡ Aparte Sectie: Master Cheatsheet|⚡ Aparte Sectie: Master Cheatsheet]]

---

## 🎯 Voorblad & Studiestrategie (Voor een Eerste Keer Studeren)

### Waar gaat dit vak eigenlijk over?
Stel dat je een Spotify-app bouwt met 100 miljoen liedjes. Hoe vind je een specifiek liedje in een fractie van een milliseconde? Hoe sorteer je een afspeellijst zonder minutenlang te wachten? Hoe houd je een wachtrij van taken bij?

**Algoritmen en Datastructuren 1 (AD1)** leert je twee onafscheidelijke zaken:
1. **Datastructuren**: *Hoe schikken we gegevens in het computergeheugen?* (In een aaneensluitende lijst zoals een vector, als aan elkaar geknoopte schakels, als een boom, of verspreid via een hashfunctie?)
2. **Algoritmen**: *Welke stappen voeren we op die gegevens uit, en hoe snel + zuinig zijn die?*

En omdat je in het eerste jaar met **R7RS Scheme** werkt, leer je tegelijk hoe je zulke datastructuren *netjes inkapselt* via **Abstracte Datatypes (ADT's)** zodat je de binnenkant (bv. een gelinkte lijst vervangen door een AVL-boom) kunt aanpassen zonder dat de rest van je programma breekt.

```mermaid
flowchart LR
    H1["H1: Basis, ADT's & O/Ω/Θ"] --> H2["H2: Strings & Patroonherkenning"]
    H1 --> H3["H3: Lineaire Datastructuren"]
    H3 --> H4["H4: Stack, Queue, PQ & Heap"]
    H3 --> H5["H5: Sorteren (O(n²) → O(n log n) → O(n))"]
    H4 -->|Heapify & delete!| H5
    H4 -->|Stack & Queue| H6["H6: Bomen, BST & AVL"]
    H6 -->|Kan het sneller dan O(log n)?| H7["H7: Hashing (O(1))"]
```

---

### Hoe studeer je dit vak het best als je het voor de EERSTE keer leest?

> [!IMPORTANT] De 4-Pass Studieaanpak voor Beginners
> Lees een hoofdstuk **niet** in één ruk om alles meteen te memoriseren. Pak elk hoofdstuk in **4 kleine rondes** aan:

#### Ronde 1: Begrijp het "Waarom" en het Idee op Papier *(30 min/hoofdstuk)*
- Lees voor een nieuw onderwerp altijd eerst de **💡 Intuïtie** en het **🔍 Uitgewerkt Voorbeeld**.
- Sla de Scheme-code in ronde 1 nog even over! Zorg eerst dat je met **pen en papier** snapt wat het algoritme doet. *Voorbeeld*: kun je een reeks getallen met QuickSort op papier partitioneren, of een waarde invoegen in een AVL-boom en zien waarom hij scheef hangt? Zo ja, dan wordt de code straks kinderspel.

#### Ronde 2: Leer de 7 Scheme-Idiomen vóór je Code Blokkeert *(zie Aparte Sectie)*
Veel beginnende studenten schrikken van de Scheme-code in dit boek omdat de auteurs (De Meuter & Nicolay) geavanceerde Scheme-trucs gebruiken (zoals een procedure `child!` meegeven als argument, of `vector-ref` lokaal herdefiniëren).
- **Tip**: Lees vóór Hoofdstuk 3 eerst even de lijst met **de 7 Scheme-idiomen** in de aparte sectie [[#⚙️ Aparte Sectie: De Core Procedures & Scheme-Idiomen Begrijpen]]. Als je die 7 patronen kent, herken je ze in elk hoofdstuk meteen terug!

#### Ronde 3: Lees de Code Regel voor Regel & Tel de Complexiteit
- Kijk bij elke procedure naar drie dingen:
  1. **Wat is de representatie?** (Welke velden zitten in het `define-record-type`?)
  2. **Wat is de lus / recursie?** (Hoe verandert de variabele per stap, en wanneer stopt hij?)
  3. **Wat is de performantie ($O, \Omega, \Theta$) en het geheugengebruik?** (Probeer zelf de vuistregels uit H1 toe te passen voordat je het antwoord leest).

#### Ronde 4: Actief Oefenen & Bewijzen Reproduceren
Doe je notities dicht en test jezelf op deze 3 pijlers:
1. **Manuele Traces**:
   - Stel zelf een QuickSearch shift-tabel en KMP $\sigma$-tabel op voor een willekeurig woord (bv. `"abracadabra"` of `"bananas"`).
   - Bouw een Heap met `heapify` en haal er 2 keer het minimum uit (`delete!`).
   - Voer één ronde QuickSort (incl. sentinel swap!), MergeSort, RadixSort en CountingSort uit.
   - Doe 4 invoegingen en 2 verwijderingen op een AVL-boom (noteer telkens **I1/I2** of **D1/D2/D3**).
   - Steek 6 getallen in een hashtabel van grootte $M=7$ of $M=10$ met Linear Probing, Quadratic Probing en Double Hashing, verwijder er één (tombstone!), en zoek een volgend getal op.
2. **De 6 Kernbewijzen**: Schrijf elk bewijs in eigen woorden + formules op een leeg blad.
3. **Woordenlijst & Cheatsheet Check**: Kijk in de Cheatsheet achteraan naar een tabel zonder de cellen te zien en test of je de complexiteit, stabiliteit en in-place-heid van elk algoritme kunt beredeneren (niet gokken!).

> [!WARNING] De 5 Grootste Beginnersvalkuilen
> 1. **Denken dat $O(n \log n)$ altijd sneller is dan $O(n^2)$ op kleine lijsten**: Grote $O$ geldt pas voor grote $n$! Op kleine vectoren ($n < 10$) kan Insertion Sort sneller zijn dan QuickSort door lagere overhead.
> 2. **Vergeten dat een recursieve procedure een *iteratief proces* kan hebben**: Enkel wanneer er nog werk wacht *na* de recursieve aanroep (`(+ 1 (som ...))`) groeit de call-stack ($\Theta(n)$ geheugen). Tail-recursie (`(iter ...)`) verbruikt $\Theta(1)$ geheugen!
> 3. **Heap en BST door elkaar halen**: In een (min-)heap is de ouder kleiner dan zijn kinderen, maar links en rechts hebben *geen* onderlinge orde! In een BST is alles links kleiner dan de knoop en alles rechts groter.
> 4. **Posities vs. waarden verwarren in Hoofdstuk 3**: Een positie `P` is een *verwijzing* (index of knoop), geen waarde `V`! Met `peek` haal je pas de waarde `V` uit positie `P`.
> 5. **Bij KMP vergeten dat $\sigma(0) = -1$ en dat je bij `delete!` in AVL meerdere keren omhoog moet kunnen roteren**.

---

# Hoofdstuk 1: Inleiding — Data, Abstractie & Performantie

## 1.1 Basisvocabulaire: Data & Algoritmen

### 💡 Intuïtie
Om precies over programma's te kunnen praten, hebben we exacte woorden nodig. Een programma is ruwweg een **recept (algoritme)** dat werkt op **ingrediënten (data)**. Sommige ingrediënten zijn ondeelbare bouwstenen; andere bouw je zelf uit kleinere stukken.

### 1.1.1 Primitieve vs. Samengestelde Data
- **Primitieve datawaarden**: Datawaarden die in de taal (hier R7RS Scheme) **niet verder afbreekbaar** zijn.
  - *Voorbeelden*: getallen (`4`, `3.14`, `22/7`, `0+4i`), booleans (`#t`, `#f`), symbolen (`'a-symbol`), karakters (`#\a`, `#\newline`, `#\space`) en ingebouwde procedures (`abs`, `+`).
- **Samengestelde data (= Datastructuur)**: Data die opgebouwd wordt uit primitieve (of andere samengestelde) waarden met behulp van een **dataconstructor**. Samengestelde data is dus **wél afbreekbaar** in de taal.
  - *Voorbeelden*: `(cons 1 2)`, `#("one" "two" "three")`, `"hallo"`.

### Procedures die op Datastructuren Werken
Elke dataconstructor doet in het geheugen twee dingen: **geheugen reserveren** + **onderdelen initialiseren**.
1. **Constructoren**:
   - *Letterlijke constructoren*: `"tekst"`, `#(1 2 3)`
   - *Procedurele constructoren*: `(cons 1 2)`, `(vector 1 2)`, `(make-vector 10)`, `(make-string 5 #\space)`
2. **Accessoren (Getters)**: Lezen de onderdelen uit zonder iets te veranderen (`car`, `cdr`, `vector-ref`, `string-ref`).
3. **Mutatoren (Setters)**: Overschrijven een onderdeel in het geheugen (`set-car!`, `set-cdr!`, `vector-set!`).
   - Heeft een structuur **geen** mutatoren (zoals letterlijke strings in Scheme), dan noemen we haar **immutable** (onveranderlijk).
4. **Operaties**: Werken op de datastructuur zonder dat de gebruiker de interne bouwstenen hoeft te zien (bv. `reverse`, `member`).

### Datatypes & Predicaten
Elke waarde hoort bij een verzameling met een naam: zijn **datatype** (primitief of samengesteld). Een datatype bepaalt **welke operaties geldig zijn** op die waarde (`(+ "3.14" 22/7)` geeft een *contract violation* want `+` verwacht een `number?`, geen `string?`).
Per datatype hebben (en maken) we een **type-predicaat**: `number?`, `boolean?`, `symbol?`, `string?`, `procedure?`, `pair?`, `vector?`.

> **Samengevat**: **Datatype = Naam + Operaties**.

---

### 1.1.2 Algoritmen en Algoritmische Constructoren
Het woord *algoritme* stamt af van de 9e-eeuwse Perzische wiskundige *Abu Abdullah Muhammad ibn Musa al-Khwarizmi*. Technisch is een algoritme een **algemene en berekenbare procedure** om een probleem op te lossen:
1. **Algemeenheid (*Generality*)**: Moet werken op alle geldige invoerwaarden van het beoogde datatype.
   - *Tegenvoorbeeld*: Een `fac`-procedure die bij oneven getallen `(error "It's odd!")` gooit is wel berekenbaar, maar **géén algoritme** voor faculteiten omdat ze niet algemeen genoeg is.
2. **Berekenbaarheid (*Computability*)**: Moet stap voor stap mechanisch uitvoerbaar zijn door een computer.
   - *Tegenvoorbeeld*: "Bel het orakel van Delphi om een bankpincode te raden" is een algemene beschrijving, maar niet berekenbaar.

Net als bij data hebben we:
- **Primitieve algoritmen**: Niet afbreekbaar in Scheme (`+`, `*`, `=`, `abs`).
- **Samengestelde algoritmen**: Gebouwd via **algoritmische constructoren**: `if`, `cond`, `lambda`, `let`, `let*`, `letrec`, `do`.

> [!WARNING] Examenvraag: Is `define` een algoritmische constructor?
> **NEE!** `define` stelt geen code samen; het geeft enkel een naam aan een waarde of procedure.

---

## 1.2 Abstractie & Abstracte Datatypes (ADT's)

### 💡 Intuïtie
Stel dat je in een groot programma een complex getal $(a + bi)$ voorstelt als een Scheme-lijstje `(list 'complex a b)` en overal in je code `(cadr c)` en `(caddr c)` schrijft om het reële en imaginaire deel op te halen. Als je later ontdekt dat een *record* veel netter of sneller is, moet je **heel je programma** aanpassen!  
De oplossing is **abstractie**: verberg *hoe* iets gemaakt is achter een duidelijke naam en belofte (*wat* het doet).

### Procedurele Abstractie & Proceduretypes
- **Procedurele abstractie**: Een betekenisvolle naam geven aan een samengestelde procedure (bv. `fib`). Dit verdeelt programmeurs in twee rollen: de **gebruiker** (roept `(fib 10)` aan) en de **implementator** (mag de trage boomrecursieve `fib` achteraf vervangen door een snelle iteratieve versie zonder dat de gebruiker zijn code moet wijzigen!).
- **Proceduretype**: Een formele notatie *(géén Scheme-code!)* die aangeeft wat er in en uit een procedure gaat:
  ```text
  (argtype1 argtype2 ... argtypen -> result-type)
  ```
  - `sin`: `(number -> number)`
  - `car`: `(pair -> any)`
  - `append`: `(pair pair -> pair)`
  - `+`: `(number ... number -> number)`
  - **Hogere-orde procedure**: neemt zelf een procedure als argument, bv. de nulpuntzoeker `zero`:
    `((number -> number) number number number -> number)`

### Data Abstractie & het Concept ADT
- **Data abstractie**: Een betekenisvolle naam geven aan samengestelde data én aan alle operaties die erop mogen werken.
- **Abstract Datatype (ADT)**: Bestaat uit een **naam** voor een datatype plus een reeks **proceduretypes** voor alle constructoren, accessoren, mutatoren en operaties.
  - Dit realiseert **Separation of Concerns** (Edsger Dijkstra, 1974) en **Programming with Abstract Data Types** (Barbara Liskov, 1974): de grens tussen gebruiker en implementator heet de **abstractiebarrière**.

| Niveau | Data | Algoritmen |
| :--- | :--- | :--- |
| **Primitief** | Primitieve data (`3`, `#t`) | Ingebouwde procedures (`+`, `abs`) |
| **Samengesteld** | Datastructuur (`pair`, `vector`) | Zelf geschreven procedures |
| **Abstractie** | **ADT's** | **Procedurenamen en Proceduretypes** |

---

### Uitgewerkt Voorbeeld: 3 Manieren om het ADT `complex` te Implementeren

De abstracte specificatie (het contract) is voor alle drie identiek:
```text
ADT complex
  new      ( number number -> complex )
  complex? ( any -> boolean )
  + / - / * / /  ( complex complex -> complex )
  modulus  ( complex -> number )
  argument ( complex -> number )
  real     ( complex -> number )
  imag     ( complex -> number )
```

#### Stijl 1: Procedureel met Getagde Lijsten
We gebruiken een Scheme-lijstje met het label `'complex` vooraan, verpakt in een R7RS library `(define-library (complex) ...)`:
```scheme
(define-library (complex)
  (export new complex? real imag + - / * modulus argument)
  (import (scheme inexact) (scheme cxr)
          (rename (except (scheme base) complex?)
                  (+ number+) (* number*) (/ number/) (- number-)))
  (begin
    (define complex-tag 'complex)
    (define (new r i) (list complex-tag r i))
    (define (complex? any) (and (pair? any) (eq? (car any) complex-tag)))
    (define (real c) (cadr c))
    (define (imag c) (caddr c))
    ;; Vanaf hier programmeren we ZO ABSTRACT MOGELIJK (enkel via real, imag, new!)
    (define (+ c1 c2)
      (new (number+ (real c1) (real c2))
           (number+ (imag c1) (imag c2))))
    ;; ... idem voor -, *, /, modulus, argument
  ))
```
> **Cruciale les**: Merk op dat `+`, `-`, `*`, `/`, `modulus` en `argument` géén `cadr` of `caddr` gebruiken, maar uitsluitend `real`, `imag` en `new`! Ze blijven dus zelf boven de abstractiebarrière.

#### Stijl 2: Procedureel met R7RS Records (Aanbevolen Standaard in AD1!)
Als we de lijst vervangen door een R7RS `define-record-type`:
```scheme
(define-record-type complex
  (new r i)
  complex?
  (r real)
  (i imag))
```
Dan verandert er **geen enkele letter** aan `+`, `-`, `*`, `/`, `modulus`, `argument`, én de gebruiker krijgt echte **enforced encapsulation** (via de module kan niemand zonder import aan de velden). In DrRacket print een record dan `#(struct:complex 6 7)` i.p.v. `(complex 6 7)`.

#### Stijl 3: Objectgebaseerd (Dispatcher-functie / Message Passing)
In plaats van data als records voor te stellen, maken we een procedure (`lambda`) die haar data (`r` en `i`) in haar closure bewaart en naar berichten luistert:
```scheme
(define (make-complex r i)
  (define (complex+ c) (make-complex (+ r (c 'real)) (+ i (c 'imag))))
  ;; ... complex-, complex*, complex/, modulus, argument, real, imag ...
  (lambda (message . args)
    (cond ((eq? message '+) (apply complex+ args))
          ((eq? message '-) (apply complex- args))
          ;; ...
          ((eq? message 'real) r)
          ((eq? message 'imag) i)
          ((eq? message 'complex->list) (list 'complex r i))
          (else (display "Complex Number Message Not Understood")))))
```
Het gebruik verandert fundamenteel van **procedurele stijl** (`(complex:+ cpx1 cpx2)`) naar **objectgerichte stijl** (`(cpx1 '+ cpx2)`).

---

## 1.3 Opslagdatastructuren, Genericiteit & het Dictionary ADT

### Opslagdatastructuren & Genericiteit
- Een **opslagdatastructuur** (*storage data structure*) dient om gegevens op te slaan zodat ze later terug opgevraagd kunnen worden (bv. bibliotheekcatalogus, telefoonboek, matrix).
- Stel dat we een "doos" bouwen (`max-o-mem`) die telkens het **grootste element ooit toegevoegd** onthoudt. Als we daar `<` in hardcoderen, werkt ze alleen op getallen — niet op strings of complexe getallen!
- Oplossing: **Genericiteit**! Een generisch ADT `DT<T>` werkt onafhankelijk van het datatype `T` van de elementen die erin zitten. In Scheme maken we de **constructor een hogere-orde procedure** die de vergelijkingsoperatoren (`<<`, `==?`) als argument krijgt!

```scheme
(define-library (max-o-mem)
  (export new max-o-mem? read write!)
  (import (scheme base))
  (begin
    (define-record-type max-o-mem
      (new sma val)
      max-o-mem?
      (sma <<)
      (val value value!))
    (define (read mom) (value mom))
    (define (write! mom new-value)
      (define sma (<< mom))
      (define val (value mom))
      (if (sma val new-value)
          (value! mom new-value))
      mom)))
```
De ADT-signatuur wordt geparametriseerd met `<T>`:
```text
ADT max-o-mem<T>
  new        ( (T T -> boolean) T -> max-o-mem<T> )
  max-o-mem? ( any -> boolean )
  write!     ( max-o-mem<T> T -> max-o-mem<T> )
  read       ( max-o-mem<T> -> T )
```
Nu kan je zonder één regel in `max-o-mem` te veranderen zowel `(mom:new < 0)`, `(mom:new string<? "")` als `(mom:new complex< (complex:new 0 0))` gebruiken! *(En als je een string schrijft naar een `char<?` max-o-mem krijg je wel een runtime contract violation).*

### Het Centrale ADT van de Cursus: `dictionary<K V>`
Een **dictionary** (*associatief geheugen*) bewaart koppels `(key . value)` met sleutels van type `K` en waarden van type `V`.
```text
ADT dictionary<K V>
  new         ( (K K -> boolean) -> dictionary<K V> )  ; ontvangt gelijkheid ==?
  dictionary? ( any -> boolean )
  insert!     ( dictionary<K V> K V -> dictionary<K V> )
  delete!     ( dictionary<K V> K -> dictionary<K V> )
  find        ( dictionary<K V> K -> V ∪ {#f} )
  empty?      ( dictionary<K V> -> boolean )
  full?       ( dictionary<K V> -> boolean )
```
> *Een van de hoofdvragen van heel AD1 (Hoofdstuk 3, 6 en 7) is: hoe maken we `insert!`, `delete!` en `find` zo snel mogelijk?*

---

## 1.4 Performantie van Algoritmen (Tijd & Geheugen)

### 💡 Intuïtie: Waarom geen stopwatch?
Als we `(time-it (fib 40))` meten in nanoseconden, zegt dat getal alleen iets over jouw laptop vandaag, niets over het algoritme zelf. Daarom gebruiken we een **analytische benadering**: we tellen het aantal elementaire computationele stappen in functie van de invoergrootte $n$. Dat geeft een wiskundige functie $f_A(n)$: de **performantiekarakteristiek** van algoritme $A$.

### Voorbeeld van Stappen Tellen
```scheme
(define (greatest lst)
  (define (iter result l)
    (cond
      ((null? l) result)
      ((< result (car l)) (iter (car l) (cdr l)))
      (else (iter result (cdr l)))))
  (iter 0 lst))
```
Voor een lijst van lengte $n$:
- In het **ergste geval** (elke stap is het nieuwe getal groter, dus `(car l)` twee keer uitvoeren): $f_{\text{greatest}}(n) = 7n + 3$.
- In het **beste geval** (nooit groter, dus `else`-tak): $f_{\text{greatest}}(n) = 6n + 3$.

### De 4 Soorten Analyses
1. **Worst-case analyse**: Slechtst mogelijke invoer (*ergste geval*). Geeft de harde garantie: *slechter dan dit wordt het nooit*. **(Standaard in AD1!)**
2. **Best-case analyse**: Best mogelijke invoer (*beter dan dit kan nooit*).
3. **Average-case analyse**: Gemiddelde invoer (vereist kansrekening en aannames over wat "gemiddeld" is).
4. **Amortised analyse**: Gemiddelde over een hele reeks opeenvolgende aanroepen heen *(komt aan bod in AD2)*.

---

### Grote $\Theta$, Grote $O$ en Grote $\Omega$

Bij grote $n$ maakt het verschil tussen $6n+3$ en $7n+3$ of $100n$ nauwelijks uit vergeleken met $n^2$ of $2^n$ (bv. voor $n=60$: $5n = 300$, maar $2^n \approx 10^{18}$!). We willen dus functies groeperen per **groei-orde**.

#### 1. Grote Theta ($\Theta$) — Strakke grens ("Sandwichen")
$$\Theta(g(n)) = \{ f \mid \exists c_1, c_2 > 0, n_0 \ge 0 : \forall n \ge n_0 : 0 \le c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n) \}$$
- **Betekenis**: Vanaf een zekere $n_0$ zit $f(n)$ altijd *gevangen* tussen twee veelvouden $c_1 g(n)$ en $c_2 g(n)$.
- **Wanneer gebruiken?** Als een algoritme altijd (best én worst case) van dezelfde orde is (bv. Selection Sort: altijd $\Theta(n^2)$).
- *Voorbeelden*: $5n \in \Theta(n)$, $6n + 2.3 \in \Theta(n)$, maar $5n^2 \notin \Theta(n)$ en $5n \notin \Theta(n^2)$.

#### 2. Grote O ($O$) — Bovengrens (Worst-case)
$$O(g(n)) = \{ f \mid \exists c > 0, n_0 \ge 0 : \forall n \ge n_0 : 0 \le f(n) \le c \cdot g(n) \}$$
- **Betekenis**: $f(n)$ groeit vanaf $n_0$ **hoogstens** zo snel als $c \cdot g(n)$.
- *Voorbeelden*: $5n \in O(n)$, $5n \in O(n^2)$ (want $5n$ blijft onder $n^2$!), $1 \in O(n^2)$, maar $5n^2 \notin O(n)$ en $10n^3 + 3n^2 \notin O(n^2)$.

#### 3. Grote Omega ($\Omega$) — Ondergrens (Best-case / Theoretische grens)
$$\Omega(g(n)) = \{ f \mid \exists c > 0, n_0 \ge 0 : \forall n \ge n_0 : 0 \le c \cdot g(n) \le f(n) \}$$
- **Betekenis**: $f(n)$ groeit vanaf $n_0$ **minstens** zo snel als $c \cdot g(n)$.
- *Voorbeelden*: $5n \in \Omega(n)$, $5n^2 \in \Omega(n)$, $10n^3 + 3n^2 \in \Omega(n^2)$, maar $5n \notin \Omega(n^2)$.

#### Rekenregels & Groeihiërarchie
- **Verband**: $f \in \Theta(g) \iff f \in \Omega(g) \land f \in O(g)$.
- **Constanten vallen weg**: $O(c \cdot f) = O(f) \implies O(c) = O(1)$ en $O(\log_a n) = O(\log_b n)$ *(idem voor $\Omega, \Theta$)*.
- **Enkel dominante termen tellen**:
  - $O(t_1(n) + t_2(n)) = O(\max(t_1(n), t_2(n)))$
  - $\Omega(t_1(n) + t_2(n)) = \Omega(\min(t_1(n), t_2(n)))$
- **Volgorde van ordes** (van snelst naar traagst):
  $$1 < \log(n) < \sqrt{n} < n < n\log(n) < n^{k-1} < n^k < 2^n < n! < n^n$$

---

### Hoe Analyseer je Scheme-code Systematisch?

#### Stap 1: Eén Scheme-expressie
- `define`, `set!`, `set-car!`, `set-cdr!`, `let`, `begin`, `cond`, `if`: kost $1 + \text{kost van de deel-expressies}$, dus neem simpelweg het **maximum** van de deel-expressies!
- `(lambda args body)`: de lambda zelf aanmaken is **$O(1)$** (het *uitvoeren* bij een oproep kost $f_{\text{body}}(n)$).
- Primitieven in **$O(1)$**: `+`, `-`, `=`, `eq?`, `car`, `cdr`, `vector-ref`, `vector-set!`, `string-ref`, `string-length`, `vector-length`.
- Primitieven in **$O(n)$**: `list->vector`, `vector->list`, `string->list`, `list->string`, `string-append`, `append`.

#### Stap 2: Niet-recursieve & Recursieve Procedures
- **Niet-recursief**: neem het maximum van alle expressies in de body.
  *(Bv. `weird`: roept in ene tak een lineaire functie op en in andere tak een kwadratische $\implies O(n^2)$).*
- **Recursief — Vuistregel (Versie 1: vast werk per oproep)**:
  1. Bepaal $O(b(n))$ voor de **body** van de procedure (zonder de recursieve aanroep zelf).
  2. Bepaal $O(r(n))$ voor het **aantal recursieve oproepen**.
  3. Totale performantie: **$O(b(n) \cdot r(n))$**.

  *Voorbeelden*:
  - `fac(n)`: body is $O(1)$, $r(n) = n \implies O(n)$.
  - `fib1(n)` (boomrecursief: `(+ (fib1 (- n 1)) (fib1 (- n 2)))`): elke oproep splitst in 2 takken $\implies r(n) \le 2^n \implies O(2^n)$ *(exact: $\Theta(\varphi^n)$ met gulden snede $\varphi \approx 1.618$)*.
  - `fib2(n)` (iteratieve helper `(iter (- n 1) b (+ a b))`): body $O(1)$, $r(n) = n \implies O(n)$.

#### Stap 3: 3 Belangrijke Addenda
1. **`named let`**: `(let loop ((x 1)) ...)` is voor analyse exact gelijk aan het definiëren en aanroepen van een lokale recursieve procedure `loop`.
2. **Meerdere parameters (`n`, `m`)**: Als een procedure twee groottes `n` en `m` ontvangt, mogen we geen van beide als constante beschouwen!
   ```scheme
   (define (sum n m)   (if (= n 0) m (+ 1 (sum (- n 1) m))))      ; b=O(1), r=O(n) -> O(n)
   (define (times n m) (if (= m 1) n (sum n (times n (- m 1)))))  ; b=O(n), r=O(m) -> O(n*m)
   ```
3. **Geneste lussen — Vuistregel (Versie 2)**:
   Als de body van de buitenste lus in de $i$-de stap $O(b(i))$ werk doet (hangt dus af van $i$, niet constant!), dan sommeer je over alle stappen:
   $$O\left(\sum_{i=1}^{r(n)} b(i)\right)$$
   *Voorbeeld `sum-three-to-the(n)`*: elke stap roept `power(i)` op ($b(i) = i$). Totaal:
   $$\sum_{i=0}^{n} i = \frac{n(n+1)}{2} \in O(n^2)$$

### Geheugenverbruik (Ruimtecomplexiteit)
We meten extra geheugen (naast de invoer) in **geheugencellen** (1 variabele = 1 cel, 1 pair = 2 cellen, vector = $n$ cellen, record = aantal velden).
- **In-place**: verbruikt hoogstens $O(1)$ extra cellen.
- **Recursief proces vs. Iteratief proces**:
  - `fib1` is een **recursief proces**: moet op de stack $n$ keer onthouden wat er nog bij opgeteld moet worden $\implies \mathbf{\Theta(n)}$ geheugen!
  - `fib2` is een **iteratief proces** (tail-recursie): alle toestand zit in de vaste parameters `n`, `a`, `b` $\implies \mathbf{\Theta(1)}$ geheugen!

---

# Hoofdstuk 2: Strings en Patroonherkenning

## 2.1 Characters en Strings in Scheme

- **Characters**: Voorgesteld volgens **ASCII** (0–127 standaard, 128–255 uitgebreid; tegenwoordig veralgemeend door **Unicode**).
  - `(char->integer #\a)` $\to 97$, `(integer->char 99)` $\to$ `#\c`.
  - De R7RS library `(scheme char)` biedt case-insensitive en test-procedures zoals `char-ci<?` en `char-upper-case?`.
- **Strings**: Een eindige rij van karakters.
  - Constructoren: `"..."`, `(make-string n c)`, `(string #\a #\b ...)`.
  - **Immutabel**: Letterlijke strings zoals `"abc"` zijn in R7RS onveranderlijk (`string-set!` geeft een fout).
  - **Complexiteiten**:
    - `string-length`, `string-ref`: **$O(1)$**
    - `string-append`, `substring`, `string->list`, `list->string`: **$O(n)$**
    - `string=?`, `string<?`, `string-ci=?` (lexicografische orde): **$O(\min(n, m))$**

---

## 2.2 Het Patroonherkenningsprobleem

Gegeven een lange **tekst $t$** ("hooiberg", lengte $n_t = |t|$) en een **patroon $p$** ("naald", lengte $n_p = |p|$): vind de kleinste startindex (**offset** of **shift** $i_t$) waar $p$ volledig in $t$ voorkomt, of `#f` als $p$ niet in $t$ voorkomt.
- **Proceduretype**: `match`: `(string string -> number ∪ {#f})`.
- **Notaties**:
  - $s_k$: karakter op index $k$ (0-gebaseerd).
  - $s_{i \to j}$: deelstring van index $i$ t/m $j$.
  - Als $s = u \cdot v$, dan is $u$ een **prefix** en $v$ een **suffix** van $s$.
  - **Echte prefix / suffix** (*proper prefix/suffix*): mag niet leeg (`""`) zijn en niet gelijk aan de hele string $s$.

---

## 2.3 Het Brutekracht Algoritme

### 💡 Intuïtie & Werking
De eenvoudigste aanpak: schuif een venster van lengte $n_p$ stapje voor stapje over de tekst (`i-t` $= 0, 1, 2, \dots$). Vergelijk karakter per karakter (`i-p` $= 0, 1, \dots$). Bij de minste **mismatch** geef je het op, schuif je het patroon **1 enkel vakje** naar rechts (`(+ i-t 1)`), en begin je weer helemaal van vooraf aan (`i-p = 0`).

### 💻 Scheme-implementatie
```scheme
(define (match t p)
  (define n-t (string-length t))
  (define n-p (string-length p))
  (let loop ((i-t 0) (i-p 0))
    (cond
      ((> i-p (- n-p 1)) i-t)                                       ; alle tekens van p gematcht!
      ((> i-t (- n-t n-p)) #f)                                      ; niet genoeg tekst meer over
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))          ; match op huidig karakter
       (loop i-t (+ i-p 1)))
      (else                                                         ; mismatch -> schuif 1 op, reset i-p
       (loop (+ i-t 1) 0)))))
```

### ⏱️ Performantie
- Body is $O(1)$.
- Aantal alignments $i_t$: tot $n_t - n_p + 1$. Per alignment in het slechtste geval $n_p$ vergelijkingen.
- **Worst-case**: **$O(n_t \cdot n_p)$** (bv. $t = \text{"aaaaaaaaaab"}$, $p = \text{"aaab"}$).

---

## 2.4 Het QuickSearch Algoritme (Sunday, 1990)

### 💡 Intuïtie: Kijk vlak ná het venster!
Waarom zou je bij een mismatch altijd maar 1 stap opschuiven? Kijk eens naar het karakter **$c_t = t[i_t + n_p]$** dat **onmiddellijk rechts naast het huidige venster** van $p$ staat!
Bij de eerstvolgende verschuiving naar rechts schuift $p$ onvermijdelijk over $c_t$ heen (of er voorbij):
1. **Stel: $t = \text{"abacbeaaxyz"}$, $p = \text{"acfe"}$ ($n_p = 4$)** op $i_t = 0$.
   - Na het venster `"abac"` staat $c_t = \text{'b'}$. Komt `'b'` voor in `"acfe"`? **Nee!** Dus kan `"acfe"` onmogelijk op posities 1, 2, 3 of 4 beginnen (anders moest `'b'` matchen met een letter van $p$). We mogen direct **$n_p + 1 = 5$** stappen springen naar index $5$!
2. **Stel: $t = \text{"abacfeaaxyz"}$, $p = \text{"acfe"}$** op $i_t = 0$.
   - Na het venster staat $c_t = \text{'f'}$. `'f'` staat op index `2` in `"acfe"`. De enige kans op een match die `'f'` gebruikt, is om `'f'` in $p$ onder `'f'` in $t$ te schuiven $\implies$ schuif **$n_p - 2 = 2$** op!
3. **Stel: $c_t$ komt MEERDERE keren voor in $p$** (bv. $p = \text{"acfa"}$ en $c_t = \text{'a'}$).
   - `'a'` staat op index `0` én index `3`. Als je zou uitlijnen met index `0` (shift $4$), zou je een geldige oplossing op index `1` **overshooten**!
   - **Regel**: Neem altijd de **kleinste veilige sprong**, en dus het **meest rechtse voorkomen** van $c_t$ in $p$!

### 🔍 Uitgewerkt Voorbeeld op Papier: Shift-tabel opstellen
Stel $p = \text{"acfa"}$ ($n_p = 4$):
1. Bepaal `min-ascii` (`#\a` $= 97$) en `max-ascii` (`#\f` $= 102$).
2. Maak vector `shift-table` van lengte $102 - 97 + 1 = 6$ (voor `a, b, c, d, e, f`), overal gevuld met $n_p + 1 = 5$.
3. Loop **van links naar rechts** door $p$ (`index = 0, 1, 2, 3`) en schrijf $n_p - \text{index}$:
   - `index = 0` (`'a'`): zet `shift['a'] = 4 - 0 = 4`
   - `index = 1` (`'c'`): zet `shift['c'] = 4 - 1 = 3`
   - `index = 2` (`'f'`): zet `shift['f'] = 4 - 2 = 2`
   - `index = 3` (`'a'`): overschrijft `shift['a'] = 4 - 3 = 1`! *(Zo wint het meest rechtse voorkomen vanzelf!)*
   - Resultaat: `#(1 5 3 5 5 2)` voor `(a b c d e f)`. Elke andere letter (bv. `'z'`) krijgt $n_p + 1 = 5$.

**Trace op $t = \text{"My stepsister prefers stepping."}$, $p = \text{"stepping"}$ ($n_p = 8$):**
- $i_t = 0$: `'M' != 's'`. Kijk naar $t[0 + 8] = t[8] = \text{'i'}$. `'i'` staat in `"stepping"` op index $5 \implies$ shift $= 8 - 5 = 3$.
- $i_t = 3$: `"step"` matcht, `'s' != 'p'`. Kijk naar $t[3 + 8] = t[11] = \text{'e'}$. `'e'` op index $2 \implies$ shift $= 8 - 2 = 6$.
- $i_t = 9$: `"step"` matcht, `'r' != 'p'`. Kijk naar $t[9 + 8] = t[17] = \text{'f'}$. `'f'` zit niet in $p \implies$ shift $= 9$.
- $i_t = 18$: `'e' != 's'`. Kijk naar $t[18 + 8] = t[26] = \text{'p'}$. Meest rechtse `'p'` in `"stepping"` zit op index $4 \implies$ shift $= 8 - 4 = 4$.
- $i_t = 22$: volledig `"stepping"` gematcht! Return `22`.

### 💻 Volledige R7RS Scheme-code
```scheme
(define (compute-shift-function p)
  (define n-p (string-length p))
  (define min-ascii (char->integer (string-ref p 0)))
  (define max-ascii min-ascii)
  (define (create-table index)
    (if (< index n-p)
        (begin
          (set! min-ascii (min min-ascii (char->integer (string-ref p index))))
          (set! max-ascii (max max-ascii (char->integer (string-ref p index))))
          (create-table (+ index 1)))
        (make-vector (- max-ascii min-ascii -1) (+ n-p 1))))
  (define (fill-table index)
    (if (< index n-p)
        (let ((ascii (char->integer (string-ref p index))))
          (vector-set! shift-table (- ascii min-ascii) (- n-p index))
          (fill-table (+ index 1)))))
  (define shift-table (create-table 0))
  (fill-table 0)
  (lambda (c)
    (let ((ascii (char->integer c)))
      (if (>= max-ascii ascii min-ascii)
          (vector-ref shift-table (- ascii min-ascii))
          (+ n-p 1)))))

(define (match t p)
  (define n-t (string-length t))
  (define n-p (string-length p))
  (define shift (compute-shift-function p))
  (let loop ((i-t 0) (i-p 0))
    (cond
      ((> i-p (- n-p 1)) i-t)
      ((> i-t (- n-t n-p)) #f)
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))
       (loop i-t (+ i-p 1)))
      (else
       (let ((c-t (string-ref t (modulo (+ i-t n-p) n-t))))
         (loop (+ i-t (shift c-t)) 0))))))
```
*(De `modulo` in `(modulo (+ i-t n-p) n-t)` voorkomt een crash als $i_t = n_t - n_p$, want dan zou $i_t + n_p = n_t$ net buiten de tekst vallen.)*

### ⏱️ Performantie QuickSearch
- **Preprocessing**: $O(N)$ met $N = \max(\delta_p, n_p)$ waarbij $\delta_p = \text{max-ascii} - \text{min-ascii} + 1$.
- **Best-case / Praktijk**: **Sublineair**! $O\left(N + \frac{n_t}{n_p + 1}\right)$ — in de praktijk het snelste gekende algoritme op Engelse tekst.
- **Worst-case**: Nog steeds **$O(n_t \cdot n_p)$** (bv. $t = \text{"aaaaa...ab"}$, $p = \text{"baaa"}$).
- **Beperking**: Omdat QuickSearch tekens overslaat, kun je het *niet* gebruiken als je elk teken van de tekst moet zien (bv. tegelijk spaties tellen).

---

## 2.5 Het Knuth-Morris-Pratt (KMP) Algoritme (1977)

### 💡 Intuïtie: Waarom vergeten wat je al gematcht hebt?
Bij Brutekracht en QuickSearch reset `i-p` bij elke mismatch terug naar `0`. KMP vraagt zich af: *als ik al 6 karakters van het patroon succesvol gematcht heb en op de 7e ontstaat een mismatch, wat weet ik dan al over de tekst?*

1. **Kinderversie (naïef)**: Schuif het hele patroon op tot aan de mismatch-positie $i_t + i_p$.
   - *Probleem*: Als het patroon interne herhalingen heeft (bv. $p = \text{"aabaax"}$, $t = \text{"aabaabaaxyz"}$), mislukt $p[5]=\text{'x'}$ tegen $t[5]=\text{'b'}$. De kinderversie schuift naar $i_t = 5$ en mist de match op $i_t = 3$!
2. **KMP-oplossing**: In het reeds gematchte stuk `"aabaa"` ($p_{0 \to 4}$) is het achterstuk `"aa"` identiek aan het beginstuk `"aa"` van $p$ (lengte $k = 2$).
   - We schuiven het patroon daarom vanaf de naïeve positie ($i_t + i_p$) terug met $k$:
     $$i_t' = i_t + i_p - k$$
   - En omdat we al wéten dat die eerste $k$ karakters matchen, hoeft `i-p` niet op `0` te starten, maar meteen op **`i-p' = k`**!

### De Failure Function $\sigma(i_p)$
> **Definitie:** Voor $i_p \ge 1$ is $\sigma(i_p)$ de lengte $k$ van het **langste echte prefix van $p$** dat ook een **suffix is van $p_{0 \to i_p - 1}$** (het stuk vlak vóór de mismatch).  
> Conventies: **$\sigma(0) = -1$** en **$\sigma(1) = 0$**.

*Waarom $\sigma(0) = -1$?* Als de mismatch al op $i_p = 0$ gebeurt, geeft de formule $i_t + i_p - \sigma(i_p) = i_t + 0 - (-1) = i_t + 1$ — precies 1 stap naar rechts, net als Brutekracht!

### 🔍 Uitgewerkt Voorbeeld: De $\sigma$-tabel Opstellen
**Op het zicht — $p = \text{"lalaland"}$ ($n_p = 8$):**
- $i_p = 0$: per definitie $\sigma(0) = \mathbf{-1}$.
- $i_p = 1$ (gematcht `"l"`): geen echte prefix/suffix $\implies \sigma(1) = \mathbf{0}$.
- $i_p = 2$ (gematcht `"la"`): `"l" \neq "a"` $\implies \sigma(2) = \mathbf{0}$.
- $i_p = 3$ (gematcht `"lal"`): `"l"` = `"l"` $\implies \sigma(3) = \mathbf{1}$.
- $i_p = 4$ (gematcht `"lala"`): `"la"` = `"la"` $\implies \sigma(4) = \mathbf{2}$.
- $i_p = 5$ (gematcht `"lalal"`): `"lal"` = `"lal"` $\implies \sigma(5) = \mathbf{3}$.
- $i_p = 6$ (gematcht `"lalala"`): `"lala"` = `"lala"` $\implies \sigma(6) = \mathbf{4}$.
- $i_p = 7$ (gematcht `"lalalan"`): `"lalal"` eindigt niet op `'n'`, en kortere zoals `"la"` ook niet $\implies \sigma(7) = \mathbf{0}$.

**Hoe doet het algoritme de terugval (bv. op $i_p = 7$ of in `"abycabxdabycabye"`)?**
Stel dat we bij `i-p = 7` ($p[6] = \text{'n'}$) stonden met $k = \sigma(6) = 4$ (`"lala"`). Het karakter op index `k = 4` is `'l'`, en `'l' != 'n'`. We kunnen dus niet naar $k+1=5$. Moeten we alle kortere lengtes 3, 2, 1 blind proberen? **Nee!** Elke kortere kandidaat voor een prefix/suffix van $p_{0 \to 5}$ moet noodzakelijk ook een prefix/suffix van $p_{0 \to k-1}$ ($= p_{0 \to 3}$) zijn — en de langste dáárvan kennen we al: **$\sigma(k)$**!
- Bij `"lalaland"`, $i_p = 7$, $k=4$: $p[4]=\text{'l'} \neq \text{'n'} \implies k \leftarrow \sigma(4) = 2$.
- $k=2$: $p[2]=\text{'l'} \neq \text{'n'} \implies k \leftarrow \sigma(2) = 0$.
- $k=0$: $p[0]=\text{'l'} \neq \text{'n'} \implies \sigma(7) = 0$.

Bij `"abycabxdabycabye"` ($i_p = 15$, $p[14] = \text{'y'}$) was $k = 6$ (`"abycab"`). $p[6] = \text{'x'} \neq \text{'y'}$. Terugval: $k \leftarrow \sigma(6) = 2$ (`"ab"`). En $p[2] = \text{'y'} = \text{'y'}$! Dus $\sigma(15) = 2 + 1 = 3$!

### 💻 Volledige R7RS Scheme-code
```scheme
(define (compute-failure-function p)
  (define n-p (string-length p))
  (define sigma-table (make-vector n-p 0))
  (let loop ((i-p 2) (k 0))
    (when (< i-p n-p)
      (cond
        ((eq? (string-ref p k) (string-ref p (- i-p 1)))
         (vector-set! sigma-table i-p (+ k 1))
         (loop (+ i-p 1) (+ k 1)))
        ((> k 0)
         (loop i-p (vector-ref sigma-table k)))
        (else ; k = 0
         (vector-set! sigma-table i-p 0)
         (loop (+ i-p 1) k)))))
  (vector-set! sigma-table 0 -1)
  (lambda (q) (vector-ref sigma-table q)))

(define (match t p)
  (define n-t (string-length t))
  (define n-p (string-length p))
  (define sigma (compute-failure-function p))
  (let loop ((i-t 0) (i-p 0))
    (cond
      ((> i-p (- n-p 1)) i-t)
      ((> i-t (- n-t n-p)) #f)
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))
       (loop i-t (+ i-p 1)))
      (else
       (loop (+ i-t (- i-p (sigma i-p)))
             (if (> i-p 0) (sigma i-p) 0))))))
```

### ⏱️ Volledig Bewijs: KMP is Gegarandeerd Lineair $O(n_t + n_p)$!

> [!IMPORTANT] Bewijs in 2 Fasen (Blijf goed volgen!)
> Waarom is die `while`-achtige terugval bij $k$ (en bij `match`) toch lineair en niet kwadratisch? We meten telkens **twee grootheden** die nooit kunnen dalen!
>
> **Fase 1: `compute-failure-function` is $O(n_p)$**  
> Bekijk de grootheid **$i_p - k$**. Aangezien altijd $0 \le k < i_p \le n_p$, geldt steeds $0 \le i_p - k \le n_p$. Wat gebeurt er in de 3 takken?
> - Tak 1 (match): $i_p \to i_p+1$ en $k \to k+1$. Dan blijft $i_p - k$ gelijk, maar **$i_p$ stijgt met 1**.
> - Tak 2 (terugval $k \to \sigma(k)$): omdat $\sigma(k) < k$, wordt **$i_p - k$ strikt groter** ($i_p - \sigma(k) > i_p - k$).
> - Tak 3 ($k=0$): zowel **$i_p$ als $i_p - k$ stijgen met 1**.
>
> *Conclusie Fase 1*: Elke stap van de lus verhoogt óf $i_p$ (kan max $n_p$ keer) óf $i_p - k$ (kan max $n_p$ keer). De lus draait dus **maximaal $2 n_p$ keer** $\implies \mathbf{O(n_p)}$.
>
> **Fase 2: `match` zelf is $O(n_t)$**  
> Bekijk nu de som **$i_t + i_p$**. Deze is altijd $\le n_t$ (bij een match voorbij $n_t$ is de lus afgelopen). Wat gebeurt er per stap?
> - Bij een match: $i_p \to i_p + 1$, dus **$i_t + i_p$ stijgt met 1**.
> - Bij een mismatch met $i_p > 0$: de nieuwe som is $(i_t + i_p - \sigma(i_p)) + \sigma(i_p) = i_t + i_p$. De som blijft gelijk, maar omdat $\sigma(i_p) < i_p$, **stijgt $i_t$ strikt**! (En bij $i_p = 0$ stijgt $i_t$ met $1$ en dus ook $i_t + i_p$).
>
> *Conclusie Fase 2*: Elke stap verhoogt óf $i_t + i_p$ (max $n_t$ keer) óf $i_t$ (max $n_t$ keer). De lus draait **maximaal $2 n_t$ keer** $\implies \mathbf{O(n_t)}$.
>
> **Totaal Worst-Case KMP**: $O(n_p) + O(n_t) = \mathbf{O(n_t + n_p)}$!

---

# Hoofdstuk 3: Lineaire Datastructuren

## 3.1 Naakte Structuren vs. Headed Structures

### 💡 Intuïtie: Waarom volstaan gewone Scheme-vectoren en -lijsten niet?
Als je een to-do-lijst of Spotify-afspeellijst wilt opslaan, kun je in Scheme meteen naar een gewone lijst (`'(...)`) of een vector (`#(...)`) grijpen. Toch bots je snel op frustrerende problemen:
- **Bij een "naakte" vector**:
  1. Je moet de totale grootte op voorhand weten $\implies$ ofwel verspil je geheugen, ofwel kom je plaats tekort.
  2. Als een vector plaats heeft voor 100 items maar er zitten er maar 4 in, moet je zelf een aparte variabele (`size = 4`) bijhouden die je omgeving vervuilt.
- **Bij een "naakte" Scheme-lijst**:
  1. Je kunt enkel snel (`O(1)`) een element **vooraan** vastmaken (`cons`). Achteraan of in het midden iets toevoegen is traag.
  2. **Het call-by-value probleem**: Stel je schrijft:
     ```scheme
     (define (add-to-first! l e)
       (set! l (cons e l)))
     ```
     Als een gebruiker `(define mijn-lijst '(2 3))` heeft en `(add-to-first! mijn-lijst 1)` aanroept, past `set!` enkel de *lokale* parameter `l` aan! Buiten de procedure wijst `mijn-lijst` nog steeds naar `'(2 3)`!
  3. **Niet generisch**: `member`, `memv` en `memq` gebruiken vaste gelijkheidstesten (`equal?`, `eqv?`, `eq?`). Hoe zoek je in een lijst van werknemers naar "de persoon met salaris 2500"?

### Oplossing: Headed Lists & Headed Vectors
We zetten vóór de eigenlijke lijst of vector een vaste doos: een **header** (meestal een record). De gebruiker houdt altijd een referentie naar diezelfde header. Die header doet **3 dingen**:
1. **Veranderingen aan het begin opvangen**: De header blijft dezelfde, we muteren gewoon het `head`-veld in de header (`head!`). Weg call-by-value probleem!
2. **Genericiteit garanderen**: De header bewaart de meegegeven `equality`-procedure (`==?`).
3. **Extra metadata voor snelheid bewaren**: Bv. `size` (voor $O(1)$ lengte) en `tail` (voor $O(1)$ einde).

---

## 3.2 Positionele Lijsten (4 Implementaties)

### Abstracte Definitie & ADT
> **Definitie (Lineaire datastructuur):** Een verzameling data-elementen waarbij elk element gekoppeld is aan een **positie**. Elke positie heeft één unieke `next`- en één unieke `previous`-positie, behalve `first` (geen `previous`) en `last` (geen `next`).

In het **`positional-list<V P>` ADT** kies jij als gebruiker het type van de waarden **`V`**, maar kiest de implementator het type van de posities **`P`** (bij vectoren is `P` een getal, bij gelinkte lijsten is `P` een knoop/pair!):
- **Constructoren & Info**: `new ((V V -> boolean) -> plst)`, `from-scheme-list`, `positional-list?`, `length`, `empty?`, `full?`, `map`, `for-each`.
- **Navigatie**: `first`, `last`, `has-next?`, `has-previous?`, `next`, `previous`.
- **Operaties**: `find (plst V -> P ∪ {#f})`, `peek (plst P -> V)`, `update! (plst P V -> plst)`, `delete! (plst P -> plst)`, `add-before! (plst V . P -> plst)`, `add-after! (plst V . P -> plst)`.

*(De punt `. P` betekent dat `P` optioneel is: laat je `P` weg bij `add-before!`, dan voegt hij vooraan toe; laat je `P` weg bij `add-after!`, dan voegt hij achteraan toe).*

### Architectuur: Eén Gemeenschappelijke Bovenlaag, Vier Onderlagen
In alle 4 implementaties blijven de volgende **7 procedures volledig identiek** (*representatie-onafhankelijk*), omdat ze uitsluitend op de interne bouwstenen (`first`, `next`, `attach-first!`, `attach-middle!`, `attach-last!`, `detach-first!`, `detach-middle!`, `detach-last!`) steunen:
- `for-each`, `from-scheme-list`, `map`, `find` (alle 4 in **$O(n)$**)
- `add-after!`, `add-before!`, `delete!`

```scheme
;; Let op de semantiek van attach-middle!: het voegt toe NA pos!
(define (add-after! plst val . pos)
  (define optional? (not (null? pos)))
  (cond ((and (empty? plst) optional?) (error "illegal position (add-after!)" plst))
        ((not optional?) (attach-last! plst val))
        (else (attach-middle! plst val (car pos))))
  plst)

(define (add-before! plst val . pos)
  (define optional? (not (null? pos)))
  (cond ((and (empty? plst) optional?) (error "illegal position (add-before!)" plst))
        ((or (not optional?) (eq? (car pos) (first plst))) (attach-first! plst val))
        ;; Omdat attach-middle! "na pos" werkt, geven we (previous plst pos) mee!
        (else (attach-middle! plst val (previous plst (car pos)))))
  plst)
```

---

### Implementatie #1: Vectorieel
- **Representatie**: `(define-record-type positional-list (make v s e) ... (v storage storage!) (s size size!) (e equality))` met vaste `capacity`.
- **Hoe voegen/verwijderen we in het midden?**
  - Bij invoegen (`attach-middle!`): alle elementen vanaf `+ pos 1` tot `- free 1` moeten **1 plaats naar rechts** opschuiven. `storage-move-right` loopt **van rechts naar links** (`j` naar `i`) zodat je niets overschrijft!
  - Bij verwijderen (`detach-middle!`): alle elementen moeten **1 plaats naar links** schuiven. `storage-move-left` loopt **van links naar rechts** (`i` naar `j`)!
- **Sterkte/Zwakte**: Navigatie, `length`, `last`, `peek`, `update!` zijn allemaal **$O(1)$** (en laag geheugen: **$\Theta(n)$** cellen), maar invoegen en verwijderen kosten **$O(n)$** verschuiven en de capaciteit is vast.

### Implementatie #2: Enkelgelinkt
- **Representatie**: Header met enkel `(h head head!) (e equality)`. Elke knoop is een simpel `cons`-paar `(val . next)`.
- **Het grote probleem ("chasing pointers")**: Een knoop weet wie zijn opvolger is (`cdr`), maar *niet* wie zijn voorganger is of wie de allerlaatste knoop is! Daarom hebben we een hulpprocedure `iter-from-head-until` nodig die met twee wijzers (`prev` en `next`) vanaf `head` loopt tot `(stop? next)` waar is:
  ```scheme
  (define (iter-from-head-until plst stop?)
    (define frst (head plst))
    (let chasing-pointers ((prev '()) (next frst))
      (if (stop? next)
          prev
          (chasing-pointers next (list-node-next next)))))
  ```
  - `(last plst)` roept `(iter-from-head-until plst null?)` aan $\implies \mathbf{O(n)}$.
  - `(previous plst pos)` roept `(iter-from-head-until plst (lambda (node) (eq? pos node)))` aan $\implies \mathbf{O(n)}$.
- **Sterkte/Zwakte**: Onbegrensde grootte, maar `length`, `last`, `previous`, `delete!` en `add-before!` zijn **$O(n)$**. Geheugen: **$\Theta(2n)$** cellen.

### Implementatie #3: Dubbelgelinkt
- **Representatie**: Zelfde header `(head, equality)`, maar elke knoop is nu een record met **drie velden**: `val`, `prev` en `next` (`make-list-node`).
- **Wat wordt beter?**
  - `(previous plst pos)` is nu gewoon `(list-node-prev pos)` $\implies \mathbf{O(1)}$!
  - `attach-first!`, `attach-middle!`, `detach-first!`, `detach-middle!`, `detach-last!` (met gegeven `pos`) zijn nu allemaal **$O(1)$** (vergeet nooit zowel de `next`- als `prev`-pointer van buren correct om te leggen!).
- **Wat blijft traag?** `length`, `last` en `attach-last!` (zonder positie achteraan toevoegen) moeten nog steeds vanaf `head` wandelen $\implies \mathbf{O(n)}$. Geheugen: **$\Theta(3n)$** cellen.

### Implementatie #4: Verbeterd Dubbelgelinkt (*Augmented Double Linked*)
- **Representatie**: Voeg **`tail`** en **`size`** toe aan de header: `(head, tail, size, equality)`.
- **Resultaat**:
  - `length` leest `(size plst)` $\implies \mathbf{O(1)}$!
  - `last` leest `(tail plst)` $\implies \mathbf{O(1)}$!
  - `attach-last!` plakt aan `(tail plst)` vast en werkt `tail` en `size` bij $\implies \mathbf{O(1)}$!
  - *Enige aandachtspunt*: bij élke `attach-` en `detach-` moet je nu ook `tail` (als je vooraan of achteraan een lege/1-element lijst raakt!) en `size` consequent updaten.
- **Conclusie**: **Alles is $O(1)$**, behalve `find` (en `map`/`for-each`/`from-scheme-list` die de hele lijst verwerken). Dit toont de klassieke **Performance Trade-Off**: meer geheugen ($\Theta(n) \to \Theta(2n) \to \Theta(3n)$) kopen voor snellere uitvoeringstijd!

| Operatie | Vectorieel | Enkelgelinkt | Dubbelgelinkt | Verbeterd Dubbelgelinkt |
| :--- | :---: | :---: | :---: | :---: |
| `length`, `last` | $O(1)$ | $O(n)$ | $O(n)$ | **$O(1)$** |
| `first`, `has-next?`, `next`, `has-previous?`, `peek`, `update!` | $O(1)$ | $O(1)$ | $O(1)$ | **$O(1)$** |
| `previous` | $O(1)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `delete!`, `add-before!` | $O(n)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `add-after!` | $O(n)$ | $O(1)^*$ / $O(n)$ *(einde)* | $O(1)^*$ / $O(n)$ *(einde)* | **$O(1)$** |
| `find` | $O(n)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| **Geheugen** | $\Theta(n)$ | $\Theta(2n)$ | $\Theta(3n)$ | $\Theta(3n)$ |

---

## 3.3 De Constructiefout & Variaties (`list-with-current` / `ranked-list`)

### 💡 Het Probleem (Wat loopt er mis?)
Stel dat je in een vectoriële `positional-list` de posities van drie events bewaart in een gewone Scheme-lijst: `(define lectures (list pos1 pos2 pos3))`. In een vectoriële lijst zijn die posities gewoon de getallen `0`, `1` en `2`.
Als je daarna vlak na `pos1` een nieuw event `"Go out with friends"` toevoegt, schuift de rest van de vector 1 plaats op naar rechts! Als je later met je bewaarde lijstje `(plist:peek todo-list pos2)` opvraagt, wijst `1` plots naar `"Go out with friends"` in plaats van naar les 2!
**Oorzaak**: Posities waren conceptueel *relatief* (bepaald door buren), maar **lekten als absolute Scheme-waarden** naar buiten.

### Twee Oplossingen
1. **`list-with-current<V>` (Geen posities lekken!)**:
   - `P` verdwijnt volledig uit het ADT! De lijst bewaart **binnenin** één ingekapselde `current`-pointer.
   - Navigatie en mutatie gebeuren steeds t.o.v. `current`: `set-current-to-first!`, `set-current-to-last!`, `set-current-to-next!`, `set-current-to-previous!`, `has-current?`, `find!` (zet `current` op gevonden element of invalideert hem), `peek`, `update!`, `delete!`, `add-before!`, `add-after!`.
2. **`ranked-list<V>` (Posities zijn per definitie momentopnames!)**:
   - Elke waarde heeft een **rang** (`number` $= 0 \dots n-1$, het aantal voorgaande elementen).
   - Operaties: `find (rlst V -> number ∪ {#f})`, `peek-at-rank`, `update-at-rank!`, `delete-at-rank!`, `add-at-rank!`.
   - Hier weet de gebruiker uitdrukkelijk dat rangen van latere elementen $+1$ of $-1$ schuiven bij toevoegen of verwijderen.

---

## 3.4 Zoeken in Lineaire Datastructuren

Ook bij de verbeterde dubbelgelinkte lijst blijft `find` hangen op **$O(n)$**. We bestuderen **3 verbeteringen**:

### Verbetering 1: Sentinel Search ("Schildwacht")
In het gewone `find` zitten er in elke stap van de lus **twee testen**:
1. Heb ik `key` gevonden? (`==?`)
2. Ben ik op het einde? (`has-next?`)

**Truc**: Plak `key` als tijdelijke *schildwacht* achteraan (`(attach-last! plst key)`). Nu weet je **100% zeker** dat je `key` gaat tegenkomen en mag je de `has-next?`-test uit de binnenste lus schrappen! Daarna test je één keer of de gevonden positie nog een opvolger heeft (`(has-next? plst pos)`): zo ja, dan had je hem écht gevonden; zo nee, dan was het je eigen schildwacht (`#f`). Verwijder de schildwacht op het einde met `(detach-last! plst (last plst))`!
- **Let op**: Dit versnelt het zoeken (lagere constante factor), complexiteit blijft $O(n)$, en **eist dat `attach-last!` en `detach-last!` in $O(1)$ zijn** (dus vectorieel of verbeterd dubbelgelinkt!).

### Verbetering 2: Gesorteerde Lijsten (`sorted-list<V>`)
Als we de lijst altijd gesorteerd houden volgens een orde `<<?` (meegegeven aan `new <<? ==?`), verliest de gebruiker controle over *waar* iets wordt toegevoegd (`add!` kiest de plek), maar krijgen we sneller zoeken:
- Vectoriële `add!`: begint achteraan (`free`), schuift elementen die groter zijn dan `val` één plek naar rechts en stopt `val` ertussen $\implies O(n)$.
- Sequentiële `find!`: mag **meteen stoppen (`#f`)** zodra een element strikt groter is dan `key` $\implies$ nog steeds $O(n)$ worst-case, gemiddeld 2x sneller.

### Verbetering 3: Binair Zoeken (*Binary Search*) in $O(\log_2 n)$!

#### 💡 Intuïtie & Trace
Waarom vooraan beginnen als je in een woordenboek ook in het midden opent?
Stel we zoeken **`23`** in `#(4 9 13 15 23 25 33 37)`:
1. `left = 0`, `right = 7` $\implies$ `mid = (quotient (+ 0 7 1) 2) = 4`. `vect[4] = 23` $\implies$ direct gevonden!
Stel we zoeken **`15`**:
1. `left = 0`, `right = 7` $\implies$ `mid = 4` (`23`). $15 < 23 \implies$ zoek in linkerhelft `[0 .. 3]`.
2. `left = 0`, `right = 3` $\implies$ `mid = 2` (`13`). $13 < 15 \implies$ zoek in rechterhelft `[3 .. 3]`.
3. `left = 3`, `right = 3` $\implies$ `mid = 3` (`15`). Gevonden!

#### 💻 Scheme-code
```scheme
(define (find! slst key)
  (define ==? (equality slst))
  (define <<? (lesser slst))
  (define vect (storage slst))
  (define free (size slst))
  (let binary-search ((left 0) (right (- free 1)))
    (if (<= left right)
        (let ((mid (quotient (+ left right 1) 2)))
          (cond ((==? (vector-ref vect mid) key) (current! slst mid))
                ((<<? (vector-ref vect mid) key) (binary-search (+ mid 1) right))
                (else                            (binary-search left (- mid 1)))))
        (current! slst -1)))
  slst)
```

> [!IMPORTANT] De 2 Strenge Voorwaarden voor Binair Zoeken
> 1. De lijst moet **gesorteerd** zijn.
> 2. Er moet **$O(1)$ directe indexering** zijn op `mid` (dus een **vector**! Op een gelinkte lijst werkt binair zoeken niet in $O(\log n)$, want naar het midden springen kost daar $O(n)$!).
>
> **Complexiteit**: In elke stap halveert de zoekruimte: hoe vaak kun je $n$ delen door 2 tot er 1 overblijft? $\frac{n}{2^k} = 1 \implies k = \log_2 n \implies \mathbf{O(\log_2 n)}$.

---

## 3.5 Ringen (`ring`)

Een **ring** is een circulaire lijst met een `current`-pointer, zonder begin of einde (denk aan *Alt-Tab* vensters wisselen of een *round-robin* CPU-scheduler).
- **ADT `ring`**: `new`, `from-scheme-list`, `ring?`, `add-after!`, `add-before!`, `shift-forward!`, `shift-backward!`, `delete!`, `update!`, `peek`, `length`.
- **Enkelgelinkte implementatie**: Header bevat enkel `(c current current!)`. Bij het aanmaken van de allereerste knoop wijst diens `next`-pointer naar zichzelf: `(ring-node-next! node node)`!
  - `shift-forward!`, `peek`, `update!`, `add-after!`: **$O(1)$**.
  - `shift-backward!`, `delete!`, `add-before!`: **$O(n)$** (moet met `iter-to-previous` helemaal rond de ring wandelen tot `next == node`).
  - `length`: **$\Theta(n)$** (rondwandelen tot je terug bij `curr` bent).
  - *Verbetering*: Dubbelgelinkte knopen + `size` in header maakt alle ring-operaties **$O(1)$**.

---

# Hoofdstuk 4: Lineaire Abstracte Datatypes

> [!NOTE] Verschil met Hoofdstuk 3
> In H3 ging het om de fysieke *opslag* in het geheugen (vectoren, gelinkte knopen). In H4 kijken we naar **ADT's die een lineair *gedrag* vertonen** (Stacks, Queues, Priority Queues) — al blijkt de snelste implementatie van een Priority Queue juist een **boomstructuur (Heap)** te zijn!

## 4.1 Stacks (Stapels — LIFO)

### 💡 Intuïtie & ADT
Een **stack** werkt zoals een stapel borden: het laatste bord dat je erop legt (**`push!`**), haal je er ook als eerste weer af (**`pop!`**). Dat heet **LIFO** (*Last In, First Out*).
```text
ADT stack
  new    ( ∅ -> stack )
  stack? ( any -> boolean )
  push!  ( stack any -> stack )
  pop!   ( stack -> any )        ; leest de top EN verwijdert hem
  top    ( stack -> any )        ; leest de top zonder te verwijderen
  empty? ( stack -> boolean )
  full?  ( stack -> boolean )
```

### Twee Implementaties (allebei alles **$O(1)$**)
1. **Vectorieel**: Header `(first-free, storage)` met vaste `stack-size`.
   - `first-free` wijst altijd naar de eerstvolgende vrije plek (`0` = leeg, `(- ff 1)` = top).
   - *Nadeel*: vaste capaciteit (`full?` als `(= first-free (vector-length storage))`).
2. **Gelinkt**: Header met één veld `(scheme-list)`.
   - `push!` = `(scheme-list! stack (cons val slst))`, `pop!` = lees `car` & zet `scheme-list!` naar `cdr`, `full?` = `#f`.
   - *Voordeel*: flexibel; *Nadeel*: meer geheugen ($2n$ i.p.v. $n$).

---

## 4.2 Queues (Wachtrijen — FIFO)

### 💡 Intuïtie & ADT
Een **queue** werkt zoals de kassa in de supermarkt: wie als eerste aanschuift (**`enqueue!`** achteraan bij `rear`), wordt als eerste bediend (**`serve!`** vooraan bij `head`). Dat heet **FIFO** (*First In, First Out*).
```text
ADT queue
  new      ( ∅ -> queue )
  queue?   ( any -> boolean )
  enqueue! ( queue any -> queue )
  serve!   ( queue -> any )      ; leest kop EN verwijdert hem
  peek     ( queue -> any )      ; leest kop zonder te verwijderen
  empty?   ( queue -> boolean )
  full?    ( queue -> boolean )
```

### 1. Gelinkte Implementatie (alles **$O(1)$**)
- Header bewaart **twee** pointers: `(head, rear)`. *(Zonder `rear` zou `enqueue!` helemaal naar achter moeten lopen $\implies O(n)$).*
- **Let op twee randgevallen**:
  - `enqueue!` op lege queue (`(null? (head q))`): zet zowel `head!` als `rear!` op de nieuwe node. Anders `(set-cdr! last node)` en `rear!`.
  - `serve!` als het *laatste* element bediend wordt (`(null? (head q))` na opschuiven): zet ook `(rear! q '())` zodat je geen spookverwijzing naar een verwijderde knoop overhoudt!

### 2. Vectoriële Implementatie: De Circulaire Vector (alles **$O(1)$**)
**Probleem met een gewone vector**: Als je telkens achteraan toevoegt en vooraan verwijdert, kruipt de hele wachtrij naar rechts en zit je op het einde vast, ook al zijn vooraan alle vakjes weer leeg!
**Oplossing**: Plooi de vector mentaal tot een **cirkel** met `(modulo (+ idx 1) capacity)`!

#### 🔍 Uitgewerkt Voorbeeld (`capacity = 5`)
We maken een vector van grootte `5` (`0..4`), en zetten `head = 0`, `rear = 0`.
- **Leeg-test**: `head == rear` (`0 == 0` $\implies$ leeg!).
- **`enqueue! 'A`**: zet `'A'` op `0`, `rear <- (0 + 1) mod 5 = 1`. (`head=0, rear=1`).
- **`enqueue! 'B'`, `'C'`, `'D'`**: vult index `1, 2, 3`; `rear` wordt achtereenvolgens `2, 3, 4`.
- Nu staan er **4** elementen in de vector van grootte 5 (`head=0, rear=4`). Mag er nog een 5e bij?
  - Als we nóg eentje zouden toevoegen, zou `rear <- (4 + 1) mod 5 = 0` gelijk worden aan `head`! Dan zou `head == rear` zowel "leeg" als "vol" betekenen — en kun je ze niet meer onderscheiden!
- **Daarom is de vol-test**: `(= (modulo (+ (rear q) 1) capacity) (head q))`.
  - Eén vakje blijft altijd als veiligheidsbuffer leeg. Een circulaire vector van grootte `capacity` kan dus maximaal **`capacity - 1`** elementen bevatten!

```scheme
(define (empty? q) (= (head q) (rear q)))
(define (full? q)  (= (modulo (+ (rear q) 1) capacity) (head q)))

(define (enqueue! q val)
  (if (full? q) (error "full queue (enqueue!)" q))
  (let ((new-rear (modulo (+ (rear q) 1) capacity)))
    (vector-set! (storage q) (rear q) val)
    (rear! q new-rear))
  q)

(define (serve! q)
  (if (empty? q) (error "empty queue (serve!)" q))
  (let ((result (vector-ref (storage q) (head q))))
    (head! q (modulo (+ (head q) 1) capacity))
    result))
```

---

## 4.3 Prioriteitenqueues (HPFO)

Een **priority queue** bedient niet op volgorde van aankomst, maar op **hoogste prioriteit** (**HPFO** = *Highest Priority First Out*, bv. spoedgevallen in een ziekenhuis).
- **ADT `priority-queue<P>`**: `new ((P P -> boolean) -> pq<P>)` *(ontvangt comparator `>>?`)*, `priority-queue?`, `enqueue! (pq any P -> pq)`, `peek`, `serve!`, `full?`, `empty?`.
- **`pq-item` en `lift`**: Elke entry wordt verpakt als `(cons val pty)`. Omdat de onderliggende structuur twee volledige items moet vergelijken maar `>>?` alleen prioriteiten `P` kent, "tilt" `lift` de comparator op:
  ```scheme
  (define pq-item-make cons)
  (define pq-item-val car)
  (define pq-item-priority cdr)
  (define (lift func)
    (lambda (item1 item2)
      (func (pq-item-priority item1) (pq-item-priority item2))))
  ```

### Waarom twee naïeve implementaties te traag zijn
1. **Met `sorted-list`**: `peek` en `serve!` pakken vooraan in $O(1)$, maar `enqueue!` moet op volgorde invoegen in **$O(n)$**.
2. **Met `positional-list`**: `enqueue!` gooit gewoon vooraan in $O(1)$, maar `serve!` en `peek` moeten de hele lijst afzoeken naar de hoogste prioriteit in **$\Theta(n)$**.
Aangezien elk item één keer in en één keer uit de queue gaat, kost dat $O(n^2)$ voor $n$ elementen! Kan het allebei in $O(\log n)$? **Ja — met een Heap!**

---

## 4.4 Heaps & Heapify

### 💡 Intuïtie: Wat is een Heap?
Eerst wat boomterminologie: een boom heeft bovenaan één **wortel (*root*)**, elke knoop (*node*) heeft nul of meer **kinderen** (*children*) en één **vader** (*parent*), onderaan liggen de **bladeren** (*leaves*, zonder kinderen).

Een **volledige binaire boom** is een binaire boom die **laag per laag van links naar rechts** volledig gevuld is zonder gaten (enkel de laatste laag mag rechts onvolledig zijn).
Als we zo'n boom van boven naar beneden en van links naar rechts nummeren met $1, 2, 3, \dots, n$, gebeurt er iets magisch: **we kunnen de boom zonder pointers opslaan in een gewone vector!** Want voor elke knoop op positie $i$:
- Vader = **$\lfloor i / 2 \rfloor$**
- Linkerkind = **$2i$**
- Rechterkind = **$2i + 1$**

> [!IMPORTANT] De Heap-voorwaarde
> Een rij $e_1, e_2, \dots, e_n$ is een **heap** (voor comparator `<<?`) als elke ouder kleiner is dan zijn beide kinderen:
> $$e_i < e_{2i} \quad \text{én} \quad e_i < e_{2i+1}$$
> **Gevolg**: De wortel $e_1$ is gegarandeerd het **allerkleinste element** van de hele heap!  
> **Opgelet**: Een heap is *niet* volledig gesorteerd (er is geen relatie tussen linker- en rechterkind!). Wel is elke gesorteerde rij automatisch een geldige heap.

### Het `heap<V>` ADT
`from-scheme-vector`, `new`, `full?`, `empty?`, `insert!`, `delete!`, `peek`, `size`.
*(Geen `find`-operatie: een heap is niet gemaakt om willekeurige waarden in te zoeken!)*

---

### 🔍 Uitgewerkt Voorbeeld: `insert!` (`sift-up`) & `delete!` (`sift-down`)

#### 1. `insert!` met `sift-up` (Opwaarts ziften)
Stel we hebben de min-heap (in vectorvorm, 1-gebaseerd): `[4, 9, 7, 14, 15, 11, 8, 16, 17]` en we voegen **`5`** in:
1. Zet `5` op de **allereerste vrije plek achteraan** (index `10`, linkerkind van index `5` die waarde `15` heeft).
2. Vergelijk `5` met zijn ouder op $\lfloor 10/2 \rfloor = 5$ (`15`): $5 < 15$! Schuif `15` naar index `10`.
3. Vergelijk `5` met zijn volgende ouder op $\lfloor 5/2 \rfloor = 2$ (`9`): $5 < 9$! Schuif `9` naar index `5`.
4. Vergelijk `5` met zijn volgende ouder op $\lfloor 2/2 \rfloor = 1$ (`4`): $5 < 4$ is **vals**! Stop `5` op index `2`.
Resultaat: `[4, 5, 7, 14, 9, 11, 8, 16, 17, 15]`. Heapvoorwaarde hersteld in max $\log_2 n$ stappen!

#### 2. `delete!` met `sift-down` (Neerwaarts ziften)
We verwijderen het minimum uit `[4, 5, 7, 14, 9, 11, 8, 16, 17, 15]`:
1. Bewaar de wortel `4` om terug te geven.
2. Pak het **laatste element** `15` (index `10`), verklein `size` naar `9`, en zet `15` op de wortel (index `1`).
3. Kinderen van index `1` zijn index `2` (`5`) en index `3` (`7`). Het **kleinste kind** is `5` (index `2`). Omdat $5 < 15$, schuift `5` omhoog naar index `1` en zakt `15` virtueel naar index `2`.
4. Kinderen van index `2` zijn index `4` (`14`) en index `5` (`9`). Kleinste kind is `9` (index `5`). Omdat $9 < 15$, schuift `9` omhoog naar index `2`.
5. Index `5` heeft nu alleen index `10` niet meer (`size = 9`), dus $2 \times 5 = 10 > 9$: het is een blad! Zet `15` neer op index `5`.
Resultaat: `[5, 9, 7, 14, 15, 11, 8, 16, 17]`. Return `4`.

### 💻 Code van `sift-up` en `sift-down` (let op 1-gebaseerde shadowing!)
```scheme
(define (sift-up heap idx)
  (let ((vector-ref  (lambda (v i) (vector-ref v (- i 1))))
        (vector-set! (lambda (v i a) (vector-set! v (- i 1) a)))
        (vector (storage heap))
        (size (size heap))
        (<<? (lesser heap)))
    (let sift-iter ((child idx) (element (vector-ref vector idx)))
      (let ((parent (quotient child 2)))
        (cond ((= parent 0) (vector-set! vector child element))
              ((<<? element (vector-ref vector parent))
               (vector-set! vector child (vector-ref vector parent))
               (sift-iter parent element))
              (else (vector-set! vector child element)))))))

(define (sift-down heap idx)
  (let ((vector-ref  (lambda (v i) (vector-ref v (- i 1))))
        (vector-set! (lambda (v i a) (vector-set! v (- i 1) a)))
        (vector (storage heap))
        (size (size heap))
        (<<? (lesser heap)))
    (let sift-iter ((parent idx) (element (vector-ref vector idx)))
      (let* ((childL (* 2 parent))
             (childR (+ (* 2 parent) 1))
             (smallest
              (cond ((< childL size)                      ; zowel linker- als rechterkind
                     (if (<<? (vector-ref vector childL) (vector-ref vector childR))
                         (if (<<? element (vector-ref vector childL)) parent childL)
                         (if (<<? element (vector-ref vector childR)) parent childR)))
                    ((= childL size)                      ; alleen linkerkind
                     (if (<<? element (vector-ref vector childL)) parent childL))
                    (else parent))))                      ; blad
        (if (not (= smallest parent))
            (begin (vector-set! vector parent (vector-ref vector smallest))
                   (sift-iter smallest element))
            (vector-set! vector parent element))))))
```

---

### De 3 Wiskundige Eigenschappen van Heaps (Met Bewijs)

1. **Eigenschap 1 (Hoogte)**: Een heap met $n$ elementen heeft hoogte **$h = \lfloor \log_2 n \rfloor$**.
   - *Bewijs*: Niveaus $0 \dots h-1$ zijn volledig gevuld en tellen $\sum_{i=0}^{h-1} 2^i = 2^h - 1$ knopen. Op het onderste niveau $h$ staan tussen $1$ en $2^h$ knopen. Dus:
     $$2^h \le n \le 2^{h+1} - 1 < 2^{h+1} \implies h \le \log_2 n < h + 1 \implies h = \lfloor \log_2 n \rfloor$$
   - *Gevolg*: Zowel `sift-up` als `sift-down` doen hoogstens $\log_2 n$ stappen $\implies$ **`insert!` en `delete!` zijn $O(\log n)$**!

2. **Eigenschap 2 (Aantal bladeren)**: Een heap met $n$ knopen heeft **$\lceil n/2 \rceil$ bladeren** (en $\lfloor n/2 \rfloor$ interne knopen).
   - *Bewijs*: Knoop $i$ heeft geen kinderen precies als $2i > n \iff i > n/2$. Alle knopen met index $1 \dots \lfloor n/2 \rfloor$ zijn interne knopen; de overige $\lceil n/2 \rceil$ achteraan zijn bladeren.

3. **Eigenschap 3 (Knopen per hoogte)**: Op hoogte $h$ (gemeten vanaf de bladeren op hoogte $0$) bevinden zich maximaal **$\lceil \frac{n}{2^{h+1}} \rceil$** knopen.
   - *Intuïtie*: Op hoogte $0$ zijn het $\lceil n/2 \rceil$ bladeren; voor elke 2 knopen (+ eventueel 1 overschot) is er 1 ouder op hoogte $1$ ($\lceil n/4 \rceil$), enzovoort.

---

### Heapify (`from-scheme-vector`): Een Heap Bouwen in **$O(n)$**!
Als je een willekeurige vector van lengte $n$ hebt, hoe maak je er een heap van?
- De achterste helft ($\lceil n/2 \rceil$ elementen) bestaat uit **bladeren** (Eigenschap 2) — die zijn op zichzelf al geldige heaps van grootte 1!
- We beginnen dus bij **`(quotient size 2)`** en lopen achteruit naar `1`, terwijl we op elke knoop `sift-down` aanroepen (dat twee geldige subheaps onder ons samenvoegt met onze nieuwe ouder!):
```scheme
(define (from-scheme-vector vector <<?)
  (define size (vector-length vector))
  (define heap (make vector size <<?))
  (define (iter index)
    (sift-down heap index)
    (if (> index 1) (iter (- index 1))))
  (iter (quotient size 2))
  heap)
```

> [!IMPORTANT] Waarom is Heapify $O(n)$ en niet $O(n \log n)$? (Examenvraag!)
> - *Naïeve redenering (foutief te ruim)*: We doen `sift-down` ($O(\log n)$) voor $n/2$ elementen $\implies O(n \log n)$.
> - *Exacte redenering*: De meeste knopen zitten héél laag in de boom en hoeven bijna niet te ziften! Een knoop op hoogte $h$ doet maar $O(h)$ werk, en er zijn maximaal $\lceil \frac{n}{2^{h+1}} \rceil$ knopen op hoogte $h$ (Eigenschap 3). Sommerend over alle hoogten:
>   $$O\left( \sum_{h=0}^{\lfloor \log_2 n \rfloor} \left\lceil \frac{n}{2^{h+1}} \right\rceil \cdot h \right) = O\left( n \sum_{h=0}^{\infty} \frac{h}{2^h} \right) = O(2n) = \mathbf{O(n)}$$
>   *(omdat de oneindige reeks $\sum_{h=0}^\infty \frac{h}{2^h} = 2$ convergeert!)*

### Conclusie: Priority Queue met een Heap
Gebruik `(make (heap:new default-size (lift >>?)))`. Daarmee behalen we voor `priority-queue`:
- `new`, `empty?`, `full?`, `peek`: **$O(1)$**
- `enqueue!`, `serve!`: **$O(\log n)$** (een reusachtige winst tegenover $O(n)$ bij gesorteerde of positionele lijsten!).

---

# Hoofdstuk 5: Sorteren

## 5.1 Terminologie & Concepten

### 💡 Intuïtie
Sorteren is het ordenen van een verzameling gegevens volgens een zekere totale orde `<<?` (bv. op naam of leeftijd in een Spotify-playlist of studentenlijst). Omdat je minstens elk element één keer moet bekijken, is **elke sorteermethode zeker $\Omega(n)$**.

### Kernbegrippen
- **Records, Sleutelvelden & Satellietvelden**: Een tabel bestaat uit *records*. De velden waarop je sorteert heten **sleutelvelden** (*sorteervelden*); alle overige data die mee moet verhuizen heet **satellietvelden**.
- **Intern vs. Extern sorteren**: Intern = alles past in het hoofdgeheugen; Extern = data op schijf (bv. met MergeSort).
- **Verplaatsen (*Moves*) vs. Vergelijken (*Compares*)**:
  - *By reference*: vector van pointers naar record-vectoren $\implies$ swappen is goedkoop (1 referentie verwisselen).
  - *By copy*: aparte vector per veld $\implies$ swappen moet alle kolommen apart verhuizen (duur!).
  - *Index-vector*: de originele records staan vast; we sorteren enkel een vector met indices `#(5 7 2 3 ...)`.
- **Stabiliteit**: Een sorteeralgoritme heet **stabiel** als het de **oorspronkelijke relatieve volgorde van elementen met gelijke sleutel** bewaart. *(Bv. je sorteert eerst op artiest en daarna op liedjestitel: als het algoritme stabiel is, blijven liedjes met dezelfde titel netjes per artiest geordend).*
- **In-place**: Verbruikt geen extra geheugen dat meegroeit met $n$ naast de invoervector zelf. *(Opgelet voor recursiestack-geheugen bij QuickSort!)*.

---

## 5.2 Simpele Sorteeralgoritmen ($O(n^2)$)

### 1. Bubble Sort
- **💡 Intuïtie**: Laat telkens in een pas door het ongesorteerde deel twee buren van plaats wisselen als ze verkeerd staan. Zo "bubbelt" het grootste element telkens naar achteraan. Als tijdens een hele pas géén enkele swap meer gebeurt (`has-changed? = #f`), staat alles al juist en stop je meteen!
- **🔍 Trace op `#(5 1 9 4 7 3)`**:
  - Pas 1: `5>1` swap $\to$ `1 5 9 4 7 3`; `5<9` ok; `9>4` swap $\to$ `1 5 4 9 7 3`; `9>7` swap; `9>3` swap $\to$ `1 5 4 7 3 | 9` (`9` staat vast!).
  - Pas 2: geeft `1 4 5 3 | 7 9`. Pas 3: `1 4 3 | 5 7 9`. Pas 4: `1 3 | 4 5 7 9`. Pas 5: geen swaps (`has-changed? = #f`) $\to$ stop!
- **💻 Code**:
  ```scheme
  (define (bubble-sort vector <<?)
    (define (bubble-swap vector idx1 idx2)
      (let ((keep (vector-ref vector idx1)))
        (vector-set! vector idx1 (vector-ref vector idx2))
        (vector-set! vector idx2 keep)
        #t))
    (let outer-loop ((unsorted-idx (- (vector-length vector) 2)))
      (if (>= unsorted-idx 0)
          (if (let inner-loop ((inner-idx 0) (has-changed? #f))
                (if (> inner-idx unsorted-idx)
                    has-changed?
                    (inner-loop (+ inner-idx 1)
                                (if (<<? (vector-ref vector (+ inner-idx 1))
                                         (vector-ref vector inner-idx))
                                    (bubble-swap vector inner-idx (+ inner-idx 1))
                                    has-changed?))))
              (outer-loop (- unsorted-idx 1))))))
  ```
- **⏱️ Performantie & Eigenschappen**:
  - Best-case (reeds gesorteerd): 1 pass $\implies \mathbf{\Omega(n)}$ ($C = n-1, M = 0$).
  - Worst-case (omgekeerd gesorteerd): $\sum_{i=1}^{n-1} (n - i) = \frac{n(n-1)}{2} \in \mathbf{O(n^2)}$ ($C = M = \frac{n(n-1)}{2}$).
  - **Stabiel** (bij strikte `<<?`: gelijke elementen niet swappen), **In-place**. *In de praktijk te vermijden!*

---

### 2. Insertion Sort
- **💡 Intuïtie**: Zoals speelkaarten in je hand sorteren! De slides sorteren van **rechts naar links**: op index `outer-idx` (van `n-2` omlaag naar `0`) staat het in te voegen element `current`. Alles rechts ervan staat al gesorteerd. Schuif elementen naar links op zolang ze kleiner (`<<?`) zijn dan `current`, en laat `current` op de vrijgekomen plek vallen.
- **🔍 Trace op `#(5 1 9 4 3 7)`**:
  - `outer-idx = 4` (`current = 3`): `7` is groter dan `3` $\to$ `3` blijft voor `7` staan: `5 1 9 4 | 3 7`.
  - `outer-idx = 3` (`current = 4`): `3 < 4` (schuif `3` naar links), `7 > 4` (stop!) $\to$ zet `4` na `3`: `5 1 9 | 3 4 7`.
  - `outer-idx = 2` (`current = 9`): schuif `3, 4, 7` naar links $\to$ `5 1 | 3 4 7 9`.
  - `outer-idx = 1` (`current = 1`): schuift niet $\to$ `5 | 1 3 4 7 9`.
  - `outer-idx = 0` (`current = 5`): schuif `1, 3, 4` naar links $\to$ `1 3 4 5 7 9`.
- **💻 Code**:
  ```scheme
  (define (insertion-sort vector <<?)
    (let outer-loop ((outer-idx (- (vector-length vector) 2)))
      (let ((current (vector-ref vector outer-idx)))
        (vector-set!
          vector
          (let inner-loop ((inner-idx (+ 1 outer-idx)))
            (cond ((or (>= inner-idx (vector-length vector))
                       (not (<<? (vector-ref vector inner-idx) current)))
                   (- inner-idx 1))
                  (else
                   (vector-set! vector (- inner-idx 1) (vector-ref vector inner-idx))
                   (inner-loop (+ inner-idx 1)))))
          current)
        (if (> outer-idx 0) (outer-loop (- outer-idx 1))))))
  ```
- **⏱️ Performantie & Eigenschappen**:
  - **Aantal compares = altijd gelijk aan aantal moves** (in de inner loop).
  - Best-case (gesorteerd): $\mathbf{\Omega(n)}$ | Average-case: $\sum_{i=1}^{n-1} \frac{i}{2} = \frac{n(n-1)}{4} \in \mathbf{O(n^2)}$ | Worst-case: $\frac{n(n-1)}{2} \in \mathbf{O(n^2)}$.
  - **Stabiel** (bij strikte `<<?`), **In-place**, uitstekend voor bijna-gesorteerde of kleine vectoren.

---

### 3. Selection Sort
- **💡 Intuïtie**: Loop met `outer-idx` van `0` naar `n-1`. Scan elke keer heel het resterende stuk `[outer-idx+1 .. n-1]` om de index van het *kleinste* element (`smallest-idx`) te vinden, en swap dit **één keer** naar `outer-idx`.
- **⏱️ Performantie & Eigenschappen**:
  - Vergelijkingen: altijd $\sum_{i=1}^{n-1} i = \frac{n(n-1)}{2} \in \mathbf{\Theta(n^2)}$ (zelfs als de lijst al gesorteerd is!).
  - Moves/Swaps: slechts **$n - 1$ swaps $\implies \Theta(n)$**! *(Ideaal als verplaatsen extreem duur is).*
  - **In-place**, maar **NIET stabiel!** *Tegenvoorbeeld*: `#(2a 2b 1)`: in stap 1 wordt het kleinste element (`1`) geswapt met `outer-idx = 0` (`2a`), waardoor `2a` achter `2b` springt (`#(1 2b 2a)`)!

---

## 5.3 Geavanceerde Sorteeralgoritmen ($O(n \log n)$)

De algoritmen QuickSort en MergeSort gebruiken **Verdeel-en-Heers (*Divide & Conquer*)**:
1. **Divide**: Splits het probleem op in kleinere deelproblemen.
2. **Conquer**: Los de deelproblemen recursief op.
3. **Combine**: Voeg de deeloplossingen weer samen.

---

### 1. QuickSort (C.A.R. Hoare, 1959)

#### 💡 Intuïtie & Trace op Papier
Om een gebied `[l .. r]` te sorteren:
1. **Sentinel swap**: Zorg eerst dat `vector[l] <= vector[r]` (als `vector[r] << vector[l]`, swap ze!). Waarom? Zo staat er op `r` altijd een waarde $\ge$ `pivot`, zodat onze linkse wijzer `i` nooit voorbij het einde van de vector schiet!
2. Kies **`pivot = vector[l]`**.
3. Laat `i` vanaf `l + 1` naar rechts lopen tot hij een element vindt dat **$\ge$ `pivot`** is (`shift-to-right`), en laat `j` vanaf `r` naar links lopen tot hij een element vindt dat **$\le$ `pivot`** is (`shift-to-left`).
4. Zolang `i < j`: swap `vector[i]` en `vector[j]`, en herhaal vanaf `(i, j - 1)`.
5. Zodra `i >= j`: swap `l` (de pivot!) met `m = j` (**pivot swap**). Nu staan links van `m` enkel elementen $\le$ pivot, rechts van `m` enkel elementen $\ge$ pivot, en de pivot staat voor eeuwig op zijn definitieve plek!
6. Sorteer recursief `[l .. m-1]` en `[m+1 .. r]`.

**Trace op `#(5 1 9 7 3 6 2 4 8)` (`l=0`, `r=8`)**:
- Sentinel check: `5 < 8`, dus blijft staan. `pivot = 5`, `i=1`, `j=8`.
- `i` stopt bij `9` (idx 2, want $9 \ge 5$). `j` stopt bij `4` (idx 7, want $4 \le 5$). Swap `9` en `4`: `#(5 1 4 7 3 6 2 9 8)`.
- `i` stopt bij `7` (idx 3). `j` stopt bij `2` (idx 6). Swap `7` en `2`: `#(5 1 4 2 3 6 7 9 8)`.
- `i` schuift door tot `6` (idx 5). `j` schuift terug tot `3` (idx 4). Nu is `i = 5 >= j = 4` $\implies$ stop partition met `m = 4`!
- Pivot swap (`l=0` met `m=4`): `#(3 1 4 2 | 5 | 6 7 9 8)`. Nu recursief links `[0..3]` en rechts `[5..8]`.

#### 💻 Volledige R7RS Scheme-code
```scheme
(define (quicksort vector <<?)
  (define (swap i j)
    (let ((keep (vector-ref vector i)))
      (vector-set! vector i (vector-ref vector j))
      (vector-set! vector j keep)))
  (define (shift-to-right i pivot)
    (if (<<? (vector-ref vector i) pivot) (shift-to-right (+ i 1) pivot) i))
  (define (shift-to-left j pivot)
    (if (<<? pivot (vector-ref vector j)) (shift-to-left (- j 1) pivot) j))
  (define (partition pivot i j)
    (let ((shifted-i (shift-to-right i pivot))
          (shifted-j (shift-to-left j pivot)))
      (cond ((< shifted-i shifted-j)
             (swap shifted-i shifted-j)
             (partition pivot shifted-i (- shifted-j 1)))
            ((>= shifted-i shifted-j) shifted-j))))
  (define (quicksort-main l r)
    (if (< l r)
        (begin
          (if (<<? (vector-ref vector r) (vector-ref vector l)) (swap l r))
          (let ((m (partition (vector-ref vector l) (+ l 1) r)))
            (swap l m)
            (quicksort-main l (- m 1))
            (quicksort-main (+ m 1) r)))))
  (quicksort-main 0 (- (vector-length vector) 1)))
```

#### ⏱️ Performantie, Ontaarding & De 3 Verbeteringen
Zij $W_i(n)$ het werk op recursiediepte $i$:
- **Best-case** (pivot valt altijd precies in het midden $\implies$ diepte $\log_2 n$): $W_i(n) = n - (2^i - 1) \implies \sum_{i=0}^{\log_2 n} W_i(n) = n\log_2 n - (2n - 1) + \log_2 n \in \mathbf{\Omega(n \log n)}$.
- **Average-case**: Een mix van goede en slechte pivots maakt de diepte hoogstens een constante factor (bv. 2x of 1.2x) dieper $\implies \mathbf{O(n \log n)}$.
- **Worst-case (Ontaarding!)**: Als de vector al gesorteerd (of omgekeerd gesorteerd) is, belandt de pivot altijd op een uiteinde ($m = l$)! De diepte wordt $n - 1$: $\sum_{i=0}^{n-1} (n - i) = \frac{n(n+1)}{2} \in \mathbf{O(n^2)}$.
- **3 Oplossingen**:
  1. **Randomized QuickSort**: Swap `l` eerst met een willekeurig element uit `[l, r]`.
  2. **Mediaan-van-3 (`m3-partition`)**: Sorteer `l`, `middle` en `r` zodat de kleinste naar `l+1` gaat, de grootste naar `r` (dienen als sentinels!) en de **mediaan als pivot naar `l`**; partitioneer dan `[l+1 .. r-1]`. *(Gesorteerde invoer wordt zo zelfs de best-case!)*
  3. **Hybride met Insertion Sort**: Schakel voor kleine stukken ($n < n_0$) over op Insertion Sort wegens de grote procedure-/recursie-overhead van QuickSort.
- **Eigenschappen**: **NIET stabiel**, **NIET volledig in-place** (verbruikt minstens $\Omega(\log n)$ tot $O(n)$ recursiestack-geheugen!).

---

### 2. MergeSort (John von Neumann, 1945)

#### 💡 Intuïtie
Splits de vector steeds middendoor (`q = (quotient (+ r p) 2)`) tot regio's van grootte 1 (triviale sortering). Doe bij het afdalen *niets*; alle echte sorteerwerk gebeurt tijdens het **backtracken** in **`merge`**: neem een hulpvector `working-vector` van grootte $r - p + 1$, lees het kleinste element vooraan uit de linker- (`i`) of rechterhelft (`j`), flush het overschot en kopieer terug.

#### 💻 Code
```scheme
(define (merge-sort vector <<?)
  (define (merge vector p q r)
    (let ((working-vector (make-vector (+ (- r p) 1))))
      (define (copy-back a b)
        (vector-set! vector b (vector-ref working-vector a))
        (if (< a (- (vector-length working-vector) 1)) (copy-back (+ a 1) (+ b 1))))
      (define (flush-remaining k i until)
        (vector-set! working-vector k (vector-ref vector i))
        (if (< i until) (flush-remaining (+ k 1) (+ i 1) until) (copy-back 0 p)))
      (define (merge-iter k i j)
        (cond ((and (<= i q) (<= j r))
               (let ((low1 (vector-ref vector i)) (low2 (vector-ref vector j)))
                 (if (<<? low1 low2)
                     (begin (vector-set! working-vector k low1) (merge-iter (+ k 1) (+ i 1) j))
                     (begin (vector-set! working-vector k low2) (merge-iter (+ k 1) i (+ j 1))))))
              ((<= i q) (flush-remaining k i q))
              (else     (flush-remaining k j r))))
      (merge-iter 0 p (+ q 1))))
  (define (merge-sort-rec vector p r)
    (if (< p r)
        (let ((q (quotient (+ r p) 2)))
          (merge-sort-rec vector p q)
          (merge-sort-rec vector (+ q 1) r)
          (merge vector p q r))))
  (merge-sort-rec vector 0 (- (vector-length vector) 1))
  vector)
```

#### ⏱️ Performantiebewijs & Eigenschappen
Op backtrackniveau $i \in [1 \dots \log_2 n]$ voegen we $2^{\log_2 n - i}$ paren regio's van grootte $2^{i-1}$ samen tot regio's van grootte $2^i$. Eén zo'n `merge` doet $2^{i+1}$ verplaatsingen (naar hulpvector + terug) en hoogstens $2^i - 1$ vergelijkingen $\implies M_i(n) \le 2^{i+1} + 2^i \le 2^{i+2}$.
$$\sum_{i=1}^{\log_2 n} 2^{\log_2 n - i} \cdot M_i(n) \le \sum_{i=1}^{\log_2 n} 2^{\log_2 n - i} \cdot 2^{i+2} = \sum_{i=1}^{\log_2 n} 4 \cdot 2^{\log_2 n} = 4 n \log_2 n \in \mathbf{\Theta(n \log n)}$$
- **Eigenschappen**: **NIET in-place** ($\Theta(n)$ hulpvector), **Stabiel** (kies niet-strikte ongelijkheid `<=` voor `<<?` zodat bij gelijke sleutels `low1` eerst gaat!), **beste keuze voor gelinkte lijsten en extern sorteren**.

---

### 3. HeapSort (Floyd & Williams, 1964)
```scheme
(define (heapsort vector <<?)
  (define >>? (lambda (x y) (not (<<? x y))))
  (define heap (from-scheme-vector vector >>?))        ; O(n) in-place max-heap!
  (define (extract idx)
    (vector-set! vector idx (delete! heap))
    (if (> idx 0) (extract (- idx 1))))
  (extract (- (vector-length vector) 1)))
```
- **💡 Hoe werkt het?** Bouw met `from-scheme-vector` in **$O(n)$** een **max-heap** (door `<<?` om te keren naar `>>?`). Het grootste element zit nu aan de top! Haal met $n$ keer `delete!` telkens de top eruit ($O(\log n)$) en zet hem achteraan op index `n-1, n-2, ..., 0`.
- **⏱️ Performantie**: $O(n) + O(n \log n) = \mathbf{O(n \log n)}$. **Wel in-place**, **NIET stabiel**.

---

## 5.4 Theoretische Beperking: Ondergrens $\Omega(n \log n)$

> [!IMPORTANT] Stelling & Bewijs via Beslissingsbomen
> **Stelling**: *Geen enkel sorteeralgoritme dat uitsluitend vergelijkingen gebruikt, kan sneller werken dan $\Omega(n \log n)$ in het worst-case geval.*
>
> **Bewijs**:
> 1. Alle mogelijke uitvoeringen van een comparatief sorteeralgoritme vormen een binaire **beslissingsboom** (elke interne knoop = één vergelijking `ja`/`nee`; elk blad = één mogelijke uitvoervolgorde).
> 2. Omdat alle **$n!$** permutaties van $n$ elementen als output kunnen voorkomen, moet de boom minstens **$n!$ bladeren** hebben.
> 3. Een binaire boom van hoogte $h$ heeft maximaal **$2^h$ bladeren**. Dus:
>    $$n! \le 2^h \implies \log_2(n!) \le h$$
> 4. **Lemma ($\log_2(n!) \in \Omega(n \log n)$)**: Voor alle $n \ge 8$ geldt ($\log(n/2) = \log n - 1$, en $\frac{\log_2 n}{3} \ge 1$):
>    $$\log_2(n!) = \sum_{i=1}^{n} \log_2(i) \ge \sum_{i=n/2}^{n} \log_2(i) \ge \frac{n}{2} \log_2\left(\frac{n}{2}\right) = \frac{1}{2} n \log_2 n - \frac{1}{2} n \ge \frac{1}{2} n \log_2 n - \frac{1}{6} n \log_2 n = \frac{1}{3} n \log_2 n$$
> 5. Bijgevolg is de hoogte $h$ (het minimumaantal vergelijkingen in het slechtste geval) minstens **$\Omega(n \log n)$**.

---

## 5.5 Lineaire (Niet-Comparatieve) Sorteeralgoritmen

Om sneller dan $\Omega(n \log n)$ te sorteren, vergelijken we sleutels niet als zwarte doos maar **ontleden** of **tellen** we hun structuur!

### 1. Radix Sort ($O(k \cdot n)$)
- **💡 Intuïtie**: Sleutels bestaan uit $k$ digits in grondtal (*radix*) $N$ (bv. $N=10$). We sorteren in $k$ rondes: **start altijd bij de MINST significante digit (`digit-k = 0`) en werk naar de meest significante!**
  - In elke ronde verdeel (`spread`) je de lijst in 10 emmers (`sort-bins`, via `(modulo (quotient item (expt 10 digit-k)) 10)`), en verzamel (`collect`) je ze weer in één lijst.
  - *Cruciaal*: Omdat `spread` via `cons` de volgorde in elke bin omkeert, verzamelt `collect` de bins van **`9` terug naar `0`** met opnieuw `cons` op een accumulator — dubbele omkering herstelt exact de oorspronkelijke volgorde!
- **Eigenschappen**: **$O(k \cdot n)$**, **Stabiel** *(vereist voor correctheid!)*, **NIET in-place**.

### 2. Bucket Sort ($O(n)$)
- Eén enkele pass van Radix Sort (**$O(n)$**). Goed voor *imperfect sorteren* (groeperen in emmers) of als *voorbereiding* voor Insertion Sort.

### 3. Counting Sort ($O(n + k)$)
- **💡 Intuïtie**: Alle sleutels zijn gehele getallen $\in [0 .. k-1]$ (`max-key = k`).
  1. **`fill-count-vector` ($O(n)$)**: Tel voor elke sleutel hoe vaak hij voorkomt in `count[key]`.
  2. **`sum-vector` ($O(k)$)**: Maak cumulatieve sommen: `count[i] += count[i-1]`. Nu zegt `count[x]` op welke eindpositie het laatste element met sleutel `x` hoort!
  3. **`spread-out-again` ($O(n)$)**: Loop van **rechts naar links** (`size - 1` naar `0`) door `in`, haal `idx = count[key] - 1`, schrijf naar `out[idx]`, en verlaag `count[key]` met 1. *(Van rechts naar links lopen maakt Counting Sort **stabiel**!)*.
- **Eigenschappen**: **$O(n + k)$**, **Stabiel**, **NIET in-place** (`count` van grootte $k$ + `out` van grootte $n$).

---

# Hoofdstuk 6: Bomen

## 6.1 Structuur & Representaties van Bomen

### Terminologie & het `binary-tree` ADT
- Een boom is een hiërarchie van knopen (**nodes**) met één **wortel (*root*)**, **kinderen**, **takken** (*branches*) en **bladeren** (*leaves*, zonder kinderen), **zonder lussen** (*cycles*). De lege boom (`null-tree`) is ook een boom.
- **Ariteit**: Aantal kinderen per knoop. Een **$k$-aire boom** heeft max $k$ kinderen per knoop. Hoogte van een volledige $k$-aire boom: **$h = \lfloor \log_k n \rfloor$**.
- **ADT `binary-tree`** ($k=2$, de "`cons`-cel" van bomen): `null-tree`, `new (any binary-tree binary-tree -> binary-tree)`, `null-tree?`, `left`, `left!`, `right`, `right!`, `value`, `value!`.
- **Expressieboom**: Bv. `(4 - 9) * (5 + 6)` heeft `*` als wortel, `-` en `+` als kinderen, en `4, 9, 5, 6` als bladeren. Een simpele recursieve procedure `eval` rekent dit moeiteloos uit.

### 4 Representaties
1. **Gelinkt Record** *(standaard)*: `(define-record-type tree (new v l r) tree? ...)`, `null-tree = '()`.
2. **Vectorieel**: Nummering $1, 2i, 2i+1$. Heeft als groot nadeel *"Mind the gaps!"*: ontbrekende knopen moet je opvullen met `'empty`-markeringen, plus vaste maximale capaciteit.
3. **Dubbelgelinkt**: Elke knoop bewaart ook een `parent`-pointer $\implies$ ouder vinden wordt $O(1)$ i.p.v. $O(n)$.
4. **Threaded Trees**: Gebruikt lege `'()` `right`-pointers van knopen om rechtstreeks naar de volgende knoop (bv. voor in-order traversal) te wijzen.

---

## 6.2 Doorlopen van Bomen (*Traversals*)

Voor bomen zijn er twee families van doorloop-algoritmen:
1. **Depth-First Traversal (DFS — diepte-eerst)**: daalt helemaal af naar de bladeren. Impliciet via recursie, of expliciet via een **`stack`**.
   - **Pre-order** (**Node** $\to$ Links $\to$ Rechts): levert bij een expressieboom de **prefix-notatie** (`* - 4 9 + 5 6`).
   - **In-order** (Links $\to$ **Node** $\to$ Rechts): levert de **infix-notatie** (`4 - 9 * 5 + 6`), en bij een **BST alle elementen in gesorteerde volgorde**!
   - **Post-order** (Links $\to$ Rechts $\to$ **Node**): levert de **postfix-notatie** (`4 9 - 5 6 + *`).
2. **Breadth-First Traversal (BFS — breedte-eerst)**: doorloopt de boom **laag per laag** van links naar rechts met een expliciete **`queue`**.

### 💻 Recursieve vs. Iteratieve Traversals
```scheme
;; Recursief (voorbeeld: in-order; pre/post zetten (proc (value current)) gewoon eerder/later!)
(define (in-order tree proc)
  (define (do-traverse current)
    (when (not (null-tree? current))
      (do-traverse (left current))
      (proc (value current))
      (do-traverse (right current))))
  (do-traverse tree))

;; Iteratieve Pre-order (met expliciete stack: push RIGHT eerst, zodat LEFT bovenaan ligt!)
(define (iterative-pre-order tree proc)
  (define stack (stack:new))
  (define (loop)
    (if (not (stack:empty? stack))
        (let ((node (stack:pop! stack)))
          (proc (value node))
          (if (not (null-tree? (right node))) (stack:push! stack (right node)))
          (if (not (null-tree? (left node)))  (stack:push! stack (left node)))
          (loop))))
  (stack:push! stack tree)
  (loop))

;; Iteratieve Breadth-First (met expliciete queue)
(define (breadth-first tree proc)
  (define q (queue:new))
  (define (loop)
    (let ((node (queue:serve! q)))
      (proc (value node))
      (if (not (null-tree? (left node)))  (queue:enqueue! q (left node)))
      (if (not (null-tree? (right node))) (queue:enqueue! q (right node)))
      (if (not (queue:empty? q)) (loop))))
  (queue:enqueue! q tree)
  (loop))
```
*(In `iterative-in-order` werken `loop-down` en `loop-up` samen met een stack; in `iterative-post-order` wisselen `loop-down`, `loop-up-left` en `loop-up-right` elkaar af — zie de Core Procedures sectie voor de volledige code en spoor).*

---

## 6.3 Binaire Zoekbomen (BST's)

### 💡 Intuïtie & de BST-voorwaarde
Als we een gesorteerde lijst in een gelinkte boom gieten, kunnen we **binair zoeken** én toch **flexibel zonder vaste grootte** invoegen en verwijderen!
> **De BST-voorwaarde**: Voor élke knoop $n$ geldt: alles in de linkerdeelboom van $n$ is kleiner (`<<?`) dan $n$, en alles in de rechterdeelboom van $n$ is groter (`<<?`) dan $n$.

### ADT & Core Operaties (`find`, `insert!`, `delete!`)
- **ADT `BST<V>`**: `new ((V V -> boolean) (V V -> boolean) -> BST<V>)` *(ontvangt `==?` en `<<?`)*, `tree?`, `insert!`, `delete!`, `find`.
- **`find`**: Daal van wortel af (kleiner $\to$ links, groter $\to$ rechts, gelijk $\to$ gevonden, `null-tree?` $\to$ `#f`).
- **`insert!`**: Daal af net als `find` en houd steeds `parent` + mutator-procedure **`child!`** (`root!`, `tree:left!`, `tree:right!`) bij. Op het lege blad aangekomen: `(child! parent (tree:new val tree:null-tree tree:null-tree))`. Bestaat hij al: update de waarde.
- **`delete!`**: Zoek de knoop en behandel **3 gevallen** in `delete-node`:
  1. **Geen linkerkind** (dus blad of enkel rechterkind): koppel de rechterdeelboom rechtstreeks aan `parent` via `child!`.
  2. **Geen rechterkind** (enkel linkerkind): koppel de linkerdeelboom aan `parent`.
  3. **Twee kinderen `{L, R}`**: Je kunt niet twee kinderen tegelijk aan één ouder-tak plakken! **Oplossing**: zoek met **`find-leftmost`** de **kleinste opvolger in de rechterdeelboom** (ga naar rechts en blijf dan uiterst links gaan tot `(null-tree? (left child))`). Die knoop is net iets groter dan `deleted`, dus past perfect op diens plek, én heeft **gegarandeerd géén linkerkind**! Kopieer zijn waarde naar `deleted` en koppel zijn eventuele rechterdeelboom aan zijn ouder.

### Performantie & Degeneratie
- Best-case: $\Omega(\log n)$ | Average-case: $\approx 1.39 \log_2 n$.
- **Worst-case: $O(n)$!** Als je sleutels in oplopende volgorde (`1, 2, 3, 4, 5, 6`) invoegt, groeien alle knopen rechts naar beneden en krijg je in feite een trage gelinkte lijst (**gedegenereerde boom**)! Er bestaan $\frac{1}{n+1}\binom{2n}{n}$ (Catalan) zoekbomen, waarvan $2^{n-1}$ totaal gedegenereerd zijn.

---

## 6.4 AVL-Bomen (Zelfbalancerende Zoekbomen)

### 💡 Intuïtie (Adelson-Velskii & Landis, 1962)
Een boom *na elke insert* helemaal perfect opnieuw opbouwen is te duur. Een **AVL-boom** gebruikt een slimme middenweg:
> **AVL-voorwaarde**: Voor élke knoop mag het hoogteverschil tussen zijn linker- en rechterdeelboom **maximaal 1** bedragen.
> Hierdoor geldt altijd: **$\lfloor \log_2 n \rfloor \le h \le 1.44 \log_2 n$**, en worden `insert!`, `delete!` én `find` **gegarandeerd $O(\log n)$ in het slechtste geval**!

### Representatie & De 4 Rotaties ($O(1)$)
Elke `AVL-node` bewaart naast `(v, l, r)` een balansveld `b`: **`'balanced`**, **`'Lhigh`** (links 1 hoger) of **`'Rhigh`** (rechts 1 hoger).
Wordt het verschil ergens 2, dan herstellen we de balans met **$O(1)$ pointer-rotaties** die de **BST-voorwaarde** volledig intact laten:
```scheme
(define (single-rotate-left! black)
  (define white (right black))
  (define tree (left white))
  (right! black tree)
  (left! white black)
  white)

(define (single-rotate-right! black)
  (define white (left black))
  (define tree (right white))
  (left! black tree)
  (right! white black)
  white)

(define (double-rotate-left-then-right! black)
  (define white (left black))
  (left! black (single-rotate-left! white))
  (single-rotate-right! black))

(define (double-rotate-right-then-left! black)
  (define white (right black))
  (right! black (single-rotate-right! white))
  (single-rotate-left! black))
```

---

### 🔍 Hoe kies je de juiste rotatie & update? (Het Volledige Overzicht!)

Stel we hebben een schending bij knoop `black` (`child`) omdat de **rechterkant** 2 niveaus hoger is dan links (bij de linkerkant is alles spiegelbeeld!). We kijken naar zijn rechterkind **`white`** (en eventueel diens linkerkind **`grey`**):

#### A. Na `insert!` (Hoogstens ÉÉN rotatie!)
`insert-rec` geeft **`#t`** terug als de deelboom **gegroeid** is, **`#f`** als hij even hoog bleef (dan mogen alle ouders erboven meteen stoppen!).
In `check-after-insert-right` (we voegden rechts toe en die groeide):
- Was `black` `'Lhigh` $\to$ wordt **`'balanced`**, return **`#f`**.
- Was `black` `'balanced` $\to$ wordt **`'Rhigh`**, return **`#t`** (gegroeid!).
- Was `black` `'Rhigh` $\to$ **schending (hoogteverschil = 2)!** Kijk naar `white = (right black)`:
  1. **Geval I1 (`white` is `'Rhigh`)** — buitenste deelboom groeide:
     - Doe **`single-rotate-left!`** op `black`.
     - Update: zowel `black` als `white` worden **`'balanced`**.
     - De boom keert terug naar zijn **oude hoogte** $\implies$ return **`#f`** (STOPPEN!).
  2. **Geval I2 (`white` is `'Lhigh`)** — binnenste deelboom (`grey = left of white`) groeide:
     - Doe **`double-rotate-right-then-left!`** op `black`.
     - Update (`double-rotate-right-then-left-update!`): `grey` wordt de nieuwe wortel en altijd **`'balanced`**; afhankelijk van de oude balans van `grey`:
       - Was `grey` `'Lhigh` $\to$ `white='Rhigh`, `black='balanced`.
       - Was `grey` `'balanced` $\to$ `white='balanced`, `black='balanced`.
       - Was `grey` `'Rhigh` $\to$ `white='balanced`, `black='Lhigh`.
     - De boom keert terug naar zijn **oude hoogte** $\implies$ return **`#f`** (STOPPEN!).
  3. **Geval I3 (`white` is `'balanced`)**: **ONMOGELIJK** bij `insert!` (want dan had `white` al voor de insert een subboom van hoogte $h+1$ gehad!).

#### B. Na `delete!` (Mogelijk tot **$O(\log n)$** rotaties!)
`delete!` geeft **`#t`** terug als de deelboom **gekrompen** is, **`#f`** als hij even hoog bleef.
In `check-after-delete-left` (we verwijderden links, waardoor links 1 niveau kromp):
- Was `black` `'Lhigh` $\to$ wordt **`'balanced`**, return **`#t`** (gekrompen!).
- Was `black` `'balanced` $\to$ wordt **`'Rhigh`**, return **`#f`** (hoogte ongewijzigd, stop!).
- Was `black` `'Rhigh` $\to$ **schending!** Kijk naar `white = (right black)`:
  1. **Geval D1 (`white` is `'Rhigh`)**: `single-rotate-left!` + `black='balanced`, `white='balanced`. De boom **krimpt** met 1 $\implies$ return **`#t`** (stijg verder omhoog!).
  2. **Geval D2 (`white` is `'Lhigh`)**: `double-rotate-right-then-left!` + zelfde tabel-update als I2. De boom **krimpt** met 1 $\implies$ return **`#t`** (stijg verder omhoog!).
  3. **Geval D3 (`white` is `'balanced` — *enkel bij delete!*)**: `single-rotate-left!` + update: **`black='Rhigh`, `white='Lhigh`**. De boom **krimpt NIET** $\implies$ return **`#f`** (stoppen!).

```scheme
(define (single-rotate-left-update! black white)
  (cond ((eq? (balance white) Rhigh)    ; Gevallen I1 en D1
         (balance! black balanced)
         (balance! white balanced))
        (else                            ; Geval D3 (white was balanced!)
         (balance! black Rhigh)
         (balance! white Lhigh))))
```

### Vergelijking van Dictionary Implementaties (t/m Hoofdstuk 6)
| Implementatie | `insert!` (worst/avg) | `delete!` (worst/avg) | `find` (worst/avg) |
| :--- | :---: | :---: | :---: |
| **Gewone Lijst** | $O(1)$ / $O(1)$ | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ |
| **Sorted List (gelinkt)** | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ |
| **Sorted List (vector)** | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ | $O(\log n)$ / $O(\log n)$ |
| **BST** | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ |
| **AVL-boom** | **$O(\log n)$ / $O(\log n)$** | **$O(\log n)$ / $O(\log n)$** | **$O(\log n)$ / $O(\log n)$** |

---

# Hoofdstuk 7: Hashing

## 7.1 Basisidee, Load Factor & Funneling

### 💡 Intuïtie: Sneller dan $O(\log n)$!
Zelfs met de beste AVL-boom kost elke `find`, `insert!` of `delete!` altijd $O(\log n)$ tijd (omdat een boom op vergelijkingen `<<?` steunt). Toch ken je al een datastructuur waar lezen en schrijven **$O(1)$** kosten: een gewone **vector**! Een vector is eigenlijk een dictionary waarbij de sleutels gehele getallen `0, 1, 2, ...` zijn.

**Het Hashing-idee**: Gebruik een wiskundige **hashfunctie** $h$ die in **$O(1)$** een willekeurige sleutel $k$ (bv. een string `"banaan"`) omzet in een vector-index binnen tabelgrootte $M$:
$$\text{home address} = h(k) \bmod M$$
- **Collision (Botsing)**: Omdat er veel meer mogelijke sleutels zijn dan vakjes in onze tabel ($M$), kunnen twee verschillende sleutels $k_1 \neq k_2$ hetzelfde home address krijgen: $h(k_1) \bmod M = h(k_2) \bmod M$.
- **Load factor ($\alpha$)**: De bezettingsgraad van een hashtabel van grootte $M$ met $n$ opgeslagen elementen:
  $$\alpha = \frac{n}{M} \quad (\text{de tabel is } 100\alpha\% \text{ vol})$$
  *Vuistregel*: Hou **$\alpha < 0.75$** voor open addressing. Als $\alpha$ te groot wordt, moet je een grotere tabel maken en **alle sleutels opnieuw hashen**, want de adressen hangen af van $M$!

---

### Het Funneling Fenomeen (En het Wiskundige Bewijs!)
> **Definitie (Funneling):** Het fenomeen waarbij een deel van de sleutels altijd in een beperkte deelverzameling van de tabelvakjes terechtkomt, waardoor de rest van de tabel leeg en ongebruikt blijft.

**Voorbeeld**: Neem $h(k) = k$, $M = 25$, en voeg sleutels $0, 5, 10, 15, 20, 25, 30, \dots$ in. Allemaal komen ze terecht op indices `0, 5, 10, 15, 20` — de andere 20 vakjes worden nooit bezocht!

**Wiskundig bewijs van de oorzaak**:
Stel dat $h(k)$ en $M$ een gemeenschappelijke factor $\gamma > 1$ delen ($\exists r_h, r_M : h(k) = \gamma r_h$ en $M = \gamma r_M$). Omdat $a \bmod M = a + \beta M$ voor een zeker geheel getal $\beta$, geldt:
$$h(k) \bmod M = h(k) + \beta M = \gamma r_h + \beta \gamma r_M = \gamma(r_h + \beta r_M)$$
Elke uitkomst is dus een **$\gamma$-voud**!

**Hoe vermijd je funneling?**
1. Kies $M$ als een **priemgetal** (heeft geen niet-triviale delers met $h(k)$ gemeen).
2. Of kies $M = 2^m$ (enige priemfactor is $2$) en zorg dat $h(k)$ (of de stapgrootte) **oneven** is.

---

## 7.2 Collision Resolution Strategieën

Aangezien perfecte hashfuncties zelden bestaan, moeten we botsingen netjes oplossen. Er zijn twee grote families:

### Strategie 1: External Chaining
**Idee**: Elk vakje in de tabelvector bevat een **gelinkte lijst** (*bucket*) van `(key . val)`-paren die op datzelfde home address landen.

```scheme
(define-record-type external-chaining
  (make s h e)
  dictionary?
  (s storage) (h hash-function) (e equality))

(define (new ==? M h)
  (make (make-vector M '()) (lambda (k) (modulo (h k) M)) ==?))

(define (find table key)
  (define vector (storage table))
  (define h (hash-function table))
  (define ==? (equality table))
  (let find-in-bucket ((next (vector-ref vector (h key))))
    (cond ((null? next) #f)
          ((==? (assoc-key (car next)) key) (assoc-value (car next)))
          (else (find-in-bucket (cdr next))))))

(define (insert! table key val)
  (define vector (storage table))
  (define h (hash-function table))
  (define ==? (equality table))
  (define home-address (h key))
  (define assoc (make-assoc key val))
  (let insert-in-bucket
      ((prev '())
       (next! (lambda (ignore next) (vector-set! vector home-address next)))
       (next (vector-ref vector home-address)))
    (cond ((null? next) (next! prev (cons assoc '())))
          ((==? (assoc-key (car next)) key) (set-car! next assoc))
          (else (insert-in-bucket next set-cdr! (cdr next)))))
  table)
```
*(Ook `delete!` gebruikt dit `next!`-patroon en plakt `(next! prev (cdr next))` om de gevonden knoop weg te knippen).*

- **Eigenschappen**:
  - **$\alpha > 1$ is perfect mogelijk** (want buckets kunnen groeien); tabel vergroten is strikt genomen niet verplicht.
  - **Average-case** (bij uniforme spreiding): elke bucket heeft gemiddeld $\alpha = n/M$ elementen $\implies \mathbf{O(1 + \alpha)}$.
  - **Worst-case**: alle $n$ sleutels botsen op dezelfde bucket $\implies \mathbf{O(n)}$.
  - *Nota*: Het loont niet om de korte lijsten in buckets te vervangen door AVL-bomen; bij te lange lijsten is gewoon $M$ vergroten en herhashen veel efficiënter.

---

### Strategie 2: Open Addressing (OA)
**Idee**: Geen gelinkte lijsten! Alle sleutels worden rechtstreeks in de tabelvector opgeslagen ($\implies \mathbf{\alpha \le 1}$!). Bij een botsing rekenen we achtereenvolgens nieuwe adressen uit (**probes** in een **probe sequence**) totdat een vrij vakje gevonden wordt.

#### ⚠️ Het Verwijderprobleem en Tombstones (`'deleted`)
Stel $k_0, k_1, k_2$ botsen alle drie en komen respectievelijk op plaatsen `3`, `4` en `5` terecht. Als je nu $k_0$ op index `3` verwijdert en dat vakje weer op **`'empty`** zet, dan stopt `(find table k2)` meteen op index `3` als het `'empty` ziet — en vind je $k_2$ op index `5` **nooit meer terug**!

**Oplossing — De Tombstone (`'deleted`)**:
- **`delete!`**: Zet bij verwijdering geen `'empty`, maar het speciale label **`'deleted`** (een *grafsteen*).
- **`find`**: Als het `'deleted` tegenkomt, **stopt het niet** maar herhasht het verder in de probe sequence! Enkel `'empty` betekent "sleutel zit er niet in".
- **`insert!`**: Beschouwt zowel `'empty` als `'deleted` als een vrij vakje waar een nieuwe associatie geschreven mag worden.
- *Nadeel van Tombstones*: Veel `delete!`s vervuilen de tabel met grafstenen. De probe sequences worden langer en hangen niet meer enkel af van $\alpha$, dus moet je de tabel af en toe ($O(n)$) opkuisen.

*(Alternatief enkel bij Linear Probing met stap $c=1$: **`storage-move` ("proper deletion")** schuift volgende elementen uit een probe sequence naar links op als hun eigen `home` circulair *buiten* het interval `(prev, next]` ligt!)*

---

#### Clustering: Primary vs. Secondary
> - **Secondary Clustering**: Als twee verschillende sleutels op *hetzelfde* home address starten ($h'(k_1, 0) = h'(k_2, 0)$), doorlopen ze exact dezelfde probe sequence ($\forall p > 0 : h'(k_1, p) = h'(k_2, p)$).
> - **Primary Clustering**: Zodra twee sleutels elkaar *onderweg* ergens op eenzelfde vakje tegenkomen ($h'(k_1, i) = h'(k_2, j)$), vallen hun verdere paden volledig samen ($\forall p > 0 : h'(k_1, i+p) = h'(k_2, j+p)$).
> - **Primary clustering impliceert altijd secondary clustering** (als $i=j=0$ het al samenvalt, geldt het zeker), maar niet omgekeerd!

---

#### De 3 Open Addressing Methoden

1. **Lineaire Probing**:
   $$h'(k, i) = (h(k) + i \cdot c) \bmod M \qquad (i = 1, 2, 3, \dots)$$
   - Eis: **$\gcd(c, M) = 1$** ($c$ en $M$ relatief priem, meestal $c = 1$), anders krijg je funneling!
   - *Clustering*: Lijdt aan **zowel primary als secondary clustering** (sleutels klonteren samen in lange aaneengesloten blokken).

2. **Kwadratische Probing**:
   $$h'(k, i) = (h(k) + c_1 i + c_2 i^2) \bmod M \qquad (i = 1, 2, 3, \dots)$$
   - Met $c_1 = 0, c_2 = 1$ en $M$ een priemgetal van de vorm $4k + 3$: kijk je steeds op afstand $+1, +4, +9, +16, \dots$ van $h(k)$.
   - **Scheme-truc zonder kwadrateren**: omdat het verschil tussen opeenvolgende kwadraten steeds het volgende oneven getal is ($0 \xrightarrow{+1} 1 \xrightarrow{+3} 4 \xrightarrow{+5} 9 \xrightarrow{+7} 16 \dots$), houdt `rehash-iter` gewoon een teller `odd` bij die elke stap met `2` verhoogt!
   - *Clustering*: Vermijdt **primary clustering** (wie op een ander startadres begon, heeft nu een andere stapgrootte!), maar lijdt nog wel aan **secondary clustering**.

3. **Dubbel Herhashen (*Double Rehashing*)**:
   $$h'(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod M \qquad (i = 1, 2, 3, \dots)$$
   - Gebruikt een **tweede hashfunctie $h_2(k)$** die voor elke sleutel een *eigen* stapgrootte berekent!
   - Eis om de hele tabel te kunnen bezoeken: **$\gcd(h_2(k), M) = 1$** (bv. $M$ priem en $h_2(k) = 1 + (k \bmod (M-1))$, of $M = 2^m$ en $h_2(k)$ altijd oneven).
   - *Clustering*: Vermijdt **zowel primary als secondary clustering**! (Genereert $\Theta(M^2)$ verschillende probe sequences i.p.v. $\Theta(M)$).

---

### 🔍 Uitgewerkt Voorbeeld op Papier (Hashing met $M=10$, $h(k) = k \bmod 10$)
Voeg achtereenvolgens in: **`4371, 1323, 6173, 4199, 4344, 9679, 1989`**.
- **Home addresses**: `4371`$\to 1$, `1323`$\to 3$, `6173`$\to 3$ *(botsing!)*, `4199`$\to 9$, `4344`$\to 4$, `9679`$\to 9$ *(botsing!)*, `1989`$\to 9$ *(botsing!)*.
- **External Chaining**:
  - `1`: `(4371)` | `3`: `(1323 -> 6173)` | `4`: `(4344)` | `9`: `(4199 -> 9679 -> 1989)`.
- **Linear Probing ($c=1$)**:
  - `4371` op `1`; `1323` op `3`; `6173` botst op `3` $\to$ naar `4`; `4199` op `9`; `4344` botst op `4` $\to$ naar `5`; `9679` botst op `9` $\to (9+1)\bmod 10 = 0$; `1989` botst op `9, 0, 1` $\to$ naar `2`!
  - Als we nu `6173` (op `4`) verwijderen, wordt vak `4` **`'deleted`** zodat `(find tbl 4344)` vanaf `4` doorzoekt en `4344` op `5` nog terugvindt!

### ⏱️ Performantieformules (Verwacht Aantal Probes)
*(Opmerking: `delete!` is een succesvolle opzoeking; `insert!` is een onsuccesvolle opzoeking).*

| Strategie | Succesvolle opzoeking | Onsuccesvolle opzoeking (`insert!`) |
| :--- | :---: | :---: |
| **Linear Probing** | $\frac{1}{2}\left(1 + \frac{1}{1-\alpha}\right)$ | $\frac{1}{2}\left(1 + \frac{1}{(1-\alpha)^2}\right)$ |
| **Double / Quadratic Rehashing** | $-\frac{1}{\alpha} \ln(1 - \alpha)$ | $\frac{1}{1 - \alpha}$ |
| **External Chaining** | $1 + \frac{1}{2}\alpha$ | $1 + \alpha$ |

---

## 7.3 Hashfuncties

- **Perfecte hashfuncties** ($h(k) = h(k') \implies k = k'$, nul botsingen): door de **verjaardagsparadox** (bij 23 mensen al 50% kans op dezelfde verjaardag, bij 60 mensen 99%) nagenoeg onmogelijk te vinden voor algemene data. Enkel zinvol als alle mogelijke sleutels vooraf vastliggen (bv. gereserveerde keywords `'define`, `'lambda`, `'if`, ... in een Scheme-vertaler).
- **De 3 eigenschappen van een goede hashfunctie**:
  1. **Snel** (anders verlies je je $O(1)$-voordeel).
  2. **Sterk** (elke tabelpositie maakt evenveel kans $1/M$).
  3. **Simpel** (zodat je funneling en clustering kunt analyseren).
- **Strings omzetten naar getallen**: `to-number` (bv. `"bar"` $\to 256^2 \cdot 98 + 256^1 \cdot 97 + 256^0 \cdot 114$), zodat we verder altijd met gehele getallen werken.
- **4 Methodes**:
  1. **Folding**: Tel cijfers op ($d_1 + d_2 + \dots$). *Slecht*: `12345`, `32451`, `54321` botsen allemaal!
  2. **Digit Selection**: Selecteer specifieke cijfers met weinig correlatie om **avalanche** te bereiken (1 bit verschil in input verandert $\sim 50\%$ van de output-bits). *Pas op voor voorvoegsels zoals netnummers of studentencodes!*
  3. **Division**: $h(k) = k \bmod M$. Kies $M$ **priem** (tabel hersizen vereist priemlijst) of $M = 2^a$ *(gevaarlijk: kijkt enkel naar laatste $a$ bits!)*.
  4. **Multiplication**: $h(k) = \lfloor M \cdot (kC \bmod 1) \rfloor$ met $0 < C < 1$ (klassiek $C = \frac{\sqrt{5}-1}{2} \approx 0.618034$). Hier verzorgt $C$ de spreiding, dus $M = 2^a$ werkt nu wél uitstekend en snel!

---

## 7.4 Geordende vs. Ongeordende Dictionaries

- **Bomen & Gesorteerde Lijsten (H3, H6)** = **Geordende dictionaries**: `new` heeft naast `==?` altijd een extra totale orde **`<<?`** nodig. Dat kost $O(\log n)$, maar laat je ook navigeren in volgorde (`first`, `next`).
- **Hashing (H7)** = **Ongeordende dictionaries**: heeft **géén `<<?`** nodig (alleen `==?` en hashfuncties), haalt gemiddeld **$O(1)$**, maar kent geen begrip van "volgend element in volgorde".

---

# ⚙️ Aparte Sectie: De Core Procedures & Scheme-Idiomen Begrijpen

Als je de R7RS Scheme-code in deze cursus voor het eerst leest, zie je vaak patronen terugkeren. Dit zijn de **7 bouwstenen** die je door heel Hoofdstuk 1 t/m 7 ziet:

## De 7 Scheme-Idiomen
1. **R7RS Libraries & Records**: `(define-library (...) (export ...) (import ...) (begin (define-record-type ...)))` schermt de interne data volledig af (enforced encapsulation).
2. **Hogere-orde Constructoren**: Constructoren zoals `(new ==? <<?)` slaan vergelijkings- of hashfuncties op in het header-record, zodat dezelfde code voor getallen, strings én eigen records werkt.
3. **De `lift`-truc**: Als je `(key . value)`-paren of `(value . priority)`-items opslaat in een generieke structuur (zoals een `heap` of `bst`), tilt `lift` de comparator op:
   ```scheme
   (define (lift func)
     (lambda (item1 item2) (func (get-key item1) (get-key item2))))
   ```
4. **Pointer Chasing (`iter-from-head-until`)**: Gebruikt `prev` en `next` die één stap achter elkaar lopen in enkelgelinkte lijsten om de voorganger of het einde te vinden.
5. **Hogere-orde Mutator-doorgave (`child!` / `next!`)**: Dit zie je in BST's, AVL-bomen én External Chaining! In plaats van aparte `if`-code voor het eerste element (in de header `root!` / `vector-set!`) versus latere elementen (`tree:left!` / `tree:right!` / `set-cdr!`), geef je gewoon **de mutator mee als parameter**:
   - Bij de start: `(child! (lambda (ignore child) (root! bst child)))`
   - Bij het afdalen: `(insert-iter child tree:right! (tree:right child))`
   - Bij de aanpassing: `(child! parent nieuwe-knoop)` werkt nu voor *alle* gevallen tegelijk!
6. **1-gebaseerde Index-Shadowing**: In Heaps (`sift-up` / `sift-down`) herschrijft een `let` lokaal `vector-ref` en `vector-set!` naar `(- i 1)`, zodat alle boomwiskunde netjes 1-gebaseerd blijft (`2i`, `2i+1`, `quotient i 2`).
7. **Expliciete `stack` / `queue` voor Iteratie**: Vervangt impliciete recursie (call-stack) door expliciete datastructuren, zoals bij `iterative-pre-order`, `iterative-in-order`, `iterative-post-order` en `breadth-first`.

---

## Core Procedures Uitgelicht (Wat vaak lastig lijkt)

### 1. Iteratieve Post-order Traversal (`loop-down`, `loop-up-left`, `loop-up-right`)
In post-order (**Links $\to$ Rechts $\to$ Node**) kom je elke knoop potentieel **3 keer** tegen:
1. **`loop-down`**: 1e bezoek (via ouder): duw alle linkerkinderen op de stack tot je geen linkerkind meer hebt; schakel dan naar `loop-up-left`.
2. **`loop-up-left`**: 2e bezoek (terug uit links): pop `node`. Heeft hij een **rechterkind**? Duw `node` *terug* op de stack, duw `(right node)` erbovenop en duik weer via `loop-down` die rechterdeelboom in! Zo niet, pas `proc` nu toe en check of `node` een rechterkind is van de nieuwe stack-top (`loop-up-right`) of linkerkind (`loop-up-left`).
3. **`loop-up-right`**: 3e bezoek (terug uit rechts): pop `node`, pas `proc` toe, en blijf in `loop-up-right` zolang je uit een rechterkind klimt (anders `loop-up-left`).

### 2. BST `delete!` & `find-leftmost`
```scheme
(define (find-leftmost deleted parent child! child)
  (if (tree:null-tree? (tree:left child))
      (begin
        (tree:value! deleted (tree:value child))
        (child! parent (tree:right child)))
      (find-leftmost deleted child tree:left! (tree:left child))))

(define (delete-node parent child! child)
  (cond ((tree:null-tree? (tree:left child))  (child! parent (tree:right child)))
        ((tree:null-tree? (tree:right child)) (child! parent (tree:left child)))
        (else (find-leftmost child child tree:right! (tree:right child)))))
```
*Waarom werkt dit foutloos?* Omdat `find-leftmost` pas stopt als `child` geen linkerkind meer heeft. Hij kopieert de waarde naar `deleted` en hangt een eventueel rechterkind van die vervanger vast via `child!`: als de vervanger meteen rechts naast `deleted` zat, gebruikt `child!` de `tree:right!` uit de `else`-tak; zat hij dieper, dan gebruikt `child!` `tree:left!` op diens ouder!

### 3. AVL `insert!` vs. `delete!` Return-booleans
- Bij **`insert!`**: `insert-rec` retourneert `#t` als de deelboom **gegroeid** is. Zodra een knoop naar `'balanced` springt óf één keer roteert (**I1** of **I2**), keert de hoogte terug naar vroeger $\implies$ retourneert **`#f`**, waardoor hogerop niets meer hoeft te gebeuren!
- Bij **`delete!`**: `find-node` retourneert `#t` als de deelboom **gekrompen** is.
  - Was de knoop eerst `'balanced` en wordt hij `'Rhigh`, dan bleef de totale hoogte hetzelfde $\implies$ **`#f`** (stop!).
  - Bij **D1** (`right` was `'Rhigh`) en **D2** (`right` was `'Lhigh`) wordt de deelboom na rotatie 1 niveau **korter** $\implies$ **`#t`** (waardoor een voorouder mogelijk opnieuw moet roteren, max $O(\log n)$ keer!).
  - Enkel bij **D3** (`right` was `'balanced`) behoudt de geroteerde deelboom dezelfde hoogte $\implies$ **`#f`** (`(not (eq? right-bal balanced))`).

### 4. Linear Probing Proper Deletion (`storage-move` bij $c=1$)
```scheme
(define (storage-move prev next)
  (if (eq? (vector-ref vector next) 'empty)
      prev
      (let ((home (h (assoc-key (vector-ref vector next)))))
        (if (or (between prev < home <= next)
                (between home <= next < prev)
                (between next < prev < home))
            (storage-move prev (rehash next M))
            (begin (vector-set! vector prev (vector-ref vector next))
                   (storage-move next (rehash next M)))))))
```
*Waarom die 3 `between`-gevallen?* Omdat de tabel circulair is ($\bmod M$). De 3 condities testen samen exact of `home` circulair in het half-open interval `(prev, next]` ligt. Zo ja, dan is dat element nog nooit voorbij `prev` gerehasht en moet het blijven staan; zo nee, dan schuift het netjes naar het gat `prev`.

---

# 📖 Aparte Sectie: Volledige Woordenlijst (Glossary H1–H7)

### Hoofdstuk 1
- **Abstract Datatype (ADT)**: Naam voor een datatype + reeks proceduretypes voor constructoren, accessoren, mutatoren en operaties, onafhankelijk van representatie.
- **Abstractiebarrière**: Grens tussen gebruiker (die enkel ADT-operaties kent) en implementator (die interne representatie kiest).
- **Accessor (Getter)**: Procedure die gegevens uitleest uit een datastructuur (`car`, `vector-ref`).
- **Algemeenheid & Berekenbaarheid**: De twee eisen opdat een procedure een geldig *algoritme* is.
- **Algoritme**: Algemene, berekenbare procedure om een probleem op te lossen.
- **Algoritmische constructor**: Taalconstructie om algoritmen samen te stellen (`if`, `cond`, `lambda`, `let`, `let*`, `letrec`, `do`; niet `define`).
- **Amortised / Average / Best / Worst-case**: Vier analysetypes voor tijds- en ruimtecomplexiteit.
- **Dataconstructor**: Reserveert geheugen en initialiseert delen van een datastructuur (`cons`, `make-vector`).
- **Datatype**: Naam + verzameling toepasbare operaties (+ predicaat).
- **Dictionary (`dictionary<K V>`)**: Associatief geheugen voor `(key . value)`-koppels met `insert!`, `delete!` en `find`.
- **Dispatcher-functie**: Objectgebaseerde closure die boodschappen (messages) afhandelt.
- **Enforced encapsulation**: Afgedwongen inkapseling via R7RS `define-library` + `define-record-type`.
- **Genericiteit**: Onafhankelijkheid van het type `T` van opgeslagen elementen (via hogere-orde constructoren met `==?`/`<<?`).
- **Grote $\Theta, O, \Omega$**: Strakke grens ($\Theta$), asymptotische bovengrens ($O$) en ondergrens ($\Omega$).
- **Immutabel**: Zonder mutatoren (onveranderlijk).
- **In-place**: Verbruikt naast de invoer hoogstens $O(1)$ extra geheugen.
- **Iteratief vs. Recursief proces**: $\Theta(1)$ stackgeheugen (tail-recursief) vs. $\Theta(n)$ stackgeheugen (uitgestelde bewerkingen).
- **Mutator (Setter)**: Procedure die inhoud wijzigt (`set-car!`, `vector-set!`).
- **Named let**: Lokale lusvorm in Scheme (`(let loop ((x 0)) ...)`).
- **Opslagdatastructuur**: Datastructuur bedoeld om waarden op te slaan en terug op te vragen.
- **Performantiekarakteristiek** ($f_A(n)$): Functie van invoergrootte $n$ naar aantal stappen/cellen.
- **Primitieve vs. Samengestelde data/algoritme**: Niet-afbreekbaar vs. afbreekbaar in dezelfde programmeertaal.
- **Proceduretype**: Signatuur `(arg1 ... argn -> res)` (geen Scheme-code).
- **Separation of Concerns**: Principe om gebruiker en implementator strikt te scheiden (Dijkstra, 1974).

### Hoofdstuk 2
- **Alignment**: Uitlijning van patroon $p$ op offset $i_t$ in tekst $t$.
- **ASCII / Unicode**: Standaarden voor karaktercodering.
- **Brutekracht algoritme**: Probeert elke verschuiving $i_t$ per 1 plaats ($O(n_t \cdot n_p)$).
- **Echte prefix / suffix**: Prefix/suffix ongelijk aan `""` en ongelijk aan de hele string.
- **Failure function ($\sigma$)**: KMP-tabel met lengte van langste echte prefix van $p$ die suffix is van $p_{0 \to i_p-1}$ ($\sigma(0)=-1$).
- **Knuth-Morris-Pratt (KMP)**: Patroonherkenner in gegarandeerd $O(n_t + n_p)$ via $\sigma$.
- **Lexicografische orde**: Woordenboekvolgorde bij stringvergelijking (`string<?`).
- **Mismatch / Offset (Shift)**: Ongelijke karaktervergelijking resp. startindex $i_t$ in tekst $t$.
- **Overshooten**: Te ver opschuiven zodat een geldige oplossing wordt gemist.
- **Preprocessing**: Vooraf tabel berekenen uit $p$ (`shift-table` of $\sigma$-tabel).
- **QuickSearch**: Patroonherkenner (Sunday, 1990) die kijkt naar $t[i_t + n_p]$; in praktijk snelst en soms sublineair $O(N + \frac{n_t}{n_p+1})$.

### Hoofdstuk 3
- **Augmented Double Linked List**: Dubbelgelinkte lijst met `tail` en `size` in de header $\implies$ alles $O(1)$ behalve `find`.
- **Binair zoeken**: Zoeken in $O(\log_2 n)$ door telkens te halveren; vereist gesorteerde vector ($O(1)$ indexering).
- **Call-by-value probleem**: Waarom `set!` op een naakte parameter-lijst buiten de procedure geen effect heeft.
- **Chasing pointers**: `prev` en `next` achter elkaar aan door enkelgelinkte lijst laten lopen (`iter-from-head-until`).
- **Headed list / vector**: Header-record rondom een lijst/vector.
- **Lineaire datastructuur**: Elementen met unieke `next`/`previous` behalve `first` en `last`.
- **List-with-current / Ranked list**: Variaties op `positional-list` om het lekken van posities op te lossen.
- **Positionele lijst (`positional-list<V P>`)**: Lineaire lijst met abstract positietype `P`.
- **Ring (`ring`)**: Circulaire structuur met `current` zonder begin of einde.
- **Sentinel Search (Schildwacht)**: Zet `key` tijdelijk achteraan om de eindtest in de zoeklus te elimineren.
- **Sorted List**: Houdt waarden automatisch geordend volgens `<<?`.

### Hoofdstuk 4
- **Circulaire vector**: Queue-vector met `(modulo (+ idx 1) capacity)`; max `capacity - 1` items.
- **FIFO / LIFO / HPFO**: Queue (First-In First-Out) / Stack (Last-In First-Out) / Priority Queue (Highest-Priority First-Out).
- **Heap (`heap<V>`)**: Volledige binaire boom in 1-gebaseerde vector ($2i, 2i+1, \lfloor i/2 \rfloor$) die voldoet aan de heapvoorwaarde ($e_i < e_{2i}$ en $e_i < e_{2i+1}$).
- **Heapify (`from-scheme-vector`)**: Bouwt een heap in $O(n)$ door vanaf $\lfloor n/2 \rfloor$ naar $1$ `sift-down` te doen.
- **`lift`**: Tilt comparator op naar `(key . val)` of `(val . priority)`.
- **`sift-up` / `sift-down`**: Opwaarts / neerwaarts ziften ($O(\log n)$) om heapvoorwaarde te herstellen.
- **Volledige boom**: Geen gaten laag per laag van links naar rechts ($h = \lfloor \log_2 n \rfloor$).

### Hoofdstuk 5
- **Beslissingsboom**: Binaire boom van vergelijkingen ($n!$ bladeren $\implies \Omega(n \log n)$ ondergrens).
- **Bubble / Insertion / Selection Sort**: Simpele $O(n^2)$ sorteerders (Insertion: $C=M$; Selection: $n-1$ swaps maar niet stabiel).
- **Bucket / Radix / Counting Sort**: Niet-comparatieve lineaire sorteerders ($O(n)$, $O(k \cdot n)$, $O(n+k)$).
- **Comparatief vs. Niet-comparatief**: Sorteren via `<<?` vergelijkingen vs. ontleden/turven van sleutels.
- **HeapSort**: In-place $O(n \log n)$ via `heapify` (`>>?`) + $n \times$ `delete!`, niet stabiel.
- **Index-vector**: Alleen index-verwijzingen sorteren i.p.v. hele records kopiëren.
- **Mediaan-van-3 / Randomized QuickSort**: Verbeteringen tegen ontaarding ($O(n^2)$) bij QuickSort.
- **MergeSort**: Stabiel Verdeel-en-Heers algoritme in $\Theta(n \log n)$, niet in-place ($\Theta(n)$ buffer).
- **Pivot**: Spilelement bij QuickSort partitionering.
- **QuickSort**: Snel Verdeel-en-Heers algoritme (gemiddeld $O(n \log n)$, worst-case $O(n^2)$, niet stabiel).
- **Radix**: Grondtal (bv. 10) bij Radix Sort; start steeds bij minst significante digit (LSD).
- **Sleutelveld vs. Satellietveld**: Veld waarop gesorteerd wordt vs. overige meeverhuisde recordvelden.
- **Stabiliteit**: Behouden van oorspronkelijke volgorde bij gelijke sleutels.

### Hoofdstuk 6
- **Ariteit**: Aantal kinderen van een knoop ($k$-aire boom $\implies$ max $k$ kinderen).
- **AVL-boom**: Zelfbalancerende BST met hoogteverschil $\le 1$ per knoop ($\le 1.44 \log_2 n \implies$ alles $O(\log n)$).
- **Balansfactor**: `'balanced`, `'Lhigh` of `'Rhigh`.
- **Binaire Zoekboom (BST)**: Binaire boom waar links $< \text{knoop} < \text{rechts}$.
- **Breadth-First (BFS) / Depth-First (DFS)**: Laag-per-laag (Queue) vs. diepte-eerst (Stack: Pre/In/Post-order).
- **Degeneratie**: BST ontaardt in ketting ($O(n)$) bij gesorteerde invoer.
- **Enkel / Dubbel roteren**: $O(1)$ pointer-operaties (I1/I2 bij insert; D1/D2/D3 bij delete) die de BST-voorwaarde behouden.
- **Expressieboom**: Boom voor rekenexpressies (Pre=prefix, In=infix, Post=postfix).
- **`find-leftmost`**: Kleinste opvolger in rechterdeelboom voor BST/AVL `delete!` met 2 kinderen.
- **Threaded tree**: Gebruikt lege `right`-pointers voor snellere in-order navigatie.

### Hoofdstuk 7
- **Avalanche**: 1 bit wijziging in input $\implies \sim 50\%$ outputbits anders.
- **Bucket**: Gelinkte lijst op één index bij External Chaining.
- **Collision**: Twee ongelijke sleutels hashen naar hetzelfde home address.
- **Digit Selection / Division / Folding / Multiplication**: De 4 klassieke hashfuncties.
- **Double Rehashing**: $h'(k,i) = (h_1(k) + i \cdot h_2(k)) \bmod M$, vermijdt primary & secondary clustering.
- **External Chaining**: Botsingsresolutie met buckets ($\alpha > 1$ mogelijk).
- **Funneling**: Slechts klein deel van tabel benut door gemeenschappelijke deler $\gamma$ met $M$.
- **Geordende vs. Ongeordende Dictionary**: Met `<<?` (bomen) vs. zonder `<<?` (hashing).
- **Hashfunctie / Home address**: $h$ wijst in $O(1)$ basisindex $h(k) \bmod M$ toe (snel, sterk, simpel).
- **Linear / Quadratic Probing**: Stapgrootte $+c$ (primary + secondary clustering) vs. $+c_1 i + c_2 i^2$ (alleen secondary clustering).
- **Load factor ($\alpha = n/M$)**: Vulgraad van hashtabel (hou $\alpha < 0.75$ bij OA).
- **Open Addressing**: Botsingen oplossen binnen de tabelvector zelf ($\alpha \le 1$) via probe sequences.
- **Primary vs. Secondary Clustering**: Padversmelting vanaf elk gemeenschappelijk vakje vs. vanaf gelijk startadres.
- **Tombstone (`'deleted`)**: Grafsteenmarkering zodat `find` doorzoekt maar `insert!` mag overschrijven.
- **Verjaardagsparadox**: Kans op botsing bereikt al 50% bij 23 willekeurige sleutels op 365 plekken.

---

# ⚡ Aparte Sectie: Master Cheatsheet

## 1. Complexiteiten & Formules
- **Hiërarchie**: $1 < \log(n) < \sqrt{n} < n < n\log(n) < n^{k-1} < n^k < 2^n < n! < n^n$.
- **Rekenregels**: $O(t_1 + t_2) = O(\max(t_1, t_2))$ | $\Omega(t_1 + t_2) = \Omega(\min(t_1, t_2))$ | $O(\log_a n) = O(\log_b n)$ | $f \in \Theta(g) \iff f \in O(g) \land f \in \Omega(g)$.
- **Sommaties**: $\sum_{i=1}^n i = \frac{n(n+1)}{2} \in \Theta(n^2)$ | $\sum_{i=0}^{h-1} 2^i = 2^h - 1$ | $\sum_{h=0}^\infty \frac{h}{2^h} = 2$ | $\log_2(n!) \in \Omega(n \log n)$.

## 2. Patroonherkenning (H2)
| Algoritme | Preprocessing | Best-case | Worst-case | Shift |
| :--- | :---: | :---: | :---: | :--- |
| **Brutekracht** | — | $\Omega(n_t)$ | $O(n_t \cdot n_p)$ | $+1$, reset `i-p=0` |
| **QuickSearch** | $O(\max(\delta_p, n_p))$ | $O(N + \frac{n_t}{n_p+1})$ | $O(n_t \cdot n_p)$ | `shift(t[i_t + n_p])` (meest rechts, default $n_p+1$) |
| **KMP** | $O(n_p)$ | $\Omega(n_t + n_p)$ | **$O(n_t + n_p)$** | `i_t += i_p - σ(i_p)`, `i_p = max(0, σ(i_p))` ($\sigma(0)=-1$) |

## 3. Lineaire Structuren & ADT's (H3 & H4)
- **Positionele Lijsten**: Vectorieel (nav $O(1)$, mutaties $O(n)$, $\Theta(n)$) | Enkelgelinkt ($O(n)$ achteruit/einde, $\Theta(2n)$) | Dubbelgelinkt (`previous`/`delete!` $O(1)$, `length`/`last` $O(n)$, $\Theta(3n)$) | **Verbeterd Dubbelgelinkt** (**alles $O(1)$** behalve `find`, $\Theta(3n)$).
- **Stack (LIFO)** & **Queue (FIFO)**: Vectorieel & Gelinkt alles **$O(1)$**. Circulaire vector Queue: leeg `head=rear`, vol `(mod (+ rear 1) cap)=head`, max `cap - 1` items.
- **Heap (1-gebaseerd!)**: `insert!` (`sift-up`) $O(\log n)$, `delete!` (`sift-down`) $O(\log n)$, `peek` $O(1)$, `heapify` **$O(n)$**.
  - Hoogte $h = \lfloor \log_2 n \rfloor$ | Bladeren $\lceil n/2 \rceil$ | Max knopen op hoogte $h$: $\lceil \frac{n}{2^{h+1}} \rceil$.
- **Priority Queue (HPFO)**: Sorted List (`enqueue!` $O(n)$) vs. Positional List (`serve!` $O(n)$) vs. **Heap** (`enqueue!`/`serve!` **$O(\log n)$**, `peek` **$O(1)$**).

## 4. Sorteren (H5)
| Algoritme | Best | Avg | Worst | Stabiel? | In-place? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Bubble Sort** | $\Omega(n)$ | $O(n^2)$ | $O(n^2)$ | Ja (`<`) | Ja |
| **Insertion Sort** | $\Omega(n)$ | $O(n^2)$ | $O(n^2)$ | Ja (`<`) | Ja |
| **Selection Sort** | $\Theta(n^2)$ | $\Theta(n^2)$ | $\Theta(n^2)$ | **Nee** | Ja *(slechts $n-1$ swaps)* |
| **QuickSort** | $\Omega(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | **Nee** | **Nee** *(stack $\Omega(\log n)$–$O(n)$)* |
| **MergeSort** | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | Ja (`<=`) | **Nee** *($\Theta(n)$ buffer)* |
| **HeapSort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | **Nee** | Ja |
| **Radix Sort** | $O(k \cdot n)$ | $O(k \cdot n)$ | $O(k \cdot n)$ | Ja | **Nee** *(LSD-first!)* |
| **Bucket Sort** | $O(n)$ | $O(n)$ | $O(n)$ | Ja | **Nee** |
| **Counting Sort** | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | Ja | **Nee** *(spread r $\to$ l)* |

## 5. AVL-Rotaties & Dictionaries (H6 & H7)
**Bij schending rechts aan `black` (`black` was `'Rhigh`)**:
- **I1 (`insert!`, `white='Rhigh`)**: `single-rotate-left!` $\to$ `black='B`, `white='B` $\to$ **STOP (`#f`)**.
- **I2 (`insert!`, `white='Lhigh`)**: `double-rotate-right-then-left!` $\to$ `grey='B` (update `black`/`white` uit `grey`) $\to$ **STOP (`#f`)**.
- **I3 (`insert!`, `white='B`)**: *Onmogelijk!*
- **D1 (`delete!`, `white='Rhigh`)**: `single-rotate-left!` $\to$ `black='B`, `white='B` $\to$ **BLIJF KLIMMEN (`#t`)**.
- **D2 (`delete!`, `white='Lhigh`)**: `double-rotate-right-then-left!` $\to$ update uit `grey` $\to$ **BLIJF KLIMMEN (`#t`)**.
- **D3 (`delete!`, `white='B`)**: `single-rotate-left!` $\to$ `black='Rhigh`, `white='Lhigh` $\to$ **STOP (`#f`)**.

| Dictionary | `insert!` | `delete!` | `find` | Geordend (`<<?`)? |
| :--- | :---: | :---: | :---: | :---: |
| **Sorted List (vector)** | $O(n)$ | $O(n)$ | $O(\log n)$ | Ja |
| **BST (worst / avg)** | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | Ja |
| **AVL-boom** | **$O(\log n)$** | **$O(\log n)$** | **$O(\log n)$** | Ja |
| **Hashing (avg / worst)** | **$O(1)$** / $O(n)$ | **$O(1)$** / $O(n)$ | **$O(1)$** / $O(n)$ | **Nee** |

**Hashing Probes ($\alpha = n/M < 0.75$ voor OA; `'deleted` = doorgaan bij `find`/`delete!`, schrijven bij `insert!`)**:
- **External Chaining**: Succes $1 + \frac{1}{2}\alpha$ | Onsucces $1 + \alpha$ ($\alpha > 1$ ok).
- **Linear Probing** ($\gcd(c, M)=1$): Succes $\frac{1}{2}(1 + \frac{1}{1-\alpha})$ | Onsucces $\frac{1}{2}(1 + \frac{1}{(1-\alpha)^2})$ *(Primary + Secondary clustering)*.
- **Double / Quadratic** ($\gcd(h_2, M)=1$): Succes $-\frac{1}{\alpha}\ln(1-\alpha)$ | Onsucces $\frac{1}{1-\alpha}$ *(Quadratic: alleen Secondary; Double: geen clustering!)*.
