---
title: "Hoofdstuk 7: Hashing"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 7
tags:
  - AD1
  - H7
  - hashing
  - funneling
  - clustering
  - tombstones
  - dictionary
aliases:
  - Hoofdstuk 7
  - Hashing
---

Vorige: [[06 - Hoofdstuk 6 - Bomen]] | [[00 - Voorblad & Studiestrategie|Voorblad]] | Volgende: [[08 - Woordenlijst (Glossary)]]

---

# Hoofdstuk 7: Hashing

> [!NOTE] Doel van Hoofdstuk 7
> Om de $\Omega(\log n)$-barrière van boom-gebaseerde dictionaries te doorbreken naar **$O(1)$**, veralgemenen we het idee van directe vector-indexering naar willekeurige sleutels via **hashfuncties** en **collision resolution strategieën**.

---

## 7.1 Basisidee, Load Factor en Funneling

### Basisidee
Een vector is eigenlijk een $O(1)$ dictionary voor gehele indices. Een **hashfunctie** $h$ beeldt een willekeurige sleutel $k$ in $O(1)$ af op zijn **home address** binnen tabelgrootte $M$:
$$\text{idx} = h(k) \bmod M$$
- **Collision (Botsing)**: treedt op als $h(k_1) \bmod M = h(k_2) \bmod M$ voor $k_1 \neq k_2$.
- **Load factor ($\alpha$)**: vulgraad van een hashtabel met $n$ elementen en tabelgrootte $M$:
  $$\alpha = \frac{n}{M} \quad (\text{hashtabel is } 100\alpha\% \text{ vol})$$
  *Vuistregel*: hou **$\alpha < 0.75$**. Vergroten van $M$ vereist het **herhashen van alle sleutels**, want de locaties hangen af van $M$!

### Het Funneling Fenomeen
> **Definitie (Funneling):** Het fenomeen waarbij een deelverzameling van de sleutels steeds in slechts een klein deel van de tabel terechtkomt, terwijl andere tabel-locaties nooit bezocht worden.

**Wiskundige Oorzaak**: Stel dat $h(k)$ en $M$ een gemeenschappelijke factor $\gamma > 1$ hebben ($h(k) = \gamma r_h$ en $M = \gamma r_M$). Dan geldt voor $f(k) = h(k) \bmod M = h(k) + \beta M = \gamma(r_h + \beta r_M)$: alle uitkomsten zijn een veelvoud van $\gamma$!
- **Oplossing 1**: Kies $M$ een **priemgetal**.
- **Oplossing 2**: Kies $M = 2^m$ (enige factor is $2$) en zorg dat $h(k)$ of de stapgrootte **oneven** is.

---

## 7.2 Collision Resolution Strategieën

### 1. External Chaining
Elke index in de vector bevat een **gelinkte lijst** (*bucket*) van `(key . val)` associaties die hetzelfde home address delen.
- **`find`**: bereken `home-address`, doorzoek de bucket sequentieel met `==?`.
- **`insert!`**: zoek in bucket (met `next!` mutator-idiom); update bestaand paar met `set-car!` of plak nieuwe node op het einde.
- **`delete!`**: zoek in bucket en koppel de node weg via `(next! prev (cdr next))`.
- **Eigenschappen**:
  - **$\alpha > 1$ is mogelijk** (tabel geraakt nooit vol; nooit volledig herhashen nodig).
  - Average-case (bij uniforme spreiding): **$O(1 + \alpha)$** (gemiddelde bucketlengte = $\alpha$).
  - Worst-case: **$O(n)$** (alles op één bucket).
  - *Nadeel*: geheugen voor lijstpointers; als lijsten te groot worden weegt ombouwen naar AVL niet op tegen simpelweg $M$ vergroten.

---

### 2. Open Addressing (OA)
Alle associaties staan rechtstreeks in de tabelvector zelf ($\implies \mathbf{\alpha \le 1}$!). Bij een botsing zoekt men via een deterministische **probe sequence** naar een vrij vakje. Elke inspectie heet een **probe**.

#### Verwijderen in OA: Het Tombstone-probleem (`'deleted`)
Je mag een verwijderd vakje **NOOIT zomaar op `'empty` zetten**: als sleutel $k_2$ ooit voorbij $k_0$ gerehasht werd en je zet $k_0$ op `'empty`, stopt `find` voor $k_2$ vroegtijdig en vind je $k_2$ niet meer!
- **Oplossing 1 — Tombstone (`'deleted`)**:
  - **`delete!`**: zet de gevonden sleutel op `'deleted`.
  - **`find`**: gaat **door** bij `'deleted`, stopt enkel bij `'empty` (`#f`) of match.
  - **`insert!`**: behandelt zowel `'empty` als `'deleted` als een vrij vakje! *(Nadeel: veel verwijderingen vervuilen de tabel met tombstones waardoor probe sequences lang blijven en performantie niet meer enkel van $\alpha$ afhangt $\implies$ periodiek $O(n)$ opschonen).*
- **Oplossing 2 — Proper Deletion (`storage-move`)**: *Enkel mogelijk bij Linear Probing met $c = 1$!* Schuift opeenvolgende elementen in de probe sequence naar links op, **tenzij** hun eigen `home` circulair tussen `prev` en `next` ligt (dan horen ze bij een andere probe sequence en moeten ze blijven staan).

#### Clustering: Primary vs. Secondary
> [!IMPORTANT] Definities Clustering
> - **Secondary Clustering**: Twee verschillende sleutels met *hetzelfde* home address ($h'(k_1, 0) = h'(k_2, 0)$) volgen voor alle $p > 0$ exact dezelfde probe sequence: $h'(k_1, p) = h'(k_2, p)$.
> - **Primary Clustering**: Zodra twee probe sequences elkaar **ergens** kruisen ($h'(k_1, i) = h'(k_2, j)$), vallen ze vanaf daar volledig samen ($\forall p > 0 : h'(k_1, i+p) = h'(k_2, j+p)$).
> - **Relatie**: **Primary clustering $\implies$ Secondary clustering** (maar niet omgekeerd!).

