---
title: "Propositielogica: Semantiek en Geldig gevolg"
vak: Logica en formele systemen (VUB, 2026-2027)
tags:
  - unief
  - logica
  - samenvatting
  - propositielogica
  - waarheidstabellen
  - semantiek
  - geldig-gevolg
---

> [!abstract] De grote lijn
> Een formule krijgt in elke situatie de waarde 1 (waar) of 0 (vals). Elk begrip hieronder zegt iets over *in welke situaties* een formule waar is.

1. Een **waardering** V geeft elke propositieletter de waarde 1 of 0. Via de waarheidstabellen volgt daaruit de waarde van elke samengestelde formule.
2. V is een **model** van φ als V(φ) = 1. MOD(φ) is de verzameling van alle modellen van φ.
3. Met modellen definieer je al de rest:
    - **tautologie**: elke waardering is een model (altijd waar)
    - **contradictie**: geen enkele waardering is een model (altijd vals)
    - **logisch equivalent**: φ en ψ hebben in elke waardering dezelfde waarde
    - **consistent**: een verzameling Σ heeft minstens één model
    - **geldig gevolg** Σ ⊨ ψ: elk model van Σ is ook een model van ψ
4. Nagaan doe je met een **waarheidstabel** (alle 2ⁿ situaties overlopen) of met een **semantisch tableau** (gericht zoeken naar een tegenvoorbeeld).

| Symbool | Naam | Lees als |
| --- | --- | --- |
| ¬ | negatie | niet |
| ∧ | conjunctie | en |
| ∨ | disjunctie | of (inclusief: beide mag) |
| → | implicatie | als … dan … |
| ↔ | equivalentie | desda (dan en slechts dan als) |
| ⊨ | geldig gevolg | Σ ⊨ ψ: ψ volgt geldig uit Σ |
| ⊭ | geen geldig gevolg | er bestaat een tegenvoorbeeld |
| ∘ | scheiding in een sequent | links moet waar zijn, rechts vals |

Secties 2 tot 6 volgen de slides *Semantiek*, secties 7 tot 10 de slides *Geldig gevolg*. Sectie 11 zet de werkwijzen en de valkuilen op een rij.

---

## 2. Waarheidstabellen

De betekenis van een formule is haar **waarheidswaarde**: 1 (waar) of 0 (vals). Voor een atoom kun je die niet uitrekenen; die moet je *veronderstellen*. Voor een samengestelde formule volgt ze uit de waarheidstabellen van de connectieven.

### De vijf connectieven in één tabel

| φ | ψ | ¬φ | φ ∧ ψ | φ ∨ ψ | φ → ψ | φ ↔ ψ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 | 1 |

> [!tip] Zo onthoud je ze
> - **¬** draait de waarde om.
> - **∧** is enkel waar als beide delen waar zijn.
> - **∨** is enkel vals als beide delen vals zijn (beide waar mag dus).
> - **→** is enkel vals in het geval 1 → 0: voorwaarde waar, gevolg vals.
> - **↔** is waar als beide delen dezelfde waarde hebben.

### De implicatie: het kaartenexperiment

Regel: *als op de ene kant een A staat, dan staat op de andere kant een 2*. Een implicatie kan alleen sneuvelen in het geval "A ja, 2 nee". Je draait dus enkel kaarten om die dat geval kunnen opleveren.

| Kaart | Omdraaien? | Waarom |
| --- | --- | --- |
| A | ja | Staat er geen 2 achter, dan is de regel geschonden (1 → 0). |
| 3 | ja | Staat er een A achter, dan is de regel geschonden. |
| 2 | nee | Het gevolg is al waar, dus de regel klopt wat er ook achter staat. |
| B | nee | De voorwaarde is vals, en 0 → … is altijd waar. |

De klassieke fout is de 2 omdraaien. Die kaart kan de regel nooit weerleggen.

### Een waarheidstabel opstellen

Voorbeeld: ((h ∧ s) → ¬u).

1. Zet alle combinaties van de letters onder elkaar (hier 2³ = 8).
2. Reken de deelformules uit, van binnen naar buiten: eerst h ∧ s en ¬u.
3. Reken als laatste het hoofdconnectief uit (hier →).

| h | s | u | h ∧ s | ¬u | (h ∧ s) → ¬u |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 0 | 0 | 1 | 1 |

De formule is enkel vals als h, s en u alle drie waar zijn. In de **compacte notatie** schrijf je de waarde van elke deelformule direct onder haar connectief in de formule; de kolom onder het hoofdconnectief is het resultaat.

Tip: de volgorde van de rijen maakt niet uit, zolang elke combinatie er precies één keer staat. Een vaste methode bij 3 letters: eerste kolom 4× 1 en dan 4× 0, tweede kolom afwisselend per 2, derde kolom afwisselend per 1.

### Grootte van een tabel

Met n verschillende propositieletters heeft de tabel 2ⁿ rijen: 2 letters geven 4 rijen, 3 letters 8, 4 letters 16 en 10 letters al 1024. Waarheidstabellen worden dus snel onwerkbaar; daarom bestaan semantische tableaus (sectie 8).

---

## 3. Waarderingen en modellen

Een waardering is één mogelijke situatie (één rij van de waarheidstabel). Een model van een formule is een situatie waarin die formule waar is.

### Waardering

> [!info] Definitie
> Een **waardering** is een functie van alle propositieletters naar waarheidswaarden. Meestal heet ze V.

- In de praktijk kijk je enkel naar de letters die in je formules voorkomen.
- Met de 3 letters h, s, u zijn er 8 waarderingen, bijvoorbeeld V₁(h) = V₁(s) = V₁(u) = 1.
- De waarde van een samengestelde formule onder V volgt uit de waarheidstabellen.

### Model

> [!info] Definitie
> V is een **model** van φ als V(φ) = 1. De verzameling van alle modellen van φ:
> $$MOD(\varphi) = \{\, V \mid V(\varphi) = 1 \,\}$$

