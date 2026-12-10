---
title: "Hoofdstuk 2: Strings en Patroonherkenning"
vak: "Algoritmen en Datastructuren 1 (AD1)"
hoofdstuk: 2
tags:
  - AD1
  - H2
  - strings
  - QuickSearch
  - KMP
  - pattern-matching
aliases:
  - Hoofdstuk 2
  - Strings en Patroonherkenning
---

Vorige: [[01 - Hoofdstuk 1 - Inleiding]] | [[00 - Voorblad & Studiestrategie|Voorblad]] | Volgende: [[03 - Hoofdstuk 3 - Lineaire Datastructuren]]

---

# Hoofdstuk 2: Strings en Patroonherkenning

> [!NOTE] Doel van Hoofdstuk 2
> We bestuderen hoe tekst (strings) wordt voorgesteld in Scheme en hoe we zo efficiënt mogelijk een patroon $p$ zoeken in een tekst $t$: via **Brutekracht**, **QuickSearch** (snelst in de praktijk) en **Knuth-Morris-Pratt** (gegarandeerd lineair in het slechtste geval).

---

## 2.1 Characters en Strings in Scheme

### Characters
- **ASCII** (American Standard Code for Information Interchange): 0–127 (standaard) en 128–255 (uitgebreid), intussen vervangen door **Unicode**.
- Conversies: `(char->integer #\a)` $\to 97$, `(integer->char 99)` $\to$ `#\c`.
- Library `(scheme char)` bevat case-insensitive en classificerende procedures zoals `char-ci<?`, `char-upper-case?`.

### Strings
Een **string** is een eindige sequentie van karakters.
- **Constructoren**: letterlijk `"..."`, `(make-string n c)`, `(string c1 c2 ...)`.
- **Immutabel**: letterlijke strings zijn in R7RS/DrRacket onveranderlijk (`string-set!` geeft op letterlijke strings een contract violation).
- **Complexiteit van Scheme string-operaties**:
  - `string-length`, `string-ref`: **$O(1)$**
  - `string-append`, `substring`, `string->list`, `list->string`: **$O(n)$**
  - `string=?`, `string<?`, `string-ci=?`, ... (lexicografische orde): **$O(\min(n, m))$**

---

## 2.2 Het Patroonherkenningsprobleem

Gegeven een tekst $t$ ("hooiberg") met lengte $n_t = |t|$ en een patroon $p$ ("naald") met lengte $n_p = |p|$: vind de kleinste index (**offset** of **shift** $i_t$) waarop $p$ in $t$ voorkomt, of `#f` als $p$ niet voorkomt.

- **Proceduretype**: `match`: `(string string -> number ∪ {#f})`
- **Notaties**:
  - $s_k$: het $k$-de karakter van string $s$ (0-gebaseerd).
  - $s_{i \to j}$: deelstring van index $i$ tot en met $j$.
  - $s = u \cdot v$: $u$ is een **prefix** van $s$, $v$ is een **suffix** van $s$.
  - Een **echte prefix/suffix** (*proper prefix/suffix*) is ongelijk aan `""` en ongelijk aan de volledige string $s$.

---

## 2.3 Brutekracht Algoritme

Probeert elke mogelijke startpositie $i_t$ van links naar rechts ($0 \dots n_t - n_p$). Zodra een karakter niet matcht (*mismatch*), schuift het patroon **1 plaats op** (`(+ i-t 1)`) en begint het opnieuw bij `i-p = 0`.

```scheme
(define (match t p)
  (define n-t (string-length t))
  (define n-p (string-length p))
  (let loop ((i-t 0) (i-p 0))
    (cond
      ((> i-p (- n-p 1)) i-t)                                       ; volledig patroon gematcht
      ((> i-t (- n-t n-p)) #f)                                      ; einde van tekst bereikt
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))          ; match -> volgende karakter
       (loop i-t (+ i-p 1)))
      (else                                                         ; mismatch -> 1 opschuiven, reset i-p
       (loop (+ i-t 1) 0)))))
```

- **Performantie**: De body is $b(n_t, n_p) \in O(1)$. De lus doet in het ergste geval $n_t - n_p + 1$ alignments $\times$ $n_p$ karaktervergelijkingen $\implies r(n_t, n_p) \in O(n_t \cdot n_p)$.
  - **Worst-case**: **$O(n_t \cdot n_p)$** (bv. $t = \text{"aaaaa...aab"}$, $p = \text{"aab"}$).

---

## 2.4 QuickSearch Algoritme (D. M. Sunday, 1990)

> [!TIP] Kernidee van QuickSearch
> Bekijk bij een mismatch **het karakter $c_t = t[i_t + n_p]$** dat **onmiddellijk rechts naast het huidige venster** van het patroon staat. Het patroon moet bij de volgende stap minstens zover doorschuiven dat dit karakter $c_t$ wordt uitgelijnd met zijn **meest rechtse** voorkomen in $p$ (of het hele patroon springt $n_p + 1$ voorbij $c_t$ als $c_t$ helemaal niet in $p$ voorkomt!).

