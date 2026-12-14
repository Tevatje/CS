---
publish: true
title: Samenvatting AD1 H3 — Lineaire Datastructuren
description: Uitgebreide samenvatting en R7RS Scheme-implementaties van lineaire datastructuren — headed lijsten, enkel- en dubbelgelinkte lijsten, vectoren, positionele lijsten en ranked lists.
created: 2026-12-12
modified: 2026-12-14
tags:
  - AD1
  - samenvatting
  - scheme
  - datastructuren
---

*← Vorige hoofdstuk: [[Samenvatting Algo en Data H2|Hoofdstuk 2: Strings & Patroonherkenning]]*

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

| Procedure              | Proceduretype                                        | Beschrijving                                                                                                             |
| :--------------------- | :--------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **`new`**              | `((V V → boolean)`<br>`→ positional-list<V P>)`      | Maakt een nieuwe, lege positionele lijst aan en slaat de meegegeven gelijkheidsfunctie (comparator) op voor o.a. `find`. |
| **`from-scheme-list`** | `(pair (V V → boolean)`<br>`→ positional-list<V P>)` | Maakt een positionele lijst aan op basis van een gewone Scheme-lijst en een bijhorende gelijkheidsfunctie.               |
| **`positional-list?`** | `(any → boolean)`                                    | Controleert of een willekeurige Scheme-waarde een positionele lijst is.                                                  |
| **`length`**           | `(positional-list<V P> → number)`                    | Geeft het aantal elementen in de lijst terug.                                                                            |
| **`empty?`**           | `(positional-list<V P> → boolean)`                   | Controleert of de lijst leeg is.                                                                                         |
| **`full?`**            | `(positional-list<V P> → boolean)`                   | Controleert of de lijst vol is.                                                                                          |

### 2. Navigatie

| Procedure           | Proceduretype                             | Beschrijving                                                           |
| :------------------ | :---------------------------------------- | :--------------------------------------------------------------------- |
| **`first`**         | `(positional-list<V P> → P)`              | Geeft de **eerste positie** van een niet-lege lijst terug. (0)         |
| **`last`**          | `(positional-list<V P> → P)`              | Geeft de **laatste positie** van een niet-lege lijst terug.            |
| **`has-next?`**     | `(positional-list<V P> P`<br>`→ boolean)` | Controleert of er nog een positie volgt na de opgegeven positie.       |
| **`has-previous?`** | `(positional-list<V P> P`<br>`→ boolean)` | Controleert of er nog een positie voorafgaat aan de opgegeven positie. |
| **`next`**          | `(positional-list<V P> P → P)`            | Geeft de positie terug die volgt op de opgegeven positie.              |
| **`previous`**      | `(positional-list<V P> P → P)`            | Geeft de positie terug die voorafgaat aan de opgegeven positie.        |

### 3. Doorlopen (iteratie)

| Procedure      | Proceduretype                                                                         | Beschrijving                                                                                                                                                                                            |
| :------------- | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **`for-each`** | `(positional-list<V P> (V → any)`<br>`→ positional-list<V P>)`                        | Doorloopt de lijst van voor naar achter en past de meegegeven procedure toe op elk element (voor neveneffecten; past de lijst zelf niet aan en geeft `plst` terug).                                    |
| **`map`**      | `(positional-list<V P> (V → V')`<br>`(V' V' → boolean)`<br>`→ positional-list<V' P>)` | Doorloopt de lijst en past de functie toe op elk element, maar geeft een **nieuwe** positionele lijst terug met de getransformeerde waarden en een nieuwe gelijkheidsfunctie voor dat nieuwe type `V'`. |

### 4. Zoeken, lezen & aanpassen

| Procedure         | Proceduretype                                              | Beschrijving                                                                                                                                                    |
| :---------------- | :--------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`find`**        | `(positional-list<V P> V`<br>`→ P ∪ {#f})`                 | Zoekt naar het opgegeven element met behulp van de opgeslagen gelijkheidsfunctie en geeft de bijhorende **positie** terug, of `#f` als het niet gevonden wordt. |
| **`peek`**        | `(positional-list<V P> P → V)`                             | Leest de waarde op de opgegeven positie zonder die te verwijderen.                                                                                              |
| **`update!`**     | `(positional-list<V P> P V`<br>`→ positional-list<V P>)`   | Overschrijft de waarde op de opgegeven positie met een nieuwe waarde.                                                                                           |
| **`delete!`**     | `(positional-list<V P> P`<br>`→ positional-list<V P>)`     | Verwijdert de waarde (en positie) op de opgegeven plaats uit de lijst. (de rest schuift op)                                                                     |
| **`add-before!`** | `(positional-list<V P> V . P`<br>`→ positional-list<V P>)` | Voegt een waarde helemaal vooraan toe, of vóór een bepaalde positie als deze als parameter wordt meegegeven.                                                    |
| **`add-after!`**  | `(positional-list<V P> V . P`<br>`→ positional-list<V P>)` | Voegt een waarde helemaal achteraan toe, of na een bepaalde positie als deze als parameter wordt meegegeven.                                                    |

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

- **Aanmaak & verificatie:** `new`, `positional-list?`, `length`, `empty?`, `full?`
- **Navigatie:** `first`, `last`, `has-next?`, `has-previous?`, `next`, `previous`
- **Basismanipulatie:** `peek`, `update!`
- **6 privé `attach!`/`detach!`-procedures:** `attach-first!`, `attach-middle!`, `attach-last!`, `detach-first!`, `detach-middle!`, `detach-last!`

