---
publish: true
title: Samenvatting AD1 H2 — Strings & Patroonherkenning
description: Eigen samenvatting en R7RS Scheme-implementaties voor patroonherkenning (Brute Force, QuickSearch en Knuth-Morris-Pratt).
created: 2026-12-06T09:39:33.752Z
modified: 2026-12-10T12:13:36.437Z
tags:
  - AD1
  - samenvatting
  - scheme
---

Omwille van het feit dat er veel code is in dit onderdeel o.a. van algoritmen en datastructuren, ga ik de verwerking van code hier doen.

---

# 1. Het patroonherkenningsprobleem

Gegeven een tekst moeten we een patroon vinden in de tekst (kortom: `Control-F`).

Er zijn verschillende aanpakken voor dit probleem:
- **Brute force:** simpele code, maar vreselijke performantie.
- **Quicksearch:** heel goed statistisch op Engelse tekst, maar even slechte *worst case* als brute force.
- **KMP:** beste algoritme qua snelheid, maar is relatief complexe code.

### Terminologie
- $t$ = de tekst als string
- $p$ = het patroon als string
- $N_t$ = lengte tekst
- $N_p$ = lengte patroon

Alsook moet je weten wat prefix-/suffixen zijn van een woord, bv. *appel* (nodig bij KMP):
- **Prefix:** `a`, `ap`, `app`, `appe`, `appel`
- **Suffix:** `l`, `el`, `pel`, `ppel`, `appel`
*(Bij een **echt** prefix of suffix telt het volledige woord `appel` zelf niet mee).*

---

## 1.1 Brute force algoritme

```scheme
(define (match t p)
  (define n-t (string-length t)) ; lengte van de tekst
  (define n-p (string-length p)) ; lengte van het patroon
  (let loop
    ((i-t 0)                     ; huidige alignering in de tekst
     (i-p 0))                    ; huidige positie in het patroon
    (cond
      ; Voorbij einde van p --> volledige match gevonden op positie i-t
      ((> i-p (- n-p 1))
       i-t)
      ; Niet genoeg tekst meer over --> patroon komt niet voor
      ((> i-t (- n-t n-p))
       #f)
      ; Karakter matcht --> vergelijk volgende karakter in patroon
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))
       (loop i-t (+ i-p 1)))
      ; Mismatch --> schuif alignering 1 plek op en herbegin in p
      (else
       (loop (+ i-t 1) 0)))))
```

De code zelf is relatief simpel: we gaan steeds karakters vergelijken en één positie opschuiven in het patroon zolang ze hetzelfde zijn. Zodra er een *mismatch* is, gaat de alignering in de tekst omhoog met `1` en herbeginnen we vooraan in het patroon.

> [!example]- Demonstratie (`t = "de aap pakt verse appels"`, `p = "appel"` $\rightarrow$ 19 aligneringen)
> ```text
> de aap pakt verse appels
> appel
> 
> de aap pakt verse appels
>  appel
> 
> de aap pakt verse appels
>   appel
> 
> de aap pakt verse appels
>    appel
> 
> de aap pakt verse appels
>     appel
> 
> de aap pakt verse appels
>      appel
> 
> de aap pakt verse appels
>       appel
> 
> de aap pakt verse appels
>        appel
> 
> de aap pakt verse appels
>         appel
> 
> de aap pakt verse appels
>          appel
> 
> de aap pakt verse appels
>           appel
> 
> de aap pakt verse appels
>            appel
> 
> de aap pakt verse appels
>             appel
> 
> de aap pakt verse appels
>              appel
> 
> de aap pakt verse appels
>               appel
> 
> de aap pakt verse appels
>                appel
> 
> de aap pakt verse appels
>                 appel
> 
> de aap pakt verse appels
>                  appel
> 
> de aap pakt verse appels
>                   appel ; MATCH gevonden op index 18!
> ```

Zoals je ziet neemt brute force enorm veel stappen, omdat het alle mogelijkheden één voor één uitprobeert (`alignering + 1`).

- **Best case:** $O(N_p)$ karaktervergelijkingen ($1$ alignering als het patroon meteen op index `0` staat, want je moet wel alle $N_p$ letters van $p$ controleren; enkel $O(1)$ als $N_p > N_t$).
- **Worst case:** $O(N_t \cdot N_p)$

---

## 1.2 Quicksearch algoritme

