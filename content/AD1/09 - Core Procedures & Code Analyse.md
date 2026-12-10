---
title: "Core Procedures & Code Analyse (R7RS Scheme)"
vak: "Algoritmen en Datastructuren 1 (AD1)"
tags:
  - AD1
  - scheme
  - R7RS
  - core-procedures
  - code-analyse
aliases:
  - Core Procedures
  - Scheme Procedures
  - Code Analyse
---

[[00 - Voorblad & Studiestrategie|⬅️ Voorblad]] | [[08 - Woordenlijst (Glossary)|Woordenlijst]] | [[10 - Cheatsheet|Cheatsheet]]

---

# ⚙️ Core Procedures & Code Analyse (Hoofdstuk 1 t/m 7)

> [!NOTE] Waarom deze aparte gids?
> In AD1 zijn de Scheme-implementaties geen willekeurige code: ze bouwen voort op **7 vaste Scheme-idiomen** en bevatten subtiele mechanismen (zoals hogere-orde mutatoren `child!`, lokale shadowing voor 1-gebaseerde heap-indexering en terugval-lussen). Wie deze patronen beheerst, doorziet *elke* core procedure in één oogopslag.

---

## Deel A: De 7 Fundamentele Scheme-Idiomen van AD1

1. **R7RS Inkapseling (`define-library` + `define-record-type`)**: Verbergt interne getters/setters van de structuur door alleen de publieke ADT-operaties te `export`en.
2. **Hogere-orde Constructoren & Genericiteit (`==?`, `<<?`, `h`)**: Elke generische datastructuur bewaart zijn vergelijkings- en hashfuncties in zijn eigen header-record.
3. **De `lift`-truc (H4, H6)**: Als een ADT (`heap`, `sorted-list`, `bst`) op waarden `V` werkt, maar we willen `(val . priority)`- of `(key . val)`-paren opslaan, tilt `lift` de comparator op:
   ```scheme
   (define (lift func)
     (lambda (item1 item2)
       (func (get-key item1) (get-key item2))))
   ```
4. **Pointer Chasing (`iter-from-head-until`, H3)**: Houdt steeds een paar `(prev, next)` bij in enkelgelinkte structuren om vlak vóór een doelpositie te kunnen stoppen.
5. **Hogere-orde Mutator-doorgave (`child!` / `next!`, H6 & H7)**: De krachtigste abstractie in het hele boek! In plaats van aparte `if`-code te schrijven voor "pas de `root` / `head` in de header aan" versus "pas `left`/`right`/`cdr` in een ouder-knoop aan", geef je de mutator mee als parameter:
   - Bij de start: `(parent null-tree)` en `(child! (lambda (ignore child) (root! tree child)))`
   - Bij afdalen links/rechts: `(insert-iter child tree:left! (tree:left child))`
   - Aan de basis: `(child! parent new-node)` werkt *altijd* uniform, zowel voor de wortel als voor elk kind!
6. **Lokale Index-Shadowing (H4)**: Heaps gebruiken 1-gebaseerde formules ($2i$, $2i+1$, $\lfloor i/2 \rfloor$), terwijl Scheme-vectoren 0-gebaseerd zijn. In `sift-up` en `sift-down` herschrijft een `let` lokaal `vector-ref` en `vector-set!` zodat ze `(- i 1)` gebruiken.
7. **Expliciete `stack` / `queue` voor Traversals (H6)**: Vervangt de impliciete call-stack van recursie door een echte `stack` (DFS) of `queue` (BFS) om boomtraversals iteratief te maken.

---

## Deel B: Diepte-Analyse van Alle Core Procedures

---

