---
publish: true
created: 2026-12-12T12:48:17.691Z
modified: 2026-12-12T14:26:14.214Z
---
# Lineaire Datastructuren

> [!info] Definitie
> We spreken van **lineaire datastructuren** wanneer:
> - data opeenvolgend geordend is;
> - elk data-element een unieke positie heeft;
> - elke positie een vorige en volgende positie heeft, behalve de eerste en de laatste positie (die respectievelijk geen vorige en geen volgende positie hebben).

## Naakte basisimplementaties in Scheme

In Scheme zijn er twee basisimplementaties: de **lijst** en de **vector**. Deze zijn echter *"naakt"*, wat betekent dat ze enkele tekortkomingen hebben:

> [!warning] Tekortkomingen van naakte lijsten & vectoren
> - **Niet generisch:** je kan geen eigen predicaat gebruiken (bijvoorbeeld voor `member`).
> - **Trage toegang tot het einde (lijsten):** bij lijsten is het enorm traag om tot aan het einde te geraken, omdat je telkens `cdr` moet nemen.
> - **Beperkt toevoegen (lijsten):** bij lijsten kan je enkel vooraan een element toevoegen (`cons`).
> - **Lengte bepalen:** de lengte is ofwel opgeslagen als extra waarde bij een vector, of moet je zelf berekenen (wat bij lijsten enorm traag is).
> - **Vaste grootte (vectoren):** de opslagcapaciteit van een vector ligt vanaf het begin vast.
> - **Eerste paar aanpassen (lijsten):** door *call-by-value* kan je het eerste paar van een lijst niet makkelijk aanpassen (`set!` / `set-car!` werkt niet).

## Oplossing: Headed lijst / vector

> [!tip] De header
> We lossen deze problemen op door een **header** toe te voegen: een extra cel met nuttige metadata die verwijst naar de eigenlijke lijst of vector.
>
> Een header kan onder andere het volgende bevatten:
> - een procedure of predicaat;
> - een verwijzing naar een specifieke positie;
> - de lengte van de datastructuur;
> - een verwijzing naar het eerste paar (zodat `set-car!` wel werkt).
>
> Samen vormen een header en een lijst/vector een **headed lijst** of **headed vector**.

---

## Het ADT: Positionele Lijst

> [!abstract] Kernidee: `positional-list<V P>`
> Daarnaast bestaat ook het ADT van de **positionele lijst**: `positional-list<V P>`, waarbij `V` de waarde aangeeft en `P` de positie. De positie is **abstract**: het kan een nummer zijn, maar ook een paar of een verwijzing. Dat hangt af van de implementatie. Dit is meteen het kernidee van een positionele lijst (werken met een abstracte positie).

Dit ADT heeft meerdere implementaties, maar de procedures blijven hetzelfde:

### 1. Constructie & verificatie

| Procedure              | Procedure type                                       | Beschrijving                                                                                                             |
| :--------------------- | :--------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **`new`**              | `((V V → boolean)`<br>`→ positional-list<V P>)`      | Maakt een nieuwe, lege positionele lijst aan en slaat de meegegeven gelijkheidsfunctie (comparator) op voor o.a. `find`. |
| **`from-scheme-list`** | `(pair (V V → boolean)`<br>`→ positional-list<V P>)` | Maakt een positionele lijst aan op basis van een gewone Scheme-lijst en een bijhorende gelijkheidsfunctie.               |
| **`positional-list?`** | `(any → boolean)`                                    | Controleert of een willekeurige Scheme-waarde een positionele lijst is.                                                  |
| **`length`**           | `(positional-list<V P> → number)`                    | Geeft het aantal elementen in de lijst terug.                                                                            |
| **`empty?`**           | `(positional-list<V P> → boolean)`                   | Controleert of de lijst leeg is.                                                                                         |
| **`full?`**            | `(positional-list<V P> → boolean)`                   | Controleert of de lijst vol is.                                                                                          |

### 2. Navigatie

