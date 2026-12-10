---
title: "Samenvatting Structuur van Computerprogramma's 1 — hoofdstukken 4–8"
tags:
  - programmeren
  - scheme
  - racket
  - samenvatting
---

## Overzicht

Deze hoofdstukken behandelen:

- recursieve en iteratieve procedures en processen;
- paren, lijsten en symbolische data;
- hogere-orde- en anonieme procedures;
- imperatief programmeren en mutatie;
- abstracte datatypes (ADTs), libraries en information hiding.

---

## H4 — Soorten procedures en processen

### Inductieve definities en recursieve procedures

Een inductieve definitie bestaat uit:

1. **Basisclausule**: het eenvoudigste geval.
2. **Inductieve clausule**: het probleem wordt herleid tot een kleiner probleem.

Voorbeeld: faculteit

```scheme
(define (fac n)
  (if (= n 0)
      1
      (* n (fac (- n 1)))))
```

Bij `(fac 5)` zijn er twee fasen:

- **Afdalen**: recursieve oproepen tot de stopconditie bereikt is.
- **Terugkeren/backtracken**: de uitgestelde bewerkingen worden uitgevoerd.

Een recursieve procedure heeft dus altijd een correcte **stopconditie** nodig. Zonder stopconditie ontstaat een oneindig proces of een stack overflow.

### Procedure versus proces

- Een **procedure** is de beschrijving van een berekening.
- Een **proces** is het verloop dat ontstaat wanneer de procedure geëvalueerd wordt.

Dezelfde procedure kan verschillende processen veroorzaken, afhankelijk van haar implementatie.

### Recursief proces

Een proces is recursief wanneer informatie moet worden bijgehouden tijdens het afdalen. De computer gebruikt hiervoor typisch de evaluatiestack.

```scheme
(define (fac-rec n)
  (if (= n 0)
      1
      (* n (fac-rec (- n 1)))))
```

Bij elke oproep wordt een nieuwe waarde van `n` onthouden. De vermenigvuldigingen gebeuren pas bij het terugkeren.

### Iteratief proces

Een iteratief proces wordt volledig beschreven door een beperkte toestand, bijvoorbeeld een teller en een accumulator. Er is geen groeiende stack nodig.

```scheme
(define (fac-iter n)
  (define (iter product counter)
    (if (> counter n)
        product
        (iter (* product counter)
              (+ counter 1))))
  (iter 1 1))
```

De recursieve oproep staat hier in **staartpositie**: er moet na de oproep niets meer gebeuren. Scheme kan zo'n oproep hergebruiken zonder extra stackruimte.

### Complexiteit en profiling

Bij het analyseren van een procedure zijn belangrijke vragen:

- Hoeveel stappen zijn nodig?
- Hoe groeit het geheugenverbruik?
- Groeit de uitvoeringstijd lineair, kwadratisch, exponentieel of logaritmisch?

Profiling meet de werkelijke uitvoeringstijd voor verschillende invoergroottes. Dit is nuttig om theoretische verwachtingen experimenteel te controleren.

### Boomrecursie

Bij boomrecursie ontstaan meerdere recursieve oproepen per stap. Het klassieke voorbeeld is de naïeve Fibonacci:

```scheme
(define (fib n)
  (if (< n 2)
      n
      (+ (fib (- n 1))
         (fib (- n 2)))))
```

Deze aanpak herberekent dezelfde waarden vaak en groeit exponentieel. Een iteratieve versie bewaart alleen de noodzakelijke toestand en is veel efficiënter.

### Logaritmische processen

Exponentiëren kan sneller dan stap voor stap:

```scheme
(define (fast-expt b n)
  (cond ((= n 0) 1)
        ((even? n)
         (square (fast-expt b (/ n 2))))
        (else
         (* b (fast-expt b (- n 1))))))
```

Door bij even exponenten de exponent te halveren, is de complexiteit ongeveer `O(log n)` in plaats van `O(n)`.

### `do`

`do` is een special form voor iteratie met:

- initialisaties;
- update-expressies;
- een stopconditie;
- een body.

```scheme
(do ((i 1 (+ i 1)))
    ((= i 4))
  (display i)
  (newline))
```

### Terminologie

- **Directe recursie**: een procedure roept zichzelf rechtstreeks op.
- **Indirecte/mutuele recursie**: procedures roepen elkaar wederzijds op.
- **Recursieve procedure**: de proceduredefinitie bevat een recursieve oproep.
- **Iteratieve procedure**: gebruikt bijvoorbeeld `do` om een iteratief proces te beschrijven.
- **Recursief proces**: groeit in geheugen door uitgestelde bewerkingen.
- **Iteratief proces**: gebruikt een vaste hoeveelheid toestand/geheugen.

