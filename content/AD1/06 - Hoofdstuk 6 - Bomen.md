---
title: "Hoofdstuk 6: Bomen"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 6
tags:
  - AD1
  - H6
  - bomen
  - traversals
  - BST
  - AVL
  - dictionary
aliases:
  - Hoofdstuk 6
  - Bomen
---

Vorige: [[05 - Hoofdstuk 5 - Sorteren]] | [[00 - Voorblad & Studiestrategie|Voorblad]] | Volgende: [[07 - Hoofdstuk 7 - Hashing]]

---

# Hoofdstuk 6: Bomen

> [!NOTE] Doel van Hoofdstuk 6
> We introduceren hiërarchische structuren (**bomen**), onderzoeken hoe je ze systematisch doorloopt (**DFS & BFS**, zowel recursief als iteratief), en lossen het **Dictionary-probleem** op in $O(\log n)$ via **Binaire Zoekbomen (BST's)** en zelfbalancerende **AVL-bomen**.

---

## 6.1 Structuur van Bomen

- **Terminologie**: Elke niet-lege boom bestaat uit knopen (*nodes*) met één **wortel (*root*)**, takken (*branches*) en bladeren (*leaves*, zonder kinderen), zonder lussen (*cycles*). Ook de lege boom (`null-tree`) is een boom.
- **Ariteit**: Aantal kinderen van een node. In een **$k$-aire boom** heeft elke node hoogstens $k$ kinderen.
- **Hoogte van volledige $k$-aire boom**: $h = \lfloor \log_k n \rfloor$ (onvolledige bomen zijn hoger: $h \ge \log_k n$).

### Het `binary-tree` ADT ($k=2$)
De "cons-cel" van bomen:
`null-tree`, `new (any binary-tree binary-tree -> binary-tree)`, `null-tree?`, `left`, `left!`, `right`, `right!`, `value`, `value!`.

- **Expressiebomen**: Bv. `(4 - 9) * (5 + 6)` wordt recursief geëvalueerd door `eval` en toont de natuurlijke kracht van recursie op bomen.
- **Representaties**:
  1. **Gelinkt record** *(standaard)*: `(define-record-type tree (new v l r) tree? ...)`, met `null-tree = '()`.
  2. **Vectorieel**: index $1, 2i, 2i+1$ werkt prima voor volledige bomen, maar onvolledige bomen vereisen `'empty`-opvulling voor de gaten ("*Mind the gaps!*") en een vaste capaciteit.
  3. **Dubbelgelinkt**: extra `parent`-pointer per knoop $\implies$ ouder vinden in $O(1)$ i.p.v. $O(n)$.
  4. **Threaded trees**: benut ongebruikte `'()` `right`-pointers van bladeren/nodes om rechtstreeks naar de volgende node (bv. bij in-order traversal) te wijzen.

---

## 6.2 Doorlopen van Bomen (*Tree Traversals*)

Er zijn twee hoofd families: **Depth-First (diepte-eerst)** en **Breadth-First (breedte-eerst)**.

### 1. Depth-First Traversals (DFS)

| Volgorde | Actie-volgorde | Expressieboom-resultaat | Recursieve Kern |
| :--- | :--- | :--- | :--- |
| **Pre-order** | **Node** $\to$ Links $\to$ Rechts | **Prefix-notatie** (`* - 4 9 + 5 6`) | `proc`, `(left)`, `(right)` |
| **In-order** | Links $\to$ **Node** $\to$ Rechts | **Infix-notatie** (`4 - 9 * 5 + 6`) *(gesorteerd bij BST!)* | `(left)`, `proc`, `(right)` |
| **Post-order** | Links $\to$ Rechts $\to$ **Node** | **Postfix-notatie** (`4 9 - 5 6 + *`) | `(left)`, `(right)`, `proc` |

#### Iteratieve DFS met Expliciete `stack`
Bij het afdalen in een boom bouwt recursie impliciet een runtime-stack op; backtracken is poppen van de stack. Dit maken we expliciet:
- **`iterative-pre-order`**: Pop node, pas `proc` meteen toe, push eerst `right`, dán `left` (zodat `left` bovenaan ligt en als eerste gepopt wordt!).
- **`iterative-in-order`**: Twee mutueel-recursieve hulplussen:
  - `loop-down`: blijf linker-kinderen pushen tot er geen linkerkind meer is; roep dan `loop-up` aan.
  - `loop-up`: pop node, pas `proc` toe. Heeft hij een rechterkind? Push `right` en roep `loop-down` aan; anders blijf in `loop-up`.
- **`iterative-post-order`**: Drie lussen omdat we elke knoop 3 keer kunnen tegenkomen:
  1. `loop-down`: daal maximaal links af; op het einde roep `loop-up-left` aan.
  2. `loop-up-left`: pop `node`. Als hij nog een rechterkind heeft: push `node` terug, push `right`, en ga weer naar `loop-down`! Anders pas `proc` toe; als `node` het rechterkind van de nieuwe stack-top is, ga naar `loop-up-right`, anders blijf in `loop-up-left`.
  3. `loop-up-right`: pop `node` (je kwam zeker uit rechts!), pas `proc` toe; zolang `node` een rechterkind van de stack-top is, blijf in `loop-up-right`, anders `loop-up-left`.

### 2. Breadth-First Traversal (BFS)
Doorloopt de boom **laag per laag**, van links naar rechts. Gebruikt een **expliciete `queue`**:
- Enqueue wortel. Zolang queue niet leeg is: `serve!` een knoop, pas `proc` toe, enqueue eerst `left` (als niet leeg) en dan `right` (als niet leeg). *(Veel gebruikt bij bv. spelbomen zoals schaken).*

---

## 6.3 Binaire Zoekbomen (BST's)

> [!IMPORTANT] De BST-voorwaarde
> Een binaire zoekboom is een binaire boom waarbij voor **elke** node $n$ geldt:
> - Alle waarden in de **linkerdeelboom** van $n$ zijn strikt kleiner (`<<?`) dan $n$.
> - Alle waarden in de **rechterdeelboom** van $n$ zijn strikt groter (`<<?`) dan $n$.
> *(Niet verwarren met de heap-voorwaarde!)*

- **ADT `BST<V>`**: `new ((V V -> boolean) (V V -> boolean) -> BST<V>)` (verwacht `==?` en `<<?`), `tree?`, `insert!`, `delete!`, `find`.
- **Representatie**: Record `(root, equality, lesser)`.

### Core Operaties in een BST
1. **`find`**: Vergelijk sleutel met huidige node. Gelijk (`==?`) $\to$ return waarde; groter $\to$ ga rechts; kleiner $\to$ ga links; `null-tree?` $\to$ `#f`.
2. **`insert!`**: Gebruikt **chasing `parent` + hogere-orde mutator `child!`** (`root!`, `tree:left!`, `tree:right!`). Daal af net als `find`; plak op de `null-tree`-positie een nieuwe node vast via `(child! parent (tree:new val ...))`. Bestaat de sleutel al, update dan zijn waarde.
3. **`delete!`**: Zoekt de node (`find-node`) en schakelt `delete-node` in met **3 gevallen**:
   - **Geval 1 (0 of alleen rechterkind)**: vervang node door `(tree:right child)` via `(child! parent ...)`.
   - **Geval 2 (alleen linkerkind)**: vervang node door `(tree:left child)`.
   - **Geval 3 (2 kinderen `{L, R}`)**: zoek via **`find-leftmost`** de **kleinste opvolger in de rechterdeelboom** (meest linkse knoop van rechts — die heeft gegarandeerd geen linkerkind!). Kopieer zijn waarde naar de te verwijderen knoop en koppel zijn rechterdeelboom aan zijn ouder.

### Dictionary via BST & Degeneratie
- We verpakken `(key . val)` als `assoc` met `lift` (net zoals bij Priority Queues).
- **Performantie**:
  - Best-case: $\Omega(\log_2 n)$ | Average-case: $\approx 1.39 \log_2 n$.
  - **Worst-case: $O(n)$**! Wanneer je gesorteerde data toevoegt, ontaardt een BST in een **gedegenereerde boom** (in feite een gelinkte lijst).
  - Voor $n$ knopen bestaan er $\frac{1}{n+1}\binom{2n}{n}$ (Catalan-getal) mogelijke zoekbomen, waarvan $2^{n-1}$ totaal gedegenereerd zijn.

---

## 6.4 AVL-Bomen (Adelson-Velskii & Landis, 1962)

> [!IMPORTANT] De AVL-voorwaarde
> Een **AVL-boom** is een binaire zoekboom waarbij voor **elke knoop** het hoogteverschil tussen zijn linker- en rechterdeelboom **hoogstens 1** is.
> $$\lfloor \log_2 n \rfloor \le h \le 1.44 \log_2 n \implies \text{alle operaties gegarandeerd } \mathbf{O(\log n)}!$$

### Representatie (`AVL-node`)
Elke knoop bewaart zijn **balansfactor** (`'balanced`, `'Lhigh` of `'Rhigh`):
`(define-record-type AVL-node (make-AVL-node v l r b) ...)`

### De 4 Rotaties (in **$O(1)$**, bewaren altijd de BST-voorwaarde!)
1. **`single-rotate-left!`**: `black` zakt naar links; zijn rechterkind `white` wordt de nieuwe wortel; de linkerdeelboom van `white` schuift als rechterkind naar `black`.
2. **`single-rotate-right!`**: spiegelbeeld van links.
3. **`double-rotate-right-then-left!`**: eerst `single-rotate-right!` op rechterkind `white`, daarna `single-rotate-left!` op `black`.
4. **`double-rotate-left-then-right!`**: eerst `single-rotate-left!` op linkerkind `white`, daarna `single-rotate-right!` op `black`.

```mermaid
flowchart LR
    subgraph Enkele Linksrotatie ["I1 / D1 / D3: Single Rotate Left"]
        B1["black (Rh)"] --> T1["h"]
        B1 --> W1["white (Rh of B)"]
        W1 --> T2["h (of h+1)"]
        W1 --> T3["h+1"]
    end
    Enkele Linksrotatie -->|"single-rotate-left!"| Result1
    subgraph Result1 ["Resultaat"]
        W2["white"] --> B2["black"]
        W2 --> T3b["h+1"]
        B2 --> T1b["h"]
        B2 --> T2b["h (of h+1)"]
    end
```

---

### Herbalanceren na `insert!` (Hoogstens **1** rotatie!)

`insert-rec` geeft een boolean terug: **`#t` = deelboom is gegroeid**, **`#f` = hoogte bleef gelijk (stop met balanceren!)**.
Als er in de rechterdeelboom van `child` is toegevoegd en die is gegroeid (`#t`), controleert `check-after-insert-right` de oude balans van `child`:
- Was `Lhigh` $\to$ wordt **`balanced`**, return **`#f`**.
- Was `balanced` $\to$ wordt **`Rhigh`**, return **`#t`** (boom groeide, stijg verder!).
- Was `Rhigh` $\to$ **schending! (hoogteverschil = 2)**: inspecteer rechterkind `right` (`white`):
  - **Geval I1 (`right` is `Rhigh`)**: groei zat in buitenste (rechter) deelboom $\implies$ **`single-rotate-left!`** + `single-rotate-left-update!` (zowel `black` als `white` worden `balanced`). Boom behoudt oude hoogte $\implies$ return **`#f`**!
  - **Geval I2 (`right` is `Lhigh`)**: groei zat in binnenste (linker) deelboom van `right` $\implies$ **`double-rotate-right-then-left!`** + update (zie tabel hieronder). Boom behoudt oude hoogte $\implies$ return **`#f`**!
  - *(Geval I3 waar `right` `balanced` zou zijn is **onmogelijk** na insert!)*.

*(Bij invoegen links: volledig symmetrisch via `check-after-insert-left`)*.

#### Balans-update Tabel voor `double-rotate-right-then-left-update!` (`black`, `white`, `grey`)
`grey` (het linkerkind van `white`) wordt de nieuwe wortel en wordt altijd `balanced`:

| Oude balans van `grey` | Nieuwe `white` | Nieuwe `black` | Nieuwe `grey` |
| :--- | :---: | :---: | :---: |
| **`Lhigh`** | `Rhigh` | `balanced` | `balanced` |
| **`balanced`** | `balanced` | `balanced` | `balanced` |
| **`Rhigh`** | `balanced` | `Lhigh` | `balanced` |

---

### Herbalanceren na `delete!` (Mogelijk **$O(\log n)$** rotaties!)

Bij `delete!` geeft de recursie `#t` terug als **de deelboom gekrompen is**, en `#f` als de hoogte ongewijzigd bleef.
Stel dat er in de **linkerdeelboom** van `child` is verwijderd en die is gekrompen (`check-after-delete-left`, spiegelbeeld in handboek is `check-after-delete-right`):
- Was `child` `Lhigh` $\to$ wordt **`balanced`**, return **`#t`** (boom is gekrompen, meld aan ouder!).
- Was `child` `balanced` $\to$ wordt **`Rhigh`**, return **`#f`** (hoogte veranderde niet!).
- Was `child` `Rhigh` $\to$ **schending!** Kijk naar `right` (`white`):
  - **Geval D1 (`right` is `Rhigh`)**: `single-rotate-left!` + update (`black`/`white` $\to$ `balanced`). De boom **krimpt** $\implies$ return **`#t`**!
  - **Geval D2 (`right` is `Lhigh`)**: `double-rotate-right-then-left!` + update. De boom **krimpt** $\implies$ return **`#t`**!
  - **Geval D3 (`right` is `balanced` — *enkel mogelijk bij delete!*)**: `single-rotate-left!` + update (`black` wordt `Rhigh`, `white` wordt `Lhigh`). De boom **krimpt NIET** $\implies$ return **`#f`** (`(not (eq? right-bal balanced))`)!

---

## 6.5 Vergelijking van Dictionary Implementaties (t/m H6)

| Implementatie | `insert!` (worst / avg) | `delete!` (worst / avg) | `find` (worst / avg) | Extra |
| :--- | :---: | :---: | :---: | :--- |
| **Gewone Lijst** | $O(1)$ / $O(1)$ | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ | — |
| **Sorted List (gelinkt)** | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ | Flexibele grootte |
| **Sorted List (vector)** | $O(n)$ / $O(n)$ | $O(n)$ / $O(n)$ | $O(\log n)$ / $O(\log n)$ | Vaste capaciteit |
| **BST** | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | Kan ontaarden |
| **AVL-boom** | **$O(\log n)$ / $O(\log n)$** | **$O(\log n)$ / $O(\log n)$** | **$O(\log n)$ / $O(\log n)$** | $\le 1.44 \log_2 n$; eist `<<?` |

> *Kunnen we nóg sneller dan de $\Omega(\log n)$-ondergrens van comparatief zoeken? **JA — met Hashing (Hoofdstuk 7)!***

---

[[05 - Hoofdstuk 5 - Sorteren|⬅️ Hoofdstuk 5]] | [[07 - Hoofdstuk 7 - Hashing|Hoofdstuk 7 ➡️]]