| Procedure           | Procedure type                            | Beschrijving                                                           |
| :------------------ | :---------------------------------------- | :--------------------------------------------------------------------- |
| **`first`**         | `(positional-list<V P> → P)`              | Geeft de eerste positie van een niet-lege lijst terug.                 |
| **`last`**          | `(positional-list<V P> → P)`              | Geeft de laatste positie van een niet-lege lijst terug.                |
| **`has-next?`**     | `(positional-list<V P> P`<br>`→ boolean)` | Controleert of er nog een positie volgt na de opgegeven positie.       |
| **`has-previous?`** | `(positional-list<V P> P`<br>`→ boolean)` | Controleert of er nog een positie voorafgaat aan de opgegeven positie. |
| **`next`**          | `(positional-list<V P> P → P)`            | Geeft de positie terug die volgt op de opgegeven positie.              |
| **`previous`**      | `(positional-list<V P> P → P)`            | Geeft de positie terug die voorafgaat aan de opgegeven positie.        |

### 3. Doorlopen (iteratie)

| Procedure      | Procedure type                                                                        | Beschrijving                                                                                                                                                                                            |
| :------------- | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`for-each`** | `(positional-list<V P> (V → any)`<br>`→ positional-list<V P>)`                        | Doorloopt de lijst van voor naar achter en past de meegegeven procedure toe op elk element , destrcutief?                                                                                               |
| **`map`**      | `(positional-list<V P> (V → V')`<br>`(V' V' → boolean)`<br>`→ positional-list<V' P>)` | Doorloopt de lijst en past de functie toe op elk element, maar geeft een **nieuwe** positionele lijst terug met de getransformeerde waarden en een nieuwe gelijkheidsfunctie voor dat nieuwe type `V'`. |

### 4. Zoeken, lezen & aanpassen

| Procedure         | Procedure type                                             | Beschrijving                                                                                                                                                |
| :---------------- | :--------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`find`**        | `(positional-list<V P> V`<br>`→ P ∪ {#f})`                 | Zoekt naar het opgegeven element met behulp van de opgeslagen gelijkheidsfunctie en geeft de bijhorende positie terug, of `#f` als het niet gevonden wordt. |
| **`peek`**        | `(positional-list<V P> P → V)`                             | Leest de waarde op de opgegeven positie zonder die te verwijderen.                                                                                          |
| **`update!`**     | `(positional-list<V P> P V`<br>`→ positional-list<V P>)`   | Overschrijft de waarde op de opgegeven positie met een nieuwe waarde.                                                                                       |
| **`delete!`**     | `(positional-list<V P> P`<br>`→ positional-list<V P>)`     | Verwijdert de waarde (en positie) op de opgegeven plaats uit de lijst.                                                                                      |
| **`add-before!`** | `(positional-list<V P> V . P`<br>`→ positional-list<V P>)` | Voegt een waarde helemaal vooraan toe, of vóór een bepaalde positie als deze als parameter wordt meegegeven.                                                |
| **`add-after!`**  | `(positional-list<V P> V . P`<br>`→ positional-list<V P>)` | Voegt een waarde helemaal achteraan toe, of na een bepaalde positie als deze als parameter wordt meegegeven.                                                |

---

## Implementaties van de Positionele Lijst

De 4 implementaties zijn:
- vectorieel
- enkelgelinkt
- dubbelgelinkt
- dubbelgelinkt (verbeterd)

Hun implementatie verschilt afhankelijk van de representatie:
- **vectorieel**
- **headed list** (verschillende soorten headers)

### Representatie-afhankelijke vs. onafhankelijke procedures

Afhankelijk van de representatie verandert de implementatie van de aanmaak-, verificatie-, navigatie- en basismanipulatieprocedures:

- **Aanmaak & verificatie:** `new`, `from-scheme-list`, `positional-list?`, `length`, `empty?`, `full?`
- **Navigatie:** `first`, `last`, `has-next?`, `has-previous?`, `next`, `previous`
- **Basismanipulatie:** `peek`, `update!`
- **6 privé `attach`/`detach`-procedures:** `attach-first!`, `attach-middle!`, `attach-last!`, `detach-first!`, `detach-middle!`, `detach-last!`

> [!note] Waarom zijn `attach`/`detach` privé?
> Deze worden niet geëxporteerd omdat we niet willen dat de gebruiker van het ADT zaken kapot kan maken of het ADT kan omzeilen.

