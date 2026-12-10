---
publish: true
title: "Samenvatting Calculus — Semester 1"
description: Volledige samenvatting en stappenplannen voor Limieten, Continuïteit, Afgeleiden, Integralen en Differentiaalvergelijkingen
vak: "Wiskunde (Calculus)"
tags:
  - wiskunde
  - calculus
  - samenvatting
  - differentiaalvergelijkingen
---

> **Gebaseerd op het volledige cursusmateriaal:** Limieten (`1a. limieten_totaal.pdf`), Continuïteit (`1b. continuiteit.pdf`), Afgeleiden 1–3 & Inverse functies (`afgeleiden1–3.pptx`, `inverse_functie.pptx`), Integralen (`integralen.pptx`) en Differentiaalvergelijkingen (`dv-final.pdf` van Prof. Dominique Maes, `DV_deel1–2.pptx` en de geannoteerde collegeslides).
>
> **Focus van deze samenvatting:** Eerst *begrijpen* wat er wiskundig en grafisch gebeurt, daarna *stappenplannen* en *uitgewerkte oefeningen* om examenvragen vlot op te lossen. **Deel 5 (Differentiaalvergelijkingen)** is extra uitgebreid uitgewerkt.

---

## Inhoudsopgave

1. [Deel 1: Limieten & Continuïteit](#deel-1-limieten--continuïteit)
2. [Deel 2: Afgeleiden & Technieken](#deel-2-afgeleiden--technieken)
3. [Deel 3: Toepassingen van Afgeleiden](#deel-3-toepassingen-van-afgeleiden)
4. [Deel 4: Integralen](#deel-4-integralen)
5. [Deel 5: Differentiaalvergelijkingen (Uitgebreide Gids)](#deel-5-differentiaalvergelijkingen-uitgebreide-gids)
   - [5.1 Wat is een differentiaalvergelijking? (Intuïtie & raaklijnenveld)](#51-wat-is-een-differentiaalvergelijking-intuïtie--raaklijnenveld)
   - [5.2 Classificatie (Altijd stap 1 op het examen!)](#52-classificatie-altijd-stap-1-op-het-examen)
   - [5.3 Beslisboom: welke methode gebruik ik?](#53-beslisboom-welke-methode-gebruik-ik)
   - [5.4 Type 1: 1e orde scheidbare DV](#54-type-1-1e-orde-scheidbare-dv)
   - [5.5 Type 2: 1e orde lineaire DV (Integrerende factor)](#55-type-2-1e-orde-lineaire-dv-integrerende-factor)
   - [5.6 Type 3: 2e orde lineaire DV met constante coëfficiënten](#56-type-3-2e-orde-lineaire-dv-met-constante-coëfficiënten)
   - [5.7 Top 10 examenvalkuilen bij DV's](#57-top-10-examenvalkuilen-bij-dvs)
   - [5.8 Extra oefenreeks DV's met verborgen oplossingen](#58-extra-oefenreeks-dvs-met-verborgen-oplossingen)

> **Examencheck uit de slides ("Niet te kennen"):**
> - Bewijzen van grote stellingen (*Sandwich, $\lim_{\theta\to 0}\frac{\sin\theta}{\theta}=1$, afleidbaar $\Rightarrow$ continu, Rolle, Middelwaardestelling, 1e/2e afgeleidetest, Fundamentele stelling van de calculus*) staan expliciet gemarkeerd als **Bewijs NIET**. Wel goed kennen: de **voorwaarden** (bv. continu op $[a,b]$, afleidbaar op $]a,b[$) en de **toepassing**!
> - **§3.8 Differentialen** staat expliciet aangeduid als **NIET**.
> - **§5.2 Sommatieformules** (zoals $\sum k^2$): op slide 15 staat **Niet kennen** (wel begrijpen wat een Riemannsom is).

---

# Deel 1: Limieten & Continuïteit

## 1.1 Intuïtie en formele definitie van een limiet

### Begrijpen
De limiet $\lim_{x \to x_0} f(x) = L$ kijkt **niet** naar wat er *in* $x_0$ gebeurt, maar wat er **vlak naast $x_0$** gebeurt.
- De functie hoeft **niet gedefinieerd** te zijn in $x_0$ (bv. een perforatie/gat zoals $f(x)=\frac{x^2-1}{x-1}$ in $x=1$).
- Zelfs als $f(x_0)$ wél bestaat, hoeft de limiet **niet gelijk** te zijn aan $f(x_0)$.

### Formele $\varepsilon$-$\delta$-definitie
We zeggen dat $\lim_{x \to x_0} f(x) = L$ als:
$$\forall \varepsilon > 0,\; \exists \delta > 0 \text{ zodat } 0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon$$

**Hoe lees je dit intuïtief?**
Jij kiest een willekeurig kleine foutmarge $\varepsilon$ rond de uitkomst $L$ (op de $y$-as). Ik kan dan altijd een voldoend smal venster $\delta$ rond $x_0$ (op de $x$-as, exclusief $x_0$ zelf via $0 < |x-x_0|$) vinden zodat elke $x$ in dat venster een uitkomst $f(x)$ binnen de foutmarge $\varepsilon$ geeft.

**Oefentype — Zoek $\delta$ voor gegeven $\varepsilon$ (bv. $\lim_{x\to 4}(2x-1) = 7$):**
1. Schrijf $|f(x) - L| < \varepsilon$ uit: $|(2x - 1) - 7| < \varepsilon \iff |2x - 8| < \varepsilon$.
2. Factoriseer $|x - x_0|$ naar buiten: $2|x - 4| < \varepsilon \iff |x - 4| < \frac{\varepsilon}{2}$.
3. Kies $\delta = \frac{\varepsilon}{2}$ (voor $\varepsilon = 2$ dus $\delta = 1$).

---

## 1.2 Limieten berekenen: het stappenplan

Wanneer je $\lim_{x \to c} f(x)$ moet berekenen, probeer altijd in deze volgorde:

1. **Direct invullen:** Bij veeltermen, rationale functies en goniometrische functies mag je $c$ invullen **als de noemer niet nul is** (en de functie in $c$ gedefinieerd is).
2. **Onbepaalde vorm $\frac{0}{0}$?**
   - **Rationale functie:** Ontbind teller en noemer in factoren en deel de gemeenschappelijke factor $(x - c)$ weg.
     - *Voorbeeld:* $\lim_{x\to 1}\frac{x^2+x-2}{x^2-x} = \lim_{x\to 1}\frac{(x-1)(x+2)}{x(x-1)} = \lim_{x\to 1}\frac{x+2}{x} = 3$.
   - **Wortelvorm:** Vermenigvuldig teller en noemer met de **toegevoegde uitdrukking** ($\sqrt{A}-B \leftrightarrow \sqrt{A}+B$).
     - *Voorbeeld:* $\lim_{x\to 0}\frac{\sqrt{x^2+100}-10}{x^2} = \lim_{x\to 0}\frac{(x^2+100)-100}{x^2(\sqrt{x^2+100}+10)} = \lim_{x\to 0}\frac{1}{\sqrt{x^2+100}+10} = \frac{1}{20}$.
   - **Goniometrisch (met $x \to 0$):** Gebruik de standaardlimieten (**$x$ in radialen!**):
     $$\lim_{\theta \to 0}\frac{\sin \theta}{\theta} = 1 \qquad\text{en}\qquad \lim_{h \to 0}\frac{\cos(h) - 1}{h} = 0$$
     - *Truc:* Zorg dat het argument van $\sin$ exact gelijk is aan de noemer:
       $$\lim_{x \to 0}\frac{\sin(2x)}{5x} = \frac{2}{5}\lim_{x \to 0}\frac{\sin(2x)}{2x} = \frac{2}{5}\cdot 1 = \frac{2}{5}$$
3. **Oscillerende functies (bv. $x^2 \sin(1/x)$):** Gebruik het **Sandwich-theorema (insluitstelling)**:
   Als $g(x) \le f(x) \le h(x)$ rond $c$ en $\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L$, dan $\lim_{x\to c} f(x) = L$.
   - *Toepassing:* $-1 \le \sin(1/x) \le 1 \implies -x^2 \le x^2\sin(1/x) \le x^2$. Omdat beide grenzen naar $0$ gaan voor $x\to 0$, is de limiet $0$.
   - *Opgelet:* $\lim_{x\to 0}\sin(1/x)$ zelf bestaat **niet** (blijft oneindig snel oscilleren tussen $-1$ en $1$).
4. **Splitsingspunten of absolute waarden:** Bereken apart de **linkerlimiet** ($x \to x_0^-$) en **rechterlimiet** ($x \to x_0^+$).
   - De limiet bestaat $\iff$ linker- en rechterlimiet bestaan **én zijn aan elkaar gelijk**.
5. **Getal ($\neq 0$) gedeeld door $0$:** Dit geeft een **oneigenlijke (oneindige) limiet** ($+\infty$ of $-\infty$). Controleer het teken links en rechts van $x_0$!

---

## 1.3 Limieten op oneindig & Asymptoten

### Limieten voor $x \to \pm\infty$
- **Veeltermen:** De hoogste macht (**dominante term**) bepaalt alles.
- **Rationale functies** $\frac{a_n x^n + \dots}{b_m x^m + \dots}$: Deel teller en noemer door de hoogste macht van $x$ in de noemer (of kijk naar de dominante termen).
  - *Let op bij $\sqrt{x^2}$:* Voor $x \to +\infty$ geldt $\sqrt{x^2} = x$, maar voor $x \to -\infty$ geldt $\sqrt{x^2} = |x| = -x$!

### Asymptoten bij rationale functies $f(x) = \frac{T(x)}{N(x)}$
| Type asymptoot | Definitie | Snelle regel voor rationale functies |
| :--- | :--- | :--- |
| **Verticale asymptoot (VA)** $x = a$ | $\lim_{x\to a^-} f(x) = \pm\infty$ of $\lim_{x\to a^+} f(x) = \pm\infty$ | Nulpunt $a$ van de noemer dat **geen** nulpunt is van de teller. *(Wel nulpunt van teller? Eerst vereenvoudigen: mogelijk een **perforatie**!)* |
| **Horizontale asymptoot (HA)** $y = b$ | $\lim_{x\to +\infty} f(x) = b$ of $\lim_{x\to -\infty} f(x) = b$ | • $\text{graad}(T) < \text{graad}(N) \implies y = 0$ ($x$-as)<br>• $\text{graad}(T) = \text{graad}(N) \implies y = \frac{a_n}{b_m}$ |
| **Schuine asymptoot (SA)** $y = ax + b$ | $\lim_{x\to \pm\infty} [f(x) - (ax+b)] = 0$ | $\text{graad}(T) = \text{graad}(N) + 1$. Vind $ax+b$ via **Euclidische deling** (quotiënt is de SA, rest/$N(x) \to 0$). |

> **Opgelet:** Een asymptoot hoeft niet tweezijdig te zijn (een functie kan bv. een andere HA hebben voor $x\to +\infty$ dan voor $x\to -\infty$).

---

## 1.4 Continuïteit & Tussenwaardestelling

### Continuïteitstest in een inwendig punt $c$
Een functie $f$ is **continu in $c$** als aan **alle drie** voorwaarden voldaan is:
1. $f(c)$ bestaat ($c \in \text{dom}(f)$).
2. $\lim_{x\to c} f(x)$ bestaat (dus linker- en rechterlimiet bestaan en zijn gelijk).
3. $\lim_{x\to c} f(x) = f(c)$.

*(In een linkereindpunt $a$ gebruiken we de rechterlimiet $x \to a^+$; in een rechtereindpunt $b$ de linkerlimiet $x \to b^-$.)*

### De 4 soorten discontinuïteiten
1. **Ophefbare discontinuïteit:** De limiet $L$ bestaat, maar $f(c)$ bestaat niet of $f(c) \neq L$. Je kunt dit "repareren" met de **continue uitbreiding**: definieer $F(c) = L$ en $F(x) = f(x)$ voor $x \neq c$.
2. **Sprongdiscontinuïteit:** Linker- en rechterlimiet bestaan allebei, maar zijn **verschillend**.
3. **Oneindige discontinuïteit:** De limiet is $\pm\infty$ (verticale asymptoot, bv. $1/x^2$).
4. **Oscillerende discontinuïteit:** De functie blijft op en neer springen zonder limiet (bv. $\sin(1/x)$).

### Tussenwaardestelling (Intermediate Value Theorem)
Als $f$ **continu** is op een **gesloten interval $[a, b]$**, dan neemt $f$ elke waarde $y_0$ tussen $f(a)$ en $f(b)$ minstens één keer aan: $\exists c \in [a,b]$ met $f(c) = y_0$.

- **Examenvraag — "Toon aan dat vergelijking $g(x) = h(x)$ minstens één oplossing heeft in $[a,b]$":**
  1. Definieer $f(x) = g(x) - h(x)$.
  2. Vermeld expliciet dat $f$ **continu** is op $[a,b]$ (als som/samenstelling van continue functies).
  3. Bereken $f(a)$ en $f(b)$ en toon aan dat ze een **tegengesteld teken** hebben ($f(a)\cdot f(b) < 0$).
  4. Besluit met de tussenwaardestelling dat er een $c \in ]a,b[$ bestaat met $f(c) = 0$.

---

# Deel 2: Afgeleiden & Technieken

## 2.1 Definitie & Betekenis van de afgeleide

### Begrijpen
De afgeleide $f'(x_0)$ is de limiet van de richtingscoëfficiënt (rico) van de koorde $PQ$ als $Q$ naar $P$ beweegt:
$$f'(x_0) = \lim_{h \to 0}\frac{f(x_0 + h) - f(x_0)}{h} = \lim_{z \to x_0}\frac{f(z) - f(x_0)}{z - x_0}$$
In één zin is $f'(x_0)$ tegelijk:
- de **helling** van de grafiek in $(x_0, f(x_0))$;
- de **rico van de raaklijn** in $(x_0, f(x_0))$, met raaklijnvergelijking:
  $$y - f(x_0) = f'(x_0)(x - x_0)$$
- de **ogenblikkelijke veranderingssnelheid** van $y$ ten opzichte van $x$ (fysica: positie $s(t) \xrightarrow{\text{afleiden}}$ snelheid $v(t) = s'(t) \xrightarrow{\text{afleiden}}$ versnelling $a(t) = v'(t) = s''(t)$).

### Verband met continuïteit (Examenvraag!)
- **Differentieerbaar in $c \implies$ Continu in $c$.**
- **Omgekeerde geldt NIET!** Een continue functie is **niet** afleidbaar in:
  - een **hoekpunt/knik** (bv. $f(x) = |x|$ in $x=0$: linkerafgeleide $-1 \neq$ rechterafgeleide $+1$);
  - een **keerpunthoek / cusp** (bv. $x^{2/3}$ in $x=0$);
  - een **verticale raaklijn** (bv. $\sqrt[3]{x}$ in $x=0$, helling $\to \infty$);
  - een **discontinuïteit** (sprong, asymptoot, oscillatie).

---

## 2.2 Basisregels, Kettingregel & Inverse functies

Zie het [Formularium](Calculus_Semester1_Formularium.md) voor de volledige lijst "Te kennen afgeleiden". Let vooral op deze **4 cruciale technieken**:

### 1. Kettingregel ("Outside-Inside")
Voor een samengestelde functie $y = f(g(x))$ (schrijf $u = g(x)$):
$$\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = f'(g(x))\cdot g'(x)$$
- **Aanpak:** Werk van **buiten naar binnen**. Leid de buitenste functie af (laat het binnenste staan!) en vermenigvuldig met de afgeleide van het binnenste.
- *Voorbeeld:* $\frac{d}{dx}\left[\sin^5(x^2 + 1)\right] = 5\sin^4(x^2+1)\cdot \cos(x^2+1)\cdot (2x)$.
- **Belangrijk:** Goniometrische afgeleiden gelden **enkel in radialen**!

### 2. Afgeleide van de inverse functie (§7.1)
Een functie heeft een inverse $f^{-1}$ als elke horizontale lijn de grafiek hoogstens één keer snijdt (**horizontale lijntest**; grafisch spiegelen t.o.v. $y = x$).
Omdat $x$ en $y$ wisselen, keert de helling $\frac{\Delta y}{\Delta x}$ om naar $\frac{\Delta x}{\Delta y}$:
$$\left(f^{-1}\right)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\!\left(f^{-1}(b)\right)} \qquad \text{met } b = f(a)$$

**Stappenplan oefening — "Bereken $(f^{-1})'(b)$ zonder $f^{-1}$ expliciet te vinden":**
1. Zoek $a$ door de vergelijking $f(a) = b$ op te lossen (meestal een eenvoudig getal door inspectie).
2. Bereken $f'(x)$ en vul $a$ in om $f'(a)$ te vinden.
3. Het antwoord is $\frac{1}{f'(a)}$.
- *Voorbeeld:* $f(x) = x^2$ (op $x \ge 0$), zoek $(f^{-1})'(4)$. Los $a^2 = 4 \implies a = 2$. Nu $f'(2) = 2\cdot 2 = 4 \implies (f^{-1})'(4) = \frac{1}{4}$.

### 3. Parametervergelijkingen: $x = f(t),\; y = g(t)$
Hiermee beschrijf je ook krommen die geen functies zijn (cirkel $x=a\cos t, y=a\sin t$; ellips $x=a\cos t, y=b\sin t$; baan van een projectiel).
- **Eerste afgeleide (helling van raaklijn):**
  $$\frac{dy}{dx} = \frac{\frac{dy}{dt}}{\frac{dx}{dt}} \qquad \left(\text{indien }\frac{dx}{dt} \neq 0\right)$$
- **Tweede afgeleide (concaviteit):**
  $$\frac{d^2y}{dx^2} = \frac{d}{dx}(y') = \frac{\frac{dy'}{dt}}{\frac{dx}{dt}}$$
  > **Klassieke fout!** $\frac{d^2y}{dx^2}$ is **NIET** $\frac{d^2y/dt^2}{d^2x/dt^2}$! Je moet eerst $y' = \frac{dy}{dx}$ berekenen in functie van $t$, die functie nogmaals afleiden naar $t$, en **opnieuw delen door $\frac{dx}{dt}$**.

### 4. Impliciet afleiden (§3.6)
Wanneer $y$ niet makkelijk vrij te maken is (bv. $x^2 + y^2 = 25$ of $2x^3 - 3y^2 = 8$):
1. Leid **beide leden naar $x$** af en behandel $y$ steeds als een functie $y(x)$ (dus elke term met $y$ krijgt via de kettingregel een extra factor $\frac{dy}{dx}$!).
2. Verzamel alle termen met $\frac{dy}{dx}$ in één lid en los op naar $\frac{dy}{dx}$.
3. **Voor $\frac{d^2y}{dx^2}$:** Leid je uitdrukking voor $\frac{dy}{dx}$ nogmaals impliciet af naar $x$ en vervang de opduikende $\frac{dy}{dx}$ door de formule uit stap 2.

---

## 2.3 Vraagstukken met snelheden (Related Rates, §3.7)

**Typische examenvraag:** "Water loopt uit een cilindrische tank aan $3000\text{ L/min}$; hoe snel daalt het waterpeil $h$?" of "Een auto rijdt naar een kruispunt terwijl een politieauto nadert..."

### Stappenplan (werkt altijd!)
1. **Schets** de situatie en benoem elke veranderlijke grootheid met een variabele (bv. $V, h, x, y, s, \theta$) die afhangt van de tijd $t$.
2. **Noteer wat gegeven is en wat gevraagd is als afgeleiden naar $t$:**
   - Let op **tekens!** Daalt/krimpt een grootheid? Dan is de afgeleide **negatief** (bv. $\frac{dV}{dt} = -3000\text{ L/min}$).
   - Let op **eenheden!** Zet alles in dezelfde eenheden (bv. $1\text{ m}^3 = 1000\text{ L}$).
3. **Stel één vergelijking op** die de variabelen verbindt (Pythagoras $x^2+y^2=s^2$, volume $V=\pi R^2 h$, goniometrie $\tan\theta = \frac{y}{x}$, gelijkvormige driehoeken).
   - *Cruciaal:* Vul **enkel echte constanten** in vóór het afleiden (zoals een vaste straal $R$), **NOOIT** de momentane waarden (zoals "$x = 0{,}8$ op dat ogenblik")!
4. **Leid beide leden impliciet af naar $t$** met de kettingregel.
   - *Voorbeeld (politieauto):* $x^2 + y^2 = s^2 \implies 2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 2s\frac{ds}{dt}$.
5. **Vul pas NU** de momentane getallen in en los op naar de gevraagde snelheid.

---

# Deel 3: Toepassingen van Afgeleiden

## 3.1 Extrema, Kritische punten & Belangrijke stellingen

### Definities & Stellingen
- **Extreme-waardestelling:** Als $f$ **continu** is op een **gesloten, eindig interval $[a, b]$**, dan bereikt $f$ op $[a, b]$ zeker een absoluut minimum en een absoluut maximum.
- **Kritisch punt:** Een inwendig punt $c$ van het domein waar $f'(c) = 0$ **OF** waar $f'(c)$ **niet bestaat**.
- **Waar kunnen extrema liggen?** Uitsluitend in:
  1. kritische punten ($f'(c) = 0$ of $f'(c)$ bestaat niet), of
  2. de **randpunten** $a$ en $b$ van het interval.
  *(Let op: niet elk kritisch punt is een extremum! Bv. $f(x) = x^3$ heeft $f'(0) = 0$, maar geen min of max.)*

### Stappenplan: Absolute extrema op gesloten interval $[a, b]$
1. Bereken $f'(x)$ en vind alle kritische punten in $]a, b[$ (zowel $f'=0$ als "$f'$ bestaat niet"!).
2. Bereken de functiewaarde $f(x)$ in alle kritische punten **én** in de randpunten $a$ en $b$.
3. De grootste waarde = absoluut maximum; de kleinste waarde = absoluut minimum.

### Stelling van Rolle & Middelwaardestelling (MVT)
- **Rolle:** $f$ continu op $[a, b]$, afleidbaar op $]a, b[$, en $f(a) = f(b) \implies \exists c \in ]a, b[: f'(c) = 0$.
- **Middelwaardestelling:** $f$ continu op $[a, b]$ en afleidbaar op $]a, b[ \implies \exists c \in ]a, b[$ zodat:
  $$f'(c) = \frac{f(b) - f(a)}{b - a}$$
  *Intuïtie:* Er is altijd een punt waar de ogenblikkelijke snelheid gelijk is aan de gemiddelde snelheid (raaklijn evenwijdig aan de koorde).
- **Cruciale gevolgen (de basis voor integralen en DV's!):**
  1. $f'(x) = 0$ op $]a,b[ \implies f(x) = C$ (constant).
  2. $f'(x) = g'(x)$ op $]a,b[ \implies f(x) = g(x) + C$ (op een constante na gelijk).

---

## 3.2 Monotonie, Concaviteit & Functieonderzoek

### Overzichtstabel voor grafiekgedrag
| Teken van $f'$ of $f''$ | Betekenis voor de grafiek van $f$ |
| :--- | :--- |
| $f'(x) > 0$ op $I$ | $f$ is **stijgend** op $I$ |
| $f'(x) < 0$ op $I$ | $f$ is **dalend** op $I$ |
| $f'$ wisselt van $+$ naar $-$ in kritisch punt $c$ | **Lokaal maximum** in $c$ *(1e afgeleidetest)* |
| $f'$ wisselt van $-$ naar $+$ in kritisch punt $c$ | **Lokaal minimum** in $c$ *(1e afgeleidetest)* |
| $f''(x) > 0$ op $I$ | **Concaaf boven** ($\cup$, $f'$ stijgt, grafiek ligt boven raaklijnen) |
| $f''(x) < 0$ op $I$ | **Concaaf onder** ($\cap$, $f'$ daalt, grafiek ligt onder raaklijnen) |
| $f$ heeft raaklijn in $c$ én $f''$ wisselt van teken in $c$ | **Buigpunt** in $c$ *(kandidaten: $f''=0$ of $f''$ bestaat niet; check altijd tekenwissel!)* |
| $f'(c) = 0$ en $f''(c) < 0$ | **Lokaal maximum** *(2e afgeleidetest)* |
| $f'(c) = 0$ en $f''(c) > 0$ | **Lokaal minimum** *(2e afgeleidetest)* |
| $f'(c) = 0$ en $f''(c) = 0$ | **Geen conclusie!** Gebruik de 1e afgeleidetest. |

> **Klassieke valkuil:** $f''(c) = 0$ betekent **niet automatisch** een buigpunt! Bij $y = x^4$ is $y''(0) = 0$, maar $y''(x) = 12x^2 \ge 0$ wisselt nooit van teken $\implies$ geen buigpunt. Omgekeerd kan een functie wél een buigpunt hebben waar $y''$ niet bestaat (bv. $y = x^{1/3}$ in $0$).

### 7-stappenplan voor het schetsen van $y = f(x)$
1. **Domein** en eventuele **symmetrie** ($f(-x)=f(x)$ even, $f(-x)=-f(x)$ oneven).
2. **Asymptoten** (VA, HA, SA) en snijpunten met de assen.
3. Bereken **$f'(x)$** en **$f''(x)$**.
4. Zoek **kritische punten** ($f'=0$ of bestaat niet) $\to$ tekenverloop $f'$ $\to$ stijgen/dalen en lokale extrema.
5. Zoek mogelijke **buigpunten** ($f''=0$ of bestaat niet) $\to$ tekenverloop $f''$ $\to$ concaviteit en echte buigpunten.
6. Vat alles samen in één **teken- en verloopschema**.
7. Plot de sleutelpunten en schets een vloeiende kromme.

---

## 3.3 Toegepaste optimalisatieproblemen (§4.5)

**Stappenplan (bv. open doos met maximaal volume uit vierkant vel van $12 \times 12$):**
1. **Schets + variabelen:** Teken de figuur en benoem wat je zoekt (bv. zijde $x$ van weggeknipte hoekjes).
2. **Doelfunctie opstellen** in één variabele: $V(x) = (12 - 2x)^2 x$. *(Heb je twee variabelen? Gebruik de nevenvoorwaarde uit de opgave om één variabele te elimineren.)*
3. **Fysisch domein bepalen:** $x \in \,]0, 6[$ (zijden moeten positief zijn!).
4. **Afleiden en $0$ stellen:** $V'(x) = 12(x - 6)(x - 2) = 0 \implies x = 6$ (buiten domein) of $x = 2$.
5. **Verifiëren dat het effectief een max/min is!** Gebruik $V''(2) = -48 < 0 \implies$ maximum (of tekenverloop van $V'$, of vergelijk met randpunten).
6. **Beantwoord exact de vraag:** Vraagt men $x$, de afmetingen, of het maximale volume zelf ($V(2) = 128$)?

---

# Deel 4: Integralen

## 4.1 Primitieve functies & Onbepaalde integralen (§4.8)

- $F(x)$ is een **primitieve functie** van $f(x)$ als $F'(x) = f(x)$.
- De **onbepaalde integraal** is de verzameling van *alle* primitieve functies:
  $$\int f(x)\,dx = F(x) + C$$
  **Vergeet $+C$ nooit!** Twee primitieve functies verschillen steeds op een constante na.
- **Handige goniometrische herschrijftruc uit de les:**
  $$\sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}$$

---

## 4.2 Riemannsommen & Bepaalde integraal (§5.1–5.3)

### Begrijpen
We verdelen $[a, b]$ met een partitie $P = \{a = x_0 < x_1 < \dots < x_n = b\}$ (breedtes $\Delta x_k = x_k - x_{k-1}$; norm $\|P\| = \max \Delta x_k$) en kiezen in elk deelinterval een punt $c_k$:
$$S_P = \sum_{k=1}^{n} f(c_k)\,\Delta x_k$$
Als $f(c_k) < 0$, telt die rechthoek **negatief** mee (georiënteerde/netto oppervlakte!).
De **bepaalde integraal** is de limiet als de breedste strook naar nul gaat:
$$\int_a^b f(x)\,dx = \lim_{\|P\| \to 0}\sum_{k=1}^n f(c_k)\,\Delta x_k$$
- **Stelling:** Elke **continue** functie op $[a, b]$ is integreerbaar.
- **Gemiddelde waarde** van $f$ op $[a, b]$:
  $$\text{gem}(f) = \frac{1}{b - a}\int_a^b f(x)\,dx$$
- **Middelwaardestelling voor integralen:** Als $f$ continu is op $[a, b]$, bestaat er een $c \in [a, b]$ zodat $f(c) = \frac{1}{b-a}\int_a^b f(x)\,dx$.

---

## 4.3 De Fundamentele Stelling van de Calculus (FTC, §5.4)

De FTC verbindt afleiden en integreren (ze zijn elkaars inverse!):

### FTC Deel 1 (Afgeleide van een integraalfunctie)
Als $f$ continu is op $[a, b]$, dan is $F(x) = \int_a^x f(t)\,dt$ afleidbaar en geldt:
$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$$

**Twee favoriete examenvarianten (uit de slides!):**
1. **Bovengrens is een functie $u(x)$ $\to$ Kettingregel!**
   $$\frac{d}{dx}\int_a^{u(x)} f(t)\,dt = f(u(x))\cdot u'(x)$$
   *Voorbeeld:* $y(x) = \int_1^{x^2} \cos(t)\,dt \implies y'(x) = \cos(x^2)\cdot 2x$.
2. **Variabele staat in de ondergrens $\to$ Draai grenzen om met een minteken!**
   $$y(x) = \int_x^5 3t\sin(t)\,dt = -\int_5^x 3t\sin(t)\,dt \implies y'(x) = -3x\sin(x)$$

### FTC Deel 2 (Bepaalde integralen berekenen)
Als $f$ continu is op $[a, b]$ en $F$ een willekeurige primitieve van $f$ is:
$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$

---

## 4.4 Integratietechnieken

### 1. Substitutie (omgekeerde kettingregel)
Herken een binnenfunctie $u = g(x)$ waarvan de afgeleide $g'(x)\,dx$ (op een constante factor na) óók in de integraal staat:
$$\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$$
- **Belangrijk bij bepaalde integralen:** Pas meteen je integratiegrenzen aan ($x = a \to u = g(a)$, $x = b \to u = g(b)$), dan hoef je op het einde niet terug te substitueren!
- *Voorbeeld uit de les:* $\int_0^{\pi/2} x\cos(x^2)\,dx$. Stel $u = x^2 \implies du = 2x\,dx \implies x\,dx = \frac{1}{2}du$. Grenzen: $0 \to 0$, $\frac{\pi}{2} \to \frac{\pi^2}{4}$.
  $$= \frac{1}{2}\int_0^{\pi^2/4}\cos(u)\,du = \left[\frac{1}{2}\sin u\right]_0^{\pi^2/4} = \frac{1}{2}\sin\!\left(\frac{\pi^2}{4}\right)$$

### 2. Partiële integratie (omgekeerde productregel)
$$\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx$$
$$\int_a^b f(x)\,g'(x)\,dx = \Big[f(x)\,g(x)\Big]_a^b - \int_a^b f'(x)\,g(x)\,dx$$
- **Hoe kies je slim $f(x)$ (wat je afleidt) en $g'(x)$ (wat je integreert)?**
  Gebruik de **LIATE**-volgorde voor $f(x)$ (eerste in de lijst wordt $f$):
  1. **L**ogaritmen ($\ln x$)
  2. **I**nverse goniometrische ($\text{Bgtan } x, \text{Bgsin } x$)
  3. **A**lgebraïsch / veeltermen ($x, x^2$)
  4. **T**rigonometrisch ($\sin x, \cos x$)
  5. **E**xponentieel ($e^x$)
- *Voorbeeld uit de les:* $\int_0^{\pi/2} x\cos x\,dx$. Kies $f(x) = x \implies f'(x) = 1$ en $g'(x) = \cos x \implies g(x) = \sin x$:
  $$= \Big[x\sin x\Big]_0^{\pi/2} - \int_0^{\pi/2} \sin x\,dx = \frac{\pi}{2} - \Big[-\cos x\Big]_0^{\pi/2} = \frac{\pi}{2} - 1$$

### 3. Symmetrie op $[-a, a]$
- $f$ **even** ($f(-x) = f(x)$): $\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx$.
- $f$ **oneven** ($f(-x) = -f(x)$): $\int_{-a}^a f(x)\,dx = 0$.

---

## 4.5 Oppervlakten berekenen (§5.6)

### Oppervlakte tussen $y = f(x)$ en de $x$-as op $[a, b]$
**Let op:** Een bepaalde integraal telt stukken onder de $x$-as negatief! Daarom:
1. Zoek alle **nulpunten** van $f(x)$ in $[a, b]$.
2. Splits de integraal op in deelintervallen bij die nulpunten.
3. Neem de **absolute waarde** van elke deelintegraal en tel ze op.

### Oppervlakte tussen twee krommen
- **Integreren naar $x$ (verticale stroken):** Als $f(x) \ge g(x)$ op $[a, b]$:
  $$A = \int_a^b \big[\,f_{\text{boven}}(x) - g_{\text{onder}}(x)\,\big]\,dx$$
- **Integreren naar $y$ (horizontale stroken):** Soms heb je naar $x$ twee aparte integralen nodig (zoals het gebied tussen $y = \sqrt{x}$, $y = x - 2$ en de $x$-as), terwijl het naar $y$ in **één integraal** lukt! Herschrijf beide krommen als $x = f(y)$ en $x = g(y)$:
  $$A = \int_c^d \big[\,f_{\text{rechts}}(y) - g_{\text{links}}(y)\,\big]\,dy$$
  *Tip:* Schets ALTIJD eerst het gebied en bereken de snijpunten!

---

# Deel 5: Differentiaalvergelijkingen (Uitgebreide Gids)

> **Waarom lijken DV's in het begin moeilijk?**
> Bij gewone vergelijkingen (zoals $x^2 - 5x + 6 = 0$) is het antwoord een **getal**. Bij een differentiaalvergelijking is het onbekende een **volledige functie** $y(x)$ of $x(t)$! De DV geeft je een *recept voor de helling/kromming* van die functie, en jij moet de functie terugvinden.
>
> Het goede nieuws: in Calculus Semester 1 zijn er maar **DRIE oplosmethodes** die je moet beheersen! Als je een DV goed kunt **classificeren**, weet je binnen 5 seconden exact welk stappenplan je moet volgen.

---

## 5.1 Wat is een differentiaalvergelijking? (Intuïtie & raaklijnenveld)

### Het basisidee
Beschouw $\frac{dy}{dx} = 3x^2$. Dit zegt letterlijk: *"Zoek alle krommen $y(x)$ waarvan de helling in elk punt $(x, y)$ gelijk is aan $3x^2$."*
- **Algemene oplossing:** $y(x) = x^3 + C$ (een hele *familie* van evenwijdige krommen, één voor elke waarde van $C$).
- **Begin- of randvoorwaarde (BVW/RVW):** Als we eisen dat de kromme door $(1, -1)$ gaat, dus $y(1) = -1$, pikken we precies **één kromme** uit de familie: $1^3 + C = -1 \implies C = -2$.
- **Totale / unieke oplossing (met BVW):** $y(x) = x^3 - 2$.
  *(Terminologie: als de onafhankelijke variabele de tijd $t$ is, spreekt men van een **beginvoorwaarde**; als het de positie $x$ is, van een **randvoorwaarde**.)*

### Raaklijnenveld (Slope Field)
Voor een 1e orde DV $\frac{dy}{dx} = f(x, y)$ weet je in elk punt $(x, y)$ van het vlak precies de helling (rico) $f(x, y)$ van de oplossingskromme die door dat punt gaat. Teken je in een rooster van punten korte lijnstukjes met die rico, dan krijg je het **raaklijnenveld**. Een oplossingskromme "surft" als het ware mee met de stroming: in elk punt raakt ze aan het lijnstukje ter plaatse!
> *Gebruik straks de interactieve visuele tool (Tab 1) om zelf op punten in raaklijnenvelden te klikken en direct de unieke kromme te zien ontstaan!*

---

## 5.2 Classificatie (Altijd stap 1 op het examen!)

In de voorbeelden van Prof. Maes is **classificatie altijd stap 1**. Oefen dit tot het automatisch gaat:

| Eigenschap | Vraag die je jezelf stelt | Mogelijke antwoorden & voorbeelden |
| :--- | :--- | :--- |
| **1. Gewoon vs. Partieel** | Hangt de onbekende functie af van 1 variabele ($\frac{dx}{dt}$) of meerdere ($\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}$)? | **Gewoon (ODE)** vs. **Partieel (PDE)**. *(In deze cursus lossen we enkel gewone DV's op.)* |
| **2. Variabelen** | Wat wordt er afgeleid naar wat? Kijk naar $\frac{d(\text{afh.})}{d(\text{onafh.})}$! | In $\frac{d^2 r}{d\vartheta^2} - 5r\frac{dr}{d\vartheta} = \sin\vartheta$: **$r$ is afhankelijk**, **$\vartheta$ is onafhankelijk** (we zoeken $r(\vartheta)$). |
| **3. Orde** | Wat is de **hoogste afgeleide** die voorkomt? | $x'' - x = -\sin(2t) \to$ **2e orde**.<br>**VALKUIL:** $t(x')^3 = e^t$ is **1e orde**! De 3e macht is geen 3e afgeleide! |
| **4. Lineair vs. Niet-lineair** | Komen de afhankelijke variabele $y$ en haar afgeleiden $y', y''$ enkel tot de **1e macht**, **niet vermenigvuldigd met elkaar** en **niet binnen niet-lineaire functies** ($\sin(y), e^y, \sqrt{y}$) voor? | • $20\frac{dy}{dx} + \sin(x)\,y = e^x$ $\to$ **Lineair** ($\sin(x)$ en $e^x$ hangen enkel van $x$ af, dat mag!).<br>• $20\left(\frac{dy}{dx}\right)^2 + \sin(x)y = e^x$ $\to$ **Niet-lineair** (kwadraat op $y'$).<br>• $x'' + x\,x' = \sin t$ $\to$ **Niet-lineair** (product $x\cdot x'$).<br>• $20\frac{dy}{dx} + \sin(y)\,x = e^x$ $\to$ **Niet-lineair** ($\sin(y)$). |
| **5. Homogeen vs. Inhomogeen** | *(Enkel voor **lineaire** DV's! Bij niet-lineair schrijf je **n.v.t.**)*<br>Breng alle termen met $y, y', y''$ naar links en alle termen met *enkel* de onafhankelijke variabele naar rechts. Is het rechterlid $0$? | • $x' + tx = 0 \to$ **Homogeen**.<br>• $x' = t(2-x) \iff x' + tx = 2t \to$ **Inhomogeen** (want $2t \neq 0$!). |

### Snelle zelfcheck uit de collegeslides (met $x$ functie van $t$)
| DV | Gewoon? | Afh. / Onafh. | Orde | Lineair? | Homogeen? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $x' = t(2 - x)$ | Ja | $x$ / $t$ | 1 | Ja ($x' + tx = 2t$) | Nee (inhomogeen) |
| $x x' = 1$ | Ja | $x$ / $t$ | 1 | Nee (product $x\cdot x'$) | n.v.t. |
| $3t x' - x = \ln t + 1$ | Ja | $x$ / $t$ | 1 | Ja | Nee (inhomogeen) |
| $x' = (1 + x^2)e^t$ | Ja | $x$ / $t$ | 1 | Nee ($x^2$) | n.v.t. |
| $t(x')^3 = e^t$ | Ja | $x$ / $t$ | 1 | Nee ($(x')^3$) | n.v.t. |
| $x'' - x = -\sin(2t)$ | Ja | $x$ / $t$ | 2 | Ja (const. coëff.) | Nee (inhomogeen) |
| $x''' - x'' + 4x' - 4x = e^t$ | Ja | $x$ / $t$ | 3 | Ja (const. coëff.) | Nee (inhomogeen) |

---

## 5.3 Beslisboom: welke methode gebruik ik?

Zodra je een DV op je examen ziet, doorloop je deze beslisboom:

```mermaid
flowchart TD
    A["Gegeven: een gewone DV"] --> B{"Wat is de ORDE?"}
    B -- "1e orde (enkel y' of dx/dt)" --> C{"Kun je alle x'en (of y's) links en alle t's (of x'en) rechts zetten via maal/delen?"}
    C -- "JA: g(x) dx = h(t) dt" --> D["TYPE 1: Scheidbare DV\nScheid variabelen en integreer beide leden!"]
    C -- "NEE (of je verkiest standaardmethode)" --> E{"Is ze LINEAIR?\ndx/dt + p(t)x = r(t)"}
    E -- "JA" --> F["TYPE 2: 1e orde lineaire DV\n1. Standaardvorm\n2. Integrerende factor g(t) = e^(∫p dt)\n3. d/dt(g·x) = g·r integreren"]
    E -- "NEE" --> G["Controleer opnieuw of je ze toch kunt scheiden\n(bv. factoriseren: xy + x = x(y+1))!"]
    B -- "2e orde (x'' komt voor)" --> H{"Lineair met CONSTANTE coëfficiënten?\na x'' + b x' + c x = f(t)"}
    H -- "JA" --> I["TYPE 3: 2e orde constante coëfficiënten\n1. Homogeen deel x_h via a m² + b m + c = 0\n2. Particulier deel x_p via voorstel (check overlap!)\n3. Algemeen: x = x_h + x_p\n4. Pas NU beginvoorwaarden invullen!"]
    H -- "NEE" --> J["Buiten bestek Sem 1\n(tenzij direct 2x integreerbaar zoals x'' = f(t))"]
```

> **Gouden tip:** Sommige 1e orde DV's (zoals $\frac{dy}{dt} = t(1-y)$ of $\frac{d[A]}{dt} = -20[A]$) zijn **zowel scheidbaar als lineair**! Scheiden van variabelen is dan vaak sneller, maar de integrerende factor geeft exact hetzelfde resultaat (en is een super handige dubbele controle!).

---

## 5.4 Type 1: 1e orde scheidbare DV

### Herkennen
Je kunt de DV herschrijven als een **product/quotiënt** zodat links enkel de afhankelijke variabele (met $dx$) staat en rechts enkel de onafhankelijke variabele (met $dt$):
$$g(x)\,\frac{dx}{dt} = h(t) \iff g(x)\,dx = h(t)\,dt$$

### Waarom werkt dit?
Het lijkt alsof we brutaalweg "vermenigvuldigen met $dt$", maar wiskundig is het gewoon de **substitutieregel (kettingregel)**: $\int g(x)\frac{dx}{dt}\,dt = \int g(x)\,dx$.

### Stappenplan (5 stappen)
1. **Classificeer** de DV (gewoon, 1e orde, afhankelijke & onafhankelijke variabele, scheidbaar).
2. **Scheid de variabelen:** alles met $x$ en $dx$ links, alles met $t$ en $dt$ rechts. *(Mag enkel via vermenigvuldigen en delen! Bij bv. $x' = t + x$ lukt scheiden NIET — dat is een lineaire DV!)*
3. **Integreer beide leden:** $\int g(x)\,dx = \int h(t)\,dt$. Zet **aan één kant** een integratieconstante $+C$.
4. **Los indien mogelijk expliciet op naar $x(t)$:**
   - **Opgelet met $\ln$ en $e$!** Als je $\ln|x| = F(t) + C$ krijgt, dan wordt dit:
     $$|x| = e^{F(t) + C} = e^C \cdot e^{F(t)} \implies x(t) = A\,e^{F(t)}$$
     Let op: **$e^{F(t)+C}$ is $A\cdot e^{F(t)}$ (een factor!), NIET $e^{F(t)} + C$ (een som)!**
5. **Vul de begin-/randvoorwaarde in** om de constante $C$ (of $A$) te bepalen en schrijf het eindantwoord netjes op.

### Uitgewerkt voorbeeld 1 (uit de syllabus)
**Opgave:** Los $\frac{dx}{dt} = 4xt$ op (voor $x > 0$) met beginvoorwaarde $x(0) = 3$.
1. **Classificatie:** Gewone 1e orde DV, $x(t)$ afhankelijk, $t$ onafhankelijk, scheidbaar (en ook lineair homogeen).
2. **Scheiden:** $\frac{1}{x}\,dx = 4t\,dt$.
3. **Integreren:** $\int \frac{1}{x}\,dx = \int 4t\,dt \implies \ln(x) = 2t^2 + C$.
4. **Oplossen naar $x$:** $x(t) = e^{2t^2 + C} = e^C e^{2t^2} = A e^{2t^2}$ (algemene oplossing).
5. **BVW:** $x(0) = 3 \implies A e^0 = 3 \implies A = 3$.
6. **Eindantwoord:** $x(t) = 3e^{2t^2}$.

---

## 5.5 Type 2: 1e orde lineaire DV (Integrerende factor)

### Herkennen & Standaardvorm
Een 1e orde lineaire DV breng je **altijd eerst** in standaardvorm (coëfficiënt voor $\frac{dx}{dt}$ moet **exact $1$** zijn!):
$$\frac{dx}{dt} + p(t)\,x = r(t)$$

### Waarom werkt de integrerende factor? (Eindelijk echt snappen!)
Kijk naar het linkerlid: $x' + p(t)\,x$. Het *lijkt* bijna op de productregel $(g\cdot x)' = g\cdot x' + g'\cdot x$, maar de factor voor $x'$ is $1$ in plaats van $g$, en de factor voor $x$ is $p(t)$ in plaats van $g'$.

**Het geniale idee:** Vermenigvuldig de hele DV met een slim gekozen hulpfunctie $g(t)$:
$$g(t)\,\frac{dx}{dt} + \underbrace{g(t)\,p(t)}_{\text{moet gelijk zijn aan } g'(t)}\,x = g(t)\,r(t)$$
Als we eisen dat $\frac{dg}{dt} = g(t)\,p(t)$, dan vinden we via scheiden van variabelen:
$$\int \frac{dg}{g} = \int p(t)\,dt \implies \ln g = \int p(t)\,dt = k(t) \implies \boxed{g(t) = e^{\int p(t)\,dt}}$$
*(We kiezen de integratieconstante bij $k(t)$ gewoon $0$, want één geschikte factor $g(t)$ volstaat!)*

Door met deze $g(t)$ te vermenigvuldigen, klapt het HELE linkerlid magisch samen tot één enkele afgeleide:
$$\frac{d}{dt}\Big(g(t)\,x(t)\Big) = g(t)\,r(t)$$
En nu hoef je alleen nog maar **beide leden te integreren** en te delen door $g(t)$!

### Het exacte 6-stappenplan van Prof. Maes (voor maximale punten op het examen!)

1. **Classificatie:** Gewone, 1e orde, lineaire, (in)homogene DV; benoem afhankelijke en onafhankelijke variabele.
2. **Standaardvorm:** Deel de hele vergelijking door de factor voor $\frac{dx}{dt}$ zodat je $\frac{dx}{dt} + p(t)x = r(t)$ krijgt.
   *(VERGEET NOOIT ook het rechterlid door die factor te delen!)*
3. **Homogeen deel & integrerende factor $g(t)$:**
   - Schrijf het homogene deel: $\frac{dx}{dt} + p(t)x = 0$.
   - Stel $\frac{dg}{dt} = g(t)\,p(t) \implies \int\frac{dg}{g} = \int p(t)\,dt \implies g(t) = e^{\int p(t)\,dt}$.
   - Vereenvoudig $g(t)$ zoveel mogelijk! **Handige logaritme-identiteiten:**
     $$e^{\ln x} = x, \qquad e^{n\ln x} = e^{\ln(x^n)} = x^n, \qquad e^{-\ln x} = \frac{1}{x}$$
   - Homogene oplossing: $\frac{d}{dt}(g(t)x) = 0 \implies g(t)x = C \implies x_h(t) = \frac{C}{g(t)}$.
4. **Volledige DV oplossen:**
   - Vermenigvuldig de **standaardvorm** (stap 2!) met $g(t)$.
   - Herschrijf het linkerlid als $\frac{d}{dt}\big(g(t)\,x\big) = g(t)\,r(t)$.
     *(Controleer altijd even mentaal via de productregel of $\frac{d}{dt}(g\cdot x)$ echt weer je linkerlid geeft — dit vangt 100% van de tekenfouten op!)*
   - Integreer beide leden naar $t$: $g(t)\,x = \int g(t)\,r(t)\,dt = F(t) + C$.
   - Deel **alles (inclusief $+C$!)** door $g(t)$:
     $$x(t) = \frac{F(t)}{g(t)} + \frac{C}{g(t)} = x_p(t) + x_h(t)$$
5. **Begin- of randvoorwaarde invullen** in de algemene oplossing om $C$ te berekenen.
6. **Eindantwoord** helder omkaderen.

### Uitgewerkt voorbeeld 2 (Examenvoorbeeld uit de geannoteerde slides)
**Opgave:** Los op: $x\frac{dA}{dx} = \frac{e^x}{x^2} - 3A$ met $A(1) = 0$ (voor $x > 0$).

1. **Classificatie:** Gewone, 1e orde, lineaire, inhomogene DV met afhankelijke variabele $A(x)$ en onafhankelijke variabele $x$.
2. **Standaardvorm:** Breng $-3A$ naar links en deel alles door $x$:
   $$x\frac{dA}{dx} + 3A = \frac{e^x}{x^2} \implies \frac{dA}{dx} + \frac{3}{x}A = \frac{e^x}{x^3}$$
   Hier is $p(x) = \frac{3}{x}$ en $r(x) = \frac{e^x}{x^3}$.
3. **Homogeen deel & integrerende factor:**
   $$\frac{dg}{dx} = \frac{3}{x}g \implies \int \frac{dg}{g} = \int \frac{3}{x}\,dx \implies \ln g = 3\ln x = \ln(x^3) \implies g(x) = x^3$$
   Homogeen deel: $\frac{d}{dx}(x^3 A) = 0 \implies A_h(x) = \frac{C}{x^3}$.
4. **Volledige DV:** Vermenigvuldig de standaardvorm met $g(x) = x^3$:
   $$x^3\frac{dA}{dx} + 3x^2 A = e^x \iff \frac{d}{dx}\left(x^3 A\right) = e^x$$
   *(Snelle productregelcheck: $(x^3 A)' = x^3 A' + 3x^2 A$. Klopt!)*
   Integreer beide leden:
   $$x^3 A = \int e^x\,dx = e^x + C \implies A(x) = \frac{e^x}{x^3} + \frac{C}{x^3}$$
5. **Beginvoorwaarde $A(1) = 0$:**
   $$0 = \frac{e^1}{1^3} + \frac{C}{1^3} \implies C = -e$$
6. **Eindantwoord:**
   $$A(x) = \frac{e^x - e}{x^3}$$

---

## 5.6 Type 3: 2e orde lineaire DV met constante coëfficiënten

Dit is het **belangrijkste en meest gevraagde onderdeel** bij Differentiaalvergelijkingen! De algemene vorm is:
$$a\frac{d^2x}{dt^2} + b\frac{dx}{dt} + c x = f(t) \qquad (a, b, c \in \mathbb{R},\; a \neq 0)$$

### Fysische intuïtie (zo blijft het plakken!)
Denk aan een massa aan een veer: $m x'' + \gamma x' + k x = F_{\text{ext}}(t)$.
- **$x_h(t)$ (homogene oplossing):** Het *natuurlijke, vrije gedrag* van de veer als er geen uitwendige kracht is ($f(t) = 0$). Dit hangt af van de beginpositie $x(0)$ en beginsnelheid $x'(0)$ (vandaar de **2 constanten $c_1, c_2$**!).
- **$x_p(t)$ (particuliere oplossing):** De *gedwongen reactie* op de uitwendige kracht $f(t)$. Deze heeft **géén** vrije constanten.
- **Totale oplossing (Superpositie):** $x(t) = x_h(t) + x_p(t)$.
- **Wat is resonantie?** Als de uitwendige kracht $f(t)$ precies op dezelfde "eigenfrequentie" duwt als het vrije gedrag $x_h(t)$ (bv. iemand op een schommel duwen op exact het juiste ritme!), groeit de amplitude lineair mee met de tijd: er verschijnt een **extra factor $t$** (of $t^2$)! Dát is de intuïtieve reden voor de "overlap-regel" bij $x_p(t)$!

---

### Stap A: Het homogene deel $x_h(t)$ via de karakteristieke vergelijking

Stel $f(t) = 0$: $a x'' + b x' + c x = 0$.
We proberen $x(t) = e^{mt}$. Invullen geeft $e^{mt}(am^2 + bm + c) = 0$, dus de **karakteristieke vergelijking**:
$$a m^2 + b m + c = 0 \qquad \text{met discriminant } D = b^2 - 4ac$$

Er zijn exact **3 gevallen**:

| Discriminant $D$ | Nulpunten van $am^2+bm+c=0$ | Homogene oplossing $x_h(t)$ | Fysische betekenis |
| :--- | :--- | :--- | :--- |
| **$D > 0$** | Twee verschillende reële wortels $m_1, m_2 = \dfrac{-b \pm \sqrt{D}}{2a}$ | $$x_h(t) = c_1 e^{m_1 t} + c_2 e^{m_2 t}$$ | Overgedempt (kruipt terug zonder trillen) |
| **$D = 0$** | Eén dubbele reële wortel $m = -\dfrac{b}{2a}$ | $$x_h(t) = (c_1 + c_2 t)\,e^{mt}$$ | Kritisch gedempt (snelst mogelijk zonder trillen) |
| **$D < 0$** | Twee complexe wortels $\alpha \pm i\beta$ met<br>$\alpha = -\dfrac{b}{2a}$ en $\beta = \dfrac{\sqrt{4ac - b^2}}{2a}$ | $$x_h(t) = e^{\alpha t}\big(c_1\cos(\beta t) + c_2\sin(\beta t)\big)$$ | Ondergedempte trilling *(als $\alpha=0$: zuivere harmonische trilling)* |

> **Let op bij $D < 0$:** Gebruik $\sqrt{4ac - b^2} = \sqrt{-D}$ (positief getal onder de wortel!), en **deel door $2a$** (niet vergeten als $a \neq 1$!).
> *Voorbeeld:* $2x'' + 12x' + 26x = 0 \implies 2m^2 + 12m + 26 = 0 \implies D = 144 - 208 = -64$.
> Dan $\alpha = \frac{-12}{4} = -3$ en $\beta = \frac{\sqrt{64}}{4} = \frac{8}{4} = 2 \implies x_h(t) = e^{-3t}(c_1\cos 2t + c_2\sin 2t)$.

---

### Stap B: Een particuliere oplossing $x_p(t)$ (Alle 5 gevallen + Resonantiecheck!)

**De gouden vuistregel:** Je voorstel voor $x_p(t)$ is een lineaire combinatie van **$f(t)$ en al haar afgeleiden**.

**DE CRUCIALE OVERLAP-REGEL (RESONANTIECHECK):**
Vergelijk je basisvoorstel **altijd** met $x_h(t)$!
- Komt een term uit je basisvoorstel **al voor in $x_h(t)$**? Vermenigvuldig dat hele blok voorstel dan met **$t$**.
- Komt het na vermenigvuldiging met $t$ **nog steeds** voor in $x_h(t)$ (enkel bij dubbele wortel $m$ of $b=c=0$)? Vermenigvuldig dan met **$t^2$**!

#### Volledige tabel voor het kiezen van $x_p(t)$

| Geval | Rechterlid $f(t)$ | Basisvoorstel (geen overlap met $x_h$) | Bij overlap met $x_h(t)$ (resonantie!) |
| :--- | :--- | :--- | :--- |
| **1. Exponentieel** | $k e^{st}$ | $A e^{st}$ *(als $s$ geen wortel is)* | • $s$ enkelvoudige wortel: **$A t e^{st}$**<br>• $s$ dubbele wortel: **$A t^2 e^{st}$** |
| **2. Goniometrisch** | $k\cos(\beta t)$ of $k\sin(\beta t)$ | $A\cos(\beta t) + B\sin(\beta t)$<br>*(Altijd BEIDE termen nemen!)* | Als $\cos(\beta t), \sin(\beta t)$ in $x_h$ zitten:<br>**$t\big(A\cos(\beta t) + B\sin(\beta t)\big)$** |
| **3. Exp. × Goniom.** | $k e^{st}\cos(ut)$ of $k e^{st}\sin(ut)$ | $e^{st}\big(A\cos(ut) + B\sin(ut)\big)$ | Als $e^{st}\cos(ut), e^{st}\sin(ut)$ in $x_h$ zitten:<br>**$t\,e^{st}\big(A\cos(ut) + B\sin(ut)\big)$** |
| **4. Veelterm** | $B_0 + B_1 t + \dots + B_n t^n$ | $A_0 + A_1 t + \dots + A_n t^n$ *(als $c \neq 0$)* | • $c = 0,\; b \neq 0$ (wortel $m=0$ enkelvoudig): **$t(A_0 + \dots + A_n t^n)$**<br>• $c = 0,\; b = 0$ (wortel $m=0$ dubbel): **$t^2(A_0 + \dots + A_n t^n)$** *(of gewoon 2× direct integreren!)* |
| **5. Som van types** | $f_1(t) + f_2(t)$ | **Superpositie:** $x_p(t) = x_{p1}(t) + x_{p2}(t)$ | Check de overlap voor **$f_1$ en $f_2$ elk apart!** |

> **Superhandige rekentruc uit de les (de Kolom-methode):**
> Schrijf $x_p$, $x_p'$ en $x_p''$ netjes onder elkaar en schrijf rechts naast elke rij de coëfficiënt uit de DV ($c$, $b$, $a$)! Zo vermenigvuldig je elke kolom (bv. alle $\cos(2t)$-termen, alle $\sin(2t)$-termen, alle $t e^{-3t}$-termen) direct zonder termen te verliezen.
>
> **Nog een slimme controle bij resonantie:** Als je $x_p = A t e^{st}$ correct afleidt en invult in de DV, moeten **alle termen met $t e^{st}$ exact tegen elkaar wegvallen** (blijft enkel $e^{st}$ over)! Vallen ze niet weg? Dan heb je een reken- of tekenfout gemaakt bij het afleiden!

---

### Stap C: Algemene oplossing & Beginvoorwaarden (BVW)

1. Tel ze op: $x(t) = x_h(t) + x_p(t)$.
2. **NOOIT eerder de beginvoorwaarden invullen!** Vul $x(t_0) = x_0$ in de **totale** $x(t)$ in $\to$ vergelijking 1 voor $c_1, c_2$.
3. Leid de **totale** $x(t)$ één keer af naar $t$ om $x'(t)$ te vinden, en vul $x'(t_0) = x'_0$ in $\to$ vergelijking 2 voor $c_1, c_2$.
4. Los het $2\times 2$-stelsel op voor $c_1$ en $c_2$ en schrijf het eindantwoord netjes op.

---

### Volledig uitgewerkt examen-modelvoorbeeld (Voorbeeld 16 uit syllabus + les)

**Opgave:** Bepaal de oplossing van
$$\frac{d^2x}{dt^2} + 2\frac{dx}{dt} - 3x = 4e^{-3t} + \sin(2t) \qquad \text{met } x(0) = 1 \text{ en } x'(0) = 0$$

#### Stap 1: Classificatie
Gewone, 2e orde, lineaire, inhomogene DV met constante coëfficiënten ($a=1, b=2, c=-3$). Afhankelijke variabele $x$, onafhankelijke variabele $t$.

#### Stap 2: Homogene gedeelte $x_h(t)$
$$\frac{d^2x}{dt^2} + 2\frac{dx}{dt} - 3x = 0 \implies m^2 + 2m - 3 = 0 \implies (m - 1)(m + 3) = 0$$
Twee verschillende reële wortels: $m_1 = 1$ en $m_2 = -3$ ($D = 16 > 0$).
$$x_h(t) = c_1 e^t + c_2 e^{-3t}$$

#### Stap 3: Particuliere oplossing $x_p(t)$
Het rechterlid is een som: $f_1(t) = 4e^{-3t}$ en $f_2(t) = \sin(2t)$. We lossen ze **apart** op (veel overzichtelijker!):

**Deel 3a — Voor $f_1(t) = 4e^{-3t}$:**
- *Overlap-check:* $s = -3$ is een **enkelvoudige wortel** van de karakteristieke vergelijking ($e^{-3t}$ zit al in $x_h$)!
- Dus voorstel met extra $t$: $x_{p1}(t) = A t e^{-3t}$.
- Afleiden (productregel!) en kolom-coëfficiënten ($c=-3,\; b=2,\; a=1$) erbij schrijven:
  - $x_{p1} = A t e^{-3t}$ $\qquad\qquad\qquad\qquad\quad\;\;\, [\times (-3)]$
  - $x'_{p1} = A e^{-3t} - 3A t e^{-3t}$ $\qquad\qquad\quad\;\;\, [\times 2]$
  - $x''_{p1} = -6A e^{-3t} + 9A t e^{-3t}$ $\qquad\qquad [\times 1]$
- Optellen per soort term:
  - Coëfficiënt van $t e^{-3t}$: $(-3A - 6A + 9A) = 0$ *(Check geslaagd! Valt weg!)*
  - Coëfficiënt van $e^{-3t}$: $(0 + 2A - 6A) = -4A$.
- Gelijkstellen aan $4e^{-3t}$: $-4A = 4 \implies A = -1 \implies x_{p1}(t) = -t e^{-3t}$.

**Deel 3b — Voor $f_2(t) = \sin(2t)$:**
- *Overlap-check:* $\cos(2t)$ en $\sin(2t)$ zitten **niet** in $x_h$.
- Voorstel (altijd **beide** termen!): $x_{p2}(t) = B\sin(2t) + C\cos(2t)$.
- Afleiden met kolom-coëfficiënten ($-3, 2, 1$):
  - $x_{p2} = B\sin(2t) + C\cos(2t)$ $\qquad\qquad\;\;\, [\times (-3)]$
  - $x'_{p2} = 2B\cos(2t) - 2C\sin(2t)$ $\qquad\quad\; [\times 2]$
  - $x''_{p2} = -4B\sin(2t) - 4C\cos(2t)$ $\qquad\; [\times 1]$
- Optellen per functie en gelijkstellen aan $1\cdot\sin(2t) + 0\cdot\cos(2t)$:
  $$\begin{cases} \sin(2t): & -3B - 4C - 4B = 1 \iff -7B - 4C = 1 \\ \cos(2t): & -3C + 4B - 4C = 0 \iff 4B - 7C = 0 \implies C = \frac{4}{7}B \end{cases}$$
  Invullen: $-7B - \frac{16}{7}B = 1 \implies -\frac{65}{7}B = 1 \implies B = -\frac{7}{65}$, en $C = -\frac{4}{65}$.
- Dus: $x_{p2}(t) = -\frac{7}{65}\sin(2t) - \frac{4}{65}\cos(2t)$.

**Samenvoegen:** $x_p(t) = -t e^{-3t} - \frac{7}{65}\sin(2t) - \frac{4}{65}\cos(2t)$.

#### Stap 4: Algemene oplossing van de volledige vergelijking
$$x(t) = x_h(t) + x_p(t) = c_1 e^t + c_2 e^{-3t} - t e^{-3t} - \frac{7}{65}\sin(2t) - \frac{4}{65}\cos(2t)$$

#### Stap 5: Beginvoorwaarden $x(0) = 1$ en $x'(0) = 0$
- $x(0) = c_1 + c_2 - 0 - 0 - \frac{4}{65} = 1 \implies c_1 + c_2 = \frac{69}{65}$.
- Afleiden:
  $$x'(t) = c_1 e^t - 3c_2 e^{-3t} - e^{-3t} + 3t e^{-3t} - \frac{14}{65}\cos(2t) + \frac{8}{65}\sin(2t)$$
- $x'(0) = c_1 - 3c_2 - 1 + 0 - \frac{14}{65} + 0 = 0 \implies c_1 - 3c_2 = \frac{79}{65}$.
- Stelsel oplossen (trek vgl 2 van vgl 1 af):
  $$4c_2 = \frac{69 - 79}{65} = -\frac{10}{65} = -\frac{2}{13} \implies c_2 = -\frac{1}{26}$$
  $$c_1 = \frac{69}{65} + \frac{1}{26} = \frac{138 + 5}{130} = \frac{143}{130} = \frac{11}{10}$$

#### Stap 6: Eindantwoord
$$x(t) = \frac{11}{10}e^t - \frac{1}{26}e^{-3t} - t e^{-3t} - \frac{7}{65}\sin(2t) - \frac{4}{65}\cos(2t)$$

---

## 5.7 Top 10 examenvalkuilen bij DV's

1. **Vergeten in standaardvorm te zetten bij 1e orde lineair!** Als er $x y' + 2y = 5x^3$ staat, is $p(x) = \frac{2}{x}$ en $r(x) = 5x^2$, NIET $p(x) = 2$!
2. **Vergeten $+C$ te delen door $g(t)$!** In $g(t)x = F(t) + C$ moet je **beide** termen rechts delen door $g(t)$: $x = \frac{F(t)}{g(t)} + \frac{C}{g(t)}$.
3. **Denken dat $e^{F(t)+C} = e^{F(t)} + C$.** FOUT! Het is $e^{F(t)}\cdot e^C = A e^{F(t)}$.
4. **Bij $f(t) = \sin(2t)$ enkel $x_p = A\sin(2t)$ proberen.** FOUT! Omdat de afgeleide van $\sin$ een $\cos$ geeft, heb je **altijd** $A\cos(2t) + B\sin(2t)$ nodig (ook als $b=0$? Neem het voor de zekerheid altijd allebei — dan komt de overbodige coëfficiënt vanzelf op $0$ uit!).
5. **De overlap/resonantie met $x_h(t)$ vergeten checken!** Als je $A e^{st}$ probeert terwijl $e^{st}$ al in $x_h$ zit, krijg je $0 = k e^{st}$ (onmogelijk!). Dat is meteen je alarmsignaal om met $t$ te vermenigvuldigen.
6. **Bij veelterm met $c = 0$ vergeten dat $m = 0$ een wortel is!** In $x'' + 4x' = 3 - 4t$ zit $c_1\cdot 1 = c_1 e^{0t}$ in $x_h$! Daarom moet je $x_p = t(A_0 + A_1 t) = A_0 t + A_1 t^2$ kiezen.
7. **Beginvoorwaarden al invullen in $x_h(t)$ vóórdat je $x_p(t)$ erbij optelt.** FOUT! Altijd pas invullen in de volledige oplossing $x(t) = x_h(t) + x_p(t)$.
8. **Vergeten dat $(A t e^{st})'$ een productregel is!** $(A t e^{st})' = A e^{st} + A s t e^{st}$ (niet enkel $A s t e^{st}$!).
9. **Bij $D < 0$ vergeten te delen door $2a$** bij $\alpha = -\frac{b}{2a}$ en $\beta = \frac{\sqrt{4ac-b^2}}{2a}$ (vooral wanneer $a \neq 1$, bv. $2m^2 + 4m + 4 = 0 \implies m = -1 \pm i$, dus $\alpha = -1$, NIET $+1$ of $-2$!).
10. **Fout classificeren:** $(y')^2$ is **1e orde** (niet 2e!) en **niet-lineair**. En bij een niet-lineaire DV is homogeen/inhomogeen **n.v.t.**

---

## 5.8 Extra oefenreeks DV's met verborgen oplossingen

Probeer elke oefening eerst op papier en klik dan open om je stappen te controleren!

### Oefening 1 (1e orde scheidbaar én lineair)
Los op: $\dfrac{dy}{dt} = t(1 - y)$ met $y(0) = 2$.

<details>
<summary>Toon volledige uitwerking</summary>

- **Classificatie:** Gewone, 1e orde, lineaire, inhomogene DV ($y' + ty = t$), tevens scheidbaar.
- **Methode A (Scheidbaar):**
  $$\frac{dy}{1 - y} = t\,dt \implies \int \frac{dy}{1-y} = \int t\,dt \implies -\ln|1-y| = \frac{t^2}{2} + C$$
  $$\implies 1 - y = A e^{-t^2/2} \implies y(t) = 1 - A e^{-t^2/2}$$
  BVW $y(0) = 2 \implies 1 - A = 2 \implies A = -1 \implies \mathbf{y(t) = 1 + e^{-t^2/2}}$.
- **Methode B (Lineair, integrerende factor):**
  Standaardvorm: $y' + ty = t \implies p(t) = t \implies g(t) = e^{\int t\,dt} = e^{t^2/2}$.
  $$\frac{d}{dt}\left(y e^{t^2/2}\right) = t e^{t^2/2} \implies y e^{t^2/2} = \int t e^{t^2/2}\,dt = e^{t^2/2} + C$$
  *(via substitutie $u = t^2/2, du = t\,dt$)*
  Delen door $e^{t^2/2}$: $y(t) = 1 + C e^{-t^2/2}$.
  BVW $y(0) = 2 \implies 1 + C = 2 \implies C = 1 \implies \mathbf{y(t) = 1 + e^{-t^2/2}}$.

</details>

---

### Oefening 2 (1e orde lineair met integrerende factor)
Los op: $x^2\dfrac{dy}{dx} = \sin x - 2yx$ (voor $x > 0$).

<details>
<summary>Toon volledige uitwerking</summary>

1. **Classificatie:** Gewone, 1e orde, lineaire, inhomogene DV voor $y(x)$.
2. **Standaardvorm:** $x^2 y' + 2xy = \sin x \implies y' + \frac{2}{x}y = \frac{\sin x}{x^2}$.
3. **Integrerende factor:** $\int \frac{2}{x}\,dx = 2\ln x = \ln(x^2) \implies g(x) = x^2$. *(Homogeen: $y_h = \frac{C}{x^2}$.)*
4. **Volledige DV:** Vermenigvuldig standaardvorm met $x^2$ (je krijgt zelfs het originele linkerlid terug!):
   $$x^2 y' + 2xy = \sin x \iff \frac{d}{dx}(x^2 y) = \sin x$$
   Integreren: $x^2 y = -\cos x + C$.
5. **Eindantwoord:** $\mathbf{y(x) = -\dfrac{\cos x}{x^2} + \dfrac{C}{x^2}}$.

</details>

---

### Oefening 3 (2e orde met resonantie bij goniometrie)
Los op: $\dfrac{d^2x}{dt^2} + 4x = 3\cos(2t)$.

<details>
<summary>Toon volledige uitwerking</summary>

1. **Classificatie:** Gewone, 2e orde, lineaire, inhomogene DV met constante coëfficiënten.
2. **Homogeen deel:** $m^2 + 4 = 0 \implies m = \pm 2i$ ($\alpha = 0, \beta = 2$).
   $$x_h(t) = c_1\cos(2t) + c_2\sin(2t)$$
3. **Particuliere oplossing:** $\cos(2t)$ zit al in $x_h(t)$ $\implies$ **RESONANTIE!**
   Kies $x_p(t) = A t \cos(2t) + B t \sin(2t)$.
   - $x'_p = (A + 2Bt)\cos(2t) + (B - 2At)\sin(2t)$
   - $x''_p = (4B - 4At)\cos(2t) + (-4A - 4Bt)\sin(2t)$
   Invullen in $x''_p + 4x_p = 3\cos(2t)$ (de $t\cos$ en $t\sin$ termen vallen exact weg!):
   $$4B\cos(2t) - 4A\sin(2t) = 3\cos(2t) \implies B = \frac{3}{4},\; A = 0$$
   Dus $x_p(t) = \frac{3}{4}t\sin(2t)$.
4. **Algemene oplossing:** $\mathbf{x(t) = c_1\cos(2t) + c_2\sin(2t) + \dfrac{3}{4}t\sin(2t)}$.

</details>

---

### Oefening 4 (2e orde met dubbele wortel én dubbele resonantie!)
Los op: $\dfrac{d^2x}{dt^2} - 6\dfrac{dx}{dt} + 9x = e^{3t}$.

<details>
<summary>Toon volledige uitwerking</summary>

1. **Homogeen deel:** $m^2 - 6m + 9 = (m - 3)^2 = 0 \implies m = 3$ (dubbele wortel, $D = 0$).
   $$x_h(t) = c_1 e^{3t} + c_2 t e^{3t}$$
2. **Particuliere oplossing:** Zowel $e^{3t}$ als $t e^{3t}$ zitten al in $x_h(t)$ $\implies$ kies **$x_p(t) = A t^2 e^{3t}$**!
   - $x'_p = (2At + 3At^2)e^{3t}$
   - $x''_p = (2A + 12At + 9At^2)e^{3t}$
   Invullen in $x''_p - 6x'_p + 9x_p = e^{3t}$:
   - $t^2 e^{3t}$: $9A - 18A + 9A = 0$ (valt weg!)
   - $t e^{3t}$: $12A - 12A = 0$ (valt weg!)
   - $e^{3t}$: $2A = 1 \implies A = \frac{1}{2}$.
3. **Algemene oplossing:** $\mathbf{x(t) = c_1 e^{3t} + c_2 t e^{3t} + \dfrac{1}{2}t^2 e^{3t}}$.

</details>

---

### Oefening 5 (2e orde met ontbrekende $x$-term: $c = 0$)
Los op: $\dfrac{d^2x}{dt^2} + 4\dfrac{dx}{dt} = 3 - 4t$.

<details>
<summary>Toon volledige uitwerking</summary>

1. **Homogeen deel:** $m^2 + 4m = m(m + 4) = 0 \implies m_1 = 0,\; m_2 = -4$.
   $$x_h(t) = c_1 + c_2 e^{-4t}$$
2. **Particuliere oplossing:** Omdat $c = 0$ (constante $c_1$ zit al in $x_h$), vermenigvuldigen we het veeltermvoorstel $(A_0 + A_1 t)$ met $t$:
   $$x_p(t) = A_0 t + A_1 t^2 \implies x'_p = A_0 + 2A_1 t \implies x''_p = 2A_1$$
   Invullen in $x''_p + 4x'_p = 3 - 4t$:
   $$(2A_1 + 4A_0) + 8A_1 t = 3 - 4t \implies \begin{cases} 8A_1 = -4 \implies A_1 = -\frac{1}{2} \\ 2(-\frac{1}{2}) + 4A_0 = 3 \implies 4A_0 = 4 \implies A_0 = 1 \end{cases}$$
   Dus $x_p(t) = t - \frac{1}{2}t^2$.
3. **Algemene oplossing:** $\mathbf{x(t) = c_1 + c_2 e^{-4t} + t - \dfrac{1}{2}t^2}$.

</details>

---

### Oefening 6 (2e orde met exponentieel × goniometrisch + resonantie)
Los op: $\dfrac{d^2x}{dt^2} + 6\dfrac{dx}{dt} + 13x = 4e^{-3t}\cos(2t)$.

<details>
<summary>Toon volledige uitwerking</summary>

1. **Homogeen deel:** $m^2 + 6m + 13 = 0 \implies D = 36 - 52 = -16 < 0 \implies \alpha = -3,\; \beta = 2$.
   $$x_h(t) = c_1 e^{-3t}\cos(2t) + c_2 e^{-3t}\sin(2t)$$
2. **Particuliere oplossing:** Exacte overlap met $x_h$! Kies:
   $$x_p(t) = A t e^{-3t}\cos(2t) + B t e^{-3t}\sin(2t)$$
   Na afleiden en invullen (alle $t e^{-3t}\cos/\sin$-termen vallen tegen elkaar weg!) blijft over:
   $$4B e^{-3t}\cos(2t) - 4A e^{-3t}\sin(2t) = 4e^{-3t}\cos(2t) \implies B = 1,\; A = 0$$
   Dus $x_p(t) = t e^{-3t}\sin(2t)$.
3. **Algemene oplossing:** $\mathbf{x(t) = e^{-3t}\big(c_1\cos(2t) + c_2\sin(2t)\big) + t e^{-3t}\sin(2t)}$.

</details>