Quicksearch lijkt in de code voor `match` sterk op brute force, behalve in de laatste tak (`else`) van de `cond`. Daar gebruiken we de lambda-functie die uit `compute-shift-function` komt. Deze functie doet vooraf *preprocessing* op het patroon $p$ en bepaalt op basis van $c_t$ (het karakter in de tekst vlak rechts van de huidige alignering + het patroon, op index `i-t + n-p`) hoe ver we mogen doorschuiven. Door deze *shift* kunnen we veilig grote delen van de tekst overslaan.

### Wat is het idee?
Stel dat er op de huidige alignering `i-t` een *mismatch* optreedt. Dan moet het patroon sowieso minstens 1 plek naar rechts opschuiven, waardoor het karakter $c_t$ op positie `i-t + n-p` (vlak ná het huidige venster) betrokken zal raken bij een volgende poging:
- **Komt $c_t$ helemaal niet voor in het patroon $p$?** Dan kan geen enkele alignering die over $c_t$ heen ligt ooit een match vormen. We mogen het patroon dus in één keer **voorbij** $c_t$ schuiven: een sprong van $N_p + 1$.
- **Komt $c_t$ wél voor in het patroon $p$?** Dan schuiven we het patroon precies zo ver op dat het **meest rechtse voorkomen** van die letter in $p$ mooi uitgelijnd komt te staan onder $c_t$ (sprong van $N_p - \text{index}$). Kijken we niet naar het meest rechtse voorkomen maar naar een eerder voorkomen in $p$, dan schuiven we te ver door (*overshooten*) en kunnen we een geldige match missen.

### Hoe werkt `compute-shift-function`?
Om tijdens het zoeken in $O(1)$ de juiste sprong op te vragen zonder telkens heel het patroon opnieuw te doorlopen, bouwt `compute-shift-function` vooraf een compacte opzoektabel (`shift-table`) op in 3 stappen:

1. **Bereik bepalen en tabel aanmaken (`create-table`):**
 Overloopt het patroon om de kleinste (`min-ascii`) en grootste (`max-ascii`) ASCII-waarde in $p$ te vinden. In plaats van een grote tabel voor alle mogelijke ASCII-tekens te maken, maakt hij een zo klein mogelijke vector van lengte `max-ascii - min-ascii + 1`, initieel volledig gevuld met de maximale sprong $N_p + 1$. Door telkens `min-ascii` af te trekken van de ASCII-waarde van een letter, wordt het eerste teken afgebeeld op index `0`.

2. **Tabel invullen (`fill-table`):**
 Overloopt het patroon van links naar rechts (index $0$ tot $N_p - 1$) en schrijft op positie `ascii - min-ascii` de sprong `n-p - index` weg. Als een letter meerdere keren in $p$ voorkomt (zoals `a` in `acfa`), overschrijft het latere voorkomen automatisch de eerdere waarde, zodat enkel het **meest rechtse voorkomen** (de kleinste, veilige sprong) bewaard blijft.

3. **Opzoekfunctie teruggeven (`lambda`) — wat als een karakter binnen of buiten de tabel valt?**
 Omdat `shift-table` enkel vakjes heeft van `min-ascii` t.e.m. `max-ascii`, mogen we niet zomaar elk willekeurig tekstkarakter `c` in de vector opzoeken. De teruggegeven `lambda` controleert daarom eerst `(>= max-ascii ascii min-ascii)`:
 - **Binnen het bereik (`min-ascii` $\le$ `ascii` $\le$ `max-ascii`):** Het karakter heeft een geldig vakje op index `ascii - min-ascii` in `shift-table`.
     - Zit de letter in $p$ (bv. `c` bij `"acfe"`), dan lezen we daar de berekende sprong (`3`).
     - Zit de letter *niet* in $p$, maar toevallig wel tussen de kleinste en grootste letter in het alfabet (bv. `b` of `d` bij `"acfe"`), dan staat in dat vakje nog steeds de initiële standaardwaarde $N_p + 1$ (`5`).
 - **Buiten het bereik (`ascii < min-ascii` of `ascii > max-ascii`):** Denk bij `"acfe"` (`97..102`) aan een spatie (`ASCII 32`) of de letter `'z'` (`ASCII 122`).
     - Moesten we hier toch `(vector-ref shift-table (- ascii min-ascii))` uitvoeren, dan zouden we een negatieve index (`32 - 97 = -65`) of een index voorbij het einde van de vector (`122 - 97 = 25`) opvragen $\rightarrow$ **index out-of-bounds crash**!
     - Bovendien weten we: omdat `min-ascii` en `max-ascii` bepaald zijn door *alle* letters van $p$ te overlopen, kan een karakter buiten deze grenzen **onmogelijk in het patroon $p$ voorkomen**. De `if`-tak gaat naar de `else` en geeft zonder tabelopzoeking meteen de maximale sprong `(+ n-p 1)` terug.

