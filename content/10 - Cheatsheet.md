---
title: "Master Cheatsheet — Algoritmen en Datastructuren 1"
vak: "Algoritmen en Datastructuren 1 (AD1)"
tags:
  - AD1
  - cheatsheet
  - examen
  - overzicht
aliases:
  - Cheatsheet
  - Spiekbrief
---

[[00 - Voorblad & Studiestrategie|⬅️ Voorblad]] | [[08 - Woordenlijst (Glossary)|Woordenlijst]] | [[09 - Core Procedures & Code Analyse|Core Procedures]]

---

# ⚡ Master Cheatsheet — AD1 (Hoofdstuk 1 t/m 7)

---

## 1. Complexiteitsanalyse & Wiskundige Formules (H1, H4, H5)

### Asymptotische Notaties
- **$\Theta(g(n))$**: $0 \le c_1 g(n) \le f(n) \le c_2 g(n)$ vanaf $n_0$ *(strak: $f \in O(g) \land f \in \Omega(g)$)*.
- **$O(g(n))$**: $0 \le f(n) \le c g(n)$ vanaf $n_0$ *(bovengrens / worst-case)*.
- **$\Omega(g(n))$**: $0 \le c g(n) \le f(n)$ vanaf $n_0$ *(ondergrens / best-case)*.

### Rekenregels & Groeihiërarchie
$$1 < \log(n) < \sqrt{n} < n < n\log(n) < n^{k-1} < n^k < 2^n < n! < n^n$$
- $O(t_1 + t_2) = O(\max(t_1, t_2))$ | $\Omega(t_1 + t_2) = \Omega(\min(t_1, t_2))$ | $O(\log_a n) = O(\log_b n)$ | $O(c \cdot f) = O(f)$.
- **Vuistregel 1 (constante body)**: $O(b(n) \cdot r(n))$.
- **Vuistregel 2 (geneste lussen)**: $O\left(\sum_{i=1}^{r(n)} b(i)\right)$.

### Onmisbare Sommaties & Reeksen
- $\sum_{i=1}^{n} i = \frac{n(n+1)}{2} \in \Theta(n^2)$ en $\sum_{i=1}^{n-1} i = \frac{n(n-1)}{2} \in \Theta(n^2)$
- $\sum_{i=0}^{h-1} 2^i = 2^h - 1$
- $\sum_{k=0}^{\infty} k x^k = \frac{x}{(1-x)^2} \implies \sum_{h=0}^{\infty} \frac{h}{2^h} = 2$ *(Heapify $O(n)$!)*
- $\log_2(n!) \in \Omega(n \log n)$ *(specifiek $\ge \frac{1}{3} n \log_2 n$ voor $n \ge 8$)*

### Scheme Primitieven
- **$O(1)$**: `+`, `-`, `eq?`, `car`, `cdr`, `set-car!`, `vector-ref`, `vector-set!`, `vector-length`, `string-ref`, `string-length`, `(lambda ...)` *(creatie!)*.
- **$O(n)$**: `list->vector`, `vector->list`, `string->list`, `list->string`, `string-append`, `substring`, `append`, `reverse`.
- **$O(\min(n,m))$**: `string=?`, `string<?`.

---

## 2. Patroonherkenning in Strings (H2)

| Algoritme | Preprocessing | Best-case | Worst-case | Shift bij mismatch |
| :--- | :---: | :---: | :---: | :--- |
| **Brutekracht** | — | $\Omega(n_t)$ | $O(n_t \cdot n_p)$ | $i_t \leftarrow i_t + 1$, $i_p \leftarrow 0$ |
| **QuickSearch** | $O(\max(\delta_p, n_p))$ | $O(N + \frac{n_t}{n_p+1})$ | $O(n_t \cdot n_p)$ | Kijk naar $c_t = t[i_t + n_p]$: schuif `shift(c_t)`, $i_p \leftarrow 0$ |
| **KMP** | $O(n_p)$ | $\Omega(n_t + n_p)$ | **$O(n_t + n_p)$** | $i_t \leftarrow i_t + i_p - \sigma(i_p)$, $i_p \leftarrow \max(0, \sigma(i_p))$ |