> [!note] Waarom zijn `attach!`/`detach!` privé?
> Deze worden niet geëxporteerd omdat we niet willen dat de gebruiker van het ADT zaken kapot kan maken of het ADT kan omzeilen.

De overige procedures (`from-scheme-list`, `map`, `for-each`, `find`, `add-before!`, `add-after!`, `delete!`) zijn opgebouwd uit bovenstaande procedures en hebben dus voor alle implementaties **dezelfde implementatie**.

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

### Procedures met representatie-onafhankelijke implementatie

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
>   - `equality`: de gelijkheidsfunctie (`==?`), een predicaat dat twee waarden vergelijkt op gelijkheid (afhankelijk van het type waarden in de lijst, bv. `=`, `eq?` of `string=?`)
> - **Positie `P`:** een gehele **index** (`0` t.e.m. `size - 1`).

### Belangrijke aandachtspunten

- Een instantie wordt aangemaakt door middel van de constructor `new`, die een gelijkheidspredicaat (`==?`) als argument krijgt. De grootte van `storage` ligt op voorhand vast in een aparte variabele (`positional-list-size`).
- `storage` is de eigenlijke vector waarin we de waarden opslaan; `size` geeft aan welke plaatsen in `storage` bezet zijn (en dus welke indices geldig zijn of aangepast mogen worden, wat belangrijk is voor de `attach!`/`detach!`-hulpprocedures).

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
> (define positional-list-size 10) ;; op voorhand bepaald hoe groot de vector mag zijn
>
> (define-record-type positional-list
>   (make v s e)
>   positional-list?
>   (v storage storage!)
>   (s size size!)
>   (e equality))
>
> ;; constructor (representation-specific)
> (define (new ==?) ;; je geeft een predicaat mee aan de constructor
>   (make (make-vector positional-list-size) 0 ==?))
> ```

> [!example]- Hulpprocedures & `attach!` / `detach!`
> ```scheme
> ;; representation-specific helper procedures
> (define (storage-move-right vector i j) ;; elk element in interval [i, j] een plaats naar rechts
>   (do ((idx j (- idx 1)))
>     ((< idx i))
>     (vector-set! vector (+ idx 1) (vector-ref vector idx))))
>
> (define (storage-move-left vector i j) ;; elk element in interval [i, j] een plaats naar links
>   (do ((idx i (+ idx 1)))
>     ((> idx j))
>     (vector-set! vector (- idx 1) (vector-ref vector idx))))
>
> ;; representation-specific attach/detach procedures
> (define (attach-first! plst val) ;; voegt een nieuw element vooraan toe (op index 0)
>   (attach-middle! plst val -1))
>
> (define (attach-middle! plst val pos) ;; plaatst een waarde na positie pos in de vector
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
> (define (detach-last! plst pos) ;; verlaagt size met 1, zodat de laatste plaats weer vrijkomt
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
>   (size plst)) ;; gewoon een accessor van het record-type
>
> (define (empty? plst)
>   (= 0 (size plst))) ;; controleert of de lijst leeg is (size = 0)
>
> (define (full? plst)
>   (= (size plst)
>      (vector-length (storage plst))))
>
> (define (first plst) ;; geeft de positie van het eerste element terug (steeds 0), tenzij de lijst leeg is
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
> (define (peek plst pos) ;; leest het element in storage op positie pos
>   (if (> pos (size plst))
>       (error "illegal position (peek)" plst)
>       (vector-ref (storage plst) pos)))
>
> (define (update! plst pos val)
>   (if (> pos (size plst)) ;; positie mag niet voorbij size liggen (size geeft de bezette plaatsen aan)
>       (error "illegal position (update!)" plst)
>       (vector-set! (storage plst) pos val)))
> ```

> [!summary] Voor- en nadelen
> - **Nadeel:** de grootte van `storage` moet op voorhand bepaald worden.
> - **Voordeel:** navigatie en toegang op positie zijn snel ($O(1)$).
> - **Nadeel:** elementen toevoegen of verwijderen is traag ($O(n)$), behalve achteraan ($O(1)$).

---

## 2. Enkelgelinkte implementatie

> [!info] Representatie
> - **Record `positional-list`:** bevat 2 velden:
>   - `head`: verwijzing naar de eerste knoop (of `'()` bij een lege lijst)
>   - `equality`: de gelijkheidsfunctie (`==?`)
> - **Knoop (`list-node`):** een gewoon Scheme-paar (`cons`), met `car`/`set-car!` voor de waarde en `cdr`/`set-cdr!` voor de volgende knoop.
> - **Positie `P`:** een verwijzing naar een **knoop** (een `cons`-paar).

### Belangrijke aandachtspunten

- **Dynamische grootte (hoge flexibiliteit):** de lijst heeft geen vaste bovengrens (`full?` geeft altijd `#f` terug).
- **Geen `size`- of `tail`-veld:** daardoor moeten `length`, `last` en `attach-last!` de volledige lijst doorlopen ($O(n)$).
- **Enkel voorwaartse links (`cdr`):** achterwaartse navigatie en toevoegen/verwijderen zijn in het algemeen traag — voor `previous`, `detach-middle!` en `detach-last!` is telkens `iter-from-head-until` nodig ($O(n)$).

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
> (define-record-type positional-list ;; header met enkel head en het gelijkheidspredicaat (geen size!)
>   (make h e)
>   positional-list?
>   (h head head!)
>   (e equality))
>
> ;; een node is gewoon een Scheme-paar (cons): car = waarde, cdr = volgende node
> (define make-list-node cons)
> (define list-node-val car)
> (define list-node-val! set-car!)
> (define list-node-next cdr)
> (define list-node-next! set-cdr!)
>
> ;; constructor (representation-specific)
> (define (new ==?) ;; je geeft een predicaat mee, head start leeg ('())
>   (make '() ==?))
> ```

> [!example]- Hulpprocedure & `attach!` / `detach!`
> ```scheme
> ;; representation-specific helper procedures
> (define (iter-from-head-until plst stop?) ;; loopt met twee pointers (prev en next) vanaf head tot stop? waar is op next, en geeft dan prev terug; werkt eigenlijk als herhaald cdr toepassen (bv. cdddr)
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
> (define (attach-first! plst val) ;; maakt een nieuwe knoop die naar de oude eerste wijst, en zet head daarop
>   (define frst (head plst))
>   (define node (make-list-node val frst))
>   (head! plst node))
>
> (define (attach-middle! plst val pos) ;; hangt een nieuwe knoop net na pos tussen pos en zijn oude next
>   (define next (list-node-next pos))
>   (define node (make-list-node val next))
>   (list-node-next! pos node))
>
> (define (attach-last! plst val) ;; zoekt eerst de laatste knoop op en hangt de nieuwe knoop erachter
>   (define last (iter-from-head-until plst null?))
>   (define node (make-list-node val '()))
>   (define frst (head plst))
>   (if (null? frst)
>       (head! plst node) ;; als de lijst leeg is, wordt deze meteen ook de eerste
>       (list-node-next! last node)))
>
> (define (detach-first! plst) ;; we slaan de eerste knoop gewoon over door head op de tweede te zetten
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (head! plst scnd))
>
> (define (detach-middle! plst pos) ;; zoekt de knoop voor pos op en laat die direct naar de knoop na pos wijzen
>   (define next (list-node-next pos))
>   (define prev (iter-from-head-until
>                 plst
>                 (lambda (node) (eq? pos node))))
>   (list-node-next! prev next))
>
> (define (detach-last! plst pos) ;; maakt de lijst leeg als er maar 1 element is, anders zet je next van de voorlaatste op '()
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (if (null? scnd) ;; laatste is ook de enige knoop
>       (head! plst '())
>       (list-node-next! (iter-from-head-until
>                         plst
>                         (lambda (last) (not (has-next? plst last))))
>                        '())))
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> (define (length plst) ;; geen size-veld, dus we moeten alle knopen aflopen en tellen
>   (let length-iter
>     ((curr (head plst))
>      (size 0))
>     (if (null? curr)
>         size
>         (length-iter (list-node-next curr) (+ size 1)))))
>
> (define (full? plst) ;; een gelinkte lijst raakt nooit vol
>   #f)
>
> (define (empty? plst) ;; lijst is leeg als head '() is
>   (null? (head plst)))
>
> (define (first plst) ;; geeft de eerste knoop terug, tenzij de lijst leeg is
>   (if (null? (head plst))
>       (error "list empty (first)" plst)
>       (head plst)))
>
> (define (last plst) ;; geen tail-pointer, dus vanaf head doorlopen tot het einde ('())
>   (if (null? (head plst))
>       (error "list empty (last)" plst)
>       (iter-from-head-until plst null?)))
>
> (define (has-next? plst pos) ;; zolang cdr niet '() is, volgt er nog een knoop
>   (not (null? (list-node-next pos))))
>
> (define (has-previous? plst pos) ;; enkel de eerste knoop (head) heeft geen vorige
>   (not (eq? pos (head plst))))
>
> (define (next plst pos) ;; gewoon de volgende knoop (cdr) teruggeven als die bestaat
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (list-node-next pos)))
>
> (define (previous plst pos) ;; we kunnen niet achteruit, dus we itereren weer vanaf head door de lijst en vergelijken elke knoop tot we pos tegenkomen
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (iter-from-head-until plst (lambda (node) (eq? pos node)))))
>
> (define (update! plst pos val) ;; waarde van de knoop overschrijven met set-car! en de lijst teruggeven
>   (list-node-val! pos val)
>   plst)
>
> (define (peek plst pos) ;; gewoon car van de knoop lezen
>   (list-node-val pos))
> ```

> [!note] Let op: wat is een positie hier?
> Omdat elke knoop een gewoon `cons`-paar is, is een positie (`pos`) in feite een verwijzing naar de deellijst vanaf die bepaalde positie.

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

- **Tweerichtingsverkeer (`prev` en `next`):** elke knoop kent ook zijn voorganger, waardoor navigatie en aanpassingen zeer snel zijn (`previous`, `detach-middle!` en `detach-last!` worden $O(1)$ — bijna alles is nu $O(1)$, met grote flexibiliteit).
- **Nog steeds geen `tail` of `size` in de header:** daarom blijven `length`, `last` en `attach-last!` nog steeds $O(n)$ (via `iter-from-head-until` of tellen vanaf `head`).
- **Extra pointerbeheer:** bij elke `attach!`- en `detach!`-operatie moeten zowel `next`- als `prev`-verwijzingen correct bijgewerkt worden (met aandacht voor lege buurknopen).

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
> ;; we gebruiken nu een eigen record voor een knoop (geen gewoon cons-paar meer),
> ;; want elke knoop moet 3 dingen bijhouden: waarde (v), vorige knoop (p) en volgende knoop (n)
> ;; let op de volgorde bij make-list-node: (val prev next)
> (define-record-type list-node
>   (make-list-node v p n)
>   list-node?
>   (v list-node-val list-node-val!)
>   (p list-node-prev list-node-prev!)
>   (n list-node-next list-node-next!))
>
> ;; de header blijft hetzelfde als bij enkelgelinkt: enkel head en het gelijkheidspredicaat
> ;; (dus nog steeds geen tail en geen size!)
> (define-record-type positional-list
>   (make h e)
>   positional-list?
>   (h head head!)
>   (e equality))
>
> ;; constructor (representation-specific)
> (define (new ==?) ;; je geeft het gelijkheidspredicaat mee; head start als lege lijst ('())
>   (make '() ==?))
> ```

> [!example]- Hulpprocedure & `attach!` / `detach!`
> ```scheme
> ;; representation-specific helper procedures
> ;; zelfde chasing-pointers truc als bij enkelgelinkt: twee pointers (prev en next) lopen vanaf head
> ;; samen door de lijst tot stop? waar is op next, en dan geeft hij prev terug.
> ;; we hebben deze hier nog steeds nodig voor last en attach-last!, omdat er nog geen tail-pointer is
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
> ;; voegt een nieuwe knoop helemaal vooraan toe:
> ;; de nieuwe knoop heeft geen vorige ('()) en wijst vooruit naar de oude eerste (frst)
> (define (attach-first! plst val)
>   (define frst (head plst))
>   (define node (make-list-node val '() frst))
>   (head! plst node)                 ;; head wijst nu naar de nieuwe knoop
>   (if (not (null? frst))            ;; als de lijst niet leeg was, moet de oude eerste knoop
>       (list-node-prev! frst node))) ;; ook terugwijzen (prev) naar onze nieuwe eerste knoop
>
> ;; hangt een nieuwe knoop net na pos tussen pos en zijn oude buur (next)
> (define (attach-middle! plst val pos)
>   (define next (list-node-next pos))
>   (define node (make-list-node val pos next)) ;; prev wordt pos, next wordt de oude next
>   (list-node-next! pos node)                  ;; pos wijst vooruit naar de nieuwe knoop
>   (if (not (null? next))                      ;; als pos niet de laatste knoop was, moet de knoop erna
>       (list-node-prev! next node)))           ;; ook terugwijzen (prev) naar de nieuwe knoop
>
> ;; voegt een nieuwe knoop achteraan toe: omdat we nog geen tail hebben, moeten we eerst
> ;; helemaal vanaf head naar de laatste knoop wandelen met iter-from-head-until (O(n))
> (define (attach-last! plst val)
>   (define last (iter-from-head-until plst null?))
>   (define node (make-list-node val last '())) ;; prev wordt de oude laatste knoop, next wordt '()
>   (define frst (head plst))
>   (if (null? frst)
>       (head! plst node)             ;; was de lijst leeg, dan wordt dit meteen de eerste knoop (head)
>       (list-node-next! last node))) ;; anders hangen we de nieuwe knoop achter de oude laatste
>
> ;; verwijdert de eerste knoop door head gewoon door te schuiven naar de tweede knoop (scnd)
> (define (detach-first! plst)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (head! plst scnd)                 ;; eerste knoop valt eruit
>   (if (not (null? scnd))            ;; als er nog een tweede knoop overblijft, mag die niet meer
>       (list-node-prev! scnd '())))  ;; terugwijzen naar de verwijderde knoop, dus prev op '() zetten
>
> ;; groot voordeel t.o.v. enkelgelinkt: geen iter-from-head-until meer nodig!
> ;; we kennen zowel prev als next direct via pos en knopen ze in beide richtingen aan elkaar (O(1))
> (define (detach-middle! plst pos)
>   (define next (list-node-next pos))
>   (define prev (list-node-prev pos))
>   (list-node-next! prev next)       ;; voorganger wijst nu rechtstreeks naar opvolger
>   (list-node-prev! next prev))      ;; opvolger wijst nu rechtstreeks terug naar voorganger
>
> ;; ook detach-last! wordt O(1) dankzij de prev-pointer (we moeten de voorlaatste niet meer zoeken)
> (define (detach-last! plst pos)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (if (null? scnd)                  ;; als er maar 1 knoop in de lijst zat (laatste is ook eerste)
>       (head! plst '())              ;; dan wordt de hele lijst gewoon leeg
>       (list-node-next! (list-node-prev pos) ;; anders springen we direct naar de voorlaatste knoop
>                        '())))               ;; en zetten zijn next op '() zodat pos losgekoppeld is
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> ;; nog steeds geen size-veld in de header, dus we moeten nog altijd alle knopen aflopen en tellen (O(n))
> (define (length plst)
>   (let length-iter
>     ((curr (head plst))
>      (size 0))
>     (if (null? curr)
>         size
>         (length-iter (list-node-next curr) (+ size 1)))))
>
> (define (full? plst) ;; gelinkte lijst kan blijven groeien, dus nooit vol
>   #f)
>
> (define (empty? plst) ;; lijst is leeg wanneer head '() is
>   (null? (head plst)))
>
> (define (first plst) ;; geeft de eerste knoop (head) terug, tenzij de lijst leeg is
>   (if (null? (head plst))
>       (error "list empty (first)" plst)
>       (head plst)))
>
> ;; nog steeds geen tail in de header, dus we moeten nog altijd helemaal vanaf head lopen (O(n))
> (define (last plst)
>   (if (null? (head plst))
>       (error "list empty (last)" plst)
>       (iter-from-head-until plst null?)))
>
> (define (has-next? plst pos) ;; er is nog een volgende knoop zolang het next-veld niet '() is
>   (not (null? (list-node-next pos))))
>
> (define (has-previous? plst pos) ;; enkel de eerste knoop (head) heeft geen voorganger
>   (not (eq? pos (head plst))))
>
> (define (next plst pos) ;; geeft direct de volgende knoop terug via het next-veld van het record (O(1))
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (list-node-next pos)))
>
> ;; groot verschil met enkelgelinkt: we kunnen nu achteruit!
> ;; je hoeft niet meer vanaf head te itereren, maar leest gewoon direct list-node-prev uit (O(1))
> (define (previous plst pos)
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (list-node-prev pos)))
>
> (define (update! plst pos val) ;; overschrijft het val-veld rechtstreeks in het record en geeft plst terug
>   (list-node-val! pos val)
>   plst)
>
> (define (peek plst pos) ;; leest gewoon het val-veld van het list-node-record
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

- **Uitgebreide header (`tail` en `size`):** alle basisoperaties (`length`, `last` en alle 6 `attach!`/`detach!`-procedures) verlopen nu in $O(1)$ — supersnel en flexibel, en `iter-from-head-until` is overbodig.
- **Randgevallen bewaken:** bij elke `attach!`/`detach!` moeten `head`, `tail` en `size` consistent blijven (bijvoorbeeld bij invoegen in een lege lijst of verwijderen van het enige element).
- **Geschikt voor `find` met sentinel:** doordat `attach-last!` en `detach-last!` beide $O(1)$ zijn, kan de sentinel-variant van `find` efficiënt gebruikt worden.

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
> ;; zelfde 3 velden als bij de gewone dubbelgelinkte lijst, maar LET OP de volgorde van de argumenten:
> ;; hier is make-list-node (val next prev), terwijl dat bij implementatie 3 (val prev next) was!
> (define-record-type list-node
>   (make-list-node v n p)
>   list-node?
>   (v list-node-val  list-node-val!)
>   (n list-node-next list-node-next!)
>   (p list-node-prev list-node-prev!))
>
> ;; de grote upgrade zit in de header: we voegen tail (laatste knoop) en size (lengte) toe
> ;; daardoor moeten we nergens meer door de lijst lopen en verdwijnt iter-from-head-until helemaal
> (define-record-type positional-list
>   (make h t s e)
>   positional-list?
>   (h head head!)
>   (t tail tail!)
>   (s size size!)
>   (e equality))
>
> ;; constructor (representation-specific)
> ;; start met een lege head ('()), een lege tail ('()), size 0 en het gelijkheidspredicaat
> (define (new ==?)
>   (make '() '() 0 ==?))
> ```

> [!example]- `attach!` / `detach!`
> ```scheme
> ;; representation-specific attach/detach procedures
> ;; let op: vanaf nu moeten we bij ELKE attach! en detach! niet alleen prev/next en head juist zetten,
> ;; maar ook opletten dat tail en size altijd up-to-date blijven!
>
> ;; voegt een nieuwe knoop vooraan toe: next wordt de oude eerste (frst), prev wordt '()
> (define (attach-first! plst val)
>   (define frst (head plst))
>   (define node (make-list-node val frst '()))
>   (head! plst node)
>   (if (not (null? frst))
>       (list-node-prev! frst node) ;; lijst was niet leeg: oude eerste wijst nu terug naar nieuwe knoop
>       (tail! plst node))          ;; lijst was WEL leeg: de nieuwe eerste knoop is meteen ook de laatste (tail)!
>   (size! plst (+ 1 (size plst)))) ;; niet vergeten: lengte met 1 verhogen
>
> ;; hangt een nieuwe knoop net na pos tussen pos en zijn oude next
> (define (attach-middle! plst val pos)
>   (define next (list-node-next pos))
>   (define node (make-list-node val next pos)) ;; next wordt oude next, prev wordt pos
>   (list-node-next! pos node)                  ;; pos wijst nu vooruit naar de nieuwe knoop
>   (if (not (null? next))
>       (list-node-prev! next node)             ;; er zat nog een knoop na pos: diens prev wijst nu naar node
>       (tail! plst node))                      ;; next was '(), dus pos was de laatste -> node wordt de nieuwe tail!
>   (size! plst (+ 1 (size plst))))             ;; lengte met 1 verhogen
>
> ;; grote winst t.o.v. implementatie 3: attach-last! is nu O(1) dankzij de tail-pointer!
> ;; we halen de laatste knoop direct uit de header zonder door de lijst te moeten wandelen
> (define (attach-last! plst val)
>   (define last (tail plst))
>   (define node (make-list-node val '() last)) ;; next is '(), prev is de oude laatste knoop
>   (define frst (head plst))
>   (if (null? frst)
>       (head! plst node)           ;; lijst was leeg: nieuwe knoop wordt ook head (eerste = laatste)
>       (list-node-next! last node)) ;; lijst was niet leeg: oude laatste wijst vooruit naar node
>   (tail! plst node)               ;; tail schuift altijd op naar de nieuwe laatste knoop
>   (size! plst (+ 1 (size plst)))) ;; lengte met 1 verhogen
>
> ;; verwijdert de eerste knoop door head op de tweede knoop (scnd) te zetten
> (define (detach-first! plst)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (head! plst scnd)
>   (if (not (null? scnd))
>       (list-node-prev! scnd '())  ;; er blijft nog een knoop over: zijn prev wordt '()
>       (tail! plst '()))           ;; er was maar 1 knoop: lijst is nu leeg, dus tail moet ook '() worden!
>   (size! plst (- (size plst) 1))) ;; lengte met 1 verlagen
>
> ;; knipt een knoop ergens in het midden los door zijn voorganger en opvolger direct aan elkaar te koppelen
> ;; head en tail veranderen hier niet (want het gaat om een middelste knoop)
> (define (detach-middle! plst pos)
>   (define next (list-node-next pos))
>   (define prev (list-node-prev pos))
>   (list-node-next! prev next)     ;; voorganger wijst over pos heen naar opvolger
>   (list-node-prev! next prev)     ;; opvolger wijst over pos heen terug naar voorganger
>   (size! plst (- (size plst) 1))) ;; lengte met 1 verlagen
>
> ;; verwijdert de laatste knoop in O(1): we springen direct naar tail en pakken zijn voorganger (penu)
> (define (detach-last! plst pos)
>   (define frst (head plst))
>   (define scnd (list-node-next frst))
>   (define last (tail plst))
>   (define penu (list-node-prev last)) ;; penu = penultimate = de voorlaatste knoop (of '() als er maar 1 knoop was)
>   (if (null? scnd)
>       (head! plst '())            ;; er was maar 1 knoop (laatste is ook eerste): lijst wordt leeg
>       (list-node-next! penu '())) ;; anders koppelen we last los door next van de voorlaatste op '() te zetten
>   (tail! plst penu)               ;; tail schuift 1 knoop terug naar penu (en wordt '() als de lijst leeg was)
>   (size! plst (- (size plst) 1))) ;; lengte met 1 verlagen
> ```

> [!example]- Inspectie, navigatie & basismanipulatie
> ```scheme
> ;; grote winst: we moeten geen knopen meer tellen, we lezen gewoon direct het size-veld uit (O(1))
> (define (length plst)
>   (size plst))
>
> (define (full? plst) ;; gelinkte lijst raakt nooit vol
>   #f)
>
> (define (empty? plst) ;; lijst is leeg als head '() is (of als size = 0)
>   (null? (head plst)))
>
> (define (first plst) ;; direct head uitlezen in O(1), tenzij de lijst leeg is
>   (if (null? (head plst))
>       (error "list empty (first)" plst)
>       (head plst)))
>
> ;; grote winst: geen iter-from-head-until meer, we lezen gewoon direct tail uit de header (O(1))
> (define (last plst)
>   (if (null? (tail plst))
>       (error "list empty (last)" plst)
>       (tail plst)))
>
> (define (has-next? plst pos) ;; er volgt nog een knoop zolang next niet '() is
>   (not (null? (list-node-next pos))))
>
> (define (has-previous? plst pos) ;; enkel de eerste knoop (head) heeft geen voorganger
>   (not (eq? pos (head plst))))
>
> (define (next plst pos) ;; geeft direct het next-veld van de knoop terug (O(1))
>   (if (not (has-next? plst pos))
>       (error "list has no next (next)" plst)
>       (list-node-next pos)))
>
> (define (previous plst pos) ;; geeft direct het prev-veld van de knoop terug (O(1))
>   (if (not (has-previous? plst pos))
>       (error "list has no previous (previous)" plst)
>       (list-node-prev pos)))
>
> (define (update! plst pos val) ;; overschrijft het val-veld rechtstreeks in de knoop en geeft plst terug
>   (list-node-val! pos val)
>   plst)
>
> (define (peek plst pos) ;; leest gewoon het val-veld van de knoop
>   (list-node-val pos))
> ```

---

## Vergelijking & Conclusie

### Tijdscomplexiteit per implementatie

| Operatie | Vectorieel | Enkelgelinkt | Dubbelgelinkt | Dubbelgelinkt (verbeterd) |
| :--- | :---: | :---: | :---: | :---: |
| `length` | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| `first`, `next`, `has-next?`, `has-previous?` | $O(1)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `last` | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| `previous` | $O(1)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| `peek`, `update!` | $O(1)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| `add-before!` | $O(n)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| `add-after!` | $O(n)$ | $O(1)^*$ | $O(1)^*$ | $O(1)$ |
| `delete!` | $O(n)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| `find` | $O(n)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| *(Privé)* `attach-first!`, `attach-middle!` | $O(n)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| *(Privé)* `attach-last!` | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| *(Privé)* `detach-first!` | $O(n)$ | $O(1)$ | $O(1)$ | $O(1)$ |
| *(Privé)* `detach-middle!` | $O(n)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| *(Privé)* `detach-last!` | $O(1)$ | $O(n)$ | $O(1)$ | $O(1)$ |
| **Vaste grootte?** | Ja (`full?` kan `#t`) | Nee | Nee | Nee |
| **`find` met sentinel?** | Ja | Nee | Nee | Ja |

*\* Bij enkelgelinkt en dubbelgelinkt is `add-after!` $O(1)$ wanneer je een positie meegeeft (via `attach-middle!`), maar $O(n)$ zonder optionele positie (achteraan toevoegen via `attach-last!`).*

> [!important] Let op
> **`find` blijft $O(n)$ in elke implementatie!**
> *(De verbeterde dubbelgelinkte lijst is de ultieme opslagdatastructuur zolang je niet moet zoeken.)*

### Gemeenschappelijke (representatie-onafhankelijke) operaties

| Operatie | Complexiteit |
| :--- | :---: |
| `from-scheme-list` | $O(n)$ |
| `map` | $O(n)$ |
| `for-each` | $O(n)$ |
| `find` | $O(n)$ |
| `delete!` | $O(\max(f_{\text{detach-first!}}, f_{\text{detach-last!}}, f_{\text{detach-middle!}}))$ |
| `add-before!` | $O(\max(f_{\text{attach-first!}}, f_{\text{previous}}, f_{\text{attach-middle!}}))$ |
| `add-after!` | $O(\max(f_{\text{attach-middle!}}, f_{\text{attach-last!}}))$ |

### De grote verschillen op een rij

> [!summary] Evolutie & afwegingen tussen de 4 implementaties
>
> 1. **Vectorieel vs. Gelinkt (vaste array vs. losse knopen)**
>    - **Capaciteit:** bij een vector moet je de maximale grootte (`positional-list-size`) op voorhand vastleggen (`full?` kan `#t` worden). Alle gelinkte versies groeien en krimpen dynamisch (`full?` is altijd `#f`).
>    - **Positie `P` & aanpassen:** bij een vector is een positie een **index** (getal): navigeren is simpel rekenen (`+ 1` / `- 1`), maar vooraan of in het midden toevoegen of verwijderen vereist **opschuiven** van elementen ($O(n)$). Bij gelinkte lijsten is een positie een **verwijzing naar een knoop**, zodat je enkel pointers moet herleggen.
>
> 2. **Enkelgelinkt → Dubbelgelinkt (toevoegen van `prev` per knoop)**
>    - Een knoop is geen gewoon `cons`-paar meer, maar een `list-node`-record met zowel `next` als `prev`.
>    - **Grote winst:** je kan nu achteruit bewegen zonder vanaf `head` te moeten zoeken (`iter-from-head-until`). Daardoor verbeteren **`previous`**, **`detach-middle!`** en **`detach-last!`** (en dus ook `delete!` en `add-before!`) van $O(n)$ naar **$O(1)$**.
>    - **Wat blijft traag:** omdat de header nog geen `tail` of `size` bijhoudt, blijven `length`, `last` en `attach-last!` nog $O(n)$.
>
> 3. **Dubbelgelinkt → Dubbelgelinkt verbeterd / augmented (uitbreiden van de header)**
>    - De header krijgt twee extra velden: **`tail`** (verwijzing naar de laatste knoop) en **`size`** (aantal elementen).
>    - **Grote winst:** de laatste overblijvende $O(n)$-operaties (**`length`**, **`last`** en **`attach-last!`**) worden nu ook **$O(1)$**. Daardoor verlopen **alle basisoperaties in $O(1)$**, verdwijnt `iter-from-head-until` volledig, en kan je ook efficiënt **`find` met sentinel** gebruiken (net zoals bij de vectoriële versie).
>    - **De keerzijde:** meer geheugen per knoop/header én **meer randgevallen in de code** — bij elke `attach!`/`detach!` moet je opletten dat zowel `prev`/`next` als `head`, `tail` en `size` altijd consistent blijven (vooral bij een lege lijst of een lijst met 1 element).

### De "Performance Trade-Off"

Een lijst van $n$ datawaarden gebruikt:
- **vectorieel:** $\Theta(n)$ geheugencellen (compact, geen pointer-overhead per element, maar vaste capaciteit);
- **enkelgelinkt:** $\Theta(2n)$ geheugencellen (waarde + `next`-pointer);
- **dubbelgelinkt:** $\Theta(3n)$ geheugencellen (waarde + `prev`- en `next`-pointer).

> [!info] Principe
> Lijstimplementaties zijn een mooie illustratie van de klassieke afweging:
>
> $$\text{Geheugen} \leftrightharpoons \text{Uitvoeringstijd}$$


---

## Variaties op de Positionele Lijst

> [!warning] Tekortkoming van positionele lijsten
> Positionele lijsten lekken implementatiedetails uit naar de gebruiker van het ADT: interne posities (zoals vectorindices of knoopverwijzingen) worden naar buiten geëxporteerd. Ze kunnen **ongeldig of misleidend** worden zodra de lijst gewijzigd wordt — een groot probleem, want zo kan het ADT omzeild worden.

Om dit op te lossen bestaan er twee variaties waarbij het abstracte positietype `P` volledig verdwijnt:

---

### Variatie 1: Lijst met een *current* (`list-with-current<V>`)

> [!abstract] Kernidee: `list-with-current<V>`
> Het positietype `P` verdwijnt uit het ADT. Posities worden niet meer blootgegeven aan de gebruiker; de lijst beheert zelf één ingekapselde interne ***current*** waarmee je verschillende posities kan manipuleren, en alle operaties gebeuren relatief ten opzichte van die *current*.

#### Belangrijkste kenmerken

- **Geen positietype `P` meer:** het ADT geeft geen posities meer terug aan de gebruiker (operaties zoals `first` verdwijnen).
- **Eén interne *current*:** elke lijst bewaart intern één actieve positie die volledig afgeschermd blijft voor de gebruiker.
- **Navigatie verplaatst *current*:** in plaats van posities op te vragen en door te geven, verplaats je de interne *current* met `set-current-to-...!`.
- **Destructieve `find!`:** ook zoeken past de interne toestand aan — als het element gevonden wordt, wordt de *current* op dat element gezet.

#### Ongeldige *current* (`has-current?`)

Omdat de *current* niet altijd naar een bestaand of geldig element kan wijzen, kan hij **geïnvalideerd** raken, bijvoorbeeld:
- wanneer de lijst leeg is (zoals meteen na het aanmaken);
- wanneer `find!` het gezochte element niet vindt;
- wanneer je het huidige element verwijdert met `delete!`.

> [!note] Controle met `has-current?`
> Daarom bevat het ADT het predicaat `has-current?` om te checken of de *current* op dat moment naar een betekenisvol element wijst.

#### Procedures van `list-with-current<V>`

**Constructie & verificatie**

| Procedure | Proceduretype | Beschrijving |
| :--- | :--- | :--- |
| **`new`** | `((V V → boolean)`<br>`→ list-with-current<V>)` | Maakt een nieuwe, lege lijst aan met het meegegeven gelijkheidspredicaat (er is nog geen geldige *current*). |
| **`from-scheme-list`** | `(pair (V V → boolean)`<br>`→ list-with-current<V>)` | Bouwt een `list-with-current` op basis van een gewone Scheme-lijst en een predicaat. |
| **`list-with-current?`** | `(any → boolean)` | Checkt of een waarde een `list-with-current` is. |
| **`length`** | `(list-with-current<V> → number)` | Geeft terug hoeveel elementen er in de lijst zitten. |
| **`full?`** | `(list-with-current<V> → boolean)` | Checkt of de lijst vol zit. |
| **`empty?`** | `(list-with-current<V> → boolean)` | Checkt of de lijst leeg is. |

**Navigatie (verplaatst de interne *current*)**

| Procedure | Proceduretype | Beschrijving |
| :--- | :--- | :--- |
| **`set-current-to-first!`** | `(list-with-current<V>`<br>`→ list-with-current<V>)` | Zet de interne *current* helemaal vooraan op het eerste element. |
| **`set-current-to-last!`** | `(list-with-current<V>`<br>`→ list-with-current<V>)` | Zet de interne *current* helemaal achteraan op het laatste element. |
| **`current-has-next?`** | `(list-with-current<V> → boolean)` | Kijkt of er nog een element volgt na de huidige *current*. |
| **`current-has-previous?`** | `(list-with-current<V> → boolean)` | Kijkt of er nog een element vóór de huidige *current* staat. |
| **`set-current-to-next!`** | `(list-with-current<V>`<br>`→ list-with-current<V>)` | Schuift de *current* één plaats verder naar het volgende element. |
| **`set-current-to-previous!`** | `(list-with-current<V>`<br>`→ list-with-current<V>)` | Schuift de *current* één plaats terug naar het vorige element. |
| **`has-current?`** | `(list-with-current<V> → boolean)` | Checkt of de *current* momenteel geldig is (en dus niet geïnvalideerd). |

**Zoeken, lezen & aanpassen (steeds op of rond de *current*)**

| Procedure | Proceduretype | Beschrijving |
| :--- | :--- | :--- |
| **`find!`** | `(list-with-current<V> V`<br>`→ list-with-current<V>)` | Zoekt een waarde en zet de *current* erop (destructief!); niet gevonden → *current* wordt ongeldig. |
| **`peek`** | `(list-with-current<V> → V)` | Leest gewoon de waarde uit waar de *current* nu op staat. |
| **`update!`** | `(list-with-current<V> V`<br>`→ list-with-current<V>)` | Overschrijft de waarde op de huidige *current* met een nieuwe waarde. |
| **`delete!`** | `(list-with-current<V>`<br>`→ list-with-current<V>)` | Verwijdert het element op de huidige *current* (waardoor de *current* ongeldig wordt). |
| **`add-before!`** | `(list-with-current<V> V`<br>`→ list-with-current<V>)` | Voegt een nieuwe waarde toe net vóór de huidige *current* (of vooraan). |
| **`add-after!`** | `(list-with-current<V> V`<br>`→ list-with-current<V>)` | Voegt een nieuwe waarde toe net na de huidige *current* (of achteraan). |

---

### Variatie 2: Gerankte lijst (`ranked-list<V>`)

> [!abstract] Kernidee: `ranked-list<V>`
> Ook hier verdwijnt het abstracte positietype `P`. In plaats van met interne pointers of een *current* te werken, spreek je elementen rechtstreeks aan via hun **rangnummer (`number`)**. Daardoor zijn er geen navigatieprocedures (`first`, `next`, `previous`, ...) meer nodig.

#### Procedures van `ranked-list<V>`

**Constructie & verificatie**

| Procedure | Proceduretype | Beschrijving |
| :--- | :--- | :--- |
| **`new`** | `((V V → boolean)`<br>`→ ranked-list<V>)` | Maakt een nieuwe, lege gerankte lijst aan met het meegegeven gelijkheidspredicaat. |
| **`from-scheme-list`** | `(pair (V V → boolean)`<br>`→ ranked-list<V>)` | Zet een gewone Scheme-lijst om naar een `ranked-list` *(op de slide staat `any`, in de tekst staat `pair`)*. |
| **`ranked-list?`** | `(any → boolean)` | Checkt of een waarde een `ranked-list` is. |
| **`length`** | `(ranked-list<V> → number)` | Geeft terug hoeveel elementen er in de lijst zitten. |
| **`full?`** | `(ranked-list<V> → boolean)` | Checkt of de lijst vol zit. |
| **`empty?`** | `(ranked-list<V> → boolean)` | Checkt of de lijst leeg is. |

**Zoeken, lezen & aanpassen (op basis van rangnummer)**

| Procedure | Proceduretype | Beschrijving |
| :--- | :--- | :--- |
| **`find`** | `(ranked-list<V> V`<br>`→ number ∪ {#f})` | Zoekt een element en geeft zijn rangnummer terug, of `#f` als het er niet in zit. |
| **`peek-at-rank`** | `(ranked-list<V> number → V)` | Leest gewoon de waarde uit op het meegegeven rangnummer. |
| **`update-at-rank!`** | `(ranked-list<V> number V`<br>`→ ranked-list<V>)` | Overschrijft de waarde op dat rangnummer met een nieuwe waarde. |
| **`delete-at-rank!`** | `(ranked-list<V> number`<br>`→ ranked-list<V>)` | Verwijdert het element op dat rangnummer (alle elementen erna schuiven qua rangnummer op). |
| **`add-at-rank!`** | `(ranked-list<V> V . number`<br>`→ ranked-list<V>)` | Voegt een waarde toe op een bepaald rangnummer, of achteraan als je geen rangnummer meegeeft (optionele parameter `. number`). |

---

*← Vorige hoofdstuk: [[Samenvatting Algo en Data H2|Hoofdstuk 2: Strings & Patroonherkenning]] · [[AD1/index|Terug naar AD1-overzicht]]*