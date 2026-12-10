---
title: "Hoofdstuk 5: Sorteren"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 5
tags:
  - AD1
  - H5
  - sorteren
  - quicksort
  - mergesort
  - heapsort
  - radixsort
  - countingsort
aliases:
  - Hoofdstuk 5
  - Sorteren
---

Vorige: [[04 - Hoofdstuk 4 - Lineaire ADTs]] | [[00 - Voorblad & Studiestrategie|Voorblad]] | Volgende: [[06 - Hoofdstuk 6 - Bomen]]

---

# Hoofdstuk 5: Sorteren

> [!NOTE] Doel van Hoofdstuk 5
> We ordenen records volgens een totale orde `<<?` op hun sleutelvelden. We analyseren trage ($O(n^2)$), snelle comparatieve ($O(n \log n)$) en lineaire niet-comparatieve ($O(n)$) sorteeralgoritmen — en bewijzen waarom **geen enkel comparatief algoritme sneller kan dan $\Omega(n \log n)$**.

---

## 5.1 Terminologie & Taxonomie

- **Records & Velden**: We sorteren *records* op hun **sleutelveld(en)** (*sorteervelden*). De overige gegevens heten **satellietvelden**. Alle velden moeten mee verplaatst worden!
- **Intern vs. Extern sorteren**: Intern = volledige dataset past in het werkgeheugen; Extern = dataset staat op schijf (bv. via MergeSort).
- **Sorteren is zeker $\Omega(n)$** (je moet elk element minstens één keer bekijken).
- **Verplaatsen van data**:
  1. *By reference*: records als aparte vectoren/pointers $\implies$ goedkoop swappen (slechts 1 referentie).
  2. *By copy*: parallelle vectoren per veld $\implies$ alle velden apart kopiëren is duur.
  3. *Index-vector*: de originele records blijven staan; we sorteren een vector van indices `0..n-1`.
- **Compares ($C$) vs. Moves ($M$)**: Vergelijkingen en verplaatsingen kunnen elk afzonderlijk duur zijn afhankelijk van het type sleutel en satellietdata.
- **Stabiliteit**: Een sorteeralgoritme is **stabiel** als het de **oorspronkelijke relatieve volgorde** van records met gelijke sleutel bewaart. *(Hangt soms af van strikte `<` vs. niet-strikte `<=`)*.
- **In-place-heid**: Gebruikt hoogstens $O(1)$ extra geheugen naast de te sorteren invoervector (inclusief call-stack bij recursie!).

```mermaid
flowchart TD
    Root["Interne Sorteeralgoritmen"] --> Comp["Comparatief<br/>(Gebruikt totale orde <<?)"]
    Root --> NonComp["Niet-Comparatief / Lineair O(n)<br/>(Ontleedt/turft de sleutel)"]
    Comp --> Simple["Simpel: O(n²)"]
    Comp --> Adv["Geavanceerd: O(n log n)"]
    Simple --> B["Bubble Sort"]
    Simple --> I["Insertion Sort"]
    Simple --> S["Selection Sort"]
    Adv --> Q["QuickSort"]
    Adv --> M["MergeSort"]
    Adv --> H["HeapSort"]
    NonComp --> R["Radix Sort"]
    NonComp --> Bu["Bucket Sort"]
    NonComp --> C["Counting Sort"]
```

---

## 5.2 Simpele Sorteeralgoritmen ($O(n^2)$)

### 1. Bubble Sort
- **Idee**: Laat telkens het grootste element uit het ongesorteerde voorstuk naar achter "bubbelen" door aanliggende elementen te swappen als ze verkeerd staan.
- **Optimalisatie (`has-changed?`)**: Als de inner loop een volledige pass doet zonder enige swap, is de vector al gesorteerd en stopt de outer loop meteen!
- **Performantie**:
  - Best-case (reeds gesorteerd): **$r(n) = 1 \implies \Omega(n)$** ($C = n-1$, $M = 0$).
  - Worst-case (omgekeerd gesorteerd): $\sum_{i=1}^{n-1} (n-i) = \frac{n(n-1)}{2} \in \mathbf{O(n^2)}$ ($C = M = \frac{n(n-1)}{2}$).
- **Eigenschappen**: **In-place** ($\checkmark$), **Stabiel** bij strikte `<<?` ($\checkmark$), makkelijk voor gelinkte lijsten. *Vuistregel: vermijden in de praktijk!*