### Recept QuickSearch Shift-tabel
1. Vind `min-ascii` en `max-ascii` in $p$. Maak vector van grootte $\text{max} - \text{min} + 1$.
2. Vul alles met **$n_p + 1$**.
3. Loop **vlnr** ($i = 0 \dots n_p - 1$): zet op `p[i]` de waarde **$n_p - i$** *(meest rechtse voorkomen wint!)*.

### Recept KMP $\sigma$-tabel
- $\sigma(0) = -1$, $\sigma(1) = 0$.
- Voor $i_p \ge 2$: $\sigma(i_p) = k$ = lengte van het langste **echte** prefix van $p$ dat ook suffix is van $p_{0 \to i_p-1}$.
- Algoritmisch ($k$ start op $0$):
  - Als `p[k] == p[i_p - 1]`: $\sigma(i_p) \leftarrow k + 1$, ga naar $(i_p + 1, k + 1)$.
  - Anders als $k > 0$: **terugval** $k \leftarrow \sigma(k)$ (blijf bij $i_p$!).
  - Anders ($k = 0$): $\sigma(i_p) \leftarrow 0$, ga naar $(i_p + 1, 0)$.

---

## 3. Lineaire Datastructuren & ADT's (H3 & H4)

### Positionele Lijsten (`positional-list<V P>`)
| Operatie | Vectorieel | Enkelgelinkt | Dubbelgelinkt | Verbeterd Dubbelgelinkt |
| :--- | :---: | :---: | :---: | :---: |
| `length`, `last` | $O(1)$ | $O(n)$ | $O(n)$ | **$O(1)$** |
| `first`, `next`, `peek`, `update!` | $O(1)$ | $O(1)$ | $O(1)$ | **$O(1)$** |
| `previous` | $O(1)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `add-after!` | $O(n)$ | $O(1)^*$ / $O(n)$ *(einde)* | $O(1)^*$ / $O(n)$ *(einde)* | **$O(1)$** |
| `add-before!`, `delete!` | $O(n)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `find` *(zonder orde)* | $O(n)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| **Geheugen** | $\Theta(n)$ | $\Theta(2n)$ | $\Theta(3n)$ | $\Theta(3n)$ |

### Zoeken in Lineaire Lijsten
- **Sentinel Search**: Zet `key` achteraan $\implies$ bespaart eindtest in lus $\implies$ nog steeds $O(n)$; eist `attach-last!` & `detach-last!` in $O(1)$.
- **Binair Zoeken**: `mid = (quotient (+ left right 1) 2)` $\implies$ **$O(\log_2 n)$**; eist **gesorteerde lijst** + **$O(1)$ indexering (vector)**.

### Stacks, Queues, Priority Queues & Heaps
- **Stack (LIFO)** (`push!`, `pop!`, `top`): Vectorieel & Gelinkt beide alles **$O(1)$**.
- **Queue (FIFO)** (`enqueue!`, `serve!`, `peek`):
  - Gelinkt (met `head` + `rear`): alles **$O(1)$**.
  - Circulaire Vector: alles **$O(1)$**. Leeg: `head = rear`. Vol: `(modulo (+ rear 1) cap) = head`. Max capaciteit: **`cap - 1`**.
- **Heap (1-gebaseerde indexering!)**:
  - Parent: $\lfloor i/2 \rfloor$ | Left child: $2i$ | Right child: $2i+1$.
  - Heapvoorwaarde (min-heap): $e_i < e_{2i}$ en $e_i < e_{2i+1}$.
  - Eigenschappen: hoogte $h = \lfloor \log_2 n \rfloor$; bladeren $\lceil n/2 \rceil$; max nodes op hoogte $h$: $\lceil \frac{n}{2^{h+1}} \rceil$.
  - `insert!` (`sift-up`): **$O(\log n)$** | `delete!` (`sift-down`): **$O(\log n)$** | `peek`: **$O(1)$** | `from-scheme-vector` (Heapify vanaf $\lfloor n/2 \rfloor$ naar $1$): **$O(n)$**.
- **Priority Queue (HPFO)** (`enqueue!`, `serve!`, `peek`):
  - Sorted List: `enqueue!` $O(n)$, `serve!`/`peek` $O(1)$.
  - Positional List: `enqueue!` $O(1)$, `serve!`/`peek` $O(n)$.
  - **Heap**: `enqueue!` **$O(\log n)$**, `serve!` **$O(\log n)$**, `peek` **$O(1)$**.

---

## 4. Sorteeralgoritmen (H5)

| Algoritme | Best | Avg | Worst | Stabiel? | In-place? | Kernfeit |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | $\Omega(n)$ | $O(n^2)$ | $O(n^2)$ | Ja (`<`) | Ja | `has-changed?` vlag |
| **Insertion Sort** | $\Omega(n)$ | $O(n^2)$ | $O(n^2)$ | Ja (`<`) | Ja | $C = M$ altijd |
| **Selection Sort** | $\Theta(n^2)$ | $\Theta(n^2)$ | $\Theta(n^2)$ | **Nee** | Ja | Slechts $n-1$ swaps |
| **QuickSort** | $\Omega(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | **Nee** | **Nee** *(stack)* | Fix met Random / M3 + Insertion Sort |
| **MergeSort** | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | Ja (`<=`) | **Nee** *($\Theta(n)$)* | Best voor lijsten & extern |
| **HeapSort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | **Nee** | Ja | Gebruikt `>>?` voor max-heap |
| **Radix Sort** | $O(k \cdot n)$ | $O(k \cdot n)$ | $O(k \cdot n)$ | Ja | **Nee** | LSD-first; `digit = (mod (quot k (expt 10 d)) 10)` |
| **Bucket Sort** | $O(n)$ | $O(n)$ | $O(n)$ | Ja | **Nee** | 1 pass Radix Sort |
| **Counting Sort** | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | Ja | **Nee** | Keys $\in [0..k-1]$; spread **r $\to$ l** |

---

## 5. Bomen, Traversals, BST & AVL (H6)

### Traversals
- **Pre-order** (Node, L, R $\to$ Prefix) | **In-order** (L, Node, R $\to$ Infix / gesorteerde BST) | **Post-order** (L, R, Node $\to$ Postfix).
- **Iteratieve DFS**: gebruikt een **`stack`**. **BFS** (laag per laag): gebruikt een **`queue`**.

### BST vs. AVL
- **BST**: `find`/`insert!`/`delete!` gemiddeld $O(\log n)$, worst-case **$O(n)$** (degeneratie). `delete!` bij 2 kinderen: vervang door **kleinste opvolger in rechterdeelboom** (`find-leftmost`).
- **AVL**: Hoogteverschil links/rechts $\le 1 \implies \lfloor \log_2 n \rfloor \le h \le 1.44 \log_2 n \implies$ **altijd $O(\log n)$**.

### AVL-Rotaties Schema (Symmetrisch voor Links/Rechts!)
Stel: deelboom van `black` wordt geschonden aan de rechterkant (`black` was `'Rhigh` en `right` wordt te hoog of `left` kromp):

| Operatie | Geval | Balans `white` (`right`) | Actie | Balans na rotatie (`black`, `white`, `grey`) | Hoogte veranderd? |
| :--- | :---: | :---: | :--- | :--- | :---: |
| **`insert!` (Rechts)** | **I1** | `'Rhigh` | `single-rotate-left!` | `black='balanced`, `white='balanced` | Nee (`#f`, **STOP!**) |
| **`insert!` (Rechts)** | **I2** | `'Lhigh` | `double-rotate-right-then-left!` | `grey='balanced`; zie tabel onder | Nee (`#f`, **STOP!**) |
| **`insert!` (Rechts)** | **I3** | `'balanced` | *ONMOGELIJK bij insert!* | — | — |
| **`delete!` (Links)** | **D1** | `'Rhigh` | `single-rotate-left!` | `black='balanced`, `white='balanced` | **Ja (`#t`, ga omhoog!)** |
| **`delete!` (Links)** | **D2** | `'Lhigh` | `double-rotate-right-then-left!` | `grey='balanced`; zie tabel onder | **Ja (`#t`, ga omhoog!)** |
| **`delete!` (Links)** | **D3** | `'balanced` | `single-rotate-left!` | `black='Rhigh`, `white='Lhigh` | **Nee (`#f`, STOP!)** |

#### Dubbele Rotatie Update (`double-rotate-right-then-left-update!`)
- Was `grey` `'Lhigh`: `white='Rhigh`, `black='balanced`, `grey='balanced`.
- Was `grey` `'balanced`: `white='balanced`, `black='balanced`, `grey='balanced`.
- Was `grey` `'Rhigh`: `white='balanced`, `black='Lhigh`, `grey='balanced`.

---

## 6. Dictionaries & Hashing (H7)

### Dictionary Overzicht (H6 + H7)
| Implementatie | `insert!` | `delete!` | `find` | Geordend (`<<?`)? |
| :--- | :---: | :---: | :---: | :---: |
| **Gewone Lijst** | $O(1)$ | $O(n)$ | $O(n)$ | Nee |
| **Sorted List (vector)** | $O(n)$ | $O(n)$ | $O(\log n)$ | Ja |
| **BST (worst / avg)** | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | $O(n)$ / $O(\log n)$ | Ja |
| **AVL-boom** | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | Ja |
| **Hashing (avg / worst)** | **$O(1)$** / $O(n)$ | **$O(1)$** / $O(n)$ | **$O(1)$** / $O(n)$ | **Nee** |

### Hashing Kernformules & Regels
- **Load factor**: $\alpha = n / M$ (hou **$\alpha < 0.75$** voor OA; External Chaining laat $\alpha > 1$ toe).
- **Funneling vermijden**: $M$ **priem**, of $M = 2^m$ met oneven $h(k)$ / oneven stapgrootte.
- **Open Addressing Probes ($i = 1, 2, 3 \dots$)**:
  - **Linear Probing**: $(h(k) + i \cdot c) \bmod M$, $\gcd(c, M)=1$ *(Primary + Secondary clustering)*.
  - **Quadratic Probing**: $(h(k) + c_1 i + c_2 i^2) \bmod M$, bv. $+1, +3, +5, \dots$ *(Geen Primary, wel Secondary clustering)*.
  - **Double Rehashing**: $(h_1(k) + i \cdot h_2(k)) \bmod M$, $\gcd(h_2(k), M)=1$ *(Geen Primary, geen Secondary clustering)*.
- **Tombstones (`'deleted`)**: `find` en `delete!` gaan **door** bij `'deleted` en stoppen enkel bij `'empty`; `insert!` overschrijft `'empty` of `'deleted`.
- **Verwacht aantal probes**:
  - *External Chaining*: Succes $1 + \frac{\alpha}{2}$ | Onsucces $1 + \alpha$
  - *Linear Probing*: Succes $\frac{1}{2}(1 + \frac{1}{1-\alpha})$ | Onsucces $\frac{1}{2}(1 + \frac{1}{(1-\alpha)^2})$
  - *Double / Quadratic*: Succes $-\frac{1}{\alpha} \ln(1 - \alpha)$ | Onsucces $\frac{1}{1 - \alpha}$
- **Hashfuncties**: Folding *(slecht)*, Digit Selection *(avalanche)*, Division $k \bmod M$ *($M$ priem)*, Multiplication $\lfloor M(kC \bmod 1) \rfloor$ *($C \approx 0.618034$, $M=2^a$ prima!)*.

---

[[00 - Voorblad & Studiestrategie|⬅️ Terug naar Voorblad]]
