---
title: "Hoofdstuk 4: Lineaire Abstracte Datatypes"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 4
tags:
  - AD1
  - H4
  - stack
  - queue
  - priority-queue
  - heap
aliases:
  - Hoofdstuk 4
  - Lineaire ADTs
---

Vorige: [[03 - Hoofdstuk 3 - Lineaire Datastructuren]] | [[00 - Voorblad & Studiestrategie|Voorblad]] | Volgende: [[05 - Hoofdstuk 5 - Sorteren]]

---

# Hoofdstuk 4: Lineaire Abstracte Datatypes

> [!NOTE] Lineaire Datastructuren (H3) vs. Lineaire ADT's (H4)
> In H3 was de **opslag in het geheugen** lineair (vectoren, gelinkte knopen). In H4 bestuderen we ADT's die een **lineair gedrag** vertonen (Stacks, Queues, Priority Queues) — hun onderliggende implementatie hoeft echter *niet* per se lineair te zijn (bv. Heaps = bomen voor Priority Queues!).

---

## 4.1 Stacks (Stapels — LIFO)

Een **stack** werkt volgens **LIFO** (*Last In, First Out*): enkel het laatst toegevoegde element (*top*) is zichtbaar en verwijderbaar.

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

### Implementaties (beide alles **$O(1)$**)
1. **Vectorieel**: Header met `(first-free, storage)` en vaste `stack-size`.
   - `empty?`: `(= first-free 0)`, `full?`: `(= first-free (vector-length storage))`.
   - `push!`: zet op `first-free`, verhoog `first-free`. `pop!`: verlaag `first-free`, lees `(- ff 1)`.
   - *Nadeel*: vaste capaciteit (lage flexibiliteit).
2. **Gelinkt**: Header met één pointer `(scheme-list)`.
   - `push!` = `(cons val slst)`, `pop!` = lees `car` & zet `cdr`, `full?` = `#f`.
   - *Voordeel*: onbegrensde grootte; *nadeel*: dubbel zoveel geheugen per element (`cons`-cel).

---

## 4.2 Queues (Wachtrijen — FIFO)

Een **queue** werkt volgens **FIFO** (*First In, First Out*): nieuwe elementen komen achteraan (*rear*), bediening gebeurt vooraan (*head*).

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

### Implementaties (beide alles **$O(1)$**)
1. **Gelinkt (Enkelgelinkt met `head` én `rear`)**:
   - Header: `(head, rear)`. Zonder `rear`-pointer zou `enqueue!` $O(n)$ worden!
   - `enqueue!`: als leeg, zet zowel `head` als `rear` op nieuwe node; anders `(set-cdr! last node)` en `rear!`.
   - `serve!`: lees `(car head)`, schuif `head` op naar `(cdr first)`. **Let op randgeval**: als `head` nu `'()` is, zet dan ook `rear` op `'()`!
2. **Vectorieel (Circulaire Vector)**:
   - Een gewone vector zou na herhaalde `enqueue!`/`serve!` naar rechts weglopen. De oplossing is **modulo-rekenen** zodat de vector een cirkel vormt: `storage`, `head`, `rear`, `capacity`.
   - **Leeg**: `(= (head q) (rear q))`
   - **Vol**: `(= (modulo (+ (rear q) 1) capacity) (head q))`
   - `enqueue!`: schrijf op `rear`, dan `rear! (modulo (+ rear 1) capacity)`.
   - `serve!`: lees op `head`, dan `head! (modulo (+ head 1) capacity)`.

> [!WARNING] Capaciteit van de Circulaire Vector
> Omdat `head = rear` gereserveerd is voor **leeg**, kan een vector van grootte `capacity` maximaal **`capacity - 1`** elementen bevatten! (Eén vakje blijft altijd als buffer vrij).

---

## 4.3 Prioriteitenqueues (HPFO)

Een **priority queue** werkt volgens **HPFO** (*Highest Priority First Out*): `serve!` en `peek` leveren altijd het element met de hoogste prioriteit.

```text
ADT priority-queue<P>
  new             ( (P P -> boolean) -> priority-queue<P> )  ; verwacht >>?
  priority-queue? ( any -> boolean )
  enqueue!        ( priority-queue<P> any P -> priority-queue<P> )
  peek            ( priority-queue<P> -> any )
  serve!          ( priority-queue<P> -> any )
  full? / empty?  ( priority-queue<P> -> boolean )
```