### 2. Insertion Sort
- **Idee**: (Op de slides wordt van rechts naar links gesorteerd): neem telkens het element op `outer-idx` (van `n-2` omlaag naar `0`) als `current`, schuif elementen in het gesorteerde rechterstuk naar links op zolang ze strikt kleiner zijn dan `current`, en steek `current` op de vrijgekomen plek.
- **Performantie**: Het aantal compares is **altijd gelijk** aan het aantal moves!
  - Best-case (gesorteerd): inner loop stopt direct $\implies \mathbf{\Omega(n)}$ ($C = M = n-1$).
  - Average-case: $\sum_{i=1}^{n-1} \frac{i}{2} = \frac{n(n-1)}{4} \in \mathbf{O(n^2)}$.
  - Worst-case (omgekeerd gesorteerd): $\sum_{i=1}^{n-1} i = \frac{n(n-1)}{2} \in \mathbf{O(n^2)}$.
- **Eigenschappen**: **In-place** ($\checkmark$), **Stabiel** bij strikte `<<?` ($\checkmark$), snel voor bijna-gesorteerde of kleine vectoren!

### 3. Selection Sort
- **Idee**: Ga met `outer-idx` van `0` tot `n-1`. Zoek in de rest `[outer-idx+1 .. n-1]` de index van het kleinste element (`smallest-idx`) en swap dat **één keer** met `outer-idx`.
- **Performantie**: Doet in élk geval exact $\sum_{i=1}^{n-1} i = \frac{n(n-1)}{2}$ vergelijkingen $\implies \mathbf{\Theta(n^2)}$ (zowel best als worst!), maar doet **slechts $n-1$ swaps ($\Theta(n)$ moves)**!
- **Eigenschappen**: **In-place** ($\checkmark$), **NIET stabiel** ($\times$: bv. `[2a, 2b, 1]` $\to$ `2a` wordt over `2b` naar achter geswapt met `1`!). *Ideaal als verplaatsen extreem duur is.*

---

## 5.3 Geavanceerde Sorteeralgoritmen ($O(n \log n)$)

### Verdeel-en-Heers (*Divide & Conquer*)
1. **Divide**: Splits het probleem op in kleinere deelproblemen.
2. **Conquer**: Los de deelproblemen recursief op.
3. **Combine**: Voeg de deeloplossingen samen. *(Gebruikt in Binary Search, MergeSort en QuickSort).*

---

### 1. QuickSort (C.A.R. Hoare, 1959)
- **Idee (`l .. r`)**:
  1. **Sentinel swap**: als `vector[r] << vector[l]`, swap `l` en `r` zodat er op `r` zeker een sentinel staat die voorkomt dat `i` uit de vector loopt (en `l` zelf stopt `j`).
  2. Kies `pivot = vector[l]`.
  3. **Partition**: laat `i` vanaf `l+1` naar rechts schuiven zolang `vector[i] << pivot` (`shift-to-right`) en `j` vanaf `r` naar links zolang `pivot << vector[j]` (`shift-to-left`). Zolang `i < j`, swap `i` en `j` en herhaal. Als `i >= j`, geef `j` terug als splitsindex `m`.
  4. **Pivot swap**: swap `l` en `m` zodat de pivot op zijn definitieve gesorteerde plaats `m` belandt.
  5. Roep recursief aan op `[l .. m-1]` en `[m+1 .. r]`.
- **Performantie**: Zij $W_i(n) = n - (2^i - 1)$ het werk op recursiediepte $i$:
  - **Best-case** (pivot telkens exact in het midden $\implies$ diepte $\log_2 n$):
    $$\sum_{i=0}^{\log_2 n} (n - (2^i - 1)) = n \log_2 n - (2n - 1) + \log_2 n \in \mathbf{\Omega(n \log n)}$$
  - **Average-case**: Een mix van goede/slechte splitsingen maakt de boom hoogstens een constante factor dieper (bv. 2x of 1.2x) $\implies \mathbf{O(n \log n)}$.
  - **Worst-case (Ontaarding!)**: Bij reeds gesorteerde (of omgekeerd gesorteerde) data valt de pivot telkens op een uiteinde ($m = l$), recursiediepte wordt $n-1$:
    $$\sum_{i=0}^{n-1} (n - i) = \frac{n(n+1)}{2} \in \mathbf{O(n^2)}$$
- **3 Verbeteringen tegen ontaarding & overhead**:
  1. **Randomized QuickSort**: swap `l` eerst met een willekeurige index uit `[l, r]`.
  2. **Mediaan-van-3 (`m3-partition`)**: sorteer `(l, middle, r)` zodat het kleinste naar `l+1` gaat, het grootste naar `r` (beide werken nu als sentinel!) en de **mediaan als pivot naar `l`**; partitioneer op `[l+1, r-1]`.
  3. **Hybride met Insertion Sort**: schakel voor kleine deelvectoren ($n < n_0$, bv. $n_0 \approx 10$–$100$) over op Insertion Sort wegens de recursie-overhead van QuickSort.
