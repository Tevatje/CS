---
publish: true
title: Les 14.5 — Variabele Ariteit, Apply & Objectgericht Programmeren (H10)
created: 2026-11-19T10:06:13.899Z
modified: 2026-12-10T12:13:36.458Z
tags:
  - structuur-van-computerprogrammas
  - scheme
  - OOP
  - closures
  - apply
---


> [!tip] Studietip
> Gebruik het **[[Lambda-lab H6 (Hogere-orde Procedures)|Interactief Lambda-lab H6]]** om hogere-orde procedures, closures en omgevingsdiagrammen te herhalen als basis voor dit hoofdstuk!

## 1. De `apply`-procedure & Variabele Ariteit

- **`(apply proc lijst-met-argumenten)`**: Meta-procedure (ariteit 2) die `proc` oproept met de elementen uit de lijst als losse argumenten. Handig wanneer je op voorhand niet weet hoeveel argumenten er zullen zijn *(de lengte van de lijst moet uiteraard passen bij wat `proc` verwacht)*.
- **Procedures met variabele ariteit (*rest-parameters*):**
 ```scheme
  ; Minstens 3 verplichte argumenten; alle extra argumenten komen in lijst 'rest'
  (define (test a b c . rest)
    rest)

  ; Volledig optionele argumenten (dit is exact hoe 'list' zelf werkt!)
  (define (maak-lijst . all)
    all)

  ; Equivalent met lambda (zonder haakjes rond 'all'):
  (define maak-lijst-lambda
    (lambda all all))
 ```

## 2. Hoofdstuk 10: Objectgericht Programmeren (OOP) in Scheme

OOP vormt het **derde programmeerparadigma** in deze cursus (naast functioneel en imperatief programmeren), en vereist in Scheme **geen enkele nieuwe syntax**:

- Een **constructor ("moederprocedure")** maakt een lokale omgeving aan met interne toestandsvariabelen en geeft een **dispatch-closure ("dochterprocedure")** terug.
- Je communiceert met het object door **boodschappen (messages)** en argumenten naar die dochterprocedure te sturen (*message passing*).
- Elk object **encapsuleert zijn eigen interne state** volledig via zijn lexicale closure.