#### De 3 Open Addressing Methoden

| Methode | Probe-formule ($i = 1, 2, 3, \dots$) | Voorwaarde op $M$ / constanten | Primary Clustering? | Secondary Clustering? |
| :--- | :--- | :--- | :---: | :---: |
| **Linear Probing** | $h'(k, i) = (h(k) + i \cdot c) \bmod M$ | $\gcd(c, M) = 1$ (relatief priem, meestal $c=1$) | **Ja** | **Ja** |
| **Quadratic Probing** | $h'(k, i) = (h(k) + c_1 i + c_2 i^2) \bmod M$ *(met $c_1=0, c_2=1$: telkens volgende oneven getal $+1,+3,+5,+7\dots$ optellen!)* | Bv. $c_1=0, c_2=1$ en $M$ priem van de vorm $4k+3$ | **Nee** *(verschillende stapgrootte bij $i \neq j$)* | **Ja** |
| **Double Rehashing** | $h'(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod M$ | $\gcd(h_2(k), M) = 1$ (bv. $M$ priem en $h_2 < M$, of $M=2^m$ en $h_2$ oneven) | **Nee** | **Nee** *(stapgrootte $h_2(k)$ hangt af van $k$)* |

---

### Performantie van Hashing (Verwacht aantal Probes)
*(Opmerking: `delete!` is een succesvolle opzoeking; `insert!` is een onsuccesvolle opzoeking).*

| Strategie | Succesvolle opzoeking | Onsuccesvolle opzoeking (`insert!`) |
| :--- | :---: | :---: |
| **Linear Probing** | $\frac{1}{2}\left(1 + \frac{1}{1-\alpha}\right)$ | $\frac{1}{2}\left(1 + \frac{1}{(1-\alpha)^2}\right)$ |
| **Double / Quadratic Rehashing** | $-\frac{1}{\alpha} \ln(1 - \alpha)$ | $\frac{1}{1 - \alpha}$ |
| **External Chaining** | $1 + \frac{1}{2}\alpha$ | $1 + \alpha$ |

> *Voor OA blijft het aantal probes laag zolang $\alpha < 0.75$. Daarboven schiet vooral Linear Probing de hoogte in.*

---

## 7.3 Hashfuncties

### Perfecte Hashfuncties
Een **perfecte hashfunctie** garandeert $h(k) = h(k') \implies k = k'$ (géén botsingen).
- Door de **verjaardagsparadox** (bij 23 mensen al 50% kans op botsing, bij 60 mensen 99%) is het vinden van een perfecte hashfunctie meestal onmogelijk, **tenzij** de verzameling sleutels op voorhand vastligt en gekend is (bv. gereserveerde sleutelwoorden in een Scheme symbol table: `'define`, `'lambda`, `'if`, `'cond`, ...).

### 3 Eigenschappen van een Goede Hashfunctie
1. **Snel**: eenvoudige rekenkundige operaties, anders overheerst de hashfunctie boven het algoritme.
2. **Sterk**: elke locatie krijgt evenveel kans ($1/M$, uniforme verdeling).
3. **Simpel**: zodat je het funneling- en clustering-gedrag wiskundig kunt onderzoeken.

### 4 Klassieke Hashfuncties (op gehele getallen)
*(Niet-numerieke waarden zoals strings worden eerst omgezet naar een groot geheel getal via bv. `to-number`: $\sum \text{ASCII}_i \cdot 256^k$).*
1. **Folding**: Tel alle cijfers (of XOR) op: $h(k) = d_1 + d_2 + \dots + d_n$. *Slecht resultaat*: permutaties (`12345`, `32451`, `54321`) botsen allemaal!
2. **Digit Selection**: Selecteer specifieke cijfers ($h(k) = d_i + d_j + d_k$) na een digit-analyse om zo min mogelijk correlatie te hebben en **avalanche** te bereiken (1 bit verschil in input verandert helft van de bits in output). *Opgelet voor patronen zoals eerste cijfers van studentennummers of telefoonnummers!*
3. **Division**: $h(k) = k \bmod M$. Zeer populair. Neem $M$ **priem** (nadeel: tabel vergroten is lastiger) of $M = 2^a$ (gevaarlijk: pakt enkel de $a$ minst significante bits!).
4. **Multiplication**: $h(k) = \lfloor M \cdot (kC \bmod 1) \rfloor$ met $0 < C < 1$ (klassiek: gulden snede $C = \frac{\sqrt{5}-1}{2} \approx 0.618034$). $C$ verzorgt de spreiding, waardoor $M = 2^a$ hier wél probleemloos en snel werkt!

---

## 7.4 Allerlaatste Inzicht: Geordende vs. Ongeordende Dictionaries

- **Bomen & Gesorteerde Lijsten (H3, H6)** implementeren **geordende dictionaries**: `new` vereist behalve `==?` altijd een extra **totale orde `<<?`**, wat $O(\log n)$ oplevert maar ook operaties zoals `first`/`next` in volgorde mogelijk maakt.
- **Hashing (H7)** implementeert **ongeordende dictionaries**: heeft **géén `<<?`** nodig (enkel `==?` en hashfunctie(s)), haalt gemiddeld **$O(1)$**, maar kent geen begrip van "volgend element in volgorde".

---

[[06 - Hoofdstuk 6 - Bomen|⬅️ Hoofdstuk 6]] | [[08 - Woordenlijst (Glossary)|Woordenlijst ➡️]]