- **Eigenschappen**: **NIET stabiel** ($\times$), **NIET volledig in-place** ($\times$: vraagt minstens $\Omega(\log n)$ en worst-case $O(n)$ stackgeheugen!). Werkt in basisvorm wel op dubbelgelinkte lijsten.

---

### 2. MergeSort (John von Neumann, 1945)
- **Idee**: Splits recursief in twee gelijke helften `[p .. q]` en `[q+1 .. r]` zonder werk bij het afdalen. Al het echte werk gebeurt tijdens het **backtracken** in `merge`: voeg twee gesorteerde regio's samen in een `working-vector` (`merge-iter`), dump het restant (`flush-remaining`) en kopieer terug naar de originele vector (`copy-back`).
- **Performantie (altijd gelijk!)**: Op backtrack-niveau $i \in [1 \dots \log_2 n]$ zijn er $2^{\log_2 n - i}$ merges van lengte $2^{i-1} + 2^{i-1} \to 2^i$. Eén merge kost $2^{i+1}$ moves (heen + terug) en hoogstens $2^i - 1$ compares $\implies M_i(n) \le 2^{i+2}$.
  $$\sum_{i=1}^{\log_2 n} 2^{\log_2 n - i} M_i(n) \le \sum_{i=1}^{\log_2 n} 2^{\log_2 n + 2} = 4n \log_2 n \in \mathbf{\Theta(n \log n)}$$
- **Eigenschappen**: **NIET in-place** ($\times$: heeft $\Theta(n)$ hulpvector nodig), **Stabiel** ($\checkmark$, bij *niet-strikte* ongelijkheid $\le$ zodat `low1` voorrang krijgt bij gelijkheid!), **beste keuze voor gelinkte lijsten en extern sorteren**.

---

### 3. HeapSort (Floyd & Williams, 1964)
- **Idee**:
  1. Bouw een heap in-place van de vector met `from-scheme-vector` (in **$O(n)$**!) — let op: gebruik de **omgekeerde orde `>>?`** (`(lambda (x y) (not (<<? x y)))`) zodat het *grootste* element bovenaan komt!
  2. Voer $n$ keer `delete!` uit en schrijf elk verwijderd maximum van rechts naar links terug achteraan in dezelfde vector (`n-1` naar `0`).
- **Performantie**: $O(n) + n \cdot O(\log n) = \mathbf{O(n \log n)}$ (worst-case!).
- **Eigenschappen**: **In-place** ($\checkmark$, want `from-scheme-vector` en `delete!` werken in dezelfde vector), **NIET stabiel** ($\times$).

---

## 5.4 Theoretische Ondergrens van Comparatief Sorteren: $\Omega(n \log n)$

> [!IMPORTANT] Stelling & Bewijs (Beslissingsboom)
> **Stelling:** Geen enkel algoritme dat uitsluitend op vergelijkingen gebaseerd is, kan sneller dan $\Omega(n \log n)$ in het slechtste geval.
>
> **Bewijs:**
> 1. Elke mogelijke uitvoering van een comparatief sorteeralgoritme kan voorgesteld worden als een pad in een binaire **beslissingsboom**.
> 2. Omdat alle $n!$ permutaties van een invoervector van lengte $n$ als resultaat kunnen voorkomen, moet de boom minstens **$n!$ bladeren** hebben.
> 3. Een binaire boom van hoogte $h$ heeft hoogstens **$2^h$ bladeren**. Dus:
>    $$n! \le 2^h \implies \log_2(n!) \le h$$
> 4. **Lemma ($\log_2(n!) \in \Omega(n \log n)$)**: Voor $n \ge 8$ geldt:
>    $$\log_2(n!) = \sum_{i=1}^{n} \log_2(i) \ge \sum_{i=n/2}^{n} \log_2(i) \ge \frac{n}{2} \log_2\left(\frac{n}{2}\right) = \frac{1}{2} n \log_2 n - \frac{1}{2} n \ge \frac{1}{2}n\log_2 n - \frac{1}{6}n\log_2 n = \frac{1}{3} n \log_2 n$$
>    *(want voor $n \ge 8$ is $\frac{\log_2 n}{3} \ge 1$).*
> 5. Besluit: hoogte $h \ge \frac{1}{3} n \log_2 n \implies$ minstens **$\Omega(n \log n)$** vergelijkingen!

---

## 5.5 Lineaire (Niet-Comparatieve) Sorteeralgoritmen

