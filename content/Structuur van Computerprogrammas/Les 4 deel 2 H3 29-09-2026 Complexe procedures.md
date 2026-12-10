---
publish: true
title: "Les 4 (deel 2) – H3: Complexe procedures"
created: 2026-11-09T11:01:50.939Z
modified: 2026-12-10T12:13:36.460Z
tags:
  - structuur-van-computerprogrammas
  - hoorcollege
  - scheme
  - if-cond
  - recursie
  - lokale-definities
  - debuggen
---


Een programma kan beslissingen nemen door middel van `if`- en `cond`-expressies.

## 1. Condities: `if` en `cond`
- Een `if`-expressie bestaat uit een test, een true-expressie en een else-expressie. Bijvoorbeeld: `((if (= 1 1) + -) 10 20)`.
- Schrijf leesbare code: vermijd geneste `if`-expressies en gebruik in plaats daarvan `cond`.
- Een `cond`-expressie neemt een lijst van clausules. Dit zijn gekoppelde uitdrukkingen die één voor één worden geprobeerd. Zodra een juiste conditie is gevonden, stopt de evaluatie.

> [!note]
> In Scheme zijn alle waarden *truthy*, behalve `#f`.

- De `else`-clausule vangt alle overblijvende gevallen op als geen van de eerdere tests waar is, en moet altijd als laatste clausule staan.
- Let op: als geen enkele test waar is en er is geen `else`, resulteert de `cond` in `void`. Dit is een speciale waarde in Scheme die niet wordt afgedrukt. Een `else`-clausule beschermt je dus tegen onbedoelde `void`-teruggaves.

## 2. Lokale definities en modulariteit
- Het is mogelijk om variabelen en procedures lokaal te definiëren. Je kunt dus binnen een variabele- of proceduredefinitie extra lokale definities nesten.
- Programma's horen modulair geschreven te worden. (Opmerking: een `define` kan inderdaad meerdere body-expressies bevatten).
- Een definitie specificeert *wat* iets is, terwijl een algoritme beschrijft *hoe* het uitgerekend kan worden.

## 3. Recursie
- Bij een recursieve procedure roept de procedure zichzelf opnieuw op, waarbij de vorige output (of een bewerking daarop) als nieuwe input dient.
- Een recursieve procedure heeft altijd twee dingen nodig: een recursieve oproep met andere waarden, en een stopconditie (via een `if` of `cond`) om oneindige loops te voorkomen.
- Voor elke recursieve oproep maakt Scheme een nieuwe, tijdelijke omgeving aan (een soort "kladblaadje").

## 4. Numerieke benadering (worteltrekken met Newton)
- In de informatica maken we vaak gebruik van numerieke analyse en benaderingsmethoden (*numerical approximation*) omdat we soms het exacte antwoord niet direct kunnen berekenen.
- Om een wortel te berekenen, kunnen we een iteratieve benaderingsmethode toepassen (bijvoorbeeld de *improve guess*-procedure van Newton).
- Het principe: je werkt iteratief met een initiële gok (*guess*). Om bijvoorbeeld de wortel van 144 te berekenen, neem je het gemiddelde van je guess en $144 / \text{guess}$. Door dit te herhalen, kom je steeds dichter bij de werkelijke waarde.
- Je moet hierbij altijd controleren of de gok goed genoeg is, bijvoorbeeld met: $|x - g^2| < \varepsilon$.

- We zijn hierbij vooral geïnteresseerd in het minimale aantal stappen dat nodig is voor een goede benadering. Houd er wel rekening mee dat zo'n iteratiemethode heel gevoelig kan zijn voor de gekozen startwaarde.

## 5. Tracers en debugging
- Bij het programmeren stuit je soms op oneindige loops. Tracers zijn dan nuttige hulpmiddelen om te achterhalen wat de computer exact aan het uitvoeren is.
- In Racket (R5RS) kun je `#%require` gebruiken om functionaliteiten uit andere modules te importeren.