### Hoofdstuk 2 — QuickSearch: `compute-shift-function` & `match`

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
```
- **Anatomie**:
  - `(- max-ascii min-ascii -1)` is simpelweg $\text{max} - \text{min} + 1$ (de exacte spanwijdte $\delta_p$!).
  - Alle vakjes krijgen standaard de maximale sprong `(+ n-p 1)`.
  - `fill-table` loopt strikt **van `0` naar `n-p - 1`** zodat een rechts voorkomen van een letter zijn eerdere (linkse) waarde overschrijft $\implies$ garandeert de **meest rechtse** positie (kleinste shift, nooit overshooten!).
  - In `match`: `(string-ref t (modulo (+ i-t n-p) n-t))` zorgt ervoor dat als `i-t + n-p == n-t` (laatst mogelijke alignment op het einde van `t`), de `string-ref` toch niet crasht op index-out-of-bounds.
- **Complexiteit**: Preprocessing $O(\max(\delta_p, n_p))$; Matchen best-case $O(N + \frac{n_t}{n_p+1})$, worst-case $O(n_t \cdot n_p)$.

---

### Hoofdstuk 2 — Knuth-Morris-Pratt: `compute-failure-function` & `match`

```scheme
(define (compute-failure-function p)
  (define n-p (string-length p))
  (define sigma-table (make-vector n-p 0))
  (let loop ((i-p 2) (k 0))
    (when (< i-p n-p)
      (cond
        ((eq? (string-ref p k) (string-ref p (- i-p 1))) ; extend match
         (vector-set! sigma-table i-p (+ k 1))
         (loop (+ i-p 1) (+ k 1)))
        ((> k 0)                                          ; fallback!
         (loop i-p (vector-ref sigma-table k)))
        (else                                             ; k = 0
         (vector-set! sigma-table i-p 0)
         (loop (+ i-p 1) k)))))
  (vector-set! sigma-table 0 -1)
  (lambda (q) (vector-ref sigma-table q)))
```
- **Anatomie & Invariant**:
  - Bij aanvang van elke iteratie geldt de **lus-invariant**: $k = \sigma(i_p - 1)$, dus $k$ is de lengte van het langste echte prefix van $p$ dat een suffix is van $p_{0 \to i_p - 2}$.
  - Merk op dat het nieuw te checken karakter in de suffix op index **`(- i-p 1)`** zit, en het eerstvolgende karakter van de prefix op **`k`**.
  - Bij mismatch en `k > 0`: `i-p` blijft gelijk, maar we vallen terug naar `k <- (vector-ref sigma-table k)` omdat we binnen het stuk van lengte `k` de op één na langste pre/suffix zoeken!
  - Let op het einde: `(vector-set! sigma-table 0 -1)` gebeurt *buiten* de lus (zo verstoort `-1` de terugval naar `0` tijdens de lus niet!).
- **Gebruik in `match`**: Bij mismatch schuift `i-t` op met `(- i-p (sigma i-p))` (voor `i-p = 0` wordt dit `(+ i-t 1)` dankzij $\sigma(0)=-1$!), en `i-p` wordt `(if (> i-p 0) (sigma i-p) 0)`.
- **Complexiteit**: $O(n_p)$ preprocessing + $O(n_t)$ zoeken = **$O(n_t + n_p)$**.

---

### Hoofdstuk 3 — Positionele Lijsten: `storage-move`, `chasing pointers`, `sentinel search` & `binary search`

#### 1. `storage-move-right` & `storage-move-left` (Vectorieel)
```scheme
(define (storage-move-right vector i j) ; voor invoegen: van RECHTS naar LINKS!
  (do ((idx j (- idx 1)))
      ((< idx i))
    (vector-set! vector (+ idx 1) (vector-ref vector idx))))

(define (storage-move-left vector i j)  ; voor verwijderen: van LINKS naar RECHTS!
  (do ((idx i (+ idx 1)))
      ((> idx j))
    (vector-set! vector (- idx 1) (vector-ref vector idx))))