De rest van de procedures zijn opgebouwd uit deze hierboven en hebben dus allemaal **dezelfde implementatie**.

> [!example]- Algemene implementatie (Scheme)
> ```scheme
> (define-library (...-positional-list)
>   (export new from-scheme-list positional-list?
>           length empty? full? map for-each
>           first last has-next? has-previous? next previous
>           find update! delete! peek
>           add-before! add-after!)
>   (import (except (scheme base) length))  ; we willen niet dat length 2 keer komt
>   ;; name clash vermijden
>
>   (begin
>     ;; concrete representation
>     ...
>
>     ;; representation-specific helper procedures
>     (define (...) ...)
>
>     ;; representation-independent procedures
>     (define (from-scheme-list slst ==?) ...)
>     (define (map plst f ==?) ...)
>     (define (for-each plst f) ...)
>     (define (add-before! plst val . pos) ...)
>     (define (add-after! plst val . pos) ...)
>     (define (delete! plst pos) ...)
>     (define (find plst key) ...)
>
>     ;; representation-specific procedures
>     (define (new ==?) ...)
>     (define (length plst) ...)
>     (define (empty? plst) ...)
>     (define (full? plst) ...)
>     (define (first plst) ...)
>     (define (last plst) ...)
>     (define (has-next? plst pos) ...)
>     (define (has-previous? plst pos) ...)
>     (define (next plst pos) ...)
>     (define (previous plst pos) ...)
>     (define (peek plst pos) ...)
>     (define (update! plst pos val) ...)
>     (define (attach-first! plst val) ...)
>     (define (attach-middle! plst val pos) ...)
>     (define (attach-last! plst val) ...)
>     (define (detach-first! plst) ...)
>     (define (detach-last! plst pos) ...)
>     (define (detach-middle! plst pos) ...)))
> ```

## Procedures met representatie-onafhankelijke implementatie

> [!example]- `from-scheme-list` ($O(n)$)
> ```scheme
> (define (from-scheme-list slst ==?)
>   (define result (new ==?))
>   (if (null? slst)
>       result
>       (let for-all
>         ((orig (cdr slst))
>          (curr (first (add-after! result (car slst)))))
>         (cond
>           ((not (null? orig))
>            (add-after! result (car orig) curr)
>            (for-all (cdr orig) (next result curr)))
>           (else
>            result)))))
> ```

> [!example]- `for-each`
> ```scheme
> (define (for-each plst f)
>   (if (not (empty? plst))
>       (let for-all
>         ((curr (first plst)))
>         (f (peek plst curr))
>         (if (has-next? plst curr)
>             (for-all (next plst curr)))))
>   plst)
> ```

> [!example]- `map`
> ```scheme
> (define (map plst f ==?)
>   (define result (new ==?))
>   (if (empty? plst)
>       result
>       (let for-all
>         ((orig (first plst))
>          (curr (first
>                 (add-after! result (f (peek plst (first plst)))))))
>         (if (has-next? plst orig)
>             (for-all (next plst orig)
>                      (next (add-after! result
>                                        (f (peek plst (next plst orig)))
>                                        curr)
>                            curr))
>             result))))
> ```

> [!example]- `find` (sequentieel zoekalgoritme, $O(n)$)
> ```scheme
> (define (find plst key)
>   (define ==? (equality plst))
>   (if (empty? plst)
>       #f
>       (let sequential-search
>         ((curr (first plst)))
>         (cond
>           ((==? key (peek plst curr))
>            curr)
>           ((not (has-next? plst curr))
>            #f)
>           (else
>            (sequential-search (next plst curr)))))))
> ```

> [!example]- `find` met sentinel ($O(n)$)
> ```scheme
> ;; find with sentinel (representation-independent)
> (define (find plst key)
>   (if (empty? plst)
>       #f
>       (let ((==? (equality plst)))
>         (attach-last! plst key)
>         (let*
>             ((pos (let search-sentinel
>                     ((curr (first plst)))
>                     (if (==? (peek plst curr) key)
>                         curr
>                         (search-sentinel (next plst curr)))))
>              (res (if (has-next? plst pos)
>                       pos
>                       #f)))
>           (detach-last! plst (last plst))
>           res))))
> ```