### Implementatie

```scheme
(define (compute-shift-function p)
  (define n-p (string-length p))                      ; lengte patroon
  (define min-ascii (char->integer (string-ref p 0))) ; kleinste ASCII in p
  (define max-ascii min-ascii)                        ; grootste ASCII in p

  ; Stap 1: zoek min/max ASCII en maak tabel met standaardshift (n-p + 1)
  (define (create-table index)
    (if (< index n-p)
        (begin
          (set! min-ascii
                (min min-ascii (char->integer (string-ref p index))))
          (set! max-ascii
                (max max-ascii (char->integer (string-ref p index))))
          (create-table (+ index 1)))
        (make-vector (- max-ascii min-ascii -1) (+ n-p 1))))

  ; Stap 2: vul shifts in (laatste voorkomen overschrijft eerdere)
  (define (fill-table index)
    (if (< index n-p)
        (let ((ascii (char->integer (string-ref p index))))
          (vector-set! shift-table (- ascii min-ascii) (- n-p index))
          (fill-table (+ index 1)))))

  (define shift-table (create-table 0))
  (fill-table 0)

  ; Stap 3: geef opzoekfunctie terug voor een karakter c
  (lambda (c)
    (let ((ascii (char->integer c)))
      (if (>= max-ascii ascii min-ascii)               ; binnen tabelbereik?
          (vector-ref shift-table (- ascii min-ascii)) ; ja: haal uit tabel
          (+ n-p 1)))))                                ; nee: shift n-p + 1

(define (match t p)
  (define n-t (string-length t))            ; lengte van de tekst
  (define n-p (string-length p))            ; lengte van het patroon
  (define shift (compute-shift-function p)) ; maak shift-functie voor p
  (let loop
    ((i-t 0)                                ; huidige alignering in tekst
     (i-p 0))                               ; huidige positie in patroon
    (cond
      ; Voorbij einde van p --> match gevonden op positie i-t
      ((> i-p (- n-p 1))
       i-t)
      ; Voorbij laatst mogelijke startpositie --> niet gevonden
      ((> i-t (- n-t n-p))
       #f)
      ; Karakter matcht --> kijk verder in het patroon
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))
       (loop i-t (+ i-p 1)))
      ; Mismatch --> bekijk char c-t vlak ná het venster en verspring
      (else
       (let ((c-t (string-ref t (modulo (+ i-t n-p) n-t))))
         (loop (+ i-t (shift c-t)) 0))))))
```

> [!example]- Demonstratie (`t = "de aap pakt verse appels"`, `p = "appel"` $\rightarrow$ amper 6 aligneringen!)
> Voor `p = "appel"` ($N_p = 5$, bereik `'a'` = 97 t.e.m. `'p'` = 112) geeft `compute-shift-function`:
> - `a` = 5, `p` = 3 *(meest rechtse `p` overschrijft shift 4)*, `e` = 2, `l` = 1, alle andere tekens = 6.
> 
> ```text
> de aap pakt verse appels
> appel ; d ≠ a --> c_t = 'p' (2e 'p' in tabel: shift 3)
> 
> de aap pakt verse appels
>    appel ; a=a, a ≠ p --> c_t = 'a' (in tabel: shift 5)
> 
> de aap pakt verse appels
>         appel ; a=a, k ≠ p --> c_t = 'e' (in tabel: shift 2)
> 
> de aap pakt verse appels
>           appel ; t ≠ a --> c_t = 's' (buiten tabel: shift 6)
> 
> de aap pakt verse appels
>                 appel ; e ≠ a --> c_t = 'e' (in tabel: shift 2)
> 
> de aap pakt verse appels
>                   appel ; MATCH gevonden op index 18!
> ```

Quicksearch werkt statistisch heel goed op Engelse tekst omdat daar een beperkt ASCII-bereik in zit (kleine tabel bij *preprocessing*, maar wel genoeg verschillende letters om vaak $N_p + 1$ te springen), terwijl het in bv. het Mandarijn veel trager zou zijn om op te bouwen (door de enorme range aan verschillende karakters/codepoints in `shift-table`).

- **Preprocessing:** $O(N_p + |\Sigma|)$ met $|\Sigma| = \text{max-ascii} - \text{min-ascii} + 1$
- **Best case zoeken:** $O(N_t / N_p)$ (telkens maximale sprong $N_p + 1$)
- **Worst case zoeken:** $O(N_t \cdot N_p)$ (hetzelfde als brute force)

