---
publish: true
title: "Formularium Calculus — Semester 1"
description: Compact naslagwerk voor Limieten, Continuïteit, Afgeleiden, Integralen en Differentiaalvergelijkingen
vak: "Wiskunde (Calculus)"
tags:
  - wiskunde
  - calculus
  - formularium
  - differentiaalvergelijkingen
---

> **Compact naslagwerk bij alle slides en de syllabus Differentiaalvergelijkingen.**
> Gebruik dit formularium naast [[Calculus_Semester1_Samenvatting|Samenvatting Calculus — Semester 1]] tijdens het maken van oefeningen.

---

## 1. Limieten & Continuïteit

### Definities
- **Limiet in $x_0$:** $\displaystyle \lim_{x \to x_0} f(x) = L \iff \forall \varepsilon > 0,\; \exists \delta > 0:\; 0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon$
- **Limiet op $+\infty$:** $\displaystyle \lim_{x \to +\infty} f(x) = L \iff \forall \varepsilon > 0,\; \exists M > 0:\; x > M \implies |f(x) - L| < \varepsilon$
- **Oneindige limiet:** $\displaystyle \lim_{x \to x_0} f(x) = +\infty \iff \forall B > 0,\; \exists \delta > 0:\; 0 < |x - x_0| < \delta \implies f(x) > B$
- **Bestaansvoorwaarde:** $\displaystyle \lim_{x \to x_0} f(x) = L \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = L$

### Standaardlimieten & Stellingen
- **Goniometrisch ($\theta, h$ in radialen!):**
  $$\lim_{\theta \to 0}\frac{\sin \theta}{\theta} = 1 \qquad\qquad \lim_{h \to 0}\frac{\cos(h) - 1}{h} = 0$$
- **Sandwich-theorema:** $g(x) \le f(x) \le h(x)$ rond $c$ en $\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L \implies \lim_{x\to c} f(x) = L$
- **Continuïteit in $c$:** (1) $f(c)$ bestaat, (2) $\lim_{x\to c} f(x)$ bestaat, (3) $\lim_{x\to c} f(x) = f(c)$
- **Tussenwaardestelling:** $f$ continu op $[a, b]$ en $y_0$ tussen $f(a)$ en $f(b) \implies \exists c \in [a, b]: f(c) = y_0$

### Asymptoten van $f(x) = \frac{T(x)}{N(x)}$
| Type | Voorwaarde / Formule | Rationale functie sneltest |
| :--- | :--- | :--- |
| **VA** ($x = a$) | $\lim_{x\to a^{\pm}} f(x) = \pm\infty$ | $N(a) = 0$ en $T(a) \neq 0$ *(als $T(a)=0$: eerst factor wegdelen $\to$ kans op perforatie)* |
| **HA** ($y = b$) | $\lim_{x\to \pm\infty} f(x) = b$ | $\text{gr}(T) < \text{gr}(N) \Rightarrow y=0$ ; $\text{gr}(T) = \text{gr}(N) \Rightarrow y = \frac{a_n}{b_m}$ |
| **SA** ($y = ax+b$) | $\lim_{x\to\pm\infty}[f(x)-(ax+b)] = 0$ | $\text{gr}(T) = \text{gr}(N) + 1 \Rightarrow$ Euclidische deling $T(x) \div N(x)$ |

---

## 2. Afgeleiden

### Definitie & Raaklijn
$$f'(x_0) = \lim_{h \to 0}\frac{f(x_0+h) - f(x_0)}{h} = \lim_{z \to x_0}\frac{f(z) - f(x_0)}{z - x_0}$$
- **Raaklijn in $(x_0, f(x_0))$:** $\; y - f(x_0) = f'(x_0)(x - x_0)$
- **Relatie:** Afleidbaar in $c \implies$ Continu in $c$ *(omgekeerde geldt NIET!)*

