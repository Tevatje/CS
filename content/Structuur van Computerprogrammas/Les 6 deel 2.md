---
title: "Les 6 – Indirecte recursie en overzicht procedures vs. processen (deel 2, H4)"
vak: Structuur van Computerprogramma's
les: 6
datum: 2026-10-08
tags:
  - structuur-van-computerprogrammas
  - hoorcollege
  - scheme
  - recursie
  - iteratie
  - procedures-vs-processen
---

## 1. Directe vs. indirecte recursie

![[Pasted image 20261008142823.png]]

> [!abstract] Kern
> Soms gaat een recursieve oproep **via een andere procedure**.

- **Directe recursie:** een procedure roept **zichzelf** rechtstreeks op.
- **Indirecte recursie:** een procedure roept een **andere procedure** op, die uiteindelijk de eerste weer oproept.
  - Op het schema: `procedure 1` → `procedure 2` → `procedure 3` → terug naar `procedure 1`. Er zit dus een **cyclus** in de oproepen.
- Het speciale geval met **twee** procedures die elkaar oproepen heet **mutuele recursie** (*wederzijdse recursie*).

### Voorbeeld: `my-odd?` en `my-even?`

```scheme
(define (my-odd? n)
  (if (= n 0)
      #f
      (my-even? (- n 1))))

(define (my-even? n)
  (if (= n 0)
      #t
      (my-odd? (- n 1))))
```

> [!tip] Idee erachter
> Een getal is **even/oneven** als de **voorganger oneven/even** is.
> - `0` is even → `my-even? 0` geeft `#t`, `my-odd? 0` geeft `#f`.
> - Voor andere $n$: schuif één stap op (`n - 1`) en vraag het aan de **andere** procedure.

Voorbeeld van de uitvoering van `(my-even? 3)`:

```
(my-even? 3)
→ (my-odd? 2)
→ (my-even? 1)
→ (my-odd? 0)
→ #f          ; 3 is niet even
```

- Beide recursieve oproepen staan in **staartpositie**, dus dit genereert een **iteratief proces** (ondanks de indirecte recursie).
- Geen enkele procedure roept zichzelf rechtstreeks op, maar de **combinatie** is wel recursief.

---

## 2. Procedures vs. processen: overzicht

![[Pasted image 20261008142838.png]]

Het schema bestaat uit **twee niveaus**:

| Niveau                              | Wat wordt er ingedeeld?                    |
| ----------------------------------- | ------------------------------------------ |
| **Classificatie van soorten programmatekst** | de **procedure** (de code zelf, syntactisch) |
| **Classificatie van wat er gebeurt** | het **proces** (de uitvoering in de computer) |

### Soorten programmatekst (procedures)

Een Scheme-procedure is van één van deze types:

1. **Simpele procedure:** geen recursie, geen `do`.
2. **Recursieve procedure:** roept zichzelf (direct of indirect) op.
3. **Iteratieve procedure:** gebruikt `do`.

### Wat er gebeurt (processen)

| Procedure                | Gegenereerd proces                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| Simpele procedure        | **Genereert niet echt een proces**, tenzij ze **indirecte recursie/iteratie** bevat (via andere procedures) |
| Recursieve procedure     | een **recursief proces** (*constructieve* of *boomrecursie*) **of** een **iteratief proces** (*staartrecursie*) |
| Iteratieve procedure (`do`) | altijd een **iteratief proces** (iteratie)                                                           |

> [!important] Samengevat
> - Een **recursieve procedure** kan **twee soorten processen** genereren: recursief of iteratief → afhankelijk van de **staartpositie**.
> - Een **`do`** genereert **altijd** een iteratief proces.
> - Een **simpele procedure** genereert op zichzelf geen echt proces.

### Groeiorde

> [!note] Let op
> Zowel **recursieve** als **iteratieve** processen kunnen **lineair**, **logaritmisch**, **exponentieel**, ... zijn (zie *Algoritmen en Datastructuren*).
> Het type proces (recursief of iteratief) zegt dus **niets over de snelheid**: dat is een aparte indeling.

---

## 3. Samenvatting

- **Indirecte recursie:** de recursieve oproep gaat via een **andere procedure**; bij 2 procedures spreken we van **mutuele recursie** (`my-odd?` / `my-even?`).
- Een **procedure** is *tekst*, een **proces** is wat er *gebeurt*; die twee worden apart ingedeeld.
- **Recursieve procedure** → recursief proces (boomrecursie) of iteratief proces (staartrecursie).
- **`do`-procedure** → altijd een iteratief proces.
- **Simpele procedure** → geen echt proces, tenzij via indirecte recursie/iteratie.
- Recursieve en iteratieve processen kunnen allebei lineair, logaritmisch of exponentieel zijn.