> [!info] Randgeval: waarom `(modulo (+ i-t n-p) n-t)` in de `else`-tak?
> Wanneer het patroon op de **allereindste geldige positie** van de tekst staat (`i-t = n-t - n-p`) en daar niet matcht, ligt index `(+ i-t n-p)` net buiten de string (gelijk aan `n-t`). Zonder `modulo` zou `string-ref` daar crashen met een *index out-of-bounds* fout.
> Door `(modulo n-t n-t)` wordt die index veilig teruggebracht naar `0`. Het maakt niet uit welk karakter op index `0` staat: `shift` geeft **altijd minstens `1`** terug, waardoor `i-t` bij de volgende iteratie sowieso groter is dan `(- n-t n-p)` en de functie meteen netjes `#f` teruggeeft.

---

## 1.3 KMP (Knuth-Morris-Pratt)

KMP is een algoritme met een veel betere *worst case* dan Quicksearch en brute force, en werkt vooral heel goed wanneer er veel herhaling is, bijvoorbeeld in DNA-sequenties (Quicksearch zou daar wel weinig *preprocessing* moeten doen omdat het alfabet `{A, C, G, T}` heel klein is, maar zou tijdens het zoeken voortdurend struikelen door kleine mismatches en kleine sprongen).

### Wat is het idee achter KMP?

Stel dat we al een stuk van het patroon gematcht hebben en op positie $i_p$ een *mismatch* tegenkomen:
- Moesten we de alignering meteen doorschuiven tot *op* de positie waar de mismatch gebeurde (`i-t + i-p`), dan zouden we heel vaak **overshooten** en een geldige match missen.
- We moeten vanaf die mismatchpositie dus een aantal posities $k$ **terug naar links** schuiven:
 - $k = \sigma(i_p)$ is de lengte van het **langste echte prefix** dat óók een **echt suffix** is van het stuk patroon *vóór* de mismatch (`p[0 .. i-p - 1]`).
 - *Voorbeeld:* bij `"lalaland"` geeft een mismatch op `'n'` (index `6`, de voorlaatste letter) als reeds gematcht stuk `"lalala"`. Het langste echte prefix dat ook een echt suffix is van `"lalala"`, is `"lala"` $\rightarrow$ dus $k = 4$. *(Bij een mismatch op de allerlaatste letter `'d'` is het gematchte stuk `"lalalan"`, en dan is $k = 0$).*
- **Netto verschuiving:** bij een mismatch op index $i_p$ schuif je het patroon dus **$(i_p - \sigma(i_p))$ posities naar rechts** (vooruit in de tekst: `i-t` wordt `i-t + (i-p - sigma(i-p))`), én hervat je het vergelijken in het patroon meteen vanaf index $\sigma(i_p)$ omdat die eerste $k$ letters al overeenkwamen!
- **Waarom een *echt* (*proper*) prefix/suffix?** Een woord is altijd een prefix en suffix van zichzelf, maar als we het volledige deelwoord zelf zouden meetellen, zou $\sigma(i_p) = i_p$ zijn en schuiven we $i_p - i_p = 0$ posities op (oneindige lus). Het moet dus strikt korter zijn dan het gematchte stuk.
- **Terminologie:** $\sigma$ heet officieel de **failure function** (een standaardbegrip uit de informatica en automaattheorie: het geeft aan naar welke toestand/positie het algoritme kan terugvallen wanneer een vergelijking faalt, zonder helemaal opnieuw te moeten beginnen).

### Preprocessing: de `sigma-table`

Voor KMP doen we dus opnieuw aan *preprocessing* van het patroon: voor elke mogelijke mismatchpositie `i-p` berekenen we vooraf de lengte van het langste echte prefix dat ook een echt suffix is van het deelpatroon *vóór* die mismatch (`p[0 .. i-p - 1]`). We slaan deze waarden op in een vector (`sigma-table`) van lengte `n-p`.

De eerste twee waarden in `sigma-table` zijn (voor elk patroon met lengte $\ge 2$) **altijd `-1` en `0`**:
1. **Index `0` is altijd `-1` (voorkomt een oneindige lus):**
 Als meteen het allereerste karakter van het patroon niet matcht (`i-p = 0`), berekent de `else`-tak van `match` de nieuwe tekstalignering als `i-t + (i-p - sigma(i-p))`.
 - Moest `sigma(0) = 0` zijn, dan zou dat `i-t + (0 - 0) = i-t` geven: het patroon schuift dan **0 posities** op en blijft oneindig hetzelfde karakter opnieuw testen!
 - Door `sigma(0) = -1` te kiezen, geeft dezelfde formule `i-t + (0 - (-1)) = i-t + 1`: de alignering schuift netjes **1 plek naar rechts** zonder dat daar een aparte `cond`-tak voor nodig is.
