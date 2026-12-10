---
title: "Les 12 (deel 2) – Abstracte datatypes (ADT)"
vak: Structuur van Computerprogramma's
les: 12
datum: 2026-11-05
tags:
  - structuur-van-computerprogrammas
  - scheme
  - adt
  - abstractie
  - libraries
---

## 1. ADT

- **ADT** → abstracte datastructuur.
- `cxr`: library met `car`, `cdr`.

> [!info] Belangrijk principe van abstractie: andere code die een geïmporteerde abstractie gebruikt, moet de regels van de abstractie respecteren.

- In een hoge laag mag je geen details van een lagere laag gebruiken?

> [!definition] ADT
> Een ADT is een abstract concept. Gegeven een programmeertaal, dan kiest een implementator voor een representatie en een implementatie. De implementator probeert de representatie zo goed mogelijk weg te stoppen voor de gebruikers (bvb. met libraries). Enkel de operaties uit het ADT zijn de procedures die in de export-lijst staan van de library.

- 2 soorten programmeurs: **implementators** en **gebruikers**.