> [!example]- `add-after!`
> ```scheme
> (define (add-after! plst val . pos)
>   (define optional? (not (null? pos)))
>   (cond
>     ((and (empty? plst) optional?)
>      (error "illegal position (add-after!)" plst))
>     ((not optional?)
>      (attach-last! plst val))
>     (else
>      (attach-middle! plst val (car pos))))
>   plst)
> ```

> [!example]- `add-before!`
> ```scheme
> (define (add-before! plst val . pos)
>   (define optional? (not (null? pos)))
>   (cond
>     ((and (empty? plst) optional?)
>      (error "illegal position (add-before!)" plst))
>     ((or (not optional?) (eq? (car pos) (first plst)))
>      (attach-first! plst val))
>     (else
>      (attach-middle! plst val (previous plst (car pos)))))
>   plst)
> ```

> [!example]- `delete!`
> ```scheme
> (define (delete! plst pos)
>   (cond
>     ((eq? pos (first plst))
>      (detach-first! plst))
>     ((not (has-next? plst pos))
>      (detach-last! plst pos))
>     (else
>      (detach-middle! plst pos)))
>   plst)
> ```

---

## 1. Vectoriële implementatie

> [!info] Representatie
> - **Record `positional-list`:** bevat 3 velden:
>   - `storage`: de vector met vaste grootte (`positional-list-size`)
>   - `size`: het huidige aantal elementen (tevens de eerste vrije index)
>   - `equality`: de gelijkheidsfunctie (`==?`)
> - **Positie `P`:** een gehele **index** (`0` t.e.m. `size - 1`).

### Belangrijke aandachtspunten 









### Tijdscomplexiteit

| Operatie | Complexiteit | Waarom? |
| :--- | :--- | :--- |
| `new`, `length`, `empty?`, `full?` | $O(1)$ | Direct veld lezen of aanmaken |
| `first`, `last`, `next`, `previous`, `has-next?`, `has-previous?` | $O(1)$ | Simpel rekenen met de index |
| `peek`, `update!` | $O(1)$ | Directe toegang via `vector-ref` / `vector-set!` |
| `attach-last!`, `detach-last!` | $O(1)$ | Enkel achteraan aanpassen, niets opschuiven |
| `attach-first!`, `attach-middle!`, `detach-first!`, `detach-middle!` | $O(n)$ | Elementen opschuiven met `storage-move-right` / `storage-move-left` |

### Code (representatie-specifiek)

> [!example]- Representatie & constructor (`new`)
> ```scheme
> ;; concrete representation
> (define positional-list-size 10)
>
> (define-record-type positional-list
>   (make v s e)
>   positional-list?
>   (v storage storage!)
>   (s size size!)
>   (e equality))
>
> ;; constructor (representation-specific)
> (define (new ==?) ;; je geeft een predikaat mee aan de constructor 
>   (make (make-vector positional-list-size) 0 ==?))
> ```