### Te kennen afgeleiden *(exact volgens slide 36)*
| $f(x)$ | $f'(x)$ | $f(x)$ | $f'(x)$ |
| :--- | :--- | :--- | :--- |
| $c$ | $0$ | $\sin x$ | $\cos x$ |
| $x$ | $1$ | $\cos x$ | $-\sin x$ |
| $x^a$ | $a\,x^{a-1}$ | $\tan x$ | $\sec^2 x = \dfrac{1}{\cos^2 x}$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $\cot x$ | $-\csc^2 x = -\dfrac{1}{\sin^2 x}$ |
| $e^x$ | $e^x$ | $\text{Bgsin } x \;(\arcsin x)$ | $\dfrac{1}{\sqrt{1 - x^2}}$ |
| $a^x$ | $a^x \ln a$ | $\text{Bgcos } x \;(\arccos x)$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $\text{Bgtan } x \;(\arctan x)$ | $\dfrac{1}{1 + x^2}$ |
| $\log_a x$ | $\dfrac{1}{x \ln a}$ | $\text{Bgcot } x \;(\text{arccot } x)$ | $-\dfrac{1}{1 + x^2}$ |

*(Extra handig uit Table 4.2: $(\sec x)' = \sec x \tan x$ en $(\csc x)' = -\csc x \cot x$. Alle goniometrische formules gelden **enkel in radialen**!)*

### Rekenregels & Speciale Afgeleiden
| Regel | Formule |
| :--- | :--- |
| **Som / Veelvoeging** | $(c_1 u \pm c_2 v)' = c_1 u' \pm c_2 v'$ |
| **Productregel** | $(u \cdot v)' = u' v + u v'$ |
| **Quotiëntregel** | $\left(\dfrac{u}{v}\right)' = \dfrac{u' v - u v'}{v^2}$ |
| **Kettingregel** | $\dfrac{d}{dx}\big[f(g(x))\big] = f'(g(x))\cdot g'(x) \qquad \left(\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}\right)$ |
| **Inverse functie** | $\left(f^{-1}\right)'(b) = \dfrac{1}{f'(a)} = \dfrac{1}{f'\!\left(f^{-1}(b)\right)} \quad \text{met } b = f(a)$ |
| **Parametrisch (1e orde)** | $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} \quad \left(\dfrac{dx}{dt} \neq 0\right)$ |
| **Parametrisch (2e orde)** | $\dfrac{d^2y}{dx^2} = \dfrac{d(y')/dt}{dx/dt} \quad \text{(Eerst } y' \text{ in } t \text{ bepalen!)}$ |
| **Impliciet afleiden** | Leid links en rechts af naar $x$; elke term in $y$ krijgt via kettingregel $\cdot\dfrac{dy}{dx}$ |

### Toepassingen & Stellingen van Hoofdstuk 4
- **Rolle:** $f$ continu op $[a,b]$, afleidbaar op $]a,b[$, $f(a)=f(b) \implies \exists c \in ]a,b[: f'(c)=0$
- **Middelwaardestelling:** $f$ continu op $[a,b]$, afleidbaar op $]a,b[ \implies \exists c \in ]a,b[: f'(c) = \dfrac{f(b)-f(a)}{b-a}$
- **Monotonie:** $f' > 0 \Rightarrow$ stijgend ; $f' < 0 \Rightarrow$ dalend
- **Concaviteit:** $f'' > 0 \Rightarrow$ concaaf boven ($\cup$) ; $f'' < 0 \Rightarrow$ concaaf onder ($\cap$)
- **2e afgeleidetest:** $f'(c) = 0$ en $f''(c) < 0 \Rightarrow$ lok. max ; $f'(c) = 0$ en $f''(c) > 0 \Rightarrow$ lok. min ; $f''(c) = 0 \Rightarrow$ onbeslist

---

## 3. Integralen & Goniometrische Identiteiten

### Te kennen onbepaalde integralen
| Integrandum | Onbepaalde integraal | Integrandum | Onbepaalde integraal |
| :--- | :--- | :--- | :--- |
| $x^n \;(n \neq -1)$ | $\dfrac{x^{n+1}}{n+1} + C$ | $\sec^2 x$ | $\tan x + C$ |
| $\dfrac{1}{x}$ | $\ln|x| + C$ | $\csc^2 x$ | $-\cot x + C$ |
| $e^{kx}$ | $\dfrac{1}{k}e^{kx} + C$ | $\sec x \tan x$ | $\sec x + C$ |
| $a^x$ | $\dfrac{a^x}{\ln a} + C$ | $\csc x \cot x$ | $-\csc x + C$ |
| $\sin(kx)$ | $-\dfrac{\cos(kx)}{k} + C$ | $\dfrac{1}{1 + x^2}$ | $\text{Bgtan } x + C$ |
| $\cos(kx)$ | $\dfrac{\sin(kx)}{k} + C$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $\text{Bgsin } x + C$ |

### Handige goniometrische & logaritmische formules
$$\sin^2 x + \cos^2 x = 1, \qquad \sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}, \qquad \sin(2x) = 2\sin x \cos x$$
$$e^{\ln A} = A, \qquad e^{n\ln x} = x^n, \qquad e^{A + B} = e^A \cdot e^B, \qquad \ln(A\cdot B) = \ln A + \ln B$$