### De 3 Gevallen voor de Shift
1. **$c_t$ komt helemaal niet voor in $p$**: het patroon kan nergens op $c_t$ matchen $\implies$ schuif **$n_p + 1$** plaatsen op (vlak na $c_t$).
2. **$c_t$ komt exact één keer voor in $p$ op index $j$**: schuif **$n_p - j$** plaatsen op zodat $p[j]$ onder $c_t$ komt.
3. **$c_t$ komt meerdere keren voor in $p$**: neem **altijd het meest rechtse voorkomen** (grootste index $j \implies$ kleinste shift $n_p - j$). Als je een linkser voorkomen zou nemen, riskeer je een geldige oplossing te **overshooten**.

### Opstellen van de Shift-tabel (`compute-shift-function`)
1. Zoek `min-ascii` en `max-ascii` over alle karakters van $p$.
2. Maak een vector `shift-table` van lengte $\delta_p = \text{max-ascii} - \text{min-ascii} + 1$, geïnitialiseerd op **$n_p + 1$**.
3. Loop **van links naar rechts** (`index` van $0$ tot $n_p - 1$) door $p$ en schrijf `(vector-set! shift-table (- ascii min-ascii) (- n-p index))`. Doordat we van links naar rechts lopen, overschrijft een rechts voorkomen automatisch het linkse!
4. Geeft als closure `(lambda (c) ...)` terug die buiten `[min-ascii, max-ascii]` meteen `(+ n-p 1)` geeft.

*(Technisch detail in code: `(string-ref t (modulo (+ i-t n-p) n-t))` voorkomt een index-out-of-bounds fout op het einde van de tekst).*

### Performantie van QuickSearch
- **Preprocessing (`compute-shift-function`)**: $O(\max(\delta_p, n_p)) = O(N)$, waarbij $\delta_p$ de alfabet-spanwijdte van $p$ is.
- **Best-case / Praktijk**: **Sublineair**! Als $c_t$ telkens niet in $p$ zit en mismatch direct optreedt, bekijkt het maar 1 op de $n_p + 1$ karakters:
  $$O\left(N + \frac{n_t}{n_p + 1}\right) \quad \text{met } N = \max(\delta_p, n_p)$$
  *In de praktijk het snelste gekende algoritme op gewone tekst (zoals Engels).*
- **Worst-case**: **$O(n_t \cdot n_p)$** (bv. als bijna alle karakters gelijk zijn: $t = \text{"aaaaa...ab"}$, $p = \text{"baaa"}$).
- **Nadeel**: Doordat QuickSearch tekens overslaat, is het **niet bruikbaar** als je elk karakter van de tekst toch moet inspecteren (bv. om ook woorden/spaties te tellen).

---

## 2.5 Knuth-Morris-Pratt (KMP) Algoritme (1977)

### Intuïtie: Geen reeds gematchte info weggooien
Bij een mismatch op positie $i_p$ in het patroon weten we dat de vorige $i_p$ karakters $p_{0 \to i_p - 1}$ overeenkwamen met $t_{i_t \to i_t + i_p - 1}$.
- **Kinderversie (naïef)**: schuif $p$ meteen zover door dat $p_0$ op de mismatch-positie $i_t + i_p$ komt. *Probleem*: als het patroon herhalingen bevat, overshoot je oplossingen!
- **KMP-oplossing**: keer vanuit die naïeve positie zoveel karakters naar links terug als nodig is: $k = \sigma(i_p)$.
  - Nieuwe startpositie in tekst: $i_t' = i_t + i_p - \sigma(i_p)$
  - Nieuwe index in patroon: $i_p' = \sigma(i_p)$ (of $0$ als $i_p = 0$), want de eerste $\sigma(i_p)$ karakters zijn al gegarandeerd gematcht!

### De Failure Function $\sigma$
> **Definitie:** Voor $i_p \ge 1$ is $\sigma(i_p)$ de **lengte $k$ van het langste echte prefix van $p$ dat ook een suffix is van $p_{0 \to i_p - 1}$**.  
> Per conventie geldt altijd: **$\sigma(0) = -1$** en **$\sigma(1) = 0$**.

Waarom $\sigma(0) = -1$? Omdat bij een mismatch op $i_p = 0$ de verschuiving gelijk moet zijn aan $1$: $0 - \sigma(0) = 0 - (-1) = 1$.

#### Voorbeeld: `"lalaland"` (lengte $n_p = 8$)
| $i_p$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $p[i_p]$ | `l` | `a` | `l` | `a` | `l` | `a` | `n` | `d` |
| Gematcht stuk $p_{0 \to i_p-1}$ | `""` | `"l"` | `"la"` | `"lal"` | `"lala"` | `"lalal"` | `"lalala"` | `"lalalan"` |
| **$\sigma(i_p)$** | **$-1$** | **$0$** | **$0$** | **$1$** | **$2$** | **$3$** | **$4$** | **$0$** |