> [!example]- Hulpprocedures & `attach!` / `detach!`
> ```scheme
> ;; representation-specific helper procedures
> (define (storage-move-right vector i j)
>   (do ((idx j (- idx 1)))
>     ((< idx i))
>     (vector-set! vector (+ idx 1) (vector-ref vector idx))))
>
> (define (storage-move-left vector i j)
>   (do ((idx i (+ idx 1)))
>     ((> idx j))
>     (vector-set! vector (- idx 1) (vector-ref vector idx))))
>
> ;; representation-specific attach/detach procedures
> (define (attach-first! plst val)
>   (attach-middle! plst val -1))
>
> (define (attach-middle! plst val pos)
>   (define vect (storage plst))
>   (define free (size plst))
>   (storage-move-right vect (+ pos 1) (- free 1))
>   (vector-set! vect (+ pos 1) val)
>   (size! plst (+ free 1)))
>
> (define (attach-last! plst val)
>   (define vect (storage plst))
>   (define free (size plst))
>   (vector-set! vect free val)
>   (size! plst (+ free 1)))
>
> (define (detach-first! plst)
>   (detach-middle! plst 0))
>
> (define (detach-last! plst pos)
>   (define free (size plst))
>   (size! plst (- free 1)))
>
> (define (detach-middle! plst pos)
>   (define vect (storage plst))
>   (define free (size plst))
>   (storage-move-left vect (+ pos 1) (- free 1))
>   (size! plst (- free 1)))
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> (define (length plst)
>   (size plst))
>
> (define (empty? plst)
>   (= 0 (size plst)))
>
> (define (full? plst)
>   (= (size plst)
>      (vector-length (storage plst))))
>
> (define (first plst)
>   (if (= 0 (size plst))
>       (error "empty list (first)" plst)
>       0))
>
> (define (last plst)
>   (if (= 0 (size plst))
>       (error "empty list (last)" plst)
>       (- (size plst) 1)))
>
> (define (has-next? plst pos)
>   (< (+ pos 1) (size plst)))
>
> (define (has-previous? plst pos)
>   (< 0 pos))
>
> (define (next plst pos)
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (+ pos 1)))
>
> (define (previous plst pos)
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (- pos 1)))
>
> (define (peek plst pos)
>   (if (> pos (size plst))
>       (error "illegal position (peek)" plst)
>       (vector-ref (storage plst) pos)))
>
> (define (update! plst pos val)
>   (if (> pos (size plst))
>       (error "illegal position (update!)" plst)
>       (vector-set! (storage plst) pos val)))
> ```

---

## 2. Enkelgelinkte implementatie

> [!info] Representatie
> - **Record `positional-list`:** bevat 2 velden:
>   - `head`: verwijzing naar de eerste knoop (of `'()` bij een lege lijst)
>   - `equality`: de gelijkheidsfunctie (`==?`)
> - **Knoop (`list-node`):** een gewoon Scheme-paar (`cons`), met `car`/`set-car!` voor de waarde en `cdr`/`set-cdr!` voor de volgende knoop.
> - **Positie `P`:** een verwijzing naar een **knoop** (een `cons`-paar).

### Belangrijke aandachtspunten



### Tijdscomplexiteit

| Operatie | Complexiteit | Waarom? |
| :--- | :--- | :--- |
| `new`, `empty?`, `full?` | $O(1)$ | Direct veld lezen of `#f` teruggeven |
| `length` | $O(n)$ | Geen `size`-veld, dus alle knopen tellen |
| `first`, `next`, `has-next?`, `has-previous?` | $O(1)$ | Direct via `head` of `cdr` |
| `last`, `previous` | $O(n)$ | Moet vanaf `head` zoeken met `iter-from-head-until` |
| `peek`, `update!` | $O(1)$ | Direct `car` / `set-car!` op de knoop |
| `attach-first!`, `attach-middle!`, `detach-first!` | $O(1)$ | Enkel pointers herleggen op bekende positie |
| `attach-last!`, `detach-middle!`, `detach-last!` | $O(n)$ | Heeft `iter-from-head-until` nodig voor laatste knoop of voorganger |

### Code (representatie-specifiek)

> [!example]- Representatie & constructor (`new`)
> ```scheme
> ;; concrete representation
> (define-record-type positional-list
>   (make h e)
>   positional-list?
>   (h head head!)
>   (e equality))
>
> (define make-list-node cons)
> (define list-node-val car)
> (define list-node-val! set-car!)
> (define list-node-next cdr)
> (define list-node-next! set-cdr!)
>
> ;; constructor (representation-specific)
> (define (new ==?)
>   (make '() ==?))
> ```