Voorbeeld: in de tabel van ((h ∧ s) → ¬u) maakt enkel V₁ (alles 1) de formule vals. Dus MOD((h ∧ s) → ¬u) = {V₂, V₃, V₄, V₅, V₆, V₇, V₈}.

> [!info] Definitie
> V is een model van een formuleverzameling Σ als V een model is van *elke* formule φ ∈ Σ. Notatie: MOD(Σ).

MOD(Σ) is dus de doorsnede van de modellen van de afzonderlijke formules: een model van Σ moet alle formules tegelijk waar maken.

### Oefening: Σ = {(r → s), ¬(r ∧ s)}

|  | r | s | r → s | ¬(r ∧ s) | Model van Σ? |
| --- | --- | --- | --- | --- | --- |
| V₁ | 1 | 1 | 1 | 0 | nee |
| V₂ | 1 | 0 | 0 | 1 | nee |
| V₃ | 0 | 1 | 1 | 1 | ja |
| V₄ | 0 | 0 | 1 | 1 | ja |

MOD(r → s) = {V₁, V₃, V₄} en MOD(¬(r ∧ s)) = {V₂, V₃, V₄}, dus MOD(Σ) = {V₃, V₄}. Inderdaad geldt MOD(Σ) ⊆ MOD(r → s) en MOD(Σ) ⊆ MOD(¬(r ∧ s)).

Merk op: in beide modellen is r = 0. Σ dwingt dus af dat r vals is; in sectie 7 noemen we dat Σ ⊨ ¬r.

### Modeleliminatie

Een formule toevoegen kan modellen enkel wegnemen, nooit erbij maken:

$$MOD(\Sigma \cup \{\varphi\}) \subseteq MOD(\Sigma)$$

Werkwijze: begin met alle waarderingen en schrap per formule de waarderingen die die formule vals maken. Wat overblijft, zijn de modellen van het geheel.

Voorbeeld uit de les:

1. Jan komt als Marie of Anne komt: φ = ((m ∨ a) → j)
2. Anne komt als Marie niet komt: ψ = (¬m → a)
3. Jan komt niet als Anne komt: χ = (a → ¬j)

> [!warning] Let op de vertaling
> "X als Y" wordt Y → X. Het deel na "als" is de voorwaarde.

|  | m | a | j | φ | ψ | χ | Resultaat |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V₁ | 1 | 1 | 1 | 1 | 1 | 0 | geschrapt door χ |
| V₂ | 1 | 1 | 0 | 0 | – | – | geschrapt door φ |
| V₃ | 1 | 0 | 1 | 1 | 1 | 1 | **enige model** |
| V₄ | 0 | 1 | 1 | 1 | 1 | 0 | geschrapt door χ |
| V₅ | 1 | 0 | 0 | 0 | – | – | geschrapt door φ |
| V₆ | 0 | 1 | 0 | 0 | – | – | geschrapt door φ |
| V₇ | 0 | 0 | 1 | 1 | 0 | – | geschrapt door ψ |
| V₈ | 0 | 0 | 0 | 1 | 0 | – | geschrapt door ψ |

Een streepje betekent: niet meer nodig, die waardering is al geschrapt. Besluit: {φ, ψ, χ} heeft één uniek model, V₃. Marie komt, Anne komt niet en Jan komt.

---

## 4. Tautologie, contradictie en logische equivalentie

Een tautologie is altijd waar, een contradictie altijd vals. Twee formules zijn logisch equivalent als ze in elke situatie dezelfde waarde hebben.

### Definities

> [!info] Definitie
> - **Tautologie:** elke waardering is een model van φ, dus V(φ) = 1 voor elke V. In de tabel: de laatste kolom bevat enkel enen.
> - **Contradictie:** geen enkele waardering is een model van φ, dus V(φ) = 0 voor elke V. In de tabel: enkel nullen.

Een formule die soms waar en soms vals is, is geen van beide.

### Oefening: (φ ∨ ¬φ), ¬(φ ∧ ¬φ) en (φ ∧ ¬φ)

| φ | ¬φ | φ ∨ ¬φ | φ ∧ ¬φ | ¬(φ ∧ ¬φ) |
| --- | --- | --- | --- | --- |
| 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 |

(φ ∨ ¬φ) en ¬(φ ∧ ¬φ) zijn overal 1: tautologieën. (φ ∧ ¬φ) is overal 0: een contradictie. "Alle instanties" betekent dat je voor φ eender welke formule mag invullen, bv. (p → q) ∨ ¬(p → q). Dat mag omdat φ altijd 1 of 0 is, en beide gevallen staan in de tabel.

### Logisch equivalent

> [!info] Definitie
> φ en ψ zijn **logisch equivalent** als (φ ↔ ψ) een tautologie is. Notatie: φ ≡ ψ.

Dit zijn drie manieren om hetzelfde te zeggen:

1. (φ ↔ ψ) is een tautologie.
2. Voor elke waardering V geldt V((φ ↔ ψ)) = 1.
3. Voor elke waardering V geldt V(φ) = V(ψ).

In de praktijk: zet beide formules in één waarheidstabel en controleer of hun kolommen identiek zijn.

### 0 en 1 als formule

Alle tautologieën zijn equivalent met elkaar, dus je mag ze herschrijven als 1. Alle contradicties mag je herschrijven als 0. Strikt genomen zijn 0 en 1 geen formules, maar dit wordt vaak gedaan.

|  | met 0 | met 1 |
| --- | --- | --- |
| ∨ | φ ∨ 0 ≡ φ | φ ∨ 1 ≡ 1 |
| ∧ | φ ∧ 0 ≡ 0 | φ ∧ 1 ≡ φ |

Samen met φ ∧ ¬φ ≡ 0 en φ ∨ ¬φ ≡ 1 zijn dit handige vereenvoudigingsregels (zie de oefening in sectie 5).