---

## H5 — Lijsten en symbolische data

### Paren

Een paar wordt gemaakt met `cons` en uitgelezen met `car` en `cdr`:

```scheme
(define p (cons 1 2))
(car p) ; 1
(cdr p) ; 2
```

De fundamentele wetten zijn:

```scheme
(car (cons x y)) ; x
(cdr (cons x y)) ; y
```

Met geneste paren kunnen complexe datastructuren worden voorgesteld.

### De lege lijst en lijsten

De lege lijst is `'()` en wordt getest met `null?`.

```scheme
(define lst (cons 1 (cons 2 (cons 3 '()))))
(null? '()) ; #t
```

Een lijst is een keten van paren waarvan het laatste `cdr` `'()` is. De notatie `(1 2 3)` is dus een verkorte vorm voor geneste `cons`-oproepen.

Handige procedures:

- `pair?` — test of iets een paar is;
- `list?` — test of iets een correcte lijst is;
- `length` — bepaalt de lengte;
- `list-ref` — haalt een element op via een index;
- `append` — plakt lijsten aan elkaar;
- `reverse` — keert een lijst om.

### Geheugen en garbage collection

Paren die nergens meer aan vastzitten, kunnen door de **garbage collector** worden vrijgegeven. Een procedure die telkens nieuwe bereikbare paren maakt, kan het geheugen blijven vullen.

### Symbolen en geciteerde data

Symbolen zijn namen/data, geen variabelen die automatisch geëvalueerd worden:

```scheme
'appel
'(a b c)
```

Quote voorkomt evaluatie. Scheme-code zelf kan als lijst van symbolen worden voorgesteld; dit vormt de basis voor interpreters en symbolische verwerking.

### Gelijkheid

Belangrijke gelijkheidstesten:

- `eq?` — identiteit van objecten/symbolen;
- `eqv?` — gelijkheid met aandacht voor types;
- `equal?` — structurele gelijkheid van samengestelde data.

Gebruik de test die past bij de gewenste betekenis van “gelijk”.

### Associatielijsten

Een associatielijst is een lijst van sleutel-waardeparen:

```scheme
'((naam . "Ada")
  (taal . "Scheme"))
```

Ze zijn geschikt voor kleine tabellen en eenvoudige mappings. Zoeken gebeurt typisch met `assoc`.

### Toepassingen

- GPS-data modelleren als geneste lijsten en paren;
- coördinaten herschalen naar een canvas;
- een symbolische MiniLogo-evaluator bouwen;
- een programma voorstellen als een lijst instructies die sequentieel verwerkt wordt.

Een evaluator volgt meestal dit patroon:

1. lees de volgende instructie;
2. bepaal het type instructie;
3. verander de toestand;
4. ga verder tot de instructielijst leeg is.

---

## H6 — Hogere-orde procedures en lambda's

### Procedures als eersteklaswaarden

In Scheme zijn procedures **eersterangsburgers**. Ze kunnen:

- als argument worden doorgegeven;
- als resultaat worden teruggegeven;
- aan een naam worden gebonden;
- in datastructuren worden opgeslagen.

Een **hogere-orde procedure** neemt een procedure als argument of geeft een procedure terug.

### Abstraheren met `sum`

Verschillende somprocedures hebben dezelfde structuur. De verschillen kunnen parameters worden:

```scheme
(define (sum a b term next)
  (if (> a b)
      0
      (+ (term a)
         (sum (next a) b term next))))
```

Voorbeelden:

```scheme
(define (id x) x)
(define (square x) (* x x))
(define (plus-one x) (+ x 1))
(define (plus-two x) (+ x 2))

(sum 5 9 id plus-one)
(sum 5 9 square plus-one)
(sum 5 9 id plus-two)
```

Voordelen:

- minder duplicatie;
- eenvoudiger onderhoud;
- één plaats voor correcties;
- duidelijkere scheiding tussen structuur en variërend gedrag.

### Anonieme procedures

Met `lambda` maak je een procedure zonder een permanente naam:

```scheme
(lambda (x) (* x x))
```

Dit is nuttig wanneer een procedure slechts één keer gebruikt wordt of wanneer een kleine lokale berekening rechtstreeks als argument wordt meegegeven.