- **Truc (`pq-item` + `lift`)**: Waarden en prioriteiten worden verpakt als pair `(val . pty)`. Met `(lift func)` transformeren we een comparator `>>?` op prioriteiten naar een comparator op `pq-item`s:
  `(define (lift func) (lambda (i1 i2) (func (pq-item-priority i1) (pq-item-priority i2))))`.

### Waarom Naïeve Implementaties Falen
- Met een **`sorted-list`**: `peek` en `serve!` zijn $O(1)$ (vooraan), maar `enqueue!` is **$O(n)$**.
- Met een **`positional-list`**: `enqueue!` is $O(1)$ (vooraan/achteraan), maar `peek` en `serve!` moeten de hele lijst doorzoeken $\implies$ **$O(n)$**.
- Aangezien elk element 1x in en 1x uit de PQ gaat, geeft dit een $O(n^2)$ verwerkingstijd. We hebben een betere structuur nodig: **Heaps**.

---

## 4.4 Heaps (`heap<V>`)

### Wat is een Volledige Boom & een Heap?
- Een **volledige binaire boom** (*complete binary tree*) heeft geen gaten wanneer we hem **laag per laag, van links naar rechts** lezen (alleen de onderste laag mag rechts onvolledig zijn).
- We kunnen de knopen van een volledige boom **eenduidig nummeren van $1$ tot $n$**, wat directe opslag in een vector mogelijk maakt:
  - **Ouder (parent)** van knoop $i$: **$\lfloor i/2 \rfloor$** (`(quotient i 2)`)
  - **Linkerkind** van knoop $i$: **$2i$**
  - **Rechterkind** van knoop $i$: **$2i + 1$**

> [!IMPORTANT] De Heap-voorwaarde (Min-heap met `<<?`)
> Een rij elementen $e_1, e_2, \dots, e_n$ vormt een **heap** als voor elke ouder $i$ geldt:
> $$e_i < e_{2i} \quad \text{én} \quad e_i < e_{2i+1}$$
> *(Bij gebruik van comparator `<<?`: elke ouder is "kleiner" dan zijn beide kinderen, waardoor het kleinste element $e_1$ altijd in de **wortel** staat!)*  
> **Opgelet**: Een gesorteerde rij is *altijd* een heap, maar een heap is *niet* noodzakelijk gesorteerd!

### Het `heap<V>` ADT
`from-scheme-vector`, `new`, `full?`, `empty?`, `insert!`, `delete!`, `peek`, `size`.  
*(Merk op: er is **géén `find`-operatie**! Een heap dient om snel het extremum op te vragen, niet om te zoeken).*

### Hoe blijven `insert!` en `delete!` gedisciplineerd?
1. **`insert!` $\to$ `sift-up` (Opwaarts ziften)**:
   - Plaats het nieuwe element op de **laatste vrije plek** (`size`, dus 1-gebaseerd `size + 1`).
   - Zift het omhoog: zolang `(<<? element parent-val)` (en `parent > 0`), schuif de ouder naar beneden en ga naar `(quotient child 2)`. Anders zet je `element` op `child` neer.
2. **`delete!` $\to$ `sift-down` (Neerwaarts ziften)**:
   - Bewaar de wortel (`vector[0]`) om terug te geven.
   - Neem het **allerlaatste element** van de heap (`vector[size-1]`), verklein `size`, zet het op de wortelpositie (index `1`) en zift het omlaag.
   - Vergelijk bij elke stap de ouder met zijn kinderen (3-weg vergelijking als beide kinderen bestaan, 2-weg als alleen linkerkind bestaat). Als het kleinste kind "kleiner" (`<<?`) is dan `element`, schuif dat kind naar boven en ga verder op die kind-index!

> [!WARNING] Index-valkuil in Scheme!
> De heapformules ($2i$, $2i+1$, $\lfloor i/2 \rfloor$) werken enkel **1-gebaseerd** (want $2 \times 0 = 0$!). Daarom *shadowen* `sift-up` en `sift-down` lokaal `vector-ref` en `vector-set!` via een `let` met `(- i 1)`.

---

### De 3 Fundamentele Eigenschappen van Heaps (Bewijzen!)

Zij $n$ het aantal knopen in de heap:

1. **Eigenschap 1 (Hoogte)**: De hoogte $h$ van een heap met $n$ knopen is:
   $$h = \lfloor \log_2 n \rfloor$$
   *Bewijs*: Alle niveaus $0 \dots h-1$ zijn vol en bevatten samen $\sum_{i=0}^{h-1} 2^i = 2^h - 1$ knopen. Op het onderste niveau $h$ staan minstens $1$ en hoogstens $2^h$ knopen. Dus:
   $$2^h \le n \le 2^{h+1} - 1 < 2^{h+1} \implies h \le \log_2 n < h + 1 \implies h = \lfloor \log_2 n \rfloor$$
   *Gevolg*: Zowel `sift-up` als `sift-down` doen hoogstens $\lfloor \log_2 n \rfloor$ stappen $\implies$ **`insert!` en `delete!` zijn $O(\log n)$**.

2. **Eigenschap 2 (Aantal Bladeren)**: In een heap met $n$ knopen zijn er **$\lceil n/2 \rceil$ bladeren** (en $\lfloor n/2 \rfloor$ interne knopen).
   *Bewijs*: Knoop $i$ is een blad $\iff$ hij heeft geen linkerkind $\iff 2i > n \iff i > n/2$. De indices $1 \dots \lfloor n/2 \rfloor$ zijn dus alle interne knopen, en alle overige $\lceil n/2 \rceil$ zijn bladeren.

3. **Eigenschap 3 (Aantal Knopen op Hoogte $h$)**: Op hoogte $h$ (gerekend vanaf de bladeren op hoogte $0$) bevinden zich maximaal:
   $$\left\lceil \frac{n}{2^{h+1}} \right\rceil \text{ knopen.}$$

---

### Een Heap Bouwen uit een Vector: `from-scheme-vector` (Heapify) in **$O(n)$**

In plaats van $n$ keer `insert!` te doen ($O(n \log n)$), starten we op de laatste interne knoop `(quotient size 2)` en voeren we `sift-down` uit tot en met index `1`:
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
- *Waarom beginnen bij `size / 2`?* De laatste $\lceil n/2 \rceil$ elementen zijn **bladeren** (Eigenschap 2) en zijn dus al triviale heaps van grootte 1!
- *Naïeve analyse*: $n/2$ keer `sift-down` ($O(\log n)$) $\implies O(n \log n)$.
- **Exacte analyse (Waarom Heapify $O(n)$ is!)**:
  Op hoogte $h$ kost `sift-down` maximaal $O(h)$ werk, en er zijn maximaal $\lceil \frac{n}{2^{h+1}} \rceil$ knopen op hoogte $h$ (Eigenschap 3). Sommeren over alle hoogten $h = 0 \dots \lfloor \log_2 n \rfloor$:
  $$T(n) = O\left( \sum_{h=0}^{\lfloor \log_2 n \rfloor} \left\lceil \frac{n}{2^{h+1}} \right\rceil \cdot h \right) = O\left( n \sum_{h=0}^{\infty} \frac{h}{2^h} \right) = O(2n) = \mathbf{O(n)}$$
  *(gebruikmakend van de reeks $\sum_{h=0}^{\infty} \frac{h}{2^h} = 2$ uit $\sum_{k=0}^\infty k x^k = \frac{x}{(1-x)^2}$ voor $x = \frac{1}{2}$).*

### Conclusie: Priority Queue met een Heap
Door de PQ-comparator `>>?` met `(lift >>?)` door te geven als `<<?` aan de heap, wordt het element met de *hoogste prioriteit* het *kleinste* element volgens de heapvoorwaarde.

| Operatie | `sorted-list` | `positional-list` | **Heap** |
| :--- | :---: | :---: | :---: |
| `new`, `empty?`, `full?` | $O(1)$ | $O(1)$ | **$O(1)$** |
| `peek` | $O(1)$ | $O(n)$ | **$O(1)$** |
| `enqueue!` | $O(n)$ | $O(1)$ | **$O(\log n)$** |
| `serve!` | $O(1)$ | $O(n)$ | **$O(\log n)$** |

---

[[03 - Hoofdstuk 3 - Lineaire Datastructuren|⬅️ Hoofdstuk 3]] | [[05 - Hoofdstuk 5 - Sorteren|Hoofdstuk 5 ➡️]]