Om voorbij $\Omega(n \log n)$ te breken, mogen we sleutels niet enkel als zwartedoos vergelijken, maar moeten we ze **ontleden** of **turven** (extra voorkennis over de sleutels!).

### 1. Radix Sort (Grondtal-sortering)
- **Aannames**: Elke sleutel bestaat uit $k$ "digits" in een grondtal (*radix*) $N$ (bv. $N=10$ voor getallen, $N=26$ voor letters). De geïnduceerde orde is lexicografisch.
- **Algoritme**: Werk **van de minst significante digit (`digit-k = 0`) naar de meest significante**.
  - Digit $k$ extraheren: `(modulo (quotient item (expt 10 digit-k)) 10)`.
  - **`spread`**: Verdeel de lijst in 10 `sort-bins` (let op: `cons` draait de volgorde in een bin om!).
  - **`collect`**: Verzamel alle bins weer in één lijst (door van bin `9` naar `0` met een accumulator te `cons`-en, draait `collect` de volgorde terug goed zodat de stabiliteit behouden blijft!).
- **Performantie**: $k$ fases $\times$ $O(n)$ per fase = **$O(k \cdot n)$**.
- **Eigenschappen**: **Stabiel** ($\checkmark$ — *cruciaal voor correctheid!*), **NIET in-place** ($\times$).

### 2. Bucket Sort
- Eén enkele pass van Radix Sort (**$O(n)$**).
- Bruikbaar voor *imperfecte sortering* (groeperen in emmers) of als *preprocessing* vóór Insertion Sort (die super snel is op bijna-gesorteerde data).

### 3. Counting Sort (H. H. Seward, 1954)
- **Aannames**: Sleutels zijn gehele getallen in het bereik $0 \dots \text{max-key}-1$ (met $\text{max-key} = k$).
- **3 Fasen**:
  1. `fill-count-vector`: tel hoe vaak elke sleutel $x$ voorkomt in `count[x]` $\implies O(n)$.
  2. `sum-vector`: bereken cumulatieve sommen `count[i] += count[i-1]` zodat `count[x]` aangeeft hoeveel elementen $\le x$ zijn $\implies O(k)$.
  3. `spread-out-again`: loop **van rechts naar links** (`size - 1` naar `0`) door `in`, verlaag `count[key]` met 1 en zet het record op die index in `out` $\implies O(n)$.
- **Performantie**: **$O(n + k)$** (lineair zolang $k \in O(n)$!).
- **Eigenschappen**: **Stabiel** ($\checkmark$, dankzij het van rechts naar links uitlezen!), **NIET in-place** ($\times$: vereist `count`-vector van grootte $k$ én `out`-vector van grootte $n$).

---

## 5.6 Complete Vergelijkingstabel Sorteeralgoritmen

| Algoritme | Best-case | Average-case | Worst-case | Stabiel? | In-place? | Opmerking |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | $\Omega(n)$ *(M=0)* | $O(n^2)$ | $O(n^2)$ | Ja *(strikte `<<?`)* | Ja | Vermijden |
| **Insertion Sort** | $\Omega(n)$ | $O(n^2)$ | $O(n^2)$ | Ja *(strikte `<<?`)* | Ja | $C=M$; top voor kleine/bijna-gesorteerde data |
| **Selection Sort** | $\Theta(n^2)$ | $\Theta(n^2)$ | $\Theta(n^2)$ | **Nee** | Ja | Slechts $\Theta(n)$ moves ($n-1$ swaps) |
| **QuickSort** | $\Omega(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | **Nee** | **Nee** *(stack $\Omega(\log n)$–$O(n)$)* | Snelst in praktijk; fix degeneratie met M3/random |
| **MergeSort** | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | Ja *(niet-strikte `<<?`)* | **Nee** *($\Theta(n)$ buffer)* | Best voor gelinkte lijsten & extern sorteren |
| **HeapSort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | **Nee** | Ja | Gebruikt `heapify` ($O(n)$) + $n \times$ `delete!` |
| **Radix Sort** | $O(k \cdot n)$ | $O(k \cdot n)$ | $O(k \cdot n)$ | Ja *(vereist!)* | **Nee** | LSD-first; vereist $k$ digits in grondtal $N$ |
| **Bucket Sort** | $O(n)$ | $O(n)$ | $O(n)$ | Ja | **Nee** | 1 pass van Radix Sort |
| **Counting Sort** | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | Ja *(rechts $\to$ links)* | **Nee** | Enkel integer-keys $[0 .. k-1]$ |

---

[[04 - Hoofdstuk 4 - Lineaire ADTs|⬅️ Hoofdstuk 4]] | [[06 - Hoofdstuk 6 - Bomen|Hoofdstuk 6 ➡️]]