2. **Index `1` is altijd `0`:**
 Als de mismatch op index `1` (de **tweede** letter van het patroon) gebeurt, is er vóór de mismatch maar **1 letter** gematcht (`p[0]`). Een string van 1 karakter heeft geen enkel niet-leeg *echt* prefix of suffix, dus de overlaplengte is altijd `0`.

**Voorbeeld voor `p = "lalaland"` $\rightarrow$ `#(-1 0 0 1 2 3 4 0)`:**

|Index `i-p` | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Karakter `p[i-p]`** | `l` | `a` | `l` | `a` | `l` | `a` | `n` | `d` |
| **Gematcht vóór mismatch** | `""` | `"l"` | `"la"` | `"lal"` | `"lala"` | `"lalal"` | `"lalala"` | `"lalalan"` |
| **Langste echt prefix = suffix** | — | `""` | `""` | `"l"` | `"la"` | `"lal"` | `"lala"` | `""` |
| **`sigma[i-p]`** | **`-1`** | **`0`** | **`0`** | **`1`** | **`2`** | **`3`** | **`4`** | **`0`** |

### Hoe werkt `compute-failure-function` zo efficiënt in code?

Visueel is het zoeken van gelijke prefixen en suffixen heel duidelijk, maar als we dat voor elke positie `i-p` naïef opnieuw zouden uittesten, zou de *preprocessing* traag zijn. KMP berekent de tabel daarom slim van links naar rechts in **$O(N_p)$ tijd** door eerdere resultaten uit `sigma-table` te hergebruiken.

Stel dat we `sigma[i-p]` willen invullen (dus voor het deelwoord `p[0 .. i-p - 1]`), en dat `k` de lengte is van het huidige kandidaat-prefix/suffix uit de vorige stap (`p[0 .. i-p - 2]`). We testen dan of we die overlap van lengte `k` met **één karakter kunnen verlengen** door `p[k]` (het karakter vlak ná het prefix) te vergelijken met `p[i-p - 1]` (het laatst bijgekomen karakter van het suffix). Er zijn 3 gevallen in de `cond`:

1. **De karakters zijn gelijk (`p[k] == p[i-p - 1]`):**
 Het nieuwe prefix=suffix is simpelweg het vorige + dat ene karakter! We slaan `k + 1` op in `sigma[i-p]` en schuiven zowel `i-p` als `k` met `1` op.
2. **Mismatch, maar we hadden al een overlap (`k > 0`):**
 We kunnen de overlap van lengte `k` niet verlengen. We zoeken daarom een **korter** prefix=suffix dat misschien *wél* verlengd kan worden met `p[i-p - 1]`:
 - *Cruciaal inzicht:* omdat het vorige prefix (`p[0 .. k - 1]`) en het vorige suffix exact gelijk waren aan elkaar, moet elk korter prefix=suffix van het geheel noodzakelijkerwijs óók een **echt prefix én suffix zijn van dat vorige prefix `p[0 .. k - 1]` zelf**!
 - En de lengte van het langste echte prefix=suffix van `p[0 .. k - 1]` hoeven we niet opnieuw te zoeken: die hebben we eerder al berekend toen `i-p` gelijk was aan `k`, en staat dus al klaar in **`sigma[k]`**!
 - We laten `i-p` dus even staan en vallen terug op `k = sigma[k]` via `(loop i-p (vector-ref sigma-table k))`, om daarmee opnieuw te testen.
 - *Mini-voorbeeld (`p = "aabaaab"` op `i-p = 6`, deelwoord `"aabaaa"`):* uit stap 5 hadden we `k = 2` (overlap `"aa"`). Het volgende teken na prefix `"aa"` is `p[2] = 'b'`, wat botst met het nieuwe laatste teken `p[5] = 'a'`. We vallen terug op `k = sigma[2] = 1` (kortere overlap `"a"`). Nu testen we `p[1] = 'a'` tegen `p[5] = 'a'`: **wél gelijk**, dus `sigma[6] = 1 + 1 = 2`!