### Bepaalde integraal, FTC & Technieken
- **FTC Deel 1:** $\displaystyle \frac{d}{dx}\int_a^x f(t)\,dt = f(x)$ $\quad$ en met kettingregel: $\displaystyle \frac{d}{dx}\int_a^{u(x)} f(t)\,dt = f(u(x))\cdot u'(x)$
- **FTC Deel 2:** $\displaystyle \int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$
- **Eigenschappen:** $\displaystyle \int_b^a f = -\int_a^b f$, $\quad\displaystyle \int_a^a f = 0$, $\quad\displaystyle \int_a^b f + \int_b^c f = \int_a^c f$
- **Gemiddelde waarde op $[a, b]$:** $\displaystyle \text{gem}(f) = \frac{1}{b - a}\int_a^b f(x)\,dx$
- **Substitutie:** $\displaystyle \int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$
- **Partiële integratie (LIATE voor $f$):** $\displaystyle \int_a^b f(x)\,g'(x)\,dx = \Big[f(x)\,g(x)\Big]_a^b - \int_a^b f'(x)\,g(x)\,dx$
- **Symmetrie op $[-a, a]$:** Even $\Rightarrow 2\int_0^a f(x)\,dx$ ; Oneven $\Rightarrow 0$
- **Oppervlakte tussen krommen:**
  $$A = \int_a^b \big[\,f_{\text{boven}}(x) - g_{\text{onder}}(x)\,\big]\,dx \qquad \text{of} \qquad A = \int_c^d \big[\,f_{\text{rechts}}(y) - g_{\text{links}}(y)\,\big]\,dy$$

---

## 4. Spiekkaart Differentiaalvergelijkingen (DV)