> [!example]- Hulpprocedure & `attach!` / `detach!`
> ```scheme
> ;; representation-specific helper procedures
> (define (iter-from-head-until plst stop?)
>   (define frst (head plst))
>   (let chasing-pointers
>     ((prev '())
>      (next frst))
>     (if (stop? next)
>         prev
>         (chasing-pointers
>          next
>          (list-node-next next)))))
>
> (define (attach-first! plst val)
>   (define frst (head plst))
>   (define node (make-list-node val frst))
>   (head! plst node))
>
> (define (attach-middle! plst val pos)
>   (define next (list-node-next pos))
>   (define node (make-list-node val next))
>   (list-node-next! pos node))
>
> (define (attach-last! plst val)
>   (define last (iter-from-head-until plst null?))
>   (define node (make-list-node val '()))
>   (define frst (head plst))
>   (if (null? frst)
>       (head! plst node) ; last is also first
>       (list-node-next! last node)))
>
> (define (detach-first! plst)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (head! plst scnd))
>
> (define (detach-middle! plst pos)
>   (define next (list-node-next pos))
>   (define prev (iter-from-head-until
>                 plst
>                 (lambda (node) (eq? pos node))))
>   (list-node-next! prev next))
>
> (define (detach-last! plst pos)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (if (null? scnd) ; last is also first
>       (head! plst '())
>       (list-node-next! (iter-from-head-until
>                         plst
>                         (lambda (last) (not (has-next? plst last))))
>                        '())))
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> (define (length plst)
>   (let length-iter
>     ((curr (head plst))
>      (size 0))
>     (if (null? curr)
>         size
>         (length-iter (list-node-next curr) (+ size 1)))))
>
> (define (full? plst)
>   #f)
>
> (define (empty? plst)
>   (null? (head plst)))
>
> (define (first plst)
>   (if (null? (head plst))
>       (error "list empty (first)" plst)
>       (head plst)))
>
> (define (last plst)
>   (if (null? (head plst))
>       (error "list empty (last)" plst)
>       (iter-from-head-until plst null?)))
>
> (define (has-next? plst pos)
>   (not (null? (list-node-next pos))))
>
> (define (has-previous? plst pos)
>   (not (eq? pos (head plst))))
>
> (define (next plst pos)
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (list-node-next pos)))
>
> (define (previous plst pos)
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (iter-from-head-until plst (lambda (node) (eq? pos node)))))
>
> (define (update! plst pos val)
>   (list-node-val! pos val)
>   plst)
>
> (define (peek plst pos)
>   (list-node-val pos))
> ```

---

## 3. Dubbelgelinkte implementatie

> [!info] Representatie
> - **Record `list-node`:** bevat 3 velden:
>   - `val`: de waarde van het element
>   - `prev`: verwijzing naar de vorige knoop (of `'()`)
>   - `next`: verwijzing naar de volgende knoop (of `'()`)
> - **Record `positional-list`:** bevat 2 velden:
>   - `head`: verwijzing naar de eerste knoop (of `'()`)
>   - `equality`: de gelijkheidsfunctie (`==?`)
> - **Positie `P`:** een verwijzing naar een **`list-node`-record**.

### Belangrijke aandachtspunten






### Tijdscomplexiteit

| Operatie | Complexiteit | Waarom? |
| :--- | :--- | :--- |
| `new`, `empty?`, `full?` | $O(1)$ | Direct veld lezen of `#f` teruggeven |
| `length` | $O(n)$ | Nog geen `size`-veld in de header |
| `first`, `next`, `previous`, `has-next?`, `has-previous?` | $O(1)$ | Direct via `head`, `list-node-next` en `list-node-prev` |
| `last` | $O(n)$ | Nog geen `tail`-pointer in de header |
| `peek`, `update!` | $O(1)$ | Direct op het `list-node`-record |
| `attach-first!`, `attach-middle!`, `detach-first!`, `detach-middle!`, `detach-last!` | $O(1)$ | Directe toegang tot voorganger via `list-node-prev` |
| `attach-last!` | $O(n)$ | Moet nog steeds naar het einde wandelen met `iter-from-head-until` |

### Code (representatie-specifiek)

> [!example]- Representatie & constructor (`new`)
> ```scheme
> ;; concrete representation
> (define-record-type list-node
>   (make-list-node v p n)
>   list-node?
>   (v list-node-val list-node-val!)
>   (p list-node-prev list-node-prev!)
>   (n list-node-next list-node-next!))
>
> (define-record-type positional-list
>   (make h e)
>   positional-list?
>   (h head head!)
>   (e equality))
>
> ;; constructor (representation-specific)
> (define (new ==?)
>   (make '() ==?))
> ```

