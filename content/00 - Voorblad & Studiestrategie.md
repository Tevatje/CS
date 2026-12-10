---
title: "Algoritmen en Datastructuren 1 — Voorblad & Studiestrategie"
vak: "Algoritmen en Datastructuren 1 (AD1)"
taal: "Nederlands / R7RS Scheme"
tags:
  - AD1
  - MOC
  - studiestrategie
  - obsidian
aliases:
  - Voorblad
  - AD1 Overzicht
  - Studiestrategie
---

# Algoritmen en Datastructuren 1 (AD1)
> **Volledige Obsidian Kennisbank (Hoofdstuk 1 t/m 7)**  
> *Gebaseerd op de Nederlandstalige collegeslides (Hoofdstuk 1–7), het handboek "Algorithms and Data Structures in Scheme" (Wolfgang De Meuter & Jens Nicolay) en de R7RS-standaard.*

---

## 🗺️ Navigatie (Map of Content)

### 📚 Hoofdstukken
| Nr | Hoofdstuk | Kernonderwerpen | Bron |
| :-: | :--- | :--- | :--- |
| **H1** | [[01 - Hoofdstuk 1 - Inleiding]] | Terminologie, ADT's, Genericiteit, $O/\Omega/\Theta$, Analyse van Scheme-code | `Hoofdstuk 1.pdf`, `ad1.pdf` |
| **H2** | [[02 - Hoofdstuk 2 - Strings en Patroonherkenning]] | Strings in Scheme, Brutekracht, QuickSearch (Sunday), Knuth-Morris-Pratt ($\sigma$) | `Hoofdstuk 2.pdf`, `ad1.pdf` |
| **H3** | [[03 - Hoofdstuk 3 - Lineaire Datastructuren]] | Headed Lists/Vectors, Positionele Lijsten (4 impl.), `list-with-current`, `ranked-list`, Sentinel/Binary Search, Ringen | `Hoofdstuk 3.pdf`, `ad1.pdf` |
| **H4** | [[04 - Hoofdstuk 4 - Lineaire ADTs]] | Stacks (LIFO), Queues (FIFO & Circulaire Vector), Priority Queues, Heaps (`sift-up`, `sift-down`, Heapify $O(n)$) | `Hoofdstuk 4.pdf`, `ad1.pdf` |
| **H5** | [[05 - Hoofdstuk 5 - Sorteren]] | Bubble/Insertion/Selection, QuickSort, MergeSort, HeapSort, Beslissingsboom $\Omega(n \log n)$, Radix/Bucket/Counting Sort | `Hoofdstuk 5.pdf`, `ad1.pdf` |
| **H6** | [[06 - Hoofdstuk 6 - Bomen]] | Boomstructuren, Traversals (DFS & BFS, recursief & iteratief), BST's, AVL-bomen (Rotaties I1/I2 & D1/D2/D3) | `Hoofdstuk 6.pdf`, `ad1.pdf` |
| **H7** | [[07 - Hoofdstuk 7 - Hashing]] | Hashfuncties, Load factor $\alpha$, Funneling, External Chaining, Open Addressing (Linear/Quadratic/Double), Tombstones | `Hoofdstuk 7.pdf`, `ad1.pdf` |

### 🛠️ Naslagwerken & Examenfocus
- 📖 **[[08 - Woordenlijst (Glossary)]]** — Complete verklarende woordenlijst (NL + EN) van alle 120+ begrippen uit H1–H7.
- ⚙️ **[[09 - Core Procedures & Code Analyse]]** — Diepgaande code-anatomie van alle cruciale Scheme-procedures, idiomen, lus-invarianten en randgevallen.
- ⚡ **[[10 - Cheatsheet]]** — Compacte samenvattingstabel met alle complexiteiten, formules, ADT-signaturen en examenrecepten.

---

## 🎯 Overzicht van de Rode Draad in AD1

Alles in Hoofdstuk 1 t/m 7 draait rond één centrale vraag:
> **Hoe organiseren we data in het geheugen (datastructuren) en ontwerpen we berekeningen (algoritmen) zodat bewerkingen zo snel mogelijk zijn (tijd) met zo weinig mogelijk geheugen (ruimte), terwijl we details netjes verbergen (abstractie)?**

