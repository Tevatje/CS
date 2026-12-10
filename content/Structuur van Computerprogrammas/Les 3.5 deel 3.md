---
title: "Les 3 (deel 3) – Special forms: if & cond"
vak: Structuur van Computerprogramma's
les: 3
datum: 2026-09-24
tags:
  - structuur-van-computerprogrammas
  - hoorcollege
  - scheme
  - racket
  - if-cond
  - special-forms
---

## 1. De `if` Special Form
De `if` expressie (een zogenaamde *special form*) vereist 3 parameters in de volgende volgorde: `(if <test> <consequent> <alternatief>)`.

- **Test**: De voorwaarde die geëvalueerd wordt.
- **Consequent**: Wat er wordt uitgevoerd als de test *juist* (true) is.
- **Alternatief**: Wat er wordt uitgevoerd als de test *fout* (false) is.

> [!note] Belangrijk
> In Scheme evalueert zowat alles standaard naar `true`, behalve expliciet de boolean `#f`.

- De body van een `define` kan perfect bestaan uit een `if`-test.

---

## 2. De `cond` Special Form
Als je veel opeenvolgende `if`-testen nodig hebt, kan je de **`cond`** structuur gebruiken (dit werd in de les omschreven als een "if op steroids"). Deze structuur evalueert condities opeenvolgend tot er één klopt.

### Syntaxis
```scheme
(cond (<test1> <actie1>)
      (<test2> <actie2>)
      (<test3> <actie3>)
      ...)
```