> [!example]- Hulpprocedure & `attach!` / `detach!`
> ```scheme
> ;; representation-specific helper procedures
> (define (iter-from-head-until plst stop?)
>   (define frst (head plst))
>   (let chasing-pointers
>     ((prev '())
>      (next frst))
>     (if (stop? next)
>         prev
>         (chasing-pointers next (list-node-next next)))))
>
> ;; representation-specific attach/detach procedures
> (define (attach-first! plst val)
>   (define frst (head plst))
>   (define node (make-list-node val '() frst))
>   (head! plst node)
>   (if (not (null? frst))
>       (list-node-prev! frst node)))
>
> (define (attach-middle! plst val pos)
>   (define next (list-node-next pos))
>   (define node (make-list-node val pos next))
>   (list-node-next! pos node)
>   (if (not (null? next))
>       (list-node-prev! next node)))
>
> (define (attach-last! plst val)
>   (define last (iter-from-head-until plst null?))
>   (define node (make-list-node val last '()))
>   (define frst (head plst))
>   (if (null? frst)
>       (head! plst node) ; last is also first
>       (list-node-next! last node)))
>
> (define (detach-first! plst)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (head! plst scnd)
>   (if (not (null? scnd))
>       (list-node-prev! scnd '())))
>
> (define (detach-middle! plst pos)
>   (define next (list-node-next pos))
>   (define prev (list-node-prev pos))
>   (list-node-next! prev next)
>   (list-node-prev! next prev))
>
> (define (detach-last! plst pos)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (if (null? scnd) ; last is also first
>       (head! plst '())
>       (list-node-next! (list-node-prev pos)
>                        '())))
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> (define (length plst)
>   (let length-iter
>     ((curr (head plst))
>      (size 0))
>     (if (null? curr)
>         size
>         (length-iter (list-node-next curr) (+ size 1)))))
>
> (define (full? plst)
>   #f)
>
> (define (empty? plst)
>   (null? (head plst)))
>
> (define (first plst)
>   (if (null? (head plst))
>       (error "list empty (first)" plst)
>       (head plst)))
>
> (define (last plst)
>   (if (null? (head plst))
>       (error "list empty (last)" plst)
>       (iter-from-head-until plst null?)))
>
> (define (has-next? plst pos)
>   (not (null? (list-node-next pos))))
>
> (define (has-previous? plst pos)
>   (not (eq? pos (head plst))))
>
> (define (next plst pos)
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (list-node-next pos)))
>
> (define (previous plst pos)
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (list-node-prev pos)))
>
> (define (update! plst pos val)
>   (list-node-val! pos val)
>   plst)
>
> (define (peek plst pos)
>   (list-node-val pos))
> ```

---

## 4. Dubbelgelinkte implementatie (verbeterd / augmented)

> [!info] Representatie
> - **Record `list-node`:** bevat 3 velden:
>   - `val`: de waarde van het element
>   - `next`: verwijzing naar de volgende knoop (of `'()`)
>   - `prev`: verwijzing naar de vorige knoop (of `'()`)
> - **Record `positional-list`:** uitgebreide header met 4 velden:
>   - `head`: verwijzing naar de eerste knoop (of `'()`)
>   - `tail`: verwijzing naar de laatste knoop (of `'()`)
>   - `size`: het huidige aantal elementen
>   - `equality`: de gelijkheidsfunctie (`==?`)
> - **Positie `P`:** een verwijzing naar een **`list-node`-record**.

### Belangrijke aandachtspunten 

### Tijdscomplexiteit

| Operatie | Complexiteit | Waarom? |
| :--- | :--- | :--- |
| `new`, `length`, `empty?`, `full?` | $O(1)$ | `length` leest direct `size` uit de header |
| `first`, `last`, `next`, `previous`, `has-next?`, `has-previous?` | $O(1)$ | Direct via `head`, `tail`, `next` en `prev` |
| `peek`, `update!` | $O(1)$ | Direct op het `list-node`-record |
| Alle 6 `attach!` / `detach!` | $O(1)$ | Direct pointers aanpassen + `head`, `tail` en `size` bijwerken |