```mermaid
flowchart LR
    H1["H1: Basis & ADT's<br/>O, Ω, Θ & Dictionary"] --> H2["H2: Strings<br/>Brutekracht, QS, KMP"]
    H1 --> H3["H3: Lineaire Structuren<br/>Vector vs Gelinkt, Binair Zoeken"]
    H3 --> H4["H4: Lineaire ADT's<br/>Stack, Queue, Heap, PQ"]
    H3 --> H5["H5: Sorteren<br/>O(n²) → O(n log n) → O(n)"]
    H4 -->|Heapify & delete!| H5
    H4 -->|Stack/Queue| H6["H6: Bomen<br/>Traversals, BST, AVL O(log n)"]
    H1 -->|Dictionary ADT| H6
    H6 -->|Kan het sneller dan O(log n)?| H7["H7: Hashing<br/>Gemiddeld O(1) Dictionary"]
```

---

## 🧠 Strategie voor Studeren (Het 5-Stappenplan voor AD1)

AD1 faalt of slaagt zelden op "van buiten leren" alleen. Het vak test **4 vaardigheden tegelijk**:
1. **ADT & Abstractiedenken** (*Wat is het contract vs. hoe zit het onder de motorkap?*)
2. **Wiskundige Analyse & Bewijzen** (*Waarom is KMP $O(n_t + n_p)$, Heapify $O(n)$, en comparatief sorteren $\Omega(n \log n)$?*)
3. **Manuele Simulatie op Papier** (*Kun je zonder computer de toestand van een vector, heap, AVL-boom of hashtabel stap voor stap tekenen?*)
4. **R7RS Scheme Code Lezen & Schrijven** (*Begrijp je hogere-orde mutatoren zoals `child!`, pointer-chasing, en recursieve vs. iteratieve processen?*)

> [!IMPORTANT] De Gouden Regel voor AD1
> **Scheid altijd het WAT (ADT) van het HOE (Implementatie).**  
> Vraag jezelf bij élk hoofdstuk eerst af: *welke operaties belooft het ADT?* En daarna pas: *welke trade-off maken we tussen tijd en geheugen met deze concrete implementatie?*

### Stap 1: Conceptueel Kader leggen (1–2 uur per hoofdstuk)
- Lees eerst de secties in de hoofdstuknotitie en markeer alle termen uit de [[08 - Woordenlijst (Glossary)]].
- Gebruik de **Feynman-techniek**: leg aan jezelf in 2 zinnen uit *waarom* een verbetering bestaat.
  - *Voorbeeld*: "Waarom bestaat een AVL-boom? Omdat een gewone BST kan ontaarden naar een gelinkte lijst ($O(n)$) als je gesorteerde data toevoegt. Een AVL-boom dwingt met rotaties ($O(1)$) af dat het hoogteverschil per knoop hoogstens 1 blijft, waardoor alle operaties gegarandeerd $O(\log n)$ zijn."

### Stap 2: De Core Procedures ontleden in Scheme ([[09 - Core Procedures & Code Analyse]])
In deze cursus worden bepaalde Scheme-patronen telkens opnieuw gebruikt. Zodra je die **7 basisidiomen** herkent, lees je 80% van de code van H3 t/m H7 moeiteloos:
1. **R7RS `define-record-type` + `define-library`** (inkapseling)
2. **Hogere-orde constructoren** (`==?`, `<<?`, `h`) + de **`lift`**-truc om van waarden naar `(key . val)`-paren te gaan
3. **Pointer chasing** (`iter-from-head-until` met `prev` en `next`)
4. **Hogere-orde mutator-doorgave** (`child!` / `next!` om het randgeval van de root/head uniform op te vangen!)
5. **1-gebaseerde indexering via lokale shadowing** in Heaps (`sift-up`, `sift-down`)
6. **Incrementele toestandsvariabelen** (`odd` $+2$ bij quadratic probing, `has-changed?` bij BubbleSort)
7. **Expliciete `stack` / `queue`** om recursie om te zetten naar iteratie (H6).

> [!TIP] Actief code oefenen
> Dek bij de [[09 - Core Procedures & Code Analyse]] de rechterkolom of de code af, bekijk enkel de ADT-signatuur en probeer op papier de recursie- of `let`-lus op te schrijven. Let vooral op **stopvoorwaarden** en **randgevallen** (lege lijst, 1 element, root verwijderen, `k=0`).