```
- **Waarom deze richtingen?** Als je bij `storage-move-right` van links naar rechts zou kopiëren, zou je de originele waarde op `i+1` overschrijven met `vector[i]` vóór je `i+1` hebt kunnen opschuiven!

#### 2. `iter-from-head-until` (Enkelgelinkt pointer chasing)
```scheme
(define (iter-from-head-until plst stop?)
  (define frst (head plst))
  (let chasing-pointers ((prev '()) (next frst))
    (if (stop? next)
        prev
        (chasing-pointers next (list-node-next next)))))
```
- **Briljante flexibiliteit via `stop?`**:
  - Laatste node vinden (`last` / `attach-last!`): `(iter-from-head-until plst null?)` $\implies$ `prev` is de laatste node (of `'()` als lijst leeg is!).
  - Voorganger van `pos` vinden (`previous` / `detach-middle!`): `(iter-from-head-until plst (lambda (node) (eq? pos node)))` $\implies$ `prev` is de node vlak vóór `pos`!

#### 3. `sentinel search` vs. `binary search`
- **Sentinel Search** in `positional-list`: `(attach-last! plst key)` $\implies$ zoeklus heeft enkel `(if (==? (peek plst curr) key) curr ...)` nodig $\implies$ test op einde met `(has-next? plst pos)` $\implies$ vergeet achteraf NOOIT `(detach-last! plst (last plst))`! **Eis**: `attach-last!` & `detach-last!` moeten $O(1)$ zijn.
- **Binair Zoeken** in vectoriële `sorted-list`:
  ```scheme
  (let binary-search ((left 0) (right (- free 1)))
    (if (<= left right)
        (let ((mid (quotient (+ left right 1) 2)))
          (cond ((==? (vector-ref vect mid) key) (current! slst mid))
                ((<<? (vector-ref vect mid) key) (binary-search (+ mid 1) right))
                (else (binary-search left (- mid 1)))))
        (current! slst -1)))
  ```
  - **Invariant**: Als `key` bestaat, zit hij altijd in `[left, right]`. Stopvoorwaarde `left > right` zet `current` op `-1` (ongeldig). Halveert elke stap $\implies O(\log_2 n)$.

---

### Hoofdstuk 4 — Circulaire Queue & Heaps (`sift-up`, `sift-down`, `from-scheme-vector`)

#### 1. Circulaire Vector Queue
```scheme
(define (empty? q) (= (head q) (rear q)))
(define (full? q)  (= (modulo (+ (rear q) 1) capacity) (head q)))
```
- **Cruciaal**: `rear` wijst altijd naar het **eerstvolgende vrije** vakje, `head` naar het **eerste gevulde** vakje. Omdat `full?` controleert of één stap verder op `head` zou botsen, blijft dat laatste vakje ongebruikt (max $M-1$ items).

#### 2. `sift-up`, `sift-down` en `from-scheme-vector` (Heaps)
```scheme
(define (sift-up heap idx)
  (let ((vector-ref (lambda (v i) (vector-ref v (- i 1))))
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
```
- **Optimalisatie in zowel `sift-up` als `sift-down`**: In plaats van telkens 3 vector-schrijfoperaties te doen (een volledige `swap`), houdt `sift-iter` de op te schuiven waarde bij in `element`, schuift de verplaatste ouders/kinderen maar met **1 write** door naar de lege plek, en schrijft `element` pas helemaal op het einde één keer weg!
- **3-weg vs 2-weg vergelijking in `sift-down`**:
  - `(< childL size)`: zowel `childL` als `childR` ($= 2p+1 \le \text{size}$) bestaan! Kies de kleinste van `(element, childL, childR)`.
  - `(= childL size)`: enkel het linkerkind bestaat (want de boom heeft $n$ knopen en $2p = n$). Vergelijk enkel `element` met `childL`.
  - `(else parent)`: `childL > size`, dus `parent` is een **blad** $\implies$ klaar!

---

### Hoofdstuk 5 — QuickSort, MergeSort, RadixSort & CountingSort

#### 1. QuickSort `partition` & `quicksort-main`
```scheme
(define (partition pivot i j)
  (let ((shifted-i (shift-to-right i pivot))
        (shifted-j (shift-to-left j pivot)))
    (cond ((< shifted-i shifted-j)
           (swap shifted-i shifted-j)
           (partition pivot shifted-i (- shifted-j 1)))
          ((>= shifted-i shifted-j)
           shifted-j))))

(define (quicksort-main l r)
  (if (< l r)
      (begin
        (if (<<? (vector-ref vector r) (vector-ref vector l))
            (swap l r))                                     ; sentinel swap!
        (let ((m (partition (vector-ref vector l) (+ l 1) r)))
          (swap l m)                                        ; pivot swap!
          (quicksort-main l (- m 1))
          (quicksort-main (+ m 1) r)))))
```
- **Waarom die *sentinel swap* vooraf?** Als `vector[l]` toevallig het allergrootste element van `[l..r]` is, zou `shift-to-right` met `(< (vector-ref v i) pivot)` anders voorbij `r` uit de vector lopen! Door te zorgen dat `vector[l] <= vector[r]` stopt `i` uiterlijk op `r`. En `j` stopt uiterlijk op `l` omdat `vector[l] = pivot` niet strikt groter is dan `pivot`.
- **Waarom `shifted-j` teruggeven en niet `shifted-i`?** Als `i` en `j` elkaar kruisen, wijst `shifted-j` gegarandeerd naar het laatste element $\le$ `pivot`, dus swappen met `l` plaatst een klein element links en de pivot exact op zijn eindpositie `m`!
- **Let op bij een herhaalde swap**: in `(partition pivot shifted-i (- shifted-j 1))` blijft `shifted-i` staan (had op `(+ shifted-i 1)` gekund, maar door de strikte `<<?` in `shift-to-right` mag dat ook — tenzij `shifted-i` en `shifted-j` gelijke waarden hadden! Wait: omdat `shifted-i` net gevuld is met het vroegere `vector[shifted-j]`, was die vroeger `<= pivot`; als `vector[shifted-j] == pivot`, dan is `(<<? pivot pivot)` vals, en stopt `shift-to-right` meteen op `shifted-i` als `shifted-j` niet verder verlaagd zou worden — maar `shifted-j` wordt wél met 1 verlaagd, dus als `shifted-i == shifted-j - 1` komen ze samen en stopt het! Dit maakt dat het altijd termineert).

#### 2. MergeSort: `merge` (`merge-iter`, `flush-remaining`, `copy-back`)
- `working-vector` heeft grootte `(+ (- r p) 1)`.
- `merge-iter` houdt 3 indices bij: `k` in `working-vector`, `i` in linkerhelft `[p..q]`, `j` in rechterhelft `[q+1..r]`.
- Let op de stabiliteit: als `low1 == low2` is in `(<<? low1 low2)` de test bij niet-strikte `<=` `#t`, zodat `low1` (uit het linkerstuk) eerst gekopieerd wordt! (Bij strikte `<` in de code op de slides zou `low2` voorrang krijgen — vandaar dat de slides op slide 48 expliciet benadrukken: *Mergesort is stabiel als je een **niet-strikte** ongelijkheid kiest!*).

#### 3. RadixSort: `spread` & `collect`
- **`spread`**: `cons`t elk element vooraan op de juiste `sort-bins` lijst `(digit (key (car lst)))`. Gevolg: de elementen in elke bin staan **omgekeerd**!
- **`collect`**: Loopt van bin **`9` omlaag naar `0`** en `cons`t elk element uit elke bin vooraan op de accumulator `acc`. Doordat we achterstevoren door de bins gaan én opnieuw `cons`en, draait de volgorde in elke bin **opnieuw om** $\implies$ alles staat weer in de correcte stabiele volgorde!

#### 4. CountingSort: De 3 lussen
- `sum-vector` loopt van `i = 1` tot `max-key - 1`: `count[i]` wordt het aantal elementen $\le i$ (dus 1-gebaseerde eindpositie!).
- `spread-out-again` loopt van **`i = (- size 1)` omlaag naar `0`**: het zet het record op `k = (- (vector-ref count (key data)) 1)` en verlaagt `count[key]` met 1. Doordat we achteraan beginnen en de hoogste index eerst uitdelen, blijven gelijke sleutels in hun oorspronkelijke volgorde $\implies$ **stabiel!**

---

### Hoofdstuk 6 — Bomen, Iteratieve Traversals, BST & AVL

#### 1. Iteratieve Post-order Traversal (`loop-down`, `loop-up-left`, `loop-up-right`)
```scheme
(define (iterative-post-order tree proc)
  (define stack (stack:new))
  (define (loop-up-right)
    (let ((node (stack:pop! stack)))
      (proc (value node))
      (cond ((and (not (stack:empty? stack))
                  (eq? (right (stack:top stack)) node))
             (loop-up-right))
            ((not (stack:empty? stack))
             (loop-up-left)))))
  (define (loop-up-left)
    (let ((node (stack:pop! stack)))
      (cond ((not (null-tree? (right node)))
             (stack:push! stack node)
             (stack:push! stack (right node))
             (loop-down))
            ((and (not (stack:empty? stack))
                  (eq? (right (stack:top stack)) node))
             (proc (value node))
             (loop-up-right))
            ((not (stack:empty? stack))
             (proc (value node))
             (loop-up-left)))))
  (define (loop-down)
    (if (not (stack:empty? stack))
        (let ((node (stack:top stack)))
          (if (null-tree? (left node))
              (loop-up-left)
              (begin (stack:push! stack (left node)) (loop-down))))))
  (stack:push! stack tree)
  (loop-down))
```
- **Geheim van de 3 lussen**: Bij post-order kom je een knoop 3x tegen:
  1. **1e keer (via ouder $\to$ `loop-down`)**: duik altijd zo ver mogelijk naar links zonder `proc` uit te voeren.
  2. **2e keer (terug uit links $\to$ `loop-up-left`)**: heeft `node` nog een rechterdeelboom? Duw `node` terug op de stack, duw `(right node)` erbovenop en start `loop-down` voor die rechterdeelboom! Zoniet, pas `proc` nu al toe en klim verder (naar `loop-up-right` als `node` een rechterkind van `stack:top` is, anders blijf in `loop-up-left`).
  3. **3e keer (terug uit rechts $\to$ `loop-up-right`)**: je hebt zowel links als rechts al gehad, dus pas `proc` toe en klim omhoog!
  *(Nota over het einde van de boom bij de wortel: als `stack` leeg wordt, voldoen de tweede en derde `cond`-takken niet en stopt de recursie — let op: als de wortel geen rechterkind had, controleert `loop-up-left` in de laatste cond `((not (stack:empty? stack)) ...)` wat voor de wortel zelf `#f` is als de stack al leeg gepopt was; in het cursusboek wordt `loop-up-left` daarom gebruikt bij niet-triviale bomen met een rechterdeelboom bij de wortel of een aangepaste laatste tak die `proc` alsnog op de wortel uitvoert als `(stack:empty? stack)`!)*

#### 2. BST `delete!` & `find-leftmost`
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
- **Waarom is dit zo elegant?** Als `child` twee kinderen heeft, roept `delete-node` `(find-leftmost child child tree:right! (tree:right child))` aan. De kleinste opvolger in de rechterdeelboom heeft **gegarandeerd géén linkerkind**, maar kan nog wél een rechterdeelboom hebben — en die wordt via `(child! parent (tree:right child))` netjes vastgemaakt aan zijn ouder (of meteen aan `deleted` via `tree:right!` als het meteen het rechterkind van `deleted` was!).

#### 3. AVL-Rotaties & Balans-updates
```scheme
(define (single-rotate-left! black)
  (define white (right black))
  (define tree (left white))
  (right! black tree)
  (left! white black)
  white)

(define (double-rotate-right-then-left! black)
  (define white (right black))
  (right! black (single-rotate-right! white))
  (single-rotate-left! black))
```
- **De cruciale return-booleans in AVL**:
  - In **`insert!`**: `#t` betekent **"mijn deelboom is 1 hoger geworden"**. Zodra een knoop naar `'balanced` gaat óf een rotatie uitvoert (**I1** of **I2**), wordt de hoogte terug hersteld naar de oude hoogte $\implies$ retourneert **`#f`**, waardoor alle voorouders erboven *niets* meer hoeven te checken!
  - In **`delete!`**: `#t` betekent **"mijn deelboom is 1 lager/gekrompen geworden"**.
    - Als `child` `'Lhigh` was en we verwijderden links: hij wordt `'balanced`, dus hij *is gekrompen* $\implies$ **`#t`**.
    - Als `child` `'balanced` was en we verwijderden links: hij wordt `'Rhigh`, dus de totale hoogte bleef gelijk $\implies$ **`#f`**.
    - Na rotatie in `check-after-delete-left`: bij **D1** (`right` was `'Rhigh`) en **D2** (`right` was `'Lhigh`) krimpt de boom $\implies$ **`#t`**; bij **D3** (`right` was `'balanced`) behoudt de nieuwe boom dezelfde hoogte $\implies$ **`#f`** (daarom `(not (eq? right-bal balanced))`!).

---

### Hoofdstuk 7 — Hashing: External Chaining, Tombstones & `storage-move`

#### 1. `insert!` en `delete!` in External Chaining
Net als in BST's gebruiken deze procedures een hogere-orde **`next!`** mutator om het eerste vakje in de vector `(vector-set! vector home-address next)` uniform te behandelen met verdere stappen (`set-cdr!`).

#### 2. Open Addressing `find`, `insert!`, `delete!` met Tombstones
Let op het ene verschil tussen `find` en `insert!`:
- In **`find`** en **`delete!`**:
  - `'empty` $\implies$ stop en return `#f` (sleutel zit niet in tabel).
  - `'deleted` $\implies$ **ga door!** `(rehash-iter ...)`.
- In **`insert!`**:
  - `(or (eq? assoc 'empty) (eq? assoc 'deleted))` $\implies$ schrijf meteen `new-assoc` op deze plek!

#### 3. Quadratic Probing zonder vermenigvuldigen
De cursus gebruikt het wiskundige feit dat $i^2 - (i-1)^2 = 2i - 1$:
- Start met `odd = 1`.
- Elke volgende stap is `(modulo (+ address odd) M)` en verhoogt `odd` naar `(+ odd 2)`.
- Zo bezoek je zonder vermenigvuldigingen opeenvolgend $h+0, h+1, h+4, h+9, h+16, \dots \pmod M$!

#### 4. Proper Deletion (`storage-move`) bij Linear Probing ($c = 1$)
```scheme
(if (or (between prev < home <= next)
        (between home <= next < prev)
        (between next < prev < home))
    (storage-move prev (rehash next M))
    (begin (vector-set! vector prev (vector-ref vector next))
           (storage-move next (rehash next M))))
```
- Waarom 3 `between`-gevallen? Door het `modulo M` rondlopen kan het interval van `prev` naar `next` door index `0` heen wikkelen (*wrap-around*). Deze 3 condities testen circulair of `home` zich tussen `(prev, next]` bevindt:
  - *Als dat zo is*: het element op `next` is een begin van een *andere* probe sequence dat nooit over `prev` heeft gesprongen $\implies$ **laat staan**, schuif alleen `next` op!
  - *Anders*: het element op `next` was ooit langs `prev` gerehasht $\implies$ verplaats het naar het vrijgekomen gat `prev` en schuif het gat op naar `next`!

---

[[08 - Woordenlijst (Glossary)|⬅️ Woordenlijst]] | [[10 - Cheatsheet|Cheatsheet ➡️]]