3. **Mismatch én `k = 0` (`else`):**
 Er is geen kortere overlap meer om op terug te vallen en ook de allereerste letter `p[0]` matcht niet met `p[i-p - 1]`. De overlap `sigma[i-p]` is dus `0`, en we gaan door naar `i-p + 1` met `k = 0`.

> [!example]- Demonstratie: `sigma-table` stap voor stap opbouwen voor `p = "lalaland"`
> Initieel: `sigma-table = #(0 0 0 0 0 0 0 0)`, we starten met `i-p = 2` en `k = 0`.
> We schuiven een kopie van `p` (het prefix, op index `k`) onder `p` zelf (op index `i-p - 1`) en vergelijken telkens de karakters op `^`:
>
> ```text
> index: 01234567
> p:     lalaland
>         lalaland ; i-p=2, k=0: p[0]='l' ≠ p[1]='a' (k=0) --> sigma[2] = 0
>         ^          sigma = #(0 0 0 0 0 0 0 0)  --> i-p=3, k=0
>
> p:     lalaland
>          lalaland ; i-p=3, k=0: p[0]='l' == p[2]='l' --> sigma[3] = 0+1 = 1
>          ^          sigma = #(0 0 0 1 0 0 0 0)  --> i-p=4, k=1
>
> p:     lalaland
>          lalaland ; i-p=4, k=1: p[1]='a' == p[3]='a' --> sigma[4] = 1+1 = 2
>           ^         sigma = #(0 0 0 1 2 0 0 0)  --> i-p=5, k=2
>
> p:     lalaland
>          lalaland ; i-p=5, k=2: p[2]='l' == p[4]='l' --> sigma[5] = 2+1 = 3
>            ^        sigma = #(0 0 0 1 2 3 0 0)  --> i-p=6, k=3
>
> p:     lalaland
>          lalaland ; i-p=6, k=3: p[3]='a' == p[5]='a' --> sigma[6] = 3+1 = 4
>             ^       sigma = #(0 0 0 1 2 3 4 0)  --> i-p=7, k=4
>
> p:     lalaland
>          lalaland ; i-p=7, k=4: p[4]='l' ≠ p[6]='n' (k>0) --> terugval!
>              ^      k = sigma[4] = 2  (i-p blijft 7, kopie schuift op)
>
> p:     lalaland
>            lalaland ; i-p=7, k=2: p[2]='l' ≠ p[6]='n' (k>0) --> terugval!
>              ^        k = sigma[2] = 0  (i-p blijft 7, kopie schuift op)
>
> p:     lalaland
>              lalaland ; i-p=7, k=0: p[0]='l' ≠ p[6]='n' (k=0) --> sigma[7] = 0
>              ^          sigma = #(0 0 0 1 2 3 4 0)  --> i-p=8 (lus stopt)
> ```
>
> Tot slot zet `(vector-set! sigma-table 0 -1)` index `0` op `-1` $\rightarrow$ **`#(-1 0 0 1 2 3 4 0)`**.

### Implementatie

```scheme
(define (compute-failure-function p)
  (define n-p (string-length p))           ; lengte van het patroon
  (define sigma-table (make-vector n-p 0)) ; sigma-tabel (initieel alles 0)
  (let loop
    ((i-p 2) ; positie in p (index 0 wordt -1, index 1 blijft altijd 0)
     (k 0))  ; lengte van het huidige langste gelijke prefix/suffix
    (when (< i-p n-p)
      (cond
        ; Volgende char van prefix (k) == laatste char deelpatroon (i-p - 1)
        ((eq? (string-ref p k)
              (string-ref p (- i-p 1)))
         (vector-set! sigma-table i-p (+ k 1)) ; overlap wordt k + 1
         (loop (+ i-p 1) (+ k 1)))
        ; Mismatch bij k > 0 --> val terug op korter prefix via sigma-tabel
        ((> k 0)
         (loop i-p (vector-ref sigma-table k)))
        ; Mismatch bij k = 0 --> geen overlap (0), ga naar volgende positie
        (else
         (vector-set! sigma-table i-p 0)
         (loop (+ i-p 1) k)))))
  ; Zet index 0 op -1 zodat mismatch op i-p = 0 met +1 opschuift in match
  (vector-set! sigma-table 0 -1)
  (lambda (q)                              ; geef opzoekfunctie sigma(q)
    (vector-ref sigma-table q)))

(define (match t p)
  (define n-t (string-length t))              ; lengte van de tekst
  (define n-p (string-length p))              ; lengte van het patroon
  (define sigma (compute-failure-function p)) ; bereken sigma-functie voor p
  (let loop
    ((i-t 0)                                  ; huidige alignering in tekst
     (i-p 0))                                 ; huidige positie in patroon
    (cond
      ; Voorbij einde van p --> match gevonden op positie i-t
      ((> i-p (- n-p 1))
       i-t)
      ; Niet genoeg tekst meer over --> patroon niet gevonden
      ((> i-t (- n-t n-p))
       #f)
      ; Karakter matcht --> kijk verder in het patroon
      ((eq? (string-ref t (+ i-t i-p)) (string-ref p i-p))
       (loop i-t (+ i-p 1)))
      ; Mismatch --> verschuif alignering met (i-p - sigma(i-p))
      ; (bij i-p = 0 is dat 0 - (-1) = +1) en hervat in p vanaf sigma(i-p)
      (else
       (loop (+ i-t (- i-p (sigma i-p)))
             (if (> i-p 0)
                 (sigma i-p) ; dit prefix matchte al, niet opnieuw checken!
                 0))))))     ; bij i-p = 0 herbegin je vooraan op index 0
```