### Veelgebruikte equivalenties

| Naam                              | Equivalentie                    |
| --------------------------------- | ------------------------------- |
| Dubbele negatie                   | φ ≡ ¬¬φ                         |
| De Morgan                         | ¬(φ ∧ ψ) ≡ (¬φ ∨ ¬ψ)            |
| De Morgan                         | ¬(φ ∨ ψ) ≡ (¬φ ∧ ¬ψ)            |
| Distributiviteit                  | φ ∧ (ψ ∨ χ) ≡ (φ ∧ ψ) ∨ (φ ∧ χ) |
| Distributiviteit                  | φ ∨ (ψ ∧ χ) ≡ (φ ∨ ψ) ∧ (φ ∨ χ) |
| Contrapositie                     | (φ → ψ) ≡ (¬ψ → ¬φ)             |
| Implicatie als disjunctie         | (φ → ψ) ≡ (¬φ ∨ ψ)              |
| Equivalentie als twee implicaties | (φ ↔ ψ) ≡ (φ → ψ) ∧ (ψ → φ)     |
| Associativiteit                   | φ ∧ (ψ ∧ χ) ≡ (φ ∧ ψ) ∧ χ       |
| Associativiteit                   | φ ∨ (ψ ∨ χ) ≡ (φ ∨ ψ) ∨ χ       |

> [!tip] Ezelsbruggetjes
> - **De Morgan:** de ¬ schuift naar binnen, en daarbij wordt ∧ een ∨ (en omgekeerd).
> - **Distributiviteit:** zoals a·(b + c) = a·b + a·c, maar in de logica mag je ∧ en ∨ ook omwisselen.
> - **Contrapositie:** wissel voorwaarde en gevolg om én zet voor beide een ¬.

> [!warning] Opgelet
> (φ → ψ) is **niet** equivalent met de omkering (ψ → φ), en ook niet met (¬φ → ¬ψ). Beide verschillen van φ → ψ in de rijen φ = 1, ψ = 0 en φ = 0, ψ = 1.

**Uitgewerkt bewijs (De Morgan):**

| φ | ψ | φ ∧ ψ | ¬(φ ∧ ψ) | ¬φ | ¬ψ | ¬φ ∨ ¬ψ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |

De kolommen ¬(φ ∧ ψ) en ¬φ ∨ ¬ψ zijn identiek, dus ze zijn equivalent. De andere equivalenties bewijs je op dezelfde manier (met 3 letters: 8 rijen).

Snellere redenering voor (φ → ψ) ≡ (¬φ ∨ ψ): beide zijn enkel vals in de rij φ = 1, ψ = 0. Twee formules die in precies dezelfde rijen vals zijn, zijn equivalent.

### Haakjes weglaten

Door de associativiteit maakt de groepering bij een rij ∧'s (of een rij ∨'s) niet uit. Zo mag (((p ∧ q) ∧ r) ∧ s) geschreven worden als (p ∧ q ∧ r ∧ s), en zonder buitenste haakjes als p ∧ q ∧ r ∧ s.

De regel: haakjes weglaten mag enkel als de betekenis eenduidig blijft. Dus niet:

- **bij →:** p → (q → r) en (p → q) → r zijn niet equivalent (bij p = q = r = 0 geeft de eerste 1, de tweede 0);
- **bij een mix van ∧ en ∨:** (p ∧ q) ∨ r en p ∧ (q ∨ r) verschillen (bij p = 0, r = 1).

---

## 5. Functionele volledigheid, NOR en disjunctieve normaalvorm

Je hebt niet alle vijf connectieven nodig: met ¬, ∧ en ∨ (en zelfs met NOR alleen) kun je elke formule uitdrukken. Bovendien kan elke formule in disjunctieve normaalvorm gezet worden.

### Functioneel volledig

> [!info] Definitie
> Een verzameling connectieven C is **functioneel volledig** als elke formule φ logisch equivalent is met een formule ψ die enkel connectieven uit C bevat.

- **Stelling:** {¬, ∧, ∨} is functioneel volledig (het bewijs komt later in de cursus).
- **Gevolg:** ook {¬, ∨} is functioneel volledig, want ∧ kun je maken met ¬ en ∨: φ ∧ ψ ≡ ¬(¬φ ∨ ¬ψ).

### Oefening: → en ↔ met enkel ¬, ∧ en ∨

1. (φ → ψ) ≡ (¬φ ∨ ψ)
2. (φ ↔ ψ) ≡ (φ → ψ) ∧ (ψ → φ) ≡ (¬φ ∨ ψ) ∧ (¬ψ ∨ φ)

Een even goed alternatief voor 2: (φ ↔ ψ) ≡ (φ ∧ ψ) ∨ (¬φ ∧ ¬ψ), oftewel "allebei waar of allebei vals".

### NOR

NOR ("noch … noch …") is enkel waar als beide delen vals zijn: φ NOR ψ ≡ ¬(φ ∨ ψ).

| φ | ψ | φ NOR ψ |
| --- | --- | --- |
| 1 | 1 | 0 |
| 1 | 0 | 0 |
| 0 | 1 | 0 |
| 0 | 0 | 1 |

{NOR} alleen is al functioneel volledig (in de les zonder bewijs). Waarom dat klopt, als extra: je kunt ¬ en ∨ allebei met NOR maken, en {¬, ∨} is volledig.

- ¬φ ≡ φ NOR φ
- φ ∨ ψ ≡ (φ NOR ψ) NOR (φ NOR ψ)

### Disjunctieve normaalvorm (DNV)

> [!info] Definitie
> Een formule staat in **disjunctieve normaalvorm** als ze een disjunctie van conjuncties is:
> $$(\varphi_1 \land \dots \land \varphi_{n_1}) \lor \dots \lor (\psi_1 \land \dots \land \psi_{n_k})$$
> waarbij elke φᵢ en ψⱼ een atoom of de negatie van een atoom is.

