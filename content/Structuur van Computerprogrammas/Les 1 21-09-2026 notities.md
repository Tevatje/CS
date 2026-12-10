---
title: "Les 1 – Inleiding: praktische info & Scheme"
vak: Structuur van Computerprogramma's
les: 1
datum: 2026-09-21
tags:
  - structuur-van-computerprogrammas
  - hoorcollege
  - scheme
  - inleiding
  - syntax
  - evaluator
---

## 1. Praktische informatie & organisatie

### Studielast & Aanpak
- **Studietijd:** 255 uur in totaal (zeer zwaar vak).
- **Zelfstudie:** Reken op minimaal **8 uur per week extra thuiswerk** om bij te blijven.
- **Opbouw:** De leerstof is strikt **incrementeel** — alle concepten bouwen op elkaar voort en hangen met elkaar samen.
- **Materiaal:**
  - 12 hoofdstukken in totaal. De eerste drie hoofdstukken staan reeds op Canvas.
  - *Let op:* Alleen de slides volstaan niet!
  - Handboek: *Structure and Interpretation of Computer Programs* (SICP).
- **Hulpmiddelen:** **Geen AI gebruiken!**

### Begrippen & Tips
- **Paarse termen:** Woorden die in het paars op de presentatie staan, moet je **kennen**. Maak hiervoor een begrippenlijst aan.
- **Aanwezigheid:** Kom naar alle lessen. Er is weliswaar een formularium/cheatsheet op het examen, maar dat vervangt de lessen niet.

### Evaluatie & Examen
- **Eindexamen:** 100% schriftelijk (duur: 3 uur).
  - Programmeren gebeurt volledig op papier.
  - Logica en correct redeneren zijn het belangrijkst.
- **Tussentijdse evaluatie (Week 7):**
  - Telt voor 1BA mee voor **20%** van het eindcijfer indien het cijfer beter is dan het examenresultaat.
  - Doel: haal minimaal een 10/20.
  - *Reflectie:* Als je hard hebt gewerkt en alsnog een lage score behaalt, overweeg dan tijdig je richting/aanpak.
- **WPO & Dodona (5%):**
  - Oefeningen worden gemonitord via Dodona (alle WPO-oefeningen hier maken).
  - Telt mee voor 5% van het cijfer voor dit vak (aantonen dat je actief bezig bent).
  - Regelmatig werken is vereist; uitwerkingen hoeven niet vanaf de eerste keer perfect te zijn.

### Lesafspraken
- Kom op tijd.
- Wees stil tijdens het hoorcollege.
- Niet komen mag, maar stoor niet als je aanwezig bent.

---

## 2. Lesinhoud

### Wat is een computerprogramma?
- Een computerprogramma is tekst die voldoet aan bepaalde eisen en taken uitvoert op een computer (zie de slides op Canvas).

### Keuze van programmeertaal: Scheme
- Programmeertrends veranderen voortdurend. In plaats van een vluchtige trendtaal te doceren, kiest men voor een zeer fundamentele, algemene taal: **Scheme** (oorsprong in 1975, hier gebruikt in een moderne variant).
- **Filosofie:** Een programmeertaal moet je in staat stellen te doen wat je wilt in weinig regels code. Daarom kiezen we een taal met heel weinig syntaxregels.
- Dit verruimt je manier van denken over programmeren.

### Syntax vs. Semantiek
- **Syntax:** De schrijfregels van de taal (hoe je correct schrijft; een computer is uiterst strikt). De syntax verschilt sterk per taal.
- **Semantiek:** De betekenis van de instructies (wat het programma betekent en doet; het moet zinvol zijn).

### De twee basisregels voor S-expressies (Symbolische expressies)
Scheme kent slechts twee fundamentele syntaxregels:
1. **Atomaire uitdrukking:** Een atomaire uitdrukking is een geldige S-expressie.
2. **Samengestelde uitdrukking:** Iedere lijst van geldige S-expressies tussen ronde haakjes is zelf ook een geldige S-expressie: `(...)`.

### Uitvoering: Compiler vs. Interpreter (Evaluator)
Hoe laat je een computer de geschreven code uitvoeren?
- **Compiler:** Een programma dat broncode in één stap volledig omzet naar machine-instructies (enen en nullen). De computer voert deze instructies vervolgens direct en in één geheel uit.
- **Interpreter (Evaluator):** Een computerprogramma dat een programma stap voor stap uitvoert (vergelijkbaar met een tolk). In deze cursus gebruiken we een evaluator voor Scheme.
  - *(Evaluator = Interpreter; het "groene monster" komt later in de cursus aan bod).*
- **DrRacket:** De specifieke omgeving en evaluator die we gebruiken voor Scheme.

### Achtergrond & Context
- **MIT:** Het mekka van de informatica (Computer Science).
- **SICP:** *Structure and Interpretation of Computer Programs* geldt als de standaard ("de bijbel van CS"). Het boek telt 5 hoofdstukken:
  - 3 over **structuur**
  - 2 over **interpretatie**
- **Historiek:**
  - **1958 (MIT):** Ontstaan van LISP.
  - **1975:** Ontstaan van Scheme als een vereenvoudigde LISP-versie (*Revised Report on the Algorithmic Language Scheme* — thans R5RS).
  - DrRacket is een dialect binnen deze taalfamilie (veel variaties, maar in essentie hetzelfde).
- **"Programmable programming language" (Communications of the ACM, 2018):** De concepten zijn conceptueel zo sterk uitgedacht dat je naderhand vlot andere programmeertalen leert. Het is een compacte, maar bijzonder krachtige taal.

### Bouwstenen van een programma: Data & Procedures
Elk programma rust op twee fundamentele bouwstenen:
1. **Data:** De gegevens waarmee gewerkt wordt.
2. **Procedures:** De bewerkingen op die data (dataverwerking).
   - *Voorbeeld (Spotify):* De muziekbestanden/metadata zijn de data; wat je met de muziek doet (afspelen, organiseren) zijn de procedures.

In deze cursus bestuderen we verschillende aspecten van data en procedures:
- **Data combineren:** Het opbouwen van samengestelde datastructuren.
- **Data-abstractie:** Het toekennen van een betekenisvolle naam en abstractielaag aan data.

---

## 3. REPL & foutmeldingen
- **REPL (Read-Eval-Print Loop):** De lus die het programma uitvoert: *lees in, evalueer, print resultaat, herhaal.* "Geef me iets te doen, ik lees het en ik doe het."
- **Belangrijke terminologie voor fouten:**
  - *Cannot reference an identifier before its definition*
  - *Bad syntax*
  - *Read syntax: unexpected*

## 4. Notatiesystemen voor rekenkunde
Er bestaan 3 systemen om rekenkunde (expressies) te noteren, afhankelijk van waar de operator staat:

1. **Infix notatie:** Operator staat ertussen (bijv. `3 + 4`).
   - *Let op:* Dit is de meest gebruikte notatie in de wiskunde en veel talen, maar het vereist speciale voorrangsregels (bijv. vermenigvuldigen voor optellen).
2. **Prefix notatie:** Operator staat vooraan (bijv. `+ 3 4`).
   - Scheme gebruikt uitsluitend prefix notatie.
   - *Voorbeeld evalueren (van binnen naar buiten):* `(+ (* 12 3) 43) = 79`
3. **Postfix notatie:** Operator staat achteraan (bijv. `3 4 +`).
   - *Speciaal voorbeeld:* PostScript (de programmeertaal van printers) gebruikt dit systeem.

---
## 5. Afbeeldingen uit de les
