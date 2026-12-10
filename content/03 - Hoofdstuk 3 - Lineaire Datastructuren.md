---
title: "Hoofdstuk 3: Lineaire Datastructuren"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 3
tags:
  - AD1
  - H3
  - positionele-lijsten
  - binary-search
  - ringen
  - gelinkte-lijsten
aliases:
  - Hoofdstuk 3
  - Lineaire Datastructuren
---

Vorige: [[02 - Hoofdstuk 2 - Strings en Patroonherkenning]] | [[00 - Voorblad & Studiestrategie|Voorblad]] | Volgende: [[04 - Hoofdstuk 4 - Lineaire ADTs]]

---

# Hoofdstuk 3: Lineaire Datastructuren

> [!NOTE] Doel van Hoofdstuk 3
> We onderzoeken datastructuren waarvan de elementen **lineair in het geheugen** georganiseerd zijn: van Scheme's gebrekkige "naakte" lijsten en vectoren tot **4 implementaties van positionele lijsten**, **alternatieve positioneringsmodellen**, **geoptimaliseerd zoeken** (Sentinel & Binary Search) en **ringen**.

---

## 3.1 "Naakte" Vectoren/Lijsten vs. Headed Structures

### Problemen met Naakte Vectoren en Lijsten
- **Naakte vectoren**:
  1. Capaciteit moet op voorhand gekend zijn $\implies$ verspilling of tekort.
  2. Er is een losse variabele nodig voor de gevulde grootte (`size`) $\implies$ vervuiling van de omgeving.
  3. Geen genericiteit ingebouwd.
- **Naakte lijsten (`cons`-ketens)**:
  1. Efficiënt aanvoegen (`cons`) kan enkel vooraan; elders aanpassen is traag.
  2. **Call-by-value probleem**: `(define (add-to-first! l e) (set! l (cons e l)))` werkt *niet* op de aanroeper zijn variabele!
  3. Niet generisch (`member`, `memv`, `memq` gebruiken vastgelegde gelijkheid).

### Oplossing: Headed Lists & Headed Vectors
Een **header** (meestal een record) zit als vaste doos vóór de eigenlijke lijst of vector en heeft **3 doelen**:
1. Mutaties aan het eerste element of herschikkingen transparant afhandelen (geen call-by-value probleem).
2. Genericiteit garanderen door `==?` (en evt. `<<?`) in de header op te slaan.
3. Extra metadata bijhouden voor snelheid (`size`, `tail`).

---

## 3.2 Positionele Lijsten (`positional-list<V P>`)

> **Abstracte definitie van een lineaire datastructuur**: Een verzameling elementen waarbij elk element geassocieerd is met een **positie**. Elke positie heeft een unieke `next` en unieke `previous` positie, behalve `last` (geen `next`) en `first` (geen `previous`).

### Het `positional-list<V P>` ADT
Hier is `V` het type van de waarden (gekozen door gebruiker) en `P` het type van de posities (bepaald door implementator — *getal* bij vectoren, *node/pair* bij gelinkte lijsten).

- **Constructoren/Meta**: `new`, `from-scheme-list`, `positional-list?`, `length`, `empty?`, `full?`, `map`, `for-each`.
- **Navigatie**: `first`, `last`, `has-next?`, `has-previous?`, `next`, `previous`.
- **Zoeken & Manipulatie**: `find` $\to P \cup \{\#f\}$, `peek`, `update!`, `delete!`, `add-before!`, `add-after!` (optioneel argument `. pos`: zonder `pos` voegt `add-before!` vooraan toe en `add-after!` achteraan).

### Architectuur: Representatie-onafhankelijk vs. Representatie-specifiek
- **Representatie-onafhankelijk**: `from-scheme-list`, `map`, `for-each`, `find` (allen $O(n)$), plus `add-after!`, `add-before!`, `delete!`.
  - Deze delegueren naar de interne operaties `attach-first!`, `attach-middle!`, `attach-last!`, `detach-first!`, `detach-middle!`, `detach-last!`.
  - **Belangrijk detail**: `attach-middle!` heeft **`attach-after!`-semantiek** (voegt toe *na* `pos`). Daarom doet `add-before!` bij een gegeven `pos` eerst `(previous plst pos)`!

### De 4 Implementaties Vergeleken

1. **Vectorieel**: Header met `(storage, size, equality)`. Positie $P$ = index `0 .. size-1`.
   - Gebruikt `storage-move-right` (**van rechts naar links** kopiëren om overschrijven te voorkomen!) en `storage-move-left` (**van links naar rechts** kopiëren!).
   - *Voordeel*: alles qua navigatie, `length`, `last`, `peek`, `update!` is $O(1)$.
   - *Nadeel*: `add-before!`, `add-after!` (behalve achteraan) en `delete!` (behalve achteraan) zijn $O(n)$; vaste capaciteit. Geheugen: $\Theta(n)$ cellen.
2. **Enkelgelinkt**: Header met `(head, equality)`. Node = `cons`-cel `(val . next)`. Positie $P$ = `pair`.
   - Gebruikt **`iter-from-head-until`** (*chasing pointers* met `prev` en `next`) in $O(n)$ om de voorganger of het einde te vinden.
   - *Nadeel*: `length`, `last`, `previous`, `delete!`, `add-before!` zijn $O(n)$. Enkel `add-after!` is $O(1)$ (want `attach-last!` is... wacht: `attach-last!` gebruikt `iter-from-head-until`, dus op de slides staat `add-after!` als $O(n)$ of $*$ als zonder positie; met positie is `attach-middle!` $O(1)$, maar omdat `add-after!` zonder positie `attach-last!` aanroept is de worst-case van `add-after!` zonder positie $O(n)$!). Geheugen: $\Theta(2n)$ cellen.
3. **Dubbelgelinkt**: Header met `(head, equality)`. Node = record `(val, prev, next)`.
   - `previous`, `delete!`, `add-before!` worden **$O(1)$** dankzij `list-node-prev`.
   - *Nadeel*: `length`, `last` en toevoegen op het einde (`attach-last!`) blijven **$O(n)$**. Geheugen: $\Theta(3n)$ cellen.
4. **Verbeterd Dubbelgelinkt (Augmented Double Linked)**: Header krijgt **extra velden `tail` en `size`**: `(head, tail, size, equality)`.
   - `length`, `last` en `attach-last!` worden **$O(1)$**! Vergeet bij álle `attach`/`detach`-operaties nooit `head`, `tail` én `size` bij te werken!
   - **Alles behalve `find` (en `map`/`for-each`/`from-scheme-list`) is $O(1)$!**

| Operatie | Vectorieel | Enkelgelinkt | Dubbelgelinkt | Verbeterd Dubbelgelinkt |
| :--- | :---: | :---: | :---: | :---: |
| `length` | $O(1)$ | $O(n)$ | $O(n)$ | **$O(1)$** |
| `first` | $O(1)$ | $O(1)$ | $O(1)$ | **$O(1)$** |
| `last` | $O(1)$ | $O(n)$ | $O(n)$ | **$O(1)$** |
| `has-next?` / `next` | $O(1)$ | $O(1)$ | $O(1)$ | **$O(1)$** |
| `has-previous?` | $O(1)$ | $O(1)$ | $O(1)$ | **$O(1)$** |
| `previous` | $O(1)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `peek` / `update!` | $O(1)$ | $O(1)$ | $O(1)$ | **$O(1)$** |
| `delete!` | $O(n)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `add-before!` | $O(n)$ | $O(n)$ | $O(1)$ | **$O(1)$** |
| `add-after!` | $O(n)$ | $O(1)^*$ *(met pos)* / $O(n)$ *(achteraan)* | $O(1)^*$ *(met pos)* / $O(n)$ *(achteraan)* | **$O(1)$** |
| `find` | $O(n)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| **Geheugen** | $\Theta(n)$ | $\Theta(2n)$ | $\Theta(3n)$ | $\Theta(3n)$ |

> [!TIP] Performance Trade-Off
> De 4 lijstimplementaties illustreren het klassieke informaticaprincipe: **Geheugen $\leftrightharpoons$ Uitvoeringstijd** ($\Theta(n) \to \Theta(2n) \to \Theta(3n)$).

---

## 3.3 Constructiefout & Variaties op Positionele Lijsten

### De Constructiefout in `positional-list`
Als een gebruiker posities `P` (bij de vectorimplementatie: ruwe getallen `0, 1, 2...`) opslaat buiten de lijst (bv. in een eigen Scheme-lijst) en daarna iets invoegt of verwijdert in de vectoriële lijst, **verschuiven alle indexen** en wijzen de bewaarde posities plots naar **verkeerde elementen**!
*Oorzaak*: conceptueel relatieve posities lekken als absolute Scheme-waarden naar buiten.

### Twee Oplossingen
1. **`list-with-current<V>`**: Posities lekken niet meer uit het ADT (`P` verdwijnt uit de signatuur). De lijst bewaart intern één ingekapselde `current`-pointer. Operaties zijn `set-current-to-first!`, `set-current-to-next!`, `has-current?`, `find!`, `peek`, `update!`, `delete!`, `add-before!`, `add-after!`.
2. **`ranked-list<V>`**: Posities zijn **rangen** (`number`: $0 \dots n-1$, gelijk aan het aantal voorafgaande elementen) die *per definitie* momentopnames zijn. Als je `add-at-rank!` of `delete-at-rank!` uitvoert, weet de gebruiker dat de rangen van volgende elementen mee verschuiven.

---

## 3.4 Zoeken in Lineaire Datastructuren

De `find` van hierboven is steeds $O(n)$. We bestuderen **3 verbeteringen**:

### 1. Sentinel Search ("Schildwacht")
- *Probleem bij standaard sequentieel zoeken*: in elke iteratie zijn er **2 stopvoorwaarden** (`==?` gevonden OF `not has-next?` einde bereikt).
- *Truc*: plaats `key` tijdelijk helemaal achteraan (`attach-last! plst key`), zoek met **enkel** de vergelijkingstest `==?`, en kijk achteraf of de gevonden positie `has-next?` heeft (zo ja: echt gevonden; zo nee: het was de schildwacht $\implies$ `#f`). Verwijder daarna de schildwacht (`detach-last!`).
- *Cruciale eis*: **`attach-last!` en `detach-last!` moeten $O(1)$ zijn** (dus vectorieel of verbeterd dubbelgelinkt)! Complexiteit blijft $O(n)$, maar de constante factor in de lus is kleiner.

### 2. Gesorteerde Lijsten (`sorted-list<V>`)
- ADT vereist twee functies in `new`: `<<?` (orde) en `==?` (gelijkheid). De gebruiker verliest controle over de plaats (`add!` kiest zelf waar het komt).
- Vectoriële `add!`: schuift van achter naar voor (`free` omlaag) alle grotere elementen 1 op en steekt `val` ertussen $\implies O(n)$ (gemiddeld 2x sneller dan naïef).
- Sequentiële `find!`: mag **vroegtijdig stoppen** zodra `(<<? key element)` geldt (je bent voorbij de plaats waar het had moeten staan) $\implies$ nog steeds $O(n)$ worst-case.

### 3. Binair Zoeken (Binary Search)
Gebruikt een **Verdeel-en-Heers** strategie op een gesorteerde lijst in een vector:
- Bereken `mid = (quotient (+ left right 1) 2)`.
- Is `vect[mid] == key` $\to$ gevonden! Is `vect[mid] << key` $\to$ zoek rechts `[mid+1, right]`. Anders $\to$ zoek links `[left, mid-1]`.
- **Twee strenge voorwaarden**:
  1. De data moet **gesorteerd** zijn volgens `<<?`.
  2. Er moet **$O(1)$ random-access indexering** zijn (dus **vector**, *géén* gelinkte lijst!).
- **Performantie**: In elke stap halveert de zoekruimte: $\frac{n}{2^k} = 1 \implies k = \log_2 n$.
  - Worst-case: **$O(\log_2 n)$**.

---

## 3.5 Ringen (`ring`)

Een **ring** is een circulaire lineaire structuur zonder begin of einde, met een `current`-wijzer (toepassingen: *round-robin task scheduling* in OS, *cycle through windows*).
- **ADT `ring`**: `new`, `from-scheme-list`, `ring?`, `add-after!`, `add-before!`, `shift-forward!`, `shift-backward!`, `delete!`, `update!`, `peek`, `length`.
- **Enkelgelinkte circulaire representatie**: Header heeft enkel `(c current current!)`. De laatste node wijst terug naar het eerste element (`(ring-node-next! node node)` bij 1 element).
  - `shift-forward!`, `peek`, `update!`, `add-after!`: **$O(1)$**.
  - `shift-backward!`, `delete!`, `add-before!`: **$O(n)$** (wegens `iter-to-previous` rond de hele ring!).
  - `length`: **$\Theta(n)$**.
  - *Verbetering*: Dubbelgelinkte ring + `size` in header maakt alles **$O(1)$**.

---

[[02 - Hoofdstuk 2 - Strings en Patroonherkenning|⬅️ Hoofdstuk 2]] | [[04 - Hoofdstuk 4 - Lineaire ADTs|Hoofdstuk 4 ➡️]]