> [!example]- Demonstratie (`t = "lalalalaland"`, `p = "lalaland"` $\rightarrow$ 3 aligneringen, geen enkele letter dubbel gecheckt!)
> Met `sigma-table` = `#(-1 0 0 1 2 3 4 0)`:
> ```text
> lalalalaland
> lalaland ; mismatch op i-p = 6 ('l' ≠ 'n') --> shift 6 - 4 = 2
> 
> lalalalaland
>   lalaland ; skip 0..3, start i-p = 4 --> mismatch i-p = 6, shift 2
> 
> lalalalaland
>     lalaland ; skip 0..3, start i-p = 4 ('land') --> MATCH op index 4!
> ```

### Performantie-onderzoek KMP

Waarom is KMP gegarandeerd lineair, terwijl er in zowel `compute-failure-function` als `match` recursieve stappen zitten waarbij de hoofdindex even blijft stilstaan? Dat bewijzen we in **2 fases** door een geschikte *vooruitgangsmaat* te volgen.

#### Fase 1: `compute-failure-function` ($\sigma$ bepalen)
Op het eerste gezicht lijkt de tweede `cond`-tak gevaarlijk: `i-p` blijft daar stilstaan terwijl we terugvallen naar `sigma(k)`. Om te bewijzen dat dit niet tot $O(N_p^2)$ leidt, volgen we samen de evolutie van **$i_p$** én van het verschil **$(i_p - k)$**:
- *Wat stelt $(i_p - k)$ intuïtief voor?* Je kan `compute-failure-function` zien alsof je een kopie van het patroon (het prefix, waar je op index $k$ zit) langs het patroon zelf schuift (waar je op index $i_p - 1$ zit). Het verschil **$i_p - k$ is precies hoe ver dat prefix naar rechts verschoven ligt** (de alignering). Telkens wanneer je terugvalt op een korter prefix ($k \rightarrow \sigma(k)$), schuift dat prefix verder naar rechts en **stijgt $i_p - k$**!

We bekijken de 3 takken in de lus:
- **Eerste tak (match: `p[k] == p[i-p - 1]`):**
 $$i_p - k \longrightarrow (i_p + 1) - (k + 1) = i_p - k$$
 Het verschil $i_p - k$ stagneert hier, **maar $i_p$ zelf stijgt met $1$**.
- **Tweede tak (mismatch met terugval, $k > 0$):**
 $$i_p - k \longrightarrow i_p - \sigma(k) > i_p - k$$
 Omdat $\sigma(k)$ een *echt* prefix is, geldt altijd $\sigma(k) < k$. Hier blijft $i_p$ gelijk, **maar stijgt $(i_p - k)$ met minstens $1$**.
- **Derde tak (mismatch bij $k = 0$):**
 $$i_p - k \longrightarrow (i_p + 1) - 0 > i_p - 0$$
 Hier stijgen **zowel $i_p$ als $(i_p - k)$ met $1$**.

**Bovengrens:** In *elke* slag van de lus stijgt dus minstens één van de twee grootheden ($i_p$ of $i_p - k$) met minstens $1$, en geen van beide daalt ooit. Omdat binnen de lus steeds geldt dat $0 \le k < i_p \le N_p$, geldt ook:
$$0 \le i_p - k \le i_p \le N_p$$
Beide grootheden kunnen dus elk hoogstens $N_p$ keer verhogen $\rightarrow$ de lus wordt **maximaal $2 N_p$ keer** uitgevoerd.
- **Conclusie Fase 1:** Het bepalen van $\sigma$ zit in **$O(N_p)$**.