### Stap 3: Manuele Simulaties Drillen ("Pen-en-Papier Oefeningen")
Dit zijn de klassieke examenopgaven waar je gegarandeerd punten mee scoort als je ze foutloos kunt uitvoeren:
- [ ] **H1**: Tel exacte stappen en bepaal $O/\Omega/\Theta$ van een gegeven Scheme-procedure (ook geneste lussen en meerdere parameters $n, m$).
- [ ] **H2 (QuickSearch)**: Stel de `shift-table` op voor een patroon (let op `min-ascii`, `max-ascii`, default $n_p + 1$, meest rechtse voorkomen!) en traceer de shifts op een tekst.
- [ ] **H2 (KMP)**: Stel de $\sigma$-tabel op voor een willekeurig patroon ($\sigma(0)=-1, \sigma(1)=0$, terugval via $k \leftarrow \sigma(k)$) en traceer $i_t$ en $i_p$ op een tekst.
- [ ] **H4 (Heaps)**: Voer `insert!` (`sift-up`), `delete!` (`sift-down`), en `from-scheme-vector` (Heapify vanaf $\lfloor n/2 \rfloor$ naar $1$) uit op een kleine vector/boom.
- [ ] **H5 (Sorteren)**: Traceer één of meerdere stappen van Bubble, Insertion, Selection, QuickSort (sentinel swap + `i`/`j` partitionering + pivot swap), MergeSort, RadixSort (LSD!) en CountingSort (van rechts naar links!).
- [ ] **H6 (Bomen & AVL)**: Voer Pre-, In-, Post-order en Breadth-First traversal uit; simuleer BST `delete!` (met kleinste opvolger in rechterdeelboom); voer AVL `insert!` en `delete!` uit en benoem juist of het **I1/I2** of **D1/D2/D3** is en welke rotatie + balans-updates gebeuren.
- [ ] **H7 (Hashing)**: Vul een hashtabel van grootte $M$ met External Chaining, Linear Probing, Quadratic Probing en Double Hashing — **inclusief verwijderingen met tombstones (`'deleted`)** en `storage-move` bij $c=1$.

### Stap 4: De 6 Grote Bewijzen Beheersen
Leer niet enkel het resultaat ($O(\dots)$), maar de *structuur* van deze bewijzen:
1. **KMP Fase 1 ($O(n_p)$) & Fase 2 ($O(n_t)$)** via de vooruitgangsmaten $i_p - k$ en $i_t + i_p$.
2. **Heap-eigenschappen 1, 2, 3** ($h = \lfloor \log_2 n \rfloor$, $\lceil n/2 \rceil$ bladeren, max $\lceil n / 2^{h+1} \rceil$ knopen op hoogte $h$) + **Heapify is $O(n)$** (via $\sum_{h=0}^\infty \frac{h}{2^h} = 2$).
3. **QuickSort Best-case $\Omega(n \log n)$ vs. Worst-case $O(n^2)$** via $W_i(n)$.
4. **MergeSort $\Theta(n \log n)$** via $W_i(n) = 2^{\log n - i} M_i(n)$.
5. **Ondergrens comparatief sorteren $\Omega(n \log n)$** via beslissingsboom ($n! \le 2^h$) en Lemma $\log(n!) \ge \frac{1}{3} n \log n$ voor $n \ge 8$.
6. **Funneling-oorzaak bij Hashing** via gemeenschappelijke deler $\gamma$ tussen $h(k)$ en $M$ (of $c$ en $M$).

### Stap 5: Integratie & Cheatsheet-toets
- Gebruik de [[10 - Cheatsheet]] als **zelf-test**: kun je elke rij van elke vergelijkingstabel uitleggen *waarom* dat de complexiteit is, of het algoritme *stabiel* is, en of het *in-place* is?

---

## ⚠️ Top 12 Valkuilen & Veelgemaakte Examen-fouten