#### Hoe rekent `compute-failure-function` $\sigma$ efficiënt uit?
Het patroon wordt met zichzelf vergeleken voor $i_p$ van $2$ tot $n_p - 1$, met huidige lengte $k = \sigma(i_p - 1)$:
1. **Match** (`p[k] = p[i_p - 1]`): de langste gelijke pre/suffix wordt 1 langer $\implies \sigma(i_p) = k + 1$, ga naar $(i_p + 1, k + 1)$.
2. **Mismatch met $k > 0$**: het stuk van lengte $k$ kan niet verlengd worden. We zoeken het langste kleinere stuk dat wel een prefix/suffix is binnen $p_{0 \to k-1}$ — en dat is exact **$\sigma(k)$**! $\implies$ **terugval**: blijf bij $i_p$, maar zet $k \leftarrow \sigma(k)$.
3. **Mismatch met $k = 0$**: geen enkele niet-lege prefix te verlengen $\implies \sigma(i_p) = 0$, ga naar $(i_p + 1, 0)$.

### Performantiebewijs van KMP (2 Fasen)

> [!IMPORTANT] Het KMP Lineariteitsbewijs (Examenvraag!)
> **Fase 1: Opstellen van $\sigma$ is $O(n_p)$**  
> Beschouw de grootheid $i_p - k$ (die altijd voldoet aan $0 \le i_p - k \le i_p \le n_p$, want $\sigma(k) < k$):
> - Tak 1 (match): $(i_p + 1) - (k + 1) = i_p - k$ ($i_p - k$ blijft gelijk, maar $i_p$ stijgt met $1$).
> - Tak 2 (terugval $k \leftarrow \sigma(k)$): $i_p - \sigma(k) > i_p - k$ ($i_p - k$ stijgt strikt, want $\sigma(k) < k$).
> - Tak 3 ($k = 0$): $(i_p + 1) - 0 > i_p - k$ (zowel $i_p$ als $i_p - k$ stijgen).
> In **elke** iteratie stijgt $i_p$ (max $n_p$ keer) óf stijgt $i_p - k$ (max $n_p$ keer). De lus draait dus hoogstens **$2 n_p$** keer $\implies \mathbf{O(n_p)}$.
>
> **Fase 2: Het matchen zelf is $O(n_t)$**  
> Beschouw de som $i_t + i_p$ (die nooit daalt en begrensd is door $n_t$):
> - Bij een match: $i_t + (i_p + 1) > i_t + i_p$ ($i_t + i_p$ stijgt met $1$).
> - Bij een mismatch: nieuwe $i_t' + i_p' = (i_t + i_p - \sigma(i_p)) + \sigma(i_p) = i_t + i_p$ (voor $i_p > 0$; voor $i_p=0$ stijgt $i_t$ met $1$ en $i_p'=0$). Omdat $\sigma(i_p) < i_p$, stijgt $i_t$ altijd strikt!
> In elke stap stijgt $i_t + i_p$ (max $n_t$ keer) óf stijgt $i_t$ (max $n_t$ keer). De lus draait dus hoogstens **$2 n_t$** keer $\implies \mathbf{O(n_t)}$.
>
> **Totaal Worst-Case KMP**: **$O(n_t + n_p)$** (en geheugen $O(n_p)$ voor de $\sigma$-tabel).

---

## 2.6 Vergelijking & Moraal van Hoofdstuk 2

| Algoritme | Preprocessing | Worst-case | Best / Praktijk | Slaat tekens over? |
| :--- | :---: | :---: | :---: | :---: |
| **Brutekracht** | geen | $O(n_t \cdot n_p)$ | $\Omega(n_t)$ | Nee |
| **QuickSearch** | $O(N)$ met $N=\max(\delta_p, n_p)$ | $O(n_t \cdot n_p)$ | **$O(N + \frac{n_t}{n_p+1})$** *(sublineair!)* | **Ja** |
| **Knuth-Morris-Pratt** | $O(n_p)$ | **$O(n_t + n_p)$** *(lineair!)* | $\Omega(n_t + n_p)$ | Nee |

> [!NOTE] Moraal van Hoofdstuk 2
> Strings aan elkaar plakken is makkelijk, maar strings weer ontleden (patroonherkenning) is tijdrovend en moeilijk. Gebruik strings daarom **enkel voor communicatie met gebruikers** — *strings vormen de armste datastructuur die er bestaat*.

---

[[01 - Hoofdstuk 1 - Inleiding|⬅️ Hoofdstuk 1]] | [[03 - Hoofdstuk 3 - Lineaire Datastructuren|Hoofdstuk 3 ➡️]]