### Code (representatie-specifiek)

> [!example]- Representatie & constructor (`new`)
> ```scheme
> ;; concrete representation
> (define-record-type list-node
>   (make-list-node v n p)
>   list-node?
>   (v list-node-val  list-node-val!)
>   (n list-node-next list-node-next!)
>   (p list-node-prev list-node-prev!))
>
> (define-record-type positional-list
>   (make h t s e)
>   positional-list?
>   (h head head!)
>   (t tail tail!)
>   (s size size!)
>   (e equality))
>
> ;; constructor (representation-specific)
> (define (new ==?)
>   (make '() '() 0 ==?))
> ```

> [!example]- `attach!` / `detach!`
> ```scheme
> ;; representation-specific attach/detach procedures
> (define (attach-first! plst val)
>   (define frst (head plst))
>   (define node (make-list-node val frst '()))
>   (head! plst node)
>   (if (not (null? frst))
>       (list-node-prev! frst node)
>       (tail! plst node)) ; first null => last null
>   (size! plst (+ 1 (size plst))))
>
> (define (attach-middle! plst val pos)
>   (define next (list-node-next pos))
>   (define node (make-list-node val next pos))
>   (list-node-next! pos node)
>   (if (not (null? next))
>       (list-node-prev! next node)
>       (tail! plst node)) ; next null => new last
>   (size! plst (+ 1 (size plst))))
>
> (define (attach-last! plst val)
>   (define last (tail plst))
>   (define node (make-list-node val '() last))
>   (define frst (head plst))
>   (if (null? frst) ; first is last
>       (head! plst node)
>       (list-node-next! last node))
>   (tail! plst node)
>   (size! plst (+ 1 (size plst))))
>
> (define (detach-first! plst)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (head! plst scnd)
>   (if (not (null? scnd))               ; first is the only one
>       (list-node-prev! scnd '())
>       (tail! plst '()))
>   (size! plst (- (size plst) 1)))
>
> (define (detach-middle! plst pos)
>   (define next (list-node-next pos))
>   (define prev (list-node-prev pos))
>   (list-node-next! prev next)
>   (list-node-prev! next prev)
>   (size! plst (- (size plst) 1)))
>
> (define (detach-last! plst pos)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (define last (tail plst))
>   (define penu (list-node-prev last))
>   (if (null? scnd) ; last is also first
>       (head! plst '())
>       (list-node-next! penu '()))
>   (tail! plst penu)
>   (size! plst (- (size plst) 1)))
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> (define (length plst)
>   (size plst))
>
> (define (full? plst)
>   #f)
>
> (define (empty? plst)
>   (null? (head plst)))
>
> (define (first plst)
>   (if (null? (head plst))
>       (error "list empty (first)" plst)
>       (head plst)))
>
> (define (last plst)
>   (if (null? (tail plst))
>       (error "list empty (last)" plst)
>       (tail plst)))
>
> (define (has-next? plst pos)
>   (not (null? (list-node-next pos))))
>
> (define (has-previous? plst pos)
>   (not (eq? pos (head plst))))
>
> (define (next plst pos)
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (list-node-next pos)))
>
> (define (previous plst pos)
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (list-node-prev pos)))
>
> (define (update! plst pos val)
>   (list-node-val! pos val)
>   plst)
>
> (define (peek plst pos)
>   (list-node-val pos))
> ```

---

## Vergelijking van de 4 implementaties

| Operatie | Vectorieel | Enkelgelinkt | Dubbelgelinkt | Dubbelgelinkt (verbeterd) |
| :--- | :---: | :---: | :---: | :---: |
| `length` | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| `first` / `next` | $O(1)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `last` | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| `previous` | $O(1)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| `peek` / `update!` | $O(1)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `attach-first!` | $O(n)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `attach-middle!` | $O(n)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `attach-last!` | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| `detach-first!` | $O(n)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `detach-middle!` | $O(n)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| `detach-last!` | $O(1)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| **Vaste grootte?** | Ja (`full?` kan `#t`) | Nee | Nee | Nee |
| **`find` met sentinel?** | Ja | Nee | Nee | Ja |