#### Fase 2: Het KMP-zoekalgoritme zélf (`match`)
Bij `match` beschouwen we de som **$(i_t + i_p)$** samen met de alignering **$i_t$**:
- *Wat stelt $(i_t + i_p)$ intuïtief voor?* Dat is exact de **huidige leespositie in de tekst $t$** (`(string-ref t (+ i-t i-p))`). Dat deze som nooit daalt, betekent dat KMP in de tekst $t$ **nooit terug naar links** hoeft te lezen!

De eerste twee `cond`-takken stoppen de lus meteen; voor de twee recursieve takken geldt:
- **Derde tak (match: `t[i-t + i-p] == p[i-p]`):**
 $$i_t + i_p \longrightarrow i_t + (i_p + 1) > i_t + i_p$$
 **De som $(i_t + i_p)$ stijgt met $1$** (terwijl $i_t$ gelijk blijft).
- **Vierde tak (mismatch — `else`):**
 - *Als $i_p > 0$:* $i_t$ wordt $i_t + i_p - \sigma(i_p)$ en $i_p$ wordt $\sigma(i_p)$:
    $$i_t + i_p \longrightarrow (i_t + i_p - \sigma(i_p)) + \sigma(i_p) = i_t + i_p$$
    De som $(i_t + i_p)$ **stagneert**, maar omdat $\sigma(i_p) < i_p$ geldt $i_p - \sigma(i_p) \ge 1$, dus **$i_t$ stijgt met minstens $1$**!
 - *Als $i_p = 0$:* dankzij $\sigma(0) = -1$ wordt $i_t \rightarrow i_t + 1$ en $i_p \rightarrow 0$, dus stijgen **zowel $i_t$ als $(i_t + i_p)$ met $1$**.

**Bovengrens:** In elke slag van de lus verhoogt de som $(i_t + i_p)$, óf stagneert ze maar verhoogt $i_t$ met minstens $1$ (en geen van beide daalt ooit). Omdat zowel $i_t \le N_t$ als $i_t + i_p \le N_t$, wordt de lus **maximaal $2 N_t$ keer** uitgevoerd.
- **Conclusie Fase 2:** Het matchen zélf zit in **$O(N_t)$**.

**Eindconclusie KMP (Fase 1 + Fase 2):**
$$\text{worst-case: } f_{\text{match}}(N_t, N_p) \in O(N_t + N_p)$$

---

## 1.4 Samenvattend overzicht & conclusie

| Algoritme       |         Preprocessing         | Best case (`match`) |              Worst case (totaal)              | Kenmerken & wanneer gebruiken?                                                  |
| :-------------- | :---------------------------: | :-----------------: | :-------------------------------------------: | :------------------------------------------------------------------------------ |
| **Brute force** |         Geen ($O(1)$)         |      $O(N_p)$*      |              $O(N_t \cdot N_p)$               | Simpelste code, geen extra geheugen, maar traag.                                |
| **Quicksearch** | $O(N_p + \lvert\Sigma\rvert)$ |   $O(N_t / N_p)$    | $O(N_p + \lvert\Sigma\rvert + N_t \cdot N_p)$ | Statistisch erg snel op gewone (Engelse) tekst met kleine ASCII-range.          |
| **KMP**         |           $O(N_p)$            |      $O(N_p)$*      |              **$O(N_t + N_p)$**               | Gegarandeerd lineair; ideaal bij veel herhaling en kleine alfabetten (bv. DNA). |

*\*($O(1)$ enkel in het triviale geval dat $N_p > N_t$).*

> [!important] Belangrijke les over patroonherkenning & strings
> - **Patroonherkenning** is moeilijk en tijdrovend: het is één van de dingen waar computers zeer slecht in zijn en mensen net heel goed in zijn. Het vormt dan ook één van de centrale vraagstukken binnen de **artificiële intelligentie** (zowel voor tekst, beeld als geluid).
> - **Strings als datastructuur:** strings aan elkaar plakken is niet moeilijk, maar strings achteraf terug correct uit elkaar halen is moeilijk en tijdrovend. Strings dienen bijgevolg **enkel om met gebruikers te communiceren**; ze vormen **de armste datastructuur**.

---

*[[AD1/index|← AD1-overzicht]] · Volgende hoofdstuk: [[Samenvatting Algo en Data H3 - Lineaire Datastructuren|Hoofdstuk 3: Lineaire Datastructuren →]]*