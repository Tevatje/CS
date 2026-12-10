---
title: Propositielogica – Afleidingen
vak: Logica en formele systemen
docent: Prof. dr. Doryan Temmerman
academiejaar: 2026-2027
hoofdstuk: 2.5
tags:
  - unief
  - logica
  - propositielogica
  - natuurlijke-deductie
  - samenvatting
---

> [!abstract] In één zin
> Bij [[Propositielogica - Semantiek en Geldig gevolg|geldig gevolg]] controleerden we gevolgtrekkingen **semantisch** (waarheidstabellen, tableaus, $\Sigma \models \varphi$). Nu werken we **syntactisch**: we **leiden de conclusie af** uit de aannames met puur formele regels ($\Sigma \vdash \varphi$).

**Plaats in de cursus:** Inleiding → Syntaxis → Semantiek → Geldig gevolg → **Afleidingen** → Metatheorie

---

## 1. Inleidend voorbeeld

Gegeven:
1. Jan vertelt een verhaal **en** Piet leest de krant. → $j \land p$
2. **Als** Jan een verhaal vertelt, **dan** lacht Marie. → $j \to m$
3. **Als** Piet de krant leest, **dan** kijkt Wilma tv. → $p \to w$

| Stap | Formule | Waarom | Regel (zie §2) |
|---|---|---|---|
| 1a | $j$ | uit 1 | ∧E |
| 2a | $m$ | uit 2 en 1a | →E |
| 1b | $p$ | uit 1 | ∧E |
| 2b | $w$ | uit 3 en 1b | →E |
| conclusie | $m \land w$ | uit 2a en 2b | ∧I |

Dus: $j \land p,\ j \to m,\ p \to w \vdash m \land w$.

Zo'n keten van stappen heet een **afleiding**. Elke stap volgt uit een **afleidingsregel**: een regel die aangeeft welke **conclusie** je uit welke **aannames** mag opschrijven. De regels zijn **puur syntactisch**: ze kijken alleen naar de vorm van formules, niet naar waarheidswaarden.

---

## 2. De afleidingsregels

Per connectief zijn er telkens twee soorten regels:
- **Introductie (I):** hoe *bouw* je een formule met dit connectief?
- **Eliminatie (E):** hoe *gebruik* je een formule met dit connectief?

> [!info] Notatie in deze samenvatting
> Afleidingen staan in **Fitch-stijl**:
> - Elke regel heeft een nummer, een formule en een verantwoording: de gebruikte regel + regelnummers, of bij een blok het bereik (bv. `3–6`).
> - Een ingesprongen blok met `│` is een **subafleiding** die start met een **hulpaanname**.
> - Binnen een blok mag je alles gebruiken wat **hoger staat in een nog open blok** (of bij de hoofdaannames).
> - Na de afsluitende regel (→I, ∨E, ¬I, ¬E\*) is de hulpaanname **ingetrokken**. Formules uit dat blok mag je daarna **niet** meer gebruiken; je verwijst alleen nog naar het blok als geheel.
> - Twee blokken na elkaar (bv. de twee gevallen bij ∨E) worden gescheiden door een lege regel: daar is de binnenste `│` onderbroken.

### 2.1 Conjunctie ($\land$)

| Regel | Schema | Uitleg |
|---|---|---|
| **∧I** | $\dfrac{\varphi \qquad \psi}{\varphi \land \psi}$ | Heb je beide, dan heb je de conjunctie. |
| **∧E** | $\dfrac{\varphi \land \psi}{\varphi}$ en $\dfrac{\varphi \land \psi}{\psi}$ | Uit een conjunctie mag je elk deel halen. |

> [!example]- Voorbeeld: $(p \land q) \land r \vdash p \land (q \land r)$
> ```
> 1  (p ∧ q) ∧ r     aanname
> 2  p ∧ q           ∧E 1
> 3  p               ∧E 2
> 4  q               ∧E 2
> 5  r               ∧E 1
> 6  q ∧ r           ∧I 4,5
> 7  p ∧ (q ∧ r)     ∧I 3,6
> ```

### 2.2 Implicatie ($\to$)

| Regel | Schema | Uitleg |
|---|---|---|
| **→E** (*modus ponens*) | $\dfrac{\varphi \qquad \varphi \to \psi}{\psi}$ | Heb je $\varphi$ én $\varphi\to\psi$, dan heb je $\psi$. |
| **→I** | $\dfrac{\begin{matrix}[\varphi] \\ \vdots \\ \psi\end{matrix}}{\varphi \to \psi}$ | Neem $\varphi$ als **hulpaanname**, leid $\psi$ af, trek de hulpaanname in → $\varphi \to \psi$. |

> [!tip] Strategie voor $\varphi \to \psi$ afleiden
> Neem $\varphi$ als hulpaanname en probeer $\psi$ te bereiken. Lukt dat, sluit dan af met →I.

> [!warning] →E werkt maar in één richting
> Uit $\psi$ en $\varphi \to \psi$ volgt **niet** $\varphi$ (*bevestigen van het consequent*).

> [!example]- Voorbeeld: $p \to (q \to r) \vdash (p \to q) \to (p \to r)$
> **Schets:** neem $p \to q$ als hulpaanname en leid daaruit (samen met de hoofdaanname) $p \to r$ af. Om $p \to r$ af te leiden: neem $p$ als hulpaanname en leid $r$ af.
> ```
> 1  p → (q → r)              aanname
> 2  │ p → q                  hulpaanname
> 3  │ │ p                    hulpaanname
> 4  │ │ q → r                →E 3,1
> 5  │ │ q                    →E 3,2
> 6  │ │ r                    →E 5,4
> 7  │ p → r                  →I 3–6
> 8  (p → q) → (p → r)        →I 2–7
> ```
> Met →I erbij krijg je zelfs $\vdash (p \to (q \to r)) \to ((p \to q) \to (p \to r))$: precies axioma 2 uit §7.

> [!example]- Voorbeeld: $p \to (q \to r) \vdash (p \land q) \to r$
> ```
> 1  p → (q → r)       aanname
> 2  │ p ∧ q           hulpaanname
> 3  │ p               ∧E 2
> 4  │ q               ∧E 2
> 5  │ q → r           →E 3,1
> 6  │ r               →E 4,5
> 7  (p ∧ q) → r       →I 2–6
> ```

### 2.3 Disjunctie ($\lor$)

| Regel | Schema | Uitleg |
|---|---|---|
| **∨I** | $\dfrac{\varphi}{\varphi \lor \psi}$ en $\dfrac{\psi}{\varphi \lor \psi}$ | Eén kant volstaat om de disjunctie te hebben. De andere kant mag je vrij kiezen. |
| **∨E** (*gevalsonderscheiding*) | $\dfrac{\varphi \lor \psi \qquad \begin{matrix}[\varphi] \\ \vdots \\ \chi\end{matrix} \qquad \begin{matrix}[\psi] \\ \vdots \\ \chi\end{matrix}}{\chi}$ | Volgt $\chi$ zowel uit $\varphi$ als uit $\psi$, dan volgt $\chi$ uit $\varphi \lor \psi$. Beide gevallen moeten **dezelfde** $\chi$ opleveren. |

> [!example]- Voorbeeld: $(p \lor q) \to r \vdash (p \to r) \land (q \to r)$
> ```
> 1   (p ∨ q) → r              aanname
> 2   │ p                      hulpaanname
> 3   │ p ∨ q                  ∨I 2
> 4   │ r                      →E 3,1
> 5   p → r                    →I 2–4
> 6   │ q                      hulpaanname
> 7   │ p ∨ q                  ∨I 6
> 8   │ r                      →E 7,1
> 9   q → r                    →I 6–8
> 10  (p → r) ∧ (q → r)        ∧I 5,9
> ```

> [!example]- Voorbeeld: $(p \to r) \land (q \to r) \vdash (p \lor q) \to r$
> ```
> 1   (p → r) ∧ (q → r)        aanname
> 2   p → r                    ∧E 1
> 3   q → r                    ∧E 1
> 4   │ p ∨ q                  hulpaanname
> 5   │ │ p                    hulpaanname (geval 1)
> 6   │ │ r                    →E 5,2
>     │
> 7   │ │ q                    hulpaanname (geval 2)
> 8   │ │ r                    →E 7,3
> 9   │ r                      ∨E 4, 5–6, 7–8
> 10  (p ∨ q) → r              →I 4–9
> ```
> Lijnen 5–6 en 7–8 zijn **twee aparte** blokken: in geval 2 mag je $p$ niet gebruiken.

### 2.4 Negatie ($\neg$)

We gebruiken $\bot$ (*falsum*): een formule die altijd onwaar is en voor een tegenspraak staat.

| Regel | Schema | Uitleg |
|---|---|---|
| **¬E** | $\dfrac{\varphi \qquad \neg\varphi}{\bot}$ | Een formule en haar negatie geven een tegenspraak. |
| **¬I** | $\dfrac{\begin{matrix}[\varphi] \\ \vdots \\ \bot\end{matrix}}{\neg\varphi}$ | Leidt hulpaanname $\varphi$ tot een tegenspraak, dan geldt $\neg\varphi$. |

> [!example]- Voorbeeld (contrapositie): $p \to q \vdash \neg q \to \neg p$
> ```
> 1  p → q            aanname
> 2  │ ¬q             hulpaanname
> 3  │ │ p            hulpaanname
> 4  │ │ q            →E 3,1
> 5  │ │ ⊥            ¬E 4,2
> 6  │ ¬p             ¬I 3–5
> 7  ¬q → ¬p          →I 2–6
> ```

> [!example]- Voorbeeld (De Morgan): $\neg p \land \neg q \vdash \neg(p \lor q)$
> ```
> 1   ¬p ∧ ¬q          aanname
> 2   ¬p               ∧E 1
> 3   ¬q               ∧E 1
> 4   │ p ∨ q          hulpaanname
> 5   │ │ p            hulpaanname (geval 1)
> 6   │ │ ⊥            ¬E 5,2
>     │
> 7   │ │ q            hulpaanname (geval 2)
> 8   │ │ ⊥            ¬E 7,3
> 9   │ ⊥              ∨E 4, 5–6, 7–8
> 10  ¬(p ∨ q)         ¬I 4–9
> ```
> Hier is $\chi = \bot$: ∨E werkt met elke formule, ook met $\bot$.

### 2.5 Bewijs uit het ongerijmde (¬E\*)

| Regel | Schema | Uitleg |
|---|---|---|
| **¬E\*** (*reductio ad absurdum*) | $\dfrac{\begin{matrix}[\neg\varphi] \\ \vdots \\ \bot\end{matrix}}{\varphi}$ | Leidt $\neg\varphi$ tot een tegenspraak, dan geldt $\varphi$. |

> [!warning] ¬I vs. ¬E\*
> - **¬I:** neem $\varphi$ aan → $\bot$ → besluit $\neg\varphi$
> - **¬E\*:** neem $\neg\varphi$ aan → $\bot$ → besluit $\varphi$
>
> Alleen ¬E\* is écht "klassiek". Zonder deze regel kom je bij de [[#8. Intuïtionistische logica|intuïtionistische logica]] (zie de nuance daar).

> [!example]- Voorbeeld (*ex falso*): $p \land \neg p \vdash q$
> Uit een tegenspraak volgt alles. In dit systeem heb je daar ¬E\* voor nodig.
> ```
> 1  p ∧ ¬p          aanname
> 2  p               ∧E 1
> 3  ¬p              ∧E 1
> 4  │ ¬q            hulpaanname
> 5  │ ⊥             ¬E 2,3
> 6  q               ¬E* 4–5
> ```
> De hulpaanname $\neg q$ wordt niet eens gebruikt: dat mag gewoon.

> [!example]- Voorbeeld: $\vdash \neg\neg p \to p$ (uit $\emptyset$)
> ```
> 1  │ ¬¬p            hulpaanname
> 2  │ │ ¬p           hulpaanname
> 3  │ │ ⊥            ¬E 2,1
> 4  │ p              ¬E* 2–3
> 5  ¬¬p → p          →I 1–4
> ```

> [!question]- Oefening: $\vdash p \to \neg\neg p$
> ```
> 1  │ p              hulpaanname
> 2  │ │ ¬p           hulpaanname
> 3  │ │ ⊥            ¬E 1,2
> 4  │ ¬¬p            ¬I 2–3
> 5  p → ¬¬p          →I 1–4
> ```
> Merk op: hier is ¬E\* **niet** nodig; dit is dus ook intuïtionistisch geldig.

> [!example]- Voorbeeld (uitgesloten derde): $\vdash p \lor \neg p$
> Met ∨I lukt het niet rechtstreeks: je kan noch $p$ noch $\neg p$ afleiden. Dus: neem het tegendeel aan.
> ```
> 1  │ ¬(p ∨ ¬p)        hulpaanname
> 2  │ │ p              hulpaanname
> 3  │ │ p ∨ ¬p         ∨I 2
> 4  │ │ ⊥              ¬E 3,1
> 5  │ ¬p               ¬I 2–4
> 6  │ p ∨ ¬p           ∨I 5
> 7  │ ⊥                ¬E 6,1
> 8  p ∨ ¬p             ¬E* 1–7
> ```

### 2.6 Equivalentie ($\leftrightarrow$)

Geen aparte regels: $\varphi \leftrightarrow \psi$ behandelen we als **dubbele implicatie** $(\varphi \to \psi) \land (\psi \to \varphi)$.

**Voorbeeld:** $\vdash p \leftrightarrow \neg\neg p$. We hebben $\vdash p \to \neg\neg p$ en $\vdash \neg\neg p \to p$; met ∧I volgt $\vdash (p \to \neg\neg p) \land (\neg\neg p \to p)$.

---

## 3. Overzicht van alle regels

| Connectief | Introductie | Eliminatie |
|---|---|---|
| $\land$ | $\varphi,\ \psi \;\Rightarrow\; \varphi \land \psi$ | $\varphi \land \psi \;\Rightarrow\; \varphi$ (of $\psi$) |
| $\to$ | $[\varphi] \dots \psi \;\Rightarrow\; \varphi \to \psi$ | $\varphi,\ \varphi \to \psi \;\Rightarrow\; \psi$ |
| $\lor$ | $\varphi$ (of $\psi$) $\;\Rightarrow\; \varphi \lor \psi$ | $\varphi \lor \psi,\ [\varphi]\dots\chi,\ [\psi]\dots\chi \;\Rightarrow\; \chi$ |
| $\neg$ | $[\varphi] \dots \bot \;\Rightarrow\; \neg\varphi$ | $\varphi,\ \neg\varphi \;\Rightarrow\; \bot$ |
| ¬E\* | | $[\neg\varphi] \dots \bot \;\Rightarrow\; \varphi$ |
| $\leftrightarrow$ | via $\to$ in beide richtingen | via $\to$ in beide richtingen |

Alle regels samen vormen het afleidingssysteem van de **natuurlijke deductie**. Regels met $[\,\cdot\,]$ werken met een hulpaanname: →I, ∨E (twee keer), ¬I en ¬E\*.

---

## 4. Strategie en valkuilen

Werk **van twee kanten**: van onderen uit het doel (welke regel levert deze vorm op?) en van boven uit de aannames (wat kan ik eruit halen?), tot ze elkaar raken.

**Vanuit het doel** (wat wil je bewijzen?)

| Doel | Aanpak |
|---|---|
| $\varphi \land \psi$ | Bewijs $\varphi$ en $\psi$ apart, dan ∧I. |
| $\varphi \to \psi$ | Hulpaanname $\varphi$, bereik $\psi$, dan →I. |
| $\neg\varphi$ | Hulpaanname $\varphi$, bereik $\bot$, dan ¬I. |
| $\varphi \lor \psi$ | Bewijs $\varphi$ of $\psi$, dan ∨I. Lukt dat niet (bv. $p \lor \neg p$): hulpaanname $\neg(\varphi \lor \psi)$, bereik $\bot$, dan ¬E\*. |
| $\bot$ | Zoek een $\chi$ waarvoor je $\chi$ én $\neg\chi$ hebt, dan ¬E. |
| atoom of vastgelopen | Hulpaanname $\neg\varphi$, bereik $\bot$, dan ¬E\*. |

**Vanuit de aannames** (wat heb je?)

| Aanname | Aanpak |
|---|---|
| $\varphi \land \psi$ | Haal meteen beide delen eruit met ∧E. |
| $\varphi \to \psi$ | Zorg dat je $\varphi$ hebt, dan →E. |
| $\varphi \lor \psi$ | Gevalsonderscheiding (∨E) met je huidige doel als $\chi$. |
| $\neg\varphi$ | Probeer $\varphi$ af te leiden; dan geeft ¬E een $\bot$ (handig binnen ¬I of ¬E\*). |

> [!failure] Veelgemaakte fouten
> - Een formule gebruiken uit een blok dat al **gesloten** is.
> - Een hulpaanname **niet intrekken**: aan het einde mogen alleen aannames uit $\Sigma$ open staan.
> - →E **omgekeerd** toepassen (uit $\psi$ en $\varphi \to \psi$ besluiten tot $\varphi$).
> - Bij ∨E in de twee gevallen een **verschillende** $\chi$ afleiden.
> - ¬I en ¬E\* door elkaar halen.
> - De verantwoording vergeten: noteer bij elke regel welke afleidingsregel en welke regelnummers je gebruikt.

---

## 5. Belangrijke definities

> [!definition] Afleidbaar
> Een formule $\varphi$ is **afleidbaar** uit een verzameling aannames $\Sigma$ als er een afleiding van $\varphi$ bestaat waarin **aan het eind alleen nog aannames uit $\Sigma$ van kracht zijn** (alle hulpaannames zijn ingetrokken).
> - Notatie: $\Sigma \vdash \varphi$
> - Niet afleidbaar: $\Sigma \nvdash \varphi$
> - Is $\Sigma = \emptyset$, dan is $\varphi$ een **stelling**: $\vdash \varphi$

> [!definition] Syntactisch consistent
> Een verzameling $\Gamma$ is **syntactisch consistent** als er **geen** formule $\varphi$ is met zowel $\Gamma \vdash \varphi$ als $\Gamma \vdash \neg\varphi$.
> Anders heet $\Gamma$ **syntactisch inconsistent**.
>
> Handig om te onthouden: $\Gamma$ is inconsistent desda $\Gamma \vdash \bot$ (via ¬E de ene kant op, via ¬E\* de andere).

**Voorbeelden**
- **Consistent:** $\{\neg p,\ p \to q,\ q\}$. Aantonen gaat het makkelijkst semantisch: met $p = 0$, $q = 1$ zijn alle formules waar, dus de verzameling heeft een model. Door de **correctheid** (zie §6) is ze dan ook syntactisch consistent: anders zou dat model zowel $\varphi$ als $\neg\varphi$ waar maken.
- **Inconsistent:** $\Gamma = \{p,\ p \to q,\ \neg q\}$, want $\Gamma \vdash q$ (→E uit $p$ en $p \to q$) én $\Gamma \vdash \neg q$ (aanname).

> [!theorem] Stelling 1
> $\Gamma$ is syntactisch consistent **desda** er een formule $\varphi$ bestaat met $\Gamma \nvdash \varphi$.
> *(Een inconsistente verzameling bewijst dus álles; zie ex falso.)*

> [!theorem] Stelling 2
> $\Gamma \nvdash \varphi$ **desda** $\Gamma \cup \{\neg\varphi\}$ syntactisch consistent is.
> Anders gezegd: $\Gamma \vdash \varphi$ desda $\Gamma \cup \{\neg\varphi\}$ inconsistent is. Dit is de syntactische tegenhanger van "$\Sigma \models \varphi$ desda $\Sigma \cup \{\neg\varphi\}$ geen model heeft".

> [!example]- Bewijsschets van Stelling 1 en 2 (het volledige bewijs volgt later in de cursus)
> **Stelling 1**
> - (⇒) Is $\Gamma$ consistent, dan kunnen $\Gamma \vdash p$ en $\Gamma \vdash \neg p$ niet allebei gelden. Minstens één van de twee is dus niet afleidbaar.
> - (⇐) Contrapositie: is $\Gamma$ inconsistent, dan $\Gamma \vdash \psi$ en $\Gamma \vdash \neg\psi$. Voor een willekeurige $\varphi$: neem $\neg\varphi$ als hulpaanname, ¬E op $\psi$ en $\neg\psi$ geeft $\bot$, en ¬E\* geeft $\varphi$. Dus $\Gamma \vdash \varphi$ voor elke $\varphi$.
>
> **Stelling 2** (in de vorm $\Gamma \vdash \varphi$ desda $\Gamma \cup \{\neg\varphi\}$ inconsistent)
> - (⇒) Uit $\Gamma \vdash \varphi$ volgt $\Gamma \cup \{\neg\varphi\} \vdash \varphi$, en $\Gamma \cup \{\neg\varphi\} \vdash \neg\varphi$ want het is een aanname. Dus inconsistent.
> - (⇐) Is $\Gamma \cup \{\neg\varphi\}$ inconsistent, dan $\Gamma \cup \{\neg\varphi\} \vdash \bot$. Neem in een afleiding uit $\Gamma$ dus $\neg\varphi$ als hulpaanname, leid $\bot$ af, en sluit af met ¬E\*: $\Gamma \vdash \varphi$.

---

## 6. Volledigheidsstelling

> [!important] Stelling: $\Sigma \vdash \varphi \iff \Sigma \models \varphi$
> - **Correctheid** (*soundness*): als $\Sigma \vdash \varphi$, dan $\Sigma \models \varphi$. *Wat je kan afleiden, is ook geldig.*
> - **Volledigheid** (*completeness*): als $\Sigma \models \varphi$, dan $\Sigma \vdash \varphi$. *Alles wat geldig is, kan je afleiden.*
>
> De naam "volledigheidsstelling" is wat ongelukkig, want ze omvat beide richtingen. Het bewijs moet je **niet** kennen.

**Syntactisch ($\vdash$) en semantisch ($\models$) vallen dus samen.**

| Syntactisch | Semantisch |
|---|---|
| $\Sigma \vdash \varphi$ (afleidbaar) | $\Sigma \models \varphi$ (geldig gevolg) |
| $\vdash \varphi$ (stelling) | $\models \varphi$ (tautologie) |
| syntactisch consistent | semantisch consistent (heeft een model, vervulbaar) |
| syntactisch inconsistent ($\Gamma \vdash \bot$) | semantisch inconsistent (geen model) |

> [!tip] Welke kant gebruik je?
> - Iets **wél** aantonen ($\Sigma \vdash \varphi$, inconsistentie): geef een **afleiding**.
> - Iets **níét** aantonen ($\Sigma \nvdash \varphi$, consistentie): geef een **tegenvoorbeeld/model** (waardering). Door de correctheid volstaat dat.

---

## 7. Axiomatisch afleiden

> [!note] Niet te kennen voor het examen

- In **natuurlijke deductie** spelen de *regels* de hoofdrol; in **axiomatisch afleiden** de *axioma's*.
- Een axiomatisch systeem = axioma's + afleidingsregels (de traditionele wiskundige manier).

**Axiomatiek S** (enkel $\neg$ en $\to$, wat functioneel volledig is). Dit zijn axioma*schema's*: elke invulling voor $\varphi, \psi, \chi$ is een axioma.
1. $\varphi \to (\psi \to \varphi)$
2. $(\varphi \to (\psi \to \chi)) \to ((\varphi \to \psi) \to (\varphi \to \chi))$
3. $(\neg\varphi \to \neg\psi) \to (\psi \to \varphi)$

Enige regel: **modus ponens**: uit $\varphi$ en $\varphi \to \psi$ volgt $\psi$.
Notatie: $\Sigma \vdash_S \varphi$.

> Stelling: $\Sigma \vdash \varphi \iff \Sigma \vdash_S \varphi$, dus axiomatiek S en natuurlijke deductie zijn equivalent.

---

## 8. Intuïtionistische logica

> [!note] Niet te kennen voor het examen

Laat je regels weg, dan krijg je **deelsystemen**. Laat je **¬E\*** (bewijs uit het ongerijmde) weg, dan zijn dit **geen stellingen** meer:
- dubbele negatie: $\neg\neg p \to p$
- uitgesloten derde: $p \lor \neg p$

Wel nog afleidbaar: bv. $p \to \neg\neg p$ en contrapositie $p \to q \vdash \neg q \to \neg p$ (die gebruiken alleen ¬I en ¬E).

> [!note] Nuance
> Zonder ¬E\* kan je ook *ex falso* niet meer afleiden: het voorbeeld in §2.5 gebruikt ¬E\*. Strikt genomen heet het systeem dat je dan overhoudt **minimale logica**. Voor intuïtionistische logica vervang je ¬E\* door de zwakkere regel **⊥E**: $\dfrac{\bot}{\varphi}$ (uit een tegenspraak volgt alles).

---

## 🧠 Snel herhalen

> [!faq]- Wat is het verschil tussen $\vdash$ en $\models$?
> $\vdash$ = syntactisch (er bestaat een afleiding); $\models$ = semantisch (elke waardering die de aannames waar maakt, maakt de conclusie waar). Door de volledigheidsstelling vallen ze samen.

> [!faq]- Welke regels gebruiken een hulpaanname?
> →I, ∨E (twee keer), ¬I en ¬E\*.

> [!faq]- Wanneer is $\varphi$ een stelling?
> Als $\emptyset \vdash \varphi$: afleidbaar zonder (open) aannames.

> [!faq]- Hoe bewijs je $\varphi \to \psi$?
> Hulpaanname $\varphi$, leid $\psi$ af, sluit af met →I.

> [!faq]- Hoe bewijs je $\neg\varphi$?
> Hulpaanname $\varphi$, leid $\bot$ af, sluit af met ¬I.

> [!faq]- Wanneer gebruik je ¬E\* in plaats van ¬I?
> Als je doel **geen** negatie is (bv. een atoom of $p \lor \neg p$) en het rechtstreeks niet lukt: hulpaanname $\neg\varphi$, leid $\bot$ af, besluit $\varphi$.

> [!faq]- Hoe gebruik je $\varphi \lor \psi$?
> Gevalsonderscheiding (∨E): leid hetzelfde $\chi$ af uit $\varphi$ en uit $\psi$.

> [!faq]- Hoe toon je aan dat $\Gamma$ (in)consistent is?
> Inconsistent: leid een $\varphi$ én $\neg\varphi$ af (of meteen $\bot$). Consistent: geef een waardering die alles in $\Gamma$ waar maakt; door de correctheid is $\Gamma$ dan consistent.

> [!faq]- Wat valt weg in de intuïtionistische logica?
> ¬E\*, en daarmee $\neg\neg p \to p$ en $p \lor \neg p$. Om *ex falso* te behouden komt de zwakkere regel ⊥E in de plaats.