Kort gezegd: een "of" van "en"-blokken, en een ¬ staat enkel direct voor een letter.

| Formule | DNV? | Waarom |
| --- | --- | --- |
| (p ∧ ¬q) ∨ (¬a ∧ b) | ja | twee en-blokken, verbonden met ∨ |
| a | ja | één blok met één letter |
| a ∧ ¬b ∧ c | ja | één en-blok |
| a ∨ ¬b ∨ c | ja | drie blokken van elk één letter |
| ¬(a ∧ b) | nee | de ¬ staat voor een samengestelde formule |
| a ∨ (b ∧ (c ∨ d)) | nee | binnen een en-blok zit nog een ∨ |

> [!success] Stelling (zonder bewijs)
> Voor elke formule φ bestaat er een formule φ* in DNV zodat φ en φ* logisch equivalent zijn.

### Oefening: omzetten naar DNV

Stappenplan:

1. Werk → en ↔ weg met (φ → ψ) ≡ (¬φ ∨ ψ) en (φ ↔ ψ) ≡ (φ → ψ) ∧ (ψ → φ).
2. Duw elke ¬ naar binnen met De Morgan en dubbele negatie, tot ¬ enkel nog voor letters staat.
3. Distribueer ∧ over ∨ tot je een "of" van "en"-blokken hebt.
4. Vereenvoudig met φ ∧ ¬φ ≡ 0, φ ∨ 0 ≡ φ enzovoort.

**a) ((a ∧ b) → c)**

| Formule | Regel |
| --- | --- |
| (a ∧ b) → c | start |
| ¬(a ∧ b) ∨ c | implicatie als disjunctie |
| (¬a ∨ ¬b) ∨ c | De Morgan: klaar, drie blokken van één letter |

**b) (p ↔ q)**

| Formule | Regel |
| --- | --- |
| p ↔ q | start |
| (p → q) ∧ (q → p) | equivalentie als twee implicaties |
| (¬p ∨ q) ∧ (¬q ∨ p) | implicatie als disjunctie |
| (¬p ∧ ¬q) ∨ (¬p ∧ p) ∨ (q ∧ ¬q) ∨ (q ∧ p) | distributiviteit: elk lid met elk lid, zoals (a + b)(c + d) |
| (¬p ∧ ¬q) ∨ 0 ∨ 0 ∨ (q ∧ p) | φ ∧ ¬φ ≡ 0 |
| (¬p ∧ ¬q) ∨ (q ∧ p) | φ ∨ 0 ≡ φ |

### Extra: een DNV aflezen uit de waarheidstabel

1. Neem elke rij waarin de formule 1 is.
2. Maak per rij een en-blok: een letter met waarde 1 schrijf je gewoon, een letter met waarde 0 als ¬letter.
3. Verbind alle blokken met ∨.

Voor p ↔ q zijn de rijen met een 1: p = q = 1 en p = q = 0. Dat geeft (p ∧ q) ∨ (¬p ∧ ¬q), hetzelfde resultaat als hierboven. Is de formule nooit 1 (een contradictie), neem dan bijvoorbeeld p ∧ ¬p.

Deze methode werkt voor elke tabel. Ze toont dus meteen waarom {¬, ∧, ∨} functioneel volledig is.

---

## 6. Logica versus natuurlijke taal

De logische connectieven betekenen niet altijd precies wat "en", "of" en "als" in gewone taal betekenen.

| Woord | Natuurlijke taal | Propositielogica |
| --- | --- | --- |
| en | De volgorde telt: "Ze kwam binnen en deed het licht uit" is iets anders dan "Ze deed het licht uit en kwam binnen". | De volgorde telt niet: p ∧ q ≡ q ∧ p. |
| of | Vaak exclusief: "een racefiets of een computer" betekent één van de twee. | Inclusief: p ∨ q is ook waar als beide waar zijn. |
| als … dan | Suggereert vaak oorzaak en gevolg. | Kijkt enkel naar waarheidswaarden; 0 → … is altijd waar. |

Het exclusieve "of" kun je wel uitdrukken: (p ∨ q) ∧ ¬(p ∧ q).

Handig bij het vertalen van zinnen naar formules:

- "als Y, dan X" en "X als Y": Y → X
- "X alleen als Y": X → Y (extra, niet op de slides)
- "X desda Y": X ↔ Y
- "noch X noch Y": ¬X ∧ ¬Y, hetzelfde als X NOR Y

---

## 7. Geldig gevolg

ψ is een geldig gevolg van Σ als ψ waar is in elke situatie waarin alle formules van Σ waar zijn.

### Gevolgtrekkingen

Een gevolgtrekking bestaat uit aannames en een conclusie. Het idee: als de aannames waar zijn, dan moet de conclusie ook waar zijn.

- Aanname: als je ziek bent, dan lust je geen koffie (z → ¬k).
- Aanname: je lust koffie (k).
- Conclusie: je bent niet ziek (¬z).

In symbolen: z → ¬k, k ⊨ ¬z.

### Definitie en notatie

> [!info] Definitie
> ψ is een **geldig gevolg** van Σ als elk model van Σ ook een model is van ψ. In verzamelingen: MOD(Σ) ⊆ MOD(ψ).

- Notatie: Σ ⊨ ψ.
- Alternatief: "de gevolgtrekking Σ / ψ is geldig".
- Als Σ = {φ₁, …, φₙ} schrijf je ook φ₁, …, φₙ ⊨ ψ.

### Nagaan met een waarheidstabel

Zoek de rijen waarin alle aannames 1 zijn, en controleer of de conclusie daar ook 1 is. Rijen waarin een aanname 0 is, doen er niet toe.

| Gevolgtrekking | Modellen van de aannames | Conclusie daar waar? | Oordeel |
| --- | --- | --- | --- |
| p, p → q ⊨ q | V₁: p = 1, q = 1 | ja | geldig |
| ¬q ∨ ¬p, p → q ⊨ ¬p | V₃: p = 0, q = 1 en V₄: p = 0, q = 0 | ja, in beide is ¬p = 1 | geldig |
| p, ¬p ⊨ q | geen enkel model | er valt niets te controleren | geldig |

Het derde voorbeeld verrast vaak. "Elk model van {p, ¬p} is een model van q" is waar, omdat er geen modellen zijn. Uit een tegenspraak volgt dus alles.

### Tautologie als geldig gevolg

Elke waardering is een model van de lege verzameling ∅: er is geen aanname die ze vals kan maken. ∅ ⊨ ψ betekent dus dat ψ waar is in elke waardering: ψ is een tautologie. Kortere notatie: ⊨ ψ.

### Tegenvoorbeeld

Is ψ geen geldig gevolg van Σ, dan schrijf je Σ ⊭ ψ. Er bestaat dan een model V van Σ dat geen model is van ψ: alle aannames waar, de conclusie vals. Zo'n V heet een **tegenvoorbeeld** van Σ ⊨ ψ.

Voorbeeld: q, p → q ⊭ p, met tegenvoorbeeld V(q) = 1, V(p) = 0. Beide aannames zijn waar (q = 1 en 0 → 1 = 1), maar de conclusie p is vals. In gewone taal: "Als het regent, is de straat nat. De straat is nat. Dus het regent." Fout, want de straat kan ook nat zijn door een sproeier.

Om geldigheid aan te tonen moet je alle modellen van Σ controleren. Om ongeldigheid aan te tonen volstaat één tegenvoorbeeld.

### Geldig is niet hetzelfde als waar

p ∨ q, ¬q ∧ r ⊨ p ∧ r is een geldige gevolgtrekking. Toch maakt de waardering V(p) = V(q) = V(r) = 0 alle drie de formules vals. Geldigheid zegt enkel: *áls* de aannames waar zijn, dan is de conclusie het ook.

### Bekende geldige gevolgen

| Naam | Geldig gevolg | Waarom |
| --- | --- | --- |
| Uit tegenspraak volgt alles | φ, ¬φ ⊨ ψ voor elke ψ | {φ, ¬φ} heeft geen modellen. |
| Contrapositie | φ → ψ ⊨ ¬ψ → ¬φ | Beide formules zijn enkel vals bij φ = 1, ψ = 0. |
| Hypothetisch syllogisme | φ → ψ, ψ → χ ⊨ φ → χ | Is φ waar, dan ook ψ, en dus ook χ. |
| Disjunctief syllogisme | φ ∨ ψ, ¬φ ⊨ ψ | φ is vals, dus ψ moet de ∨ waar maken. |

De volledige bewijzen met een tableau staan in sectie 9.

---

## 8. Semantische tableaus

Een semantisch tableau zoekt gericht naar een tegenvoorbeeld. Vind je er geen (alle takken gesloten), dan is de gevolgtrekking geldig.

Waarom niet gewoon een waarheidstabel? Die groeit exponentieel (2ⁿ rijen). Een tableau overloopt niet alle situaties, maar probeert stap voor stap een tegenvoorbeeld op te bouwen.

### Sequenten

> [!info] Definitie
> Een **sequent** is een rijtje φ₁, …, φₙ ∘ ψ₁, …, ψₘ met formules links en rechts van ∘.
>
> Een waardering V is een **tegenvoorbeeld** van die sequent als alle formules links waar zijn en alle formules rechts vals: V(φ₁) = … = V(φₙ) = 1 en V(ψ₁) = … = V(ψₘ) = 0.

Lees ∘ dus als een scheidslijn: **links moet waar zijn, rechts moet vals zijn**.

- Een tegenvoorbeeld van φ₁, …, φₙ ⊨ ψ is precies een tegenvoorbeeld van de sequent φ₁, …, φₙ ∘ ψ.
- **Belangrijke eigenschap:** staat dezelfde formule zowel links als rechts, dan heeft de sequent geen tegenvoorbeeld. Die formule kan niet tegelijk 1 en 0 zijn.

### Reductieregels

Een reductieregel vervangt een sequent door één of twee eenvoudigere sequenten. Φ en Ψ staan voor de overige formules; die gaan gewoon mee.

- **Eén kind:** de sequent heeft een tegenvoorbeeld desda het kind er een heeft.
- **Twee kinderen (vertakking):** de sequent heeft een tegenvoorbeeld desda minstens één van beide kinderen er een heeft.

> [!tip] Zo hoef je de regels niet van buiten te leren
> Links betekent *waar maken*, rechts betekent *vals maken*. Vraag je per connectief af wanneer de formule waar of vals is. Zijn er twee mogelijkheden, dan vertak je.

| Regel | Sequent | Tak 1 | Tak 2 | Waarom |
| --- | --- | --- | --- | --- |
| ¬L | Φ, ¬α ∘ Ψ | Φ ∘ α, Ψ | – | ¬α waar betekent α vals |
| ¬R | Φ ∘ ¬α, Ψ | Φ, α ∘ Ψ | – | ¬α vals betekent α waar |
| ∧L | Φ, α ∧ β ∘ Ψ | Φ, α, β ∘ Ψ | – | α ∧ β waar: beide waar |
| ∧R | Φ ∘ α ∧ β, Ψ | Φ ∘ α, Ψ | Φ ∘ β, Ψ | α ∧ β vals: α vals of β vals |
| ∨L | Φ, α ∨ β ∘ Ψ | Φ, α ∘ Ψ | Φ, β ∘ Ψ | α ∨ β waar: α waar of β waar |
| ∨R | Φ ∘ α ∨ β, Ψ | Φ ∘ α, β, Ψ | – | α ∨ β vals: beide vals |
| →L | Φ, α → β ∘ Ψ | Φ, β ∘ Ψ | Φ ∘ α, Ψ | α → β waar: β waar of α vals |
| →R | Φ ∘ α → β, Ψ | Φ, α ∘ β, Ψ | – | α → β vals: α waar en β vals |
| ↔L | Φ, α ↔ β ∘ Ψ | Φ, α, β ∘ Ψ | Φ ∘ α, β, Ψ | α ↔ β waar: beide waar of beide vals |
| ↔R | Φ ∘ α ↔ β, Ψ | Φ, α ∘ β, Ψ | Φ, β ∘ α, Ψ | α ↔ β vals: de twee verschillen |

Vertakkende regels: ∧R, ∨L, →L, ↔L en ↔R. Tip: pas eerst de niet-vertakkende regels toe, dan blijft je boom kleiner. Het eindoordeel hangt niet af van de volgorde (sectie 10).

### Boom, open en gesloten

- Door reductieregels toe te passen krijg je een **boom**. Kan er geen regel meer toegepast worden, dan heb je een **semantisch tableau**.
- Elke **tak** is een route om een tegenvoorbeeld te vinden.
- Een tak is **gesloten** (genoteerd met =) als links en rechts dezelfde formule staat. Daar kan geen tegenvoorbeeld zijn, dus je mag die tak meteen stoppen.
- Een tak is **open** als hij niet gesloten is en er geen regels meer toepasbaar zijn: er staan enkel nog losse letters, zonder letter aan beide kanten.
- Een tableau is **gesloten** als alle takken gesloten zijn: geen tegenvoorbeeld, dus geldig.
- Een tableau is **open** als minstens één tak open is: er is een tegenvoorbeeld, dus ongeldig.

**Tegenvoorbeeld aflezen uit een open tak:** V(p) = 1 voor elke letter p links van ∘ en V(p) = 0 voor elke letter p rechts. Letters die niet op de tak staan, mag je vrij kiezen; zo'n tak staat dus voor meerdere tegenvoorbeelden.

### Inleidend voorbeeld: p ∨ q, ¬q ⊨ p?

```mermaid
graph TD
    A["p ∨ q, ¬q ∘ p"] -->|¬L| B["p ∨ q ∘ p, q"]
    B -->|∨L| C["p ∘ p, q<br/>= gesloten (p)"]
    B -->|∨L| D["q ∘ p, q<br/>= gesloten (q)"]
    classDef dicht fill:#e3f4e1,stroke:#1a8f2e,stroke-width:2px;
    class C,D dicht;
```

Alle takken zijn gesloten, dus er is geen tegenvoorbeeld: p ∨ q, ¬q ⊨ p is geldig.

---

## 9. Uitgewerkte tableaus

Het eerste voorbeeld uit de les sluit volledig (geldig); het tweede blijft open en levert drie tegenvoorbeelden (ongeldig). Groen = gesloten tak, rood = open tak.

### Voorbeeld 1: p ∨ q, p → r, q → s ⊨ r ∨ s?

```mermaid
graph TD
    N0["p ∨ q, p → r, q → s ∘ r ∨ s"] -->|∨R| N1["p ∨ q, p → r, q → s ∘ r, s"]
    N1 -->|→L| N2["r, p ∨ q, q → s ∘ r, s<br/>= gesloten (r)"]
    N1 -->|→L| N3["p ∨ q, q → s ∘ r, s, p"]
    N3 -->|∨L| N4["p, q → s ∘ r, s, p<br/>= gesloten (p)"]
    N3 -->|∨L| N5["q, q → s ∘ r, s, p"]
    N5 -->|→L| N6["s, q ∘ r, s, p<br/>= gesloten (s)"]
    N5 -->|→L| N7["q ∘ r, s, p, q<br/>= gesloten (q)"]
    classDef dicht fill:#e3f4e1,stroke:#1a8f2e,stroke-width:2px;
    class N2,N4,N6,N7 dicht;
```

Alle vier de takken sluiten: er bestaat geen tegenvoorbeeld, de gevolgtrekking is geldig.

**Oefening uit de les: een andere volgorde.** Pas na ∨R eerst ∨L toe op p ∨ q:

1. ∨R: p ∨ q, p → r, q → s ∘ r, s
2. ∨L op p ∨ q, vertakking:
    - Tak A: p, p → r, q → s ∘ r, s. Met →L op p → r krijg je r, p, q → s ∘ r, s (gesloten, r) en p, q → s ∘ r, s, p (gesloten, p).
    - Tak B: q, p → r, q → s ∘ r, s. Met →L op q → s krijg je s, q, p → r ∘ r, s (gesloten, s) en q, p → r ∘ r, s, q (gesloten, q).

Ook nu sluiten alle takken: hetzelfde oordeel, een andere boom.

### Voorbeeld 2: p → (q → r) ⊨ (p → q) → r?

```mermaid
graph TD
    M0["p → (q → r) ∘ (p → q) → r"] -->|→R| M1["p → (q → r), p → q ∘ r"]
    M1 -->|→L| M2["q → r, p → q ∘ r"]
    M1 -->|→L| M3["p → q ∘ p, r"]
    M2 -->|→L| M4["r, p → q ∘ r<br/>= gesloten (r)"]
    M2 -->|→L| M5["p → q ∘ q, r"]
    M5 -->|→L| M7["q ∘ q, r<br/>= gesloten (q)"]
    M5 -->|→L| M8["∘ p, q, r<br/>open: p = q = r = 0"]
    M3 -->|→L| M6a["q ∘ p, r<br/>open: q = 1, p = r = 0"]
    M3 -->|→L| M6b["∘ p, r<br/>open: p = r = 0, q vrij"]
    classDef dicht fill:#e3f4e1,stroke:#1a8f2e,stroke-width:2px;
    classDef open fill:#fbe4e4,stroke:#c62828,stroke-width:2px;
    class M4,M7 dicht;
    class M8,M6a,M6b open;
```

Elke open tak levert een tegenvoorbeeld:

| Open tak | Tegenvoorbeeld |
| --- | --- |
| ∘ p, q, r | V(p) = V(q) = V(r) = 0 |
| q ∘ p, r | V(q) = 1, V(p) = V(r) = 0 |
| ∘ p, r | V(p) = V(r) = 0, q vrij te kiezen: omvat de twee vorige |

Controle van het eerste: p → (q → r) = 0 → … = 1, maar (p → q) → r = (0 → 0) → 0 = 1 → 0 = 0. Besluit: p → (q → r) ⊭ (p → q) → r. Een tableau vindt bovendien alle tegenvoorbeelden (bewijs later in de cursus).

### Kortere schrijfwijze

In plaats van telkens de hele sequent over te schrijven, noteer je per knoop enkel de nieuwe formules, links of rechts van ∘. Of een tak gesloten is, zie je door alle formules op het pad van de wortel tot die knoop samen te nemen.

In voorbeeld 2 schrijf je na →R dus enkel p → q ∘ r. Na →L op p → (q → r) schrijf je q → r ∘ in de ene tak en ∘ p in de andere.

### Bekende geldige gevolgen, bewezen met een tableau

**φ, ¬φ ⊨ ψ**

1. φ, ¬φ ∘ ψ
2. ¬L: φ ∘ φ, ψ: gesloten (φ). Geldig.

**Contrapositie: φ → ψ ⊨ ¬ψ → ¬φ**

1. φ → ψ ∘ ¬ψ → ¬φ
2. →R: φ → ψ, ¬ψ ∘ ¬φ
3. ¬L: φ → ψ ∘ ¬φ, ψ
4. ¬R: φ → ψ, φ ∘ ψ
5. →L, vertakking:
    - ψ, φ ∘ ψ: gesloten (ψ)
    - φ ∘ φ, ψ: gesloten (φ)

**Hypothetisch syllogisme: φ → ψ, ψ → χ ⊨ φ → χ**

1. φ → ψ, ψ → χ ∘ φ → χ
2. →R: φ → ψ, ψ → χ, φ ∘ χ
3. →L op φ → ψ, vertakking:
    - ψ, ψ → χ, φ ∘ χ. Met →L op ψ → χ krijg je χ, ψ, φ ∘ χ (gesloten, χ) en ψ, φ ∘ ψ, χ (gesloten, ψ).
    - ψ → χ, φ ∘ φ, χ: gesloten (φ)

**Disjunctief syllogisme: φ ∨ ψ, ¬φ ⊨ ψ**

1. φ ∨ ψ, ¬φ ∘ ψ
2. ¬L: φ ∨ ψ ∘ φ, ψ
3. ∨L, vertakking:
    - φ ∘ φ, ψ: gesloten (φ)
    - ψ ∘ φ, ψ: gesloten (ψ)

Dit is het inleidende voorbeeld uit sectie 8, met andere letters.

---

## 10. Adequaatheid, consistentie en tautologieën via tableaus

Eén gesloten tableau volstaat om geldigheid te bewijzen. Met dezelfde techniek test je ook of een verzameling consistent is en of een formule een tautologie is.

### Adequaatheidsstelling

> [!success] Stelling
> φ₁, …, φₙ ⊨ ψ desda er een gesloten tableau bestaat voor φ₁, …, φₙ ∘ ψ (bewijs later in de cursus).

- Er zijn verschillende tableaus mogelijk, maar je hoeft er maar één te maken.
- Is je tableau gesloten, dan is het een geldig gevolg. Bestaat er een open tableau, dan is het geen geldig gevolg.
- De volgorde van de regels bepaalt dus enkel hoe groot je boom wordt, nooit het oordeel.

### Semantisch consistent

> [!info] Definitie
> Σ is **semantisch consistent** als Σ een model heeft. Een verzameling die niet semantisch consistent is, heet semantisch inconsistent.

{φ₁, …, φₙ} is consistent desda er een V is met V(φ₁) = … = V(φₙ) = 1. Dat is precies een tegenvoorbeeld van de sequent φ₁, …, φₙ ∘ met een lege rechterkant. Maak dus een tableau voor φ₁, …, φₙ ∘:

- **gesloten:** inconsistent
- **open:** consistent, en een open tak geeft meteen een model

### Oefening: {p ∨ q, ¬(p → ¬r), q → r, ¬(r ∧ p)} is inconsistent

1. p ∨ q, ¬(p → ¬r), q → r, ¬(r ∧ p) ∘
2. ¬L op ¬(p → ¬r): p ∨ q, q → r, ¬(r ∧ p) ∘ p → ¬r
3. ¬L op ¬(r ∧ p): p ∨ q, q → r ∘ p → ¬r, r ∧ p
4. →R op p → ¬r: p, p ∨ q, q → r ∘ ¬r, r ∧ p
5. ¬R op ¬r: p, r, p ∨ q, q → r ∘ r ∧ p
6. ∧R op r ∧ p, vertakking:
    - p, r, p ∨ q, q → r ∘ r: gesloten (r)
    - p, r, p ∨ q, q → r ∘ p: gesloten (p)

Alle takken zijn gesloten, dus er is geen model: de verzameling is inconsistent. Intuïtief zegt ¬(p → ¬r) dat p en r allebei waar zijn, terwijl ¬(r ∧ p) zegt dat ze niet allebei waar zijn. Doordat de niet-vertakkende regels eerst kwamen, hoefden p ∨ q en q → r niet eens gereduceerd te worden.

### Tautologie via tableau

φ is een tautologie desda ⊨ φ, desda de sequent ∘ φ (lege linkerkant) een gesloten tableau heeft.

- **gesloten:** tautologie
- **open:** geen tautologie; de open tak geeft een waardering die φ vals maakt

### Oefening 1: ¬(p ∧ ¬p) is een tautologie

1. ∘ ¬(p ∧ ¬p)
2. ¬R: p ∧ ¬p ∘
3. ∧L: p, ¬p ∘
4. ¬L: p ∘ p: gesloten

Het tableau is gesloten, dus ¬(p ∧ ¬p) is een tautologie.

### Oefening 2: φ → ψ en ¬ψ → ¬φ zijn logisch equivalent

Logisch equivalent betekent dat (φ → ψ) ↔ (¬ψ → ¬φ) een tautologie is. Maak dus een tableau voor ∘ (φ → ψ) ↔ (¬ψ → ¬φ).

1. ∘ (φ → ψ) ↔ (¬ψ → ¬φ)
2. ↔R, vertakking:
    - **Tak A:** φ → ψ ∘ ¬ψ → ¬φ
        - →R: φ → ψ, ¬ψ ∘ ¬φ
        - ¬L: φ → ψ ∘ ¬φ, ψ
        - ¬R: φ → ψ, φ ∘ ψ
        - →L: ψ, φ ∘ ψ (gesloten) en φ ∘ φ, ψ (gesloten)
    - **Tak B:** ¬ψ → ¬φ ∘ φ → ψ
        - →R: ¬ψ → ¬φ, φ ∘ ψ
        - →L op ¬ψ → ¬φ: ¬φ, φ ∘ ψ en φ ∘ ¬ψ, ψ
        - ¬L in de eerste: φ ∘ φ, ψ (gesloten)
        - ¬R in de tweede: φ, ψ ∘ ψ (gesloten)

Alle takken zijn gesloten, dus de twee formules zijn logisch equivalent. Tak A is precies het bewijs van φ → ψ ⊨ ¬ψ → ¬φ en tak B dat van de omgekeerde richting. Twee formules zijn equivalent desda elk een geldig gevolg is van de andere.

---

## 11. Stappenplan en valkuilen

Elke vraag uit deze twee hoofdstukken komt neer op: zoek een tegenvoorbeeld van de juiste sequent.

### Welk tableau voor welke vraag?

| Vraag | Sequent | Gesloten betekent | Open betekent |
| --- | --- | --- | --- |
| Is Σ ⊨ ψ? | Σ ∘ ψ | geldig gevolg | ongeldig; de open tak is een tegenvoorbeeld |
| Is φ een tautologie? | ∘ φ | tautologie | geen tautologie; de open tak maakt φ vals |
| Is Σ consistent? | Σ ∘ | inconsistent | consistent; de open tak is een model |
| Is φ een contradictie? | φ ∘ | contradictie | geen contradictie; de open tak maakt φ waar |
| Is φ ≡ ψ? | ∘ φ ↔ ψ | equivalent | niet equivalent |

De rij voor contradicties staat niet op de slides, maar volgt direct uit de definities: φ is een contradictie desda {φ} inconsistent is.

### Nuttige verbanden

- Σ ⊨ ψ desda MOD(Σ) ⊆ MOD(ψ).
- ⊨ ψ desda ψ een tautologie is.
- Σ is inconsistent desda MOD(Σ) leeg is. Dan geldt Σ ⊨ ψ voor elke ψ.
- φ ≡ ψ desda φ ⊨ ψ én ψ ⊨ φ.
- Extra: Σ ⊨ ψ desda Σ ∪ {¬ψ} inconsistent is. Een tegenvoorbeeld van Σ ⊨ ψ is immers precies een model van Σ ∪ {¬ψ}.

### Stappenplan voor een tableau

1. Schrijf de sequent op: aannames links van ∘, conclusie rechts.
2. Pas eerst de niet-vertakkende regels toe: ¬L, ¬R, ∧L, ∨R en →R.
3. Controleer na elke stap of een formule links én rechts staat. Zo ja, dan is die tak gesloten (=) en stop je daar.
4. Vertak pas als het moet: ∧R, ∨L, →L, ↔L en ↔R.
5. Ga door tot elke tak gesloten is of enkel nog losse letters bevat.
6. Alles gesloten: geldig. Een open tak: lees het tegenvoorbeeld af (letters links 1, rechts 0, ontbrekende letters vrij) en controleer het door in te vullen.

### Veelgemaakte fouten

> [!warning] Valkuilen
> - **→L verwarren met ∨L.** Bij α → β links gaat α naar rechts in de ene tak (α vals) en β naar links in de andere (β waar).
> - **De implicatie verkeerd lezen.** → is enkel vals bij 1 → 0; een valse voorwaarde maakt de implicatie waar.
> - **"X als Y" vertalen als X → Y.** Het is Y → X.
> - **Een implicatie omkeren.** p → q ⊭ q → p, met tegenvoorbeeld p = 0, q = 1.
> - **Het gevolg bevestigen.** q, p → q ⊭ p.
> - **Geldig verwarren met waar.** Een geldige gevolgtrekking kan valse aannames en een valse conclusie hebben.
> - **Haakjes weglaten bij →.** p → (q → r) is niet equivalent met (p → q) → r.
> - **"Of" exclusief lezen.** In de logica is p ∨ q ook waar als beide waar zijn.
> - **Te vroeg sluiten.** Een tak sluit pas als dezelfde formule links én rechts staat. Staan p en ¬p allebei links, dan sluit de tak pas na ¬L (dan staat p links en rechts).
> - **Een tegenvoorbeeld niet controleren.** Vul het in: alle aannames moeten 1 zijn en de conclusie 0.

### Bron

Deze samenvatting volgt de slides *Propositielogica: Semantiek* en *Propositielogica: Geldig gevolg* van Logica en formele systemen (prof. dr. Doryan Temmerman, VUB, academiejaar 2026–2027). Wat als "extra" gemarkeerd is, staat niet op de slides.