```scheme
(sum 1 10
     (lambda (x) (* x x))
     (lambda (x) (+ x 1)))
```

### Callbacks

Een callback is een procedure die door een andere procedure wordt aangeroepen op een geschikt moment. Dit wordt gebruikt bij bijvoorbeeld animaties, GUI-events en evaluatoren.

### `map` en `reduce`

- **`map`** past een procedure toe op elk element van een verzameling en maakt een nieuwe verzameling.
- **`reduce`/`fold`** combineert elementen tot één resultaat met een accumulator.

Samen vormen ze een belangrijk patroon voor dataverwerking en parallelle systemen.

---

## H7 — Imperatief programmeren

### Mutabele variabelen met `set!`

`set!` verandert een bestaande binding:

```scheme
(define x 10)
(set! x (+ x 20))
```

Belangrijke gevolgen:

- de volgorde van evaluatie wordt belangrijk;
- oude waarden kunnen verdwijnen;
- afhankelijke variabelen worden niet automatisch herberekend;
- programma's krijgen een veranderende toestand.

`set!` en andere muterende operaties eindigen vaak op `!`.

### `begin`

`begin` groepeert expressies die in volgorde worden uitgevoerd. De waarde is die van de laatste expressie:

```scheme
(begin
  (display "Hallo")
  (newline)
  42)
```

`begin` verschijnt vaak in de takken van `if`, `cond`, procedures en lussen. Sommige constructies hebben een impliciete `begin`, zoals `define`, `let`, `cond` en `do`.

### Functioneel versus imperatief

| Functioneel | Imperatief |
|---|---|
| berekent waarden via expressies | voert instructies uit |
| vermijdt meestal mutatie | gebruikt veranderende toestand |
| referentiële transparantie | volgorde en bijwerkingen zijn belangrijk |
| vaak recursieve stijl | vaak iteratieve stijl |

Beide paradigma's zijn Turing-equivalent, maar ze leiden tot andere ontwerpkeuzes.

### Call-by-value

Scheme gebruikt **call-by-value**: argumentexpressies worden eerst geëvalueerd en de resultaten worden als waarden doorgegeven. Een procedure kan daardoor niet rechtstreeks de binding van de oproeper vervangen.

### Headed lists

Een gewone lijst is niet geschikt voor veilige destructieve mutatie wanneer de lijststructuur gedeeld wordt. Een **headed list** gebruikt een extra header, zodat de eerste cel of het begin van de lijst gewijzigd kan worden zonder dezelfde problemen met gedeelde structuur.

### Vectoren

Een vector is een vaste, geïndexeerde verzameling:

```scheme
(define v (vector 10 20 30))
(vector-ref v 1) ; 20
(vector-set! v 1 99)
```

Vergelijking:

- lijst: toegang tot het `n`-de element is doorgaans `O(n)`;
- vector: toegang via index is doorgaans `O(1)`;
- lijst: flexibel en goed voor recursieve verwerking;
- vector: efficiënt voor random access en mutatie.

### Bitvectoren

Een getal kan worden voorgesteld als een vector van bits. Een byte bestaat uit 8 bits en kan waarden van 0 tot en met 255 voorstellen. Bitsgewijze operaties (`and`, `or`, `xor`, verschuivingen) worden onder andere gebruikt voor graphics, kleuren en sprites.

---

## H8 — Abstracte Data Types (ADTs)

### R7RS-libraries

Een R7RS-programma bestaat uit libraries en top-level definities. Een library bevat:

- een naam;
- een `export`-clausule;
- imports;
- definities.

```scheme
(define-library (wiskunde)
  (export square)
  (import (scheme base))
  (begin
    (define (square x) (* x x))))
```

Een importer ziet alleen de geëxporteerde namen. Dit beperkt naamvervuiling en ondersteunt information hiding.

### Naamconflicten oplossen

Bij imports kunnen dezelfde namen botsen. R7RS voorziet onder andere:

- `only` — importeer alleen geselecteerde namen;
- `except` — importeer alles behalve geselecteerde namen;
- `prefix` — voeg een prefix toe;
- `rename` — hernoem geselecteerde namen.

### Proceduretypes

Een proceduretype beschrijft welke invoer en uitvoer verwacht worden. Voor hogere-orde procedures moet ook het proceduretype van de argumenten worden vermeld.

Voorbeeld in conceptuele notatie:

```text
sum : Number × Number × (Number → Number)
                 × (Number → Number)
                 → Number
```

Proceduretypes documenteren verwachtingen en helpen fouten vroeg detecteren.

### Wat is een ADT?

Een **abstract datatype** beschrijft:

1. welke waarden/objecten bestaan;
2. welke operaties beschikbaar zijn;
3. welk gedrag die operaties hebben;
4. niet hoe de data intern wordt voorgesteld.

De gebruiker programmeert tegen de interface, niet tegen de representatie.

### ADT `rat`

Een rationaal getal kan intern bijvoorbeeld als teller/noemer-paar worden voorgesteld. De interface bevat constructoren en selectors, zoals:

```scheme
(make-rat numerator denominator)
(numerator r)
(denominator r)
```

De implementatie kan breuken automatisch vereenvoudigen met de grootste gemene deler. Andere code mag niet afhankelijk worden van het feit dat de representatie een paar is.

### ADT `set`

Een verzameling kan op verschillende manieren worden geïmplementeerd:

- ongesorteerde lijst;
- gesorteerde lijst;
- vector of andere structuur.

De interface kan bijvoorbeeld bevatten:

```scheme
(empty-set)
(set-member? x s)
(adjoin-set x s)
(union-set s1 s2)
(intersection-set s1 s2)
```

De keuze van representatie beïnvloedt de complexiteit, maar verandert de abstracte interface niet.

### ADT `matrix`

Een matrix biedt operaties zoals:

- matrix maken;
- element opvragen;
- element wijzigen;
- matrixen optellen of vermenigvuldigen.

De interne representatie kan een vector, geneste lijsten of een vlakke vector zijn. De gebruikerscode hoort alleen de matrixoperaties te gebruiken.

### ADT `person`

Een persoon kan velden hebben zoals naam, leeftijd en e-mailadres. Mogelijke implementaties:

- pairs;
- vectoren;
- R7RS-records.

Records maken de structuur duidelijker en laten toe om constructoren, accessors en mutators te definiëren. Exporteer bij voorkeur alleen de gewenste interface.

### Information hiding

Information hiding voorkomt dat gebruikers de interne representatie rechtstreeks aanpassen. Een sterke module:

- exporteert alleen noodzakelijke procedures;
- verbergt interne helpers en data;
- laat wijzigingen aan de implementatie toe zonder clientcode te breken.

Dit is de kern van onderhoudbare ADTs.

### ADT `table`

Een tabel kan worden geïmplementeerd met een headed associatielijst. De header wijst naar de tabeldata en maakt muterende updates mogelijk:

- bestaande key: waarde vervangen;
- nieuwe key: nieuw paar toevoegen;
- key opzoeken: geassocieerde waarde teruggeven.

### Unit testing

Een unit test controleert één procedure of één klein onderdeel. Goede tests:

- testen normale gevallen;
- testen randgevallen;
- testen foutgevallen;
- geven een duidelijke melding wanneer iets faalt.

Een testinfrastructuur maakt het mogelijk om veel tests automatisch en herhaalbaar uit te voeren. Tests vormen tegelijk documentatie van het verwachte gedrag van een ADT.

---

## Belangrijkste verbanden tussen de hoofdstukken

1. **Recursie en lijsten**: lijsten worden natuurlijk verwerkt met recursieve procedures.
2. **Hogere orde en lijsten**: `map`, `filter` en `reduce` abstraheren veel lijstbewerkingen.
3. **Imperatief programmeren**: mutatie is nuttig voor efficiënte vectoren, tabellen en evaluators, maar maakt volgorde belangrijker.
4. **ADTs**: een goede interface verbergt of de implementatie recursief, functioneel, imperatief, lijstgebaseerd of vectorgebaseerd is.
5. **Complexiteit**: dezelfde abstracte operatie kan verschillende prestaties hebben afhankelijk van de representatie.

## Examenchecklist

- Kan ik een recursieve procedure opsplitsen in basis- en inductieve clausule?
- Kan ik uitleggen waarom een proces recursief of iteratief is?
- Herken ik staartrecursie?
- Kan ik geneste paren en lijsten tekenen/uitlezen met `car` en `cdr`?
- Kan ik `quote` en symbolische data uitleggen?
- Kan ik een hogere-orde procedure schrijven met `lambda`?
- Begrijp ik het effect van `set!`, `begin` en evaluatievolgorde?
- Wanneer gebruik ik een lijst en wanneer een vector?
- Kan ik een ADT-interface onderscheiden van haar implementatie?
- Kan ik een library importeren en naamconflicten oplossen?
- Kan ik de voordelen van information hiding en unit testing uitleggen?