> [!WARNING] Trap niet in deze klassieke fouten!
> 1. **`define` is GEEN algoritmische constructor**: het geeft alleen een naam aan een expressie/procedure. (`if`, `cond`, `lambda`, `let`, `let*`, `letrec`, `do` zijn wel constructoren).
> 2. **Recursieve procedure $\neq$ recursief proces**: Een *recursieve procedure* die tail-recursief is (bv. `fib2` / `iter`) genereert een *iteratief proces* met $\Theta(1)$ geheugen, terwijl `fib1` een *recursief proces* genereert met $\Theta(n)$ stackgeheugen.
> 3. **Meerdere parameters ($n$ en $m$, of $n_t$ en $n_p$)**: Behandel de tweede parameter NOOIT als constante! (`times` is $O(n \cdot m)$, KMP is $O(n_t + n_p)$).
> 4. **QuickSearch neemt het MEEST RECHTSE voorkomen**: Als je het meest linkse voorkomen van $c_t$ in het patroon neemt bij het opstellen van de shift-tabel, riskeer je geldige matches te *overshooten*.
> 5. **KMP $\sigma(0) = -1$ en $\sigma(1) = 0$**: Vergeet $\sigma(0) = -1$ niet! Dit zorgt ervoor dat de verschuiving $i_p - \sigma(i_p)$ bij $i_p=0$ gelijk wordt aan $0 - (-1) = 1$, terwijl de nieuwe $i_p$ op $0$ blijft via `(if (> i-p 0) (sigma i-p) 0)`.
> 6. **`attach-middle!` heeft `add-after!` semantiek**: In `positional-list` voegt `(attach-middle! plst val pos)` het element toe **na** `pos`. Daarom roept `add-before!` eerst `(previous plst pos)` aan!
> 7. **Circulaire Queue kan slechts `capacity - 1` elementen bevatten**: Omdat `head = rear` "leeg" betekent, is `full?` gedefinieerd als `(= (modulo (+ rear 1) capacity) head)`. Er blijft altijd 1 vakje leeg om *leeg* en *vol* te onderscheiden.
> 8. **Heap-voorwaarde $\neq$ BST-voorwaarde**: In een min-heap is elke ouder kleiner dan beide kinderen ($e_i < e_{2i}$ en $e_i < e_{2i+1}$), maar er is *geen* orde tussen linker- en rechterkind! In een BST geldt $\text{links} < \text{knoop} < \text{rechts}$.
> 9. **QuickSort & MergeSort zijn NIET in-place**: MergeSort gebruikt een `working-vector` van $\Theta(n)$. QuickSort gebruikt wel geen extra datavector, maar wél recursiestack-geheugen ($\Omega(\log n)$ best-case, $O(n)$ worst-case)!
> 10. **RadixSort & CountingSort en Stabiliteit**: RadixSort werkt van de **minst significante** naar de **meest significante** digit (LSD-first) en vereist dat elke fase stabiel is. CountingSort loopt bij `spread-out-again` van **rechts naar links** (`size - 1` naar `0`) om stabiel te blijven.
> 11. **AVL `insert!` vs. `delete!` rotaties**: Na `insert!` stoppen we na hoogstens **1** rotatie (boomhoogte blijft gelijk, dus `#f`). Na `delete!` kan een rotatie (gevallen **D1** en **D2**) de deelboom doen krimpen (`#t`), waardoor we **tot $O(\log n)$ rotaties** stroomopwaarts nodig hebben. Geval **D3** (kind `white` is `'balanced`) bestaat enkel bij `delete!` en krimpt de boom *niet* (`#f`).
> 12. **Tombstones (`'deleted`) in Open Addressing**: `find` en `delete!` moeten **doorzoeken** voorbij `'deleted` en mogen enkel stoppen bij `'empty`. `insert!` mag `'deleted` daarentegen wél meteen overschrijven (mits de sleutel verderop niet nog bestaat — let op duplicaten in theorie, in de cursuscode van H7 slide 21 overschrijft hij direct bij `'empty` of `'deleted`).

---

## 🔗 Bronbestanden in deze Map
- Slides: `Hoofdstuk 1.pdf`, `Hoofdstuk 2.pdf`, `Hoofdstuk 3.pdf`, `Hoofdstuk 4.pdf`, `Hoofdstuk 5.pdf`, `Hoofdstuk 6.pdf`, `Hoofdstuk 7.pdf`
- Handboek: `ad1.pdf` / `text.pdf` (*Algorithms and Data Structures in Scheme*, Aug 31, 2026)
- Scheme Standaard: `r7rs.pdf`