### A. Classificatie-checklist (Altijd stap 1!)
1. **Gewoon** (1 onafh. var., $\frac{dx}{dt}$) vs. **Partieel** ($\ge 2$ onafh. var., $\frac{\partial f}{\partial x}$)
2. **Afhankelijke** vs. **onafhankelijke variabele** (in $\frac{dx}{dt}$: $x$ afh., $t$ onafh.)
3. **Orde** = hoogste afgeleide (let op: $(x')^3$ is **1e orde**!)
4. **Lineair** $\iff$ $x, x', x''$ enkel tot 1e macht, geen producten ($x\cdot x'$), geen $\sin(x), e^x, x^2$
5. **Homogeen** (rechterlid $= 0$) vs. **Inhomogeen** (rechterlid $\neq 0$) *(enkel voor lineaire DV; anders: n.v.t.)*

---

### B. Gewone 1e orde DV's

#### Type 1: Scheidbaar — $g(x)\,\dfrac{dx}{dt} = h(t)$
$$\text{Scheid: } g(x)\,dx = h(t)\,dt \quad\Longrightarrow\quad \int g(x)\,dx = \int h(t)\,dt \quad (+C)$$
*(Denk eraan: $\ln|x| = F(t) + C \implies x(t) = A\,e^{F(t)}$ met $A = \pm e^C$!)*

#### Type 2: Lineair — Standaardvorm: $\dfrac{dx}{dt} + p(t)\,x = r(t)$
1. **Breng in standaardvorm** (deel door coëfficiënt van $\frac{dx}{dt}$!).
2. **Integrerende factor:** $\displaystyle g(t) = e^{k(t)}$ met $\displaystyle k(t) = \int p(t)\,dt$ *(constante $= 0$ kiezen)*.
   - Homogene oplossing: $\displaystyle x_h(t) = C\,e^{-k(t)} = \frac{C}{g(t)}$.
3. **Vermenigvuldig standaardvorm met $g(t)$:**
   $$\frac{d}{dt}\Big(g(t)\,x(t)\Big) = g(t)\,r(t)$$
4. **Integreer beide leden & deel ALLES (ook $+C$!) door $g(t)$:**
   $$x(t) = \frac{1}{g(t)}\left(\int g(t)\,r(t)\,dt + C\right) = x_p(t) + x_h(t)$$
5. **Vul BVW/RVW in** om $C$ te bepalen.

---

### C. Gewone 2e orde lineaire DV met constante coëfficiënten
$$a\frac{d^2x}{dt^2} + b\frac{dx}{dt} + c x = f(t) \qquad \Longrightarrow \qquad x(t) = x_h(t) + x_p(t)$$

#### Stap 1 — Homogene oplossing $x_h(t)$ via karakteristieke vergelijking $a m^2 + b m + c = 0$
Bereken discriminant $D = b^2 - 4ac$:

| Discriminant | Wortels | Homogene oplossing $x_h(t)$ |
| :--- | :--- | :--- |
| **$D > 0$** | $m_{1,2} = \dfrac{-b \pm \sqrt{D}}{2a}$ | $x_h(t) = c_1 e^{m_1 t} + c_2 e^{m_2 t}$ |
| **$D = 0$** | $m = -\dfrac{b}{2a}$ (dubbel) | $x_h(t) = (c_1 + c_2 t)\,e^{mt}$ |
| **$D < 0$** | $\alpha \pm i\beta$ met $\alpha = -\dfrac{b}{2a},\; \beta = \dfrac{\sqrt{4ac - b^2}}{2a}$ | $x_h(t) = e^{\alpha t}\big(c_1\cos(\beta t) + c_2\sin(\beta t)\big)$ |

#### Stap 2 — Particuliere oplossing $x_p(t)$ *(Vergelijk ALTIJD met $x_h(t)$!)*

| Rechterlid $f(t)$ | Geen overlap met $x_h(t)$ | Overlap met $x_h(t)$ (**Resonantie!**) |
| :--- | :--- | :--- |
| **$k\,e^{st}$** | $A e^{st}$ | • $s$ enkelv. wortel $\Rightarrow \mathbf{A t e^{st}}$<br>• $s$ dubbele wortel $\Rightarrow \mathbf{A t^2 e^{st}}$ |
| **$k\cos(\beta t)$ of $k\sin(\beta t)$** | $A\cos(\beta t) + B\sin(\beta t)$ | $\mathbf{t\big(A\cos(\beta t) + B\sin(\beta t)\big)}$ |
| **$k e^{st}\cos(ut)$ of $k e^{st}\sin(ut)$** | $e^{st}\big(A\cos(ut) + B\sin(ut)\big)$ | $\mathbf{t\,e^{st}\big(A\cos(ut) + B\sin(ut)\big)}$ |
| **$B_0 + B_1 t + \dots + B_n t^n$** | $A_0 + A_1 t + \dots + A_n t^n$ *(als $c \neq 0$)* | • $c = 0, b \neq 0 \Rightarrow \mathbf{t(A_0 + \dots + A_n t^n)}$<br>• $c = 0, b = 0 \Rightarrow \mathbf{t^2(A_0 + \dots + A_n t^n)}$ *(of 2× integreren)* |
| **$f_1(t) + f_2(t)$** | $x_{p1}(t) + x_{p2}(t)$ | Splits op en check overlap voor **$f_1$ en $f_2$ afzonderlijk**! |

#### Stap 3 — Beginvoorwaarden $x(t_0) = x_0,\; x'(t_0) = x'_0$
1. Schrijf **eerst** de algemene volledige oplossing: $x(t) = x_h(t) + x_p(t)$.
2. Bereken $x'(t)$ van de **volledige** oplossing.
3. Vul $x(t_0) = x_0$ en $x'(t_0) = x'_0$ in en los het $2\times 2$-stelsel voor $c_1, c_2$ op.
