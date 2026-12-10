---
title: "Woordenlijst (Glossary) — Hoofdstuk 1 t/m 7"
vak: "Algoritmen en Datastructuren 1 (AD1)"
tags:
  - AD1
  - woordenlijst
  - glossary
  - definities
aliases:
  - Woordenlijst
  - Glossary
---

[[00 - Voorblad & Studiestrategie|⬅️ Voorblad]] | [[09 - Core Procedures & Code Analyse|Core Procedures]] | [[10 - Cheatsheet|Cheatsheet]]

---

# 📖 Woordenlijst (Glossary) — Algoritmen en Datastructuren 1

> [!TIP] Hoe gebruik je deze woordenlijst?
> Alle kernbegrippen uit **Hoofdstuk 1 t/m 7** staan hier **thematisch per hoofdstuk** én **alfabetisch** gegroepeerd, telkens met Engelse vakterm, exacte definitie uit de cursus en link naar het bijhorende hoofdstuk. Gebruik in Obsidian `Cmd/Ctrl + F` (of de Quick Switcher `Cmd/Ctrl + O`) om direct naar elk begrip te springen.

---

## 🔍 Alfabetische Snelindex

| A–C | D–G | H–M | N–R | S–Z |
| :--- | :--- | :--- | :--- | :--- |
| Abstract Datatype (ADT) | Data-abstractie | Hashfunctie | Naakte vector/lijst | Satellietveld |
| Abstractiebarrière | Dataconstructor | Hashtabel | Named let | Schildwacht (Sentinel) |
| Accessor (Getter) | Datastructuur | Headed list/vector | Niet-comparatief sorteren | Secondary clustering |
| Algemeenheid | Datatype | Heap | O-notatie (Grote O) | Selection Sort |
| Algoritme | Degeneratie | Heapify | Omega-notatie (Grote $\Omega$) | Separation of Concerns |
| Algoritmische constructor | Depth-First Traversal | HeapSort | Open Addressing | Shift / Offset |
| Alignment | Dictionary | Heapvoorwaarde | Operatie | Shift-tabel |
| Amortised analyse | Digit Selection | Home address | Opslagdatastructuur | Sift-down / Sift-up |
| Ariteit | Dispatcher-functie | Hoogte (boom/heap) | Order (Totale orde) | Sigma-functie ($\sigma$) |
| Associatie | Divide & Conquer | HPFO | Overshooten | Sleutelveld |
| Augmented list | Division method | Immutabel | Patroonherkenning | Sorted List |
| Avalanche | Double Rehashing | Index-vector | Perfecte hashfunctie | Stabiliteit |
| Average-case analyse | Dubbel roteren | Infix / Prefix / Postfix | Performantiekarakteristiek | Stack |
| AVL-boom | Dubbelgelinkte lijst | In-order traversal | Positionele lijst | String |
| Balansfactor | Echte prefix/suffix | In-place | Post-order traversal | Sublineair |
| Berekenbaarheid | Enkel roteren | Insertion Sort | Prefix / Suffix | Suffix |
| Beslissingsboom | Enkelgelinkte lijst | Interne knoop | Pre-order traversal | Theta-notatie (Grote $\Theta$) |
| Best-case analyse | Enforced encapsulation | Iteratief proces | Preprocessing | Threaded tree |
| Binair zoeken | Expressieboom | $k$-aire boom | Primary clustering | Tombstone |
| Binaire boom | External Chaining | KMP-algoritme | Primitief algoritme | Verjaardagsparadox |
| Binaire zoekboom (BST) | Extern sorteren | Kwadratisch prober | Primitieve datawaarde | Volledige boom |
| Blad (Leaf) | Failure function ($\sigma$) | LIFO / FIFO | Priority Queue | Vooruitgangsmaat |
| Breadth-First Traversal | Folding method | Linear Probing | Probe / Probe sequence | Worst-case analyse |
| Brutekracht algoritme | Funneling | Lineaire datastructuur | Procedurele abstractie | Wortel (Root) |
| Bubble Sort | Genericiteit | Load factor ($\alpha$) | Proceduretype | |
| Bucket / Bucket Sort | Geordende dictionary | MergeSort | QuickSearch | |
| Chasing pointers | Grote $O$ / $\Omega$ / $\Theta$ | Mismatch | QuickSort | |
| Circulaire vector | | Multiplication method | Radix / Radix Sort | |
| Clustering | | Mutator (Setter) | Ranked list | |
| Collision / Resolution | | | Recursief proces | |

---

## Hoofdstuk 1: Terminologie, Abstractie & Performantie

*Zie volledig hoofdstuk: [[01 - Hoofdstuk 1 - Inleiding]]*

- **Abstract Datatype (ADT)** *(Abstract Data Type)*: Een naam voor een datatype samen met een reeks **proceduretypes** die alle constructoren, accessoren, mutatoren en operaties beschrijven — los van de concrete representatie.
- **Abstractiebarrière** *(Abstraction Barrier)*: De scheidingslijn tussen de gebruikerscode (die enkel ADT-operaties aanroept) en de implementatiecode (die de interne representatie kent).
- **Accessor** *(Getter)*: Procedure die een deelwaarde uit een samengestelde datastructuur uitleest (bv. `car`, `vector-ref`, `string-ref`).
- **Algemeenheid** *(Generality)*: Eigenschap van een algoritme dat het werkt voor *alle* geldige invoerwaarden van een datatype, zonder kunstmatige beperkingen.
- **Algoritme** *(Algorithm)*: Een algemene en berekenbare procedure (stapsgewijs recept) om een probleem op te lossen. Vernoemd naar al-Khwarizmi.
- **Algoritmische constructor** *(Algorithmic Constructor)*: Taalconstructie om algoritmen samen te stellen uit kleinere algoritmen: `if`, `cond`, `lambda`, `let`, `let*`, `letrec`, `do` *(let op: `define` is er géén)*.
- **Amortised analyse** *(Amortized Analysis)*: Performantieanalyse over een reeks opeenvolgende toepassingen van operaties heen (i.p.v. één losse aanroep).
- **Associatie** *(Association)*: Een `(key . value)`-koppel opgeslagen in een dictionary.
- **Average-case analyse**: Performantiekarakteristiek bepaald voor een statistisch gemiddelde invoer.
- **Berekenbaarheid** *(Computability)*: Eigenschap van een algoritme dat elke stap mechanisch door een computer kan worden uitgevoerd.
- **Best-case analyse**: Performantiekarakteristiek voor de best mogelijke invoer (ondergrens die het algoritme nooit zal overtreffen).
- **Data-abstractie** *(Data Abstraction)*: Een betekenisvolle naam geven aan samengestelde data en alle operaties die erop inwerken (verwezenlijkt via ADT's).
- **Dataconstructor** *(Data Constructor)*: Procedure of letterlijke notatie die geheugen reserveert en de samenstellende delen van een datastructuur initialiseert (bv. `cons`, `make-vector`).
- **Datastructuur** *(Data Structure / Compound Data)*: Samengestelde data opgebouwd via een dataconstructor; afbreekbaar in de programmeertaal zelf.
- **Datatype**: De naam van een verzameling datawaarden plus de set operaties die erop toepasbaar zijn (en een type-predicaat zoals `number?`).
- **Dictionary** *(Associatief geheugen)*: Generisch ADT `dictionary<K V>` dat `(key, value)`-associaties bewaart met als kernoperaties `insert!`, `delete!` en `find`.
- **Dispatcher-functie** *(Message Passing)*: Objectgebaseerde ADT-implementatietechniek waarbij een closure boodschappen (`'real`, `'+`, ...) ontvangt en intern afhandelt.
- **Enforced encapsulation**: Het technisch afdwingen van dataverberging via een modulesysteem (in R7RS via `define-library` + `export` + `define-record-type`).
- **Genericiteit** *(Genericity)*: Eigenschap van een datastructuur/ADT (`DT<T>`) dat deze onafhankelijk is van het datatype van de opgeslagen elementen. In Scheme gerealiseerd via hogere-orde constructoren die operatoren (`==?`, `<<?`) ontvangen.
- **Grote $O$ ($O(g(n))$)**: Verzameling functies die asymptotisch begrensd worden **boven** een veelvoud van $g(n)$: $\exists c, n_0 : \forall n \ge n_0 : 0 \le f(n) \le c g(n)$.
- **Grote $\Omega$ ($\Omega(g(n))$)**: Verzameling functies die asymptotisch begrensd worden **onder** een veelvoud van $g(n)$: $\exists c, n_0 : \forall n \ge n_0 : 0 \le c g(n) \le f(n)$.
- **Grote $\Theta$ ($\Theta(g(n))$)**: Strakke asymptotische grens ("sandwichen"): $f \in \Theta(g) \iff f \in O(g) \land f \in \Omega(g)$.
- **Immutabel** *(Immutable)*: Een datastructuur zonder mutatoren (bv. letterlijke strings in Scheme).
- **In-place** *(Ter plaatse)*: Een algoritme dat naast het geheugen van de invoer hoogstens $O(1)$ extra geheugencellen verbruikt.
- **Iteratief proces** *(Iterative Process)*: Uitvoeringsproces (vaak gegenereerd door een tail-recursieve procedure zoals `fib2`) met $\Theta(1)$ geheugenverbruik omdat geen uitgestelde bewerkingen op de stack blijven staan.
- **Mutator** *(Setter)*: Procedure die een bestaand onderdeel in een datastructuur wijzigt (`set-car!`, `vector-set!`).
- **Named let**: Scheme-syntaxis `(let naam ((var init) ...) body)` voor een lokale lus; voor analyse equivalent met het definiëren en aanroepen van een lokale recursieve procedure.
- **Operatie** *(Operation)*: Procedure op een datastructuur die de interne opbouw niet blootlegt (bv. `reverse`, `member`).
- **Opslagdatastructuur** *(Storage Data Structure)*: Datastructuur bedoeld om waarden op te slaan zodat ze later opgevraagd kunnen worden.
- **Performantiekarakteristiek** ($f_A(n)$): Wiskundige functie die het aantal computationele stappen (of geheugencellen) van algoritme $A$ uitdrukt in functie van invoergrootte $n$.
- **Primitief algoritme**: Ingebouwde procedure die niet verder afbreekbaar is in de taal (bv. `+`, `eq?`).
- **Primitieve datawaarde**: Datawaarde die niet verder afbreekbaar is in de taal (bv. `3`, `#t`, `#\a`, `'sym`).
- **Procedurele abstractie**: Een betekenisvolle naam geven aan een samengestelde procedure.
- **Proceduretype**: Formele signatuur `(arg1 ... argn -> resultaat)` die de datatypes van in- en uitvoer vastlegt *(is zelf geen uitvoerbare Scheme-code)*.
- **Recursief proces** *(Recursive Process)*: Proces dat uitgestelde bewerkingen opbouwt op de runtime-stack (zoals `fib1`) en daardoor $\Theta(\text{diepte})$ extra geheugen verbruikt.
- **Separation of Concerns**: Ontwerpprincipe (Dijkstra, 1974) om *wat* iets doet (gebruiker) strikt te scheiden van *hoe* het geïmplementeerd is (implementator).
- **Worst-case analyse**: Analyse van de performantie bij de slechtst mogelijke invoer (*garantie*: slechter wordt het nooit).

---

## Hoofdstuk 2: Strings en Patroonherkenning

*Zie volledig hoofdstuk: [[02 - Hoofdstuk 2 - Strings en Patroonherkenning]]*

- **Alignment**: Een specifieke uitlijning van patroon $p$ ten opzichte van tekst $t$ op startpositie $i_t$.
- **ASCII**: *American Standard Code for Information Interchange* — karaktercodering voor waarden 0–127 (en uitgebreid 128–255), intussen opgevolgd door Unicode.
- **Brutekracht algoritme** *(Brute-Force)*: Algoritme dat systematisch alle mogelijke posities/combinaties uitprobeert (bij mismatch slechts 1 plaats opschuiven).
- **Echte prefix / suffix** *(Proper Prefix / Suffix)*: Een prefix of suffix van string $s$ die ongelijk is aan de lege string `""` én ongelijk aan heel $s$.
- **Failure function ($\sigma$)** *(Faalfunctie)*: Functie bij KMP die voor index $i_p \ge 1$ de lengte geeft van het langste echte prefix van $p$ dat ook suffix is van $p_{0 \to i_p-1}$, met per conventie $\sigma(0) = -1$.
- **Knuth-Morris-Pratt (KMP)**: Patroonherkenningsalgoritme (1977) dat via een vooraf berekende $\sigma$-tabel gegarandeerd in $O(n_t + n_p)$ draait door reeds gematchte prefixen niet opnieuw te vergelijken.
- **Lexicografische orde**: Alfabetische / woordenboek-ordening van strings (karakter per karakter vergeleken met bv. `string<?`).
- **Mismatch**: Het eerste karakterpaar waarbij $t[i_t + i_p] \neq p[i_p]$.
- **Offset / Shift ($i_t$)**: De startindex in tekst $t$ waar patroon $p$ wordt uitgelijnd (of gevonden).
- **Overshooten** *(Overshooting)*: Te ver naar rechts opschuiven tijdens het zoeken zodat een geldige match gemist wordt.
- **Patroonherkenning** *(Pattern Matching)*: Het probleem van het vinden van het eerste voorkomen van naald/patroon $p$ in hooiberg/tekst $t$.
- **Prefix / Suffix**: Als $s = u \cdot v$, dan is $u$ een *prefix* en $v$ een *suffix* van $s$.
- **Preprocessing**: Een voorbereidende stap op het patroon $p$ vóór het echte zoeken begint (shift-tabel bij QuickSearch, $\sigma$-tabel bij KMP).
- **QuickSearch**: Patroonherkenningsalgoritme (D. M. Sunday, 1990) dat kijkt naar karakter $c_t = t[i_t + n_p]$ vlak ná het venster om grote sprongen te maken. Snelst in de praktijk, soms sublineair.
- **Shift-tabel** *(Shift Table)*: Vector in QuickSearch die voor elk karakter uit het patroon-alfabet de veilige spronggrootte $n_p - \text{meest rechtse index}$ bijhoudt (en $n_p + 1$ anders).
- **String**: Eindige sequentie van karakters; door de cursus aangeduid als de *armste datastructuur*.
- **Sublineair** *(Sublinear)*: Complexiteit lager dan $O(n)$ (bv. $O(N + \frac{n_t}{n_p+1})$ bij QuickSearch omdat karakters worden overgeslagen).

---

## Hoofdstuk 3: Lineaire Datastructuren

*Zie volledig hoofdstuk: [[03 - Hoofdstuk 3 - Lineaire Datastructuren]]*

- **Augmented Double Linked List** *(Verbeterde dubbelgelinkte lijst)*: Dubbelgelinkte lijst waarvan de header uitgebreid is met `tail` en `size`, zodat vrijwel alle operaties (behalve `find`) $O(1)$ worden.
- **Binair zoeken** *(Binary Search)*: Verdeel-en-heers zoekalgoritme in $O(\log_2 n)$ dat telkens het midden inspecteert en halveert; vereist een **gesorteerde rij** en **$O(1)$ indexering** (vector).
- **Call-by-value probleem**: Waarom `(set! l (cons e l))` op een naakte lijst het origineel buiten de procedure niet wijzigt; opgelost door headers.
- **Chasing pointers**: Techniek (via `iter-from-head-until`) waarbij twee pointers (`prev` en `next`) achter elkaar aan door een enkelgelinkte lijst lopen om de voorganger of het einde te vinden ($O(n)$).
- **Dubbelgelinkte lijst** *(Doubly Linked List)*: Gelinkte lijst waarbij elke knoop zowel een `next`- als een `prev`-pointer heeft ($\Theta(3n)$ cellen).
- **Enkelgelinkte lijst** *(Singly Linked List)*: Gelinkte lijst waarbij elke knoop enkel een `next`-pointer heeft ($\Theta(2n)$ cellen).
- **Headed list / vector**: Lijst of vector verpakt achter een vaste *header*-structuur (record) om referenties stabiel te houden, genericiteit (`==?`) en metadata (`size`, `tail`) op te slaan.
- **Lineaire datastructuur**: Verzameling waarden met posities waarbij elke positie een unieke vorige en volgende positie heeft (op `first` en `last` na).
- **List-with-current (`list-with-current<V>`)**: Variatie op `positional-list` die één ingekapselde `current`-positie intern bijhoudt zodat posities nooit naar buiten lekken.
- **Positionele lijst (`positional-list<V P>`)**: Lineair ADT waarbij operaties via abstracte posities `P` (getallen of knopen) werken.
- **Ranked list (`ranked-list<V>`)**: Variatie op `positional-list` waarbij posities getallen zijn die de *actuele rang* (aantal voorafgaande elementen) voorstellen; de gebruiker weet dat rangen meeschuiven bij mutaties.
- **Ring (`ring`)**: Circulaire lineaire datastructuur met een `current`-wijzer, zonder begin of einde.
- **Schildwacht / Sentinel Search**: Optimalisatie van sequentieel zoeken door de gezochte sleutel tijdelijk achteraan (`attach-last!`) te plakken zodat de `has-next?`-test uit de binnenste lus verdwijnt.
- **Sorted List (`sorted-list<V>`)**: Lineair ADT dat elementen automatisch gesorteerd houdt volgens een meegegeven totale orde `<<?`.

---

## Hoofdstuk 4: Lineaire ADT's (Stacks, Queues, Priority Queues, Heaps)

*Zie volledig hoofdstuk: [[04 - Hoofdstuk 4 - Lineaire ADTs]]*

- **Circulaire vector** *(Circular Array)*: Vector gebruikt voor een Queue waarbij `head` en `rear` met `(modulo (+ idx 1) capacity)` rondlopen; `head = rear` is leeg, `(modulo (+ rear 1) capacity) = head` is vol (capaciteit is dus `capacity - 1`).
- **FIFO** *(First In, First Out)*: Wachtrij-principe van een **Queue** (wie eerst komt, wordt eerst bediend).
- **Heap (`heap<V>`)**: Volledige binaire boom opgeslagen in een vector (1-gebaseerde indexering: ouder $\lfloor i/2 \rfloor$, kinderen $2i$ en $2i+1$) die voldoet aan de heapvoorwaarde.
- **Heapify (`from-scheme-vector`)**: Algoritme om een willekeurige vector in **$O(n)$** om te vormen tot een geldige heap door van $\lfloor n/2 \rfloor$ naar $1$ `sift-down` toe te passen.
- **Heapvoorwaarde** *(Heap Property)*: Voor elke knoop $i$ in een (min-)heap geldt $e_i < e_{2i}$ en $e_i < e_{2i+1}$ volgens comparator `<<?`.
- **HPFO** *(Highest Priority First Out)*: Principe van een **Priority Queue** (element met hoogste prioriteit gaat eerst).
- **Interne knoop** *(Internal Node)*: Knoop in een boom/heap die minstens één kind heeft (indices $1 \dots \lfloor n/2 \rfloor$ in een heap).
- **`lift`**: Hogere-orde hulpprocedure die een comparator op prioriteiten of sleutels optilt naar een comparator op `(waarde . prioriteit)`- of `(key . val)`-paren.
- **LIFO** *(Last In, First Out)*: Stapel-principe van een **Stack** (laatst toegevoegd gaat er eerst weer uit).
- **Priority Queue (`priority-queue<P>`)**: ADT dat elementen met prioriteit `P` beheert (HPFO); efficiënt geïmplementeerd via een Heap in $O(\log n)$.
- **Queue (`queue`)**: Lineair ADT met FIFO-gedrag (`enqueue!`, `serve!`, `peek`).
- **`sift-down` (Neerwaarts ziften)**: Herstelt de heapvoorwaarde na `delete!` of tijdens `heapify` door een te groot element omlaag te wisselen met het kleinste kind ($O(\log n)$).
- **`sift-up` (Opwaarts ziften)**: Herstelt de heapvoorwaarde na `insert!` door een nieuw element op het einde omhoog te zeven zolang het kleiner is dan zijn ouder ($O(\log n)$).
- **Stack (`stack`)**: Lineair ADT met LIFO-gedrag (`push!`, `pop!`, `top`).
- **Volledige boom** *(Complete Binary Tree)*: Boom zonder gaten wanneer laag per laag van links naar rechts gelezen (hoogstens de laatste laag rechts onvolledig). Hoogte $h = \lfloor \log_2 n \rfloor$.

---

## Hoofdstuk 5: Sorteren

*Zie volledig hoofdstuk: [[05 - Hoofdstuk 5 - Sorteren]]*

- **Beslissingsboom** *(Decision Tree)*: Binaire boom die alle mogelijke vergelijkingspaden van een comparatief sorteeralgoritme modelleert ($n!$ bladeren $\implies h \ge \Omega(n \log n)$).
- **Bubble Sort**: Simpel sorteeralgoritme ($O(n^2)$ worst, $\Omega(n)$ best met `has-changed?`) dat aanliggende elementen verwisselt. Stabiel, in-place, vermijden.
- **Bucket Sort**: Eén pass van Radix Sort ($O(n)$) om data grofweg in emmers (*buckets*) te verdelen.
- **Comparatief sorteren**: Sorteren door sleutelvelden paarwijs te vergelijken met een totale orde `<<?` (theoretische ondergrens $\Omega(n \log n)$).
- **Counting Sort**: Niet-comparatief algoritme in $O(n + k)$ voor integer-sleutels in $[0 .. k-1]$ via frequenties en cumulatieve sommen. Stabiel (loopt rechts $\to$ links), niet in-place.
- **Extern sorteren**: Sorteren van data die niet volledig in het hoofdgeheugen past (bv. gebaseerd op MergeSort).
- **HeapSort**: In-place $O(n \log n)$ sorteeralgoritme: `heapify` met omgekeerde orde `>>?` ($O(n)$), daarna $n$ keer `delete!` achteraan zetten. Niet stabiel.
- **Index-vector**: Sorteertechniek waarbij records op hun plek blijven staan en enkel een vector met verwijzingsindices wordt gesorteerd.
- **Insertion Sort**: Simpel sorteeralgoritme ($O(n^2)$ worst/avg, $\Omega(n)$ best) dat elk element inschuift op de juiste plek; altijd $C = M$; stabiel, in-place.
- **Mediaan-van-3 (`m3-partition`)**: QuickSort-optimalisatie die de mediaan van `(l, middle, r)` als pivot kiest en beide uiteinden als sentinel gebruikt.
- **MergeSort**: Verdeel-en-heers sorteeralgoritme (von Neumann, 1945) dat in $\Theta(n \log n)$ twee gesorteerde regio's samenvoegt tijdens het backtracken. Stabiel, niet in-place ($\Theta(n)$ werkvector).
- **Niet-comparatief sorteren**: Sorteren zonder directe vergelijkingen, door sleutels te ontleden in digits (Radix) of te tellen (Counting), wat lineaire tijd kan halen.
- **Pivot**: Het spilelement in QuickSort waarrond de vector wordt opgesplitst in kleinere (links) en grotere (rechts) elementen.
- **QuickSort**: Verdeel-en-heers algoritme (Hoare, 1959); gemiddeld $O(n \log n)$, worst-case $O(n^2)$ bij slechte pivotkeuze (ontaarding). Niet stabiel, verbruikt $\Omega(\log n)$–$O(n)$ stackgeheugen.
- **Radix / Radix Sort**: *Radix* = grondtal ($N$). Sorteert sleutels van $k$ digits in $O(k \cdot n)$ door van de minst significante naar de meest significante digit stabiel te spreiden (`spread`) en verzamelen (`collect`).
- **Randomized QuickSort**: QuickSort-variant die voor elke partitie de pivot met een willekeurig element uit `[l, r]` verwisselt om ontaarding te vermijden.
- **Satellietveld**: Alle overige velden van een te sorteren record die niet tot de sorteersleutel behoren maar wel mee moeten verhuizen.
- **Selection Sort**: Simpel sorteeralgoritme altijd in $\Theta(n^2)$ vergelijkingen, maar met slechts $n-1$ swaps ($\Theta(n)$ moves). In-place, **niet stabiel**.
- **Sleutelveld** *(Sorteerveld / Key)*: Het veld van een record waarop gesorteerd wordt.
- **Stabiliteit** *(Stability)*: Eigenschap dat records met gelijke sleutel na het sorteren in hun oorspronkelijke relatieve volgorde blijven staan.
- **Totale orde (`<<?`)**: Binaire relatie die elk paar sleutels ondubbelzinnig kan ordenen.
- **Verdeel-en-Heers** *(Divide & Conquer)*: Algoritmisch paradigma in 3 stappen: *Divide* (opsplitsen), *Conquer* (recursief oplossen), *Combine* (samenvoegen).

---

## Hoofdstuk 6: Bomen

*Zie volledig hoofdstuk: [[06 - Hoofdstuk 6 - Bomen]]*

- **Ariteit** *(Arity)*: Het aantal kinderen dat een boomknoop heeft. Een **$k$-aire boom** heeft hoogstens $k$ kinderen per knoop.
- **AVL-boom**: Zelfbalancerende binaire zoekboom (Adelson-Velskii & Landis, 1962) waarin voor elke knoop het hoogteverschil tussen linker- en rechterdeelboom maximaal 1 bedraagt ($\implies h \le 1.44 \log_2 n$, alle operaties $O(\log n)$).
- **Balansfactor**: In AVL-bomen bewaart elke knoop `'balanced` (gelijke hoogte), `'Lhigh` (links 1 hoger) of `'Rhigh` (rechts 1 hoger).
- **Binaire boom** (`binary-tree`): Boom met ariteit $k=2$ (`left`, `right`, `value`, `null-tree`).
- **Binaire zoekboom (BST)**: Binaire boom die voldoet aan de **BST-voorwaarde**: alle elementen in de linkerdeelboom zijn kleiner (`<<?`) dan de knoop en alle elementen in de rechterdeelboom zijn groter (`<<?`) dan de knoop.
- **Blad** *(Leaf)*: Knoop zonder kinderen (hoogte $0$).
- **Breadth-First Traversal (BFS)**: Laag-per-laag doorlopen van een boom met behulp van een **queue**.
- **Degeneratie** *(Gedegenereerde boom)*: Een BST die door ongelukkige invoegvolgorde (bv. gesorteerd) verwordt tot een lange ketting van hoogte $n$, waardoor operaties zakken naar $O(n)$.
- **Depth-First Traversal (DFS)**: Diepte-eerst doorlopen van een boom (impliciet via recursie of expliciet via een **stack**), in 3 varianten: Pre-order, In-order en Post-order.
- **Dubbel roteren** *(Double Rotation)*: AVL-herbalancering (`double-rotate-right-then-left!` of `left-then-right!`) opgebouwd uit twee opeenvolgende enkele rotaties ($O(1)$) voor gevallen **I2** en **D2**.
- **Enkel roteren** *(Single Rotation)*: AVL-herbalancering (`single-rotate-left!` of `single-rotate-right!`) in $O(1)$ die de BST-voorwaarde bewaart; gebruikt in **I1**, **D1** en **D3**.
- **Expressieboom**: Binaire boom die een rekenkundige expressie voorstelt (operatoren in interne knopen, getallen in bladeren). Pre-, In- en Post-order leveren resp. prefix-, infix- en postfix-notatie.
- **`find-leftmost`**: BST/AVL-hulpmiddel bij verwijderen van een knoop met 2 kinderen: zoekt de kleinste opvolger (meest linkse knoop in de rechterdeelboom).
- **Hoogte ($h$)** *(Height)*: Lengte van het langste pad van een knoop naar een blad; de hoogte van de boom is de hoogte van de wortel.
- **In-order / Pre-order / Post-order**: DFS-volgordes: Links-Node-Rechts (Infix; gesorteerd bij BST), Node-Links-Rechts (Prefix), Links-Rechts-Node (Postfix).
- **Threaded tree**: Binaire boom waarin ongebruikte `'()` `right`-pointers van knopen gebruikt worden om rechtstreeks naar de volgende knoop (bv. in-order opvolger) te verwijzen.
- **Wortel** *(Root)*: De enige bovenste knoop van een boom zonder ouder (niveau $0$).

---

## Hoofdstuk 7: Hashing

*Zie volledig hoofdstuk: [[07 - Hoofdstuk 7 - Hashing]]*

- **Avalanche**: Ideale eigenschap van een hashfunctie/digit-selectie waarbij 1 bit verandering in de invoer gemiddeld de helft van de uitvoerbits doet veranderen.
- **Bucket**: In *External Chaining*, de gelinkte lijst van associaties die op dezelfde tabelindex (home address) gehasht zijn.
- **Clustering**: Het samenklonteren van probe sequences waardoor zoekpaden langer worden dan enkel door $\alpha$ verwacht.
- **Collision** *(Botsing)*: Situatie waarin twee verschillende sleutels hetzelfde home address krijgen: $h(k_1) \bmod M = h(k_2) \bmod M$.
- **Collision Resolution Strategie**: Methode om botsingen op te lossen (External Chaining of Open Addressing).
- **Digit Selection**: Hashmethode die specifieke cijfers uit een sleutel kiest na correlatie-analyse.
- **Division method**: Hashfunctie $h(k) = k \bmod M$ (kies $M$ bij voorkeur priem).
- **Double Rehashing**: Open Addressing methode met twee hashfuncties $h'(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod M$, met $\gcd(h_2(k), M) = 1$. Vermijdt zowel primary als secondary clustering.
- **External Chaining**: Botsingsoplossing waarbij elke vectorcel naar een gelinkte lijst (bucket) verwijst ($\alpha > 1$ is mogelijk).
- **Folding method**: Hashmethode die cijfers/delen van de sleutel optelt of XOR't; zwak omdat permutaties botsen.
- **Funneling**: Fenomeen waarbij sleutels door gemeenschappelijke delers $\gamma$ tussen $h(k)$ (of stapgrootte $c$) en $M$ enkel op een klein subset van de tabel belanden.
- **Geordende vs. Ongeordende Dictionary**: Geordende dictionaries (bomen, gesorteerde lijsten) vereisen een totale orde `<<?`; ongeordende dictionaries (hashing) vereisen enkel `==?` en hashfuncties.
- **Hashfunctie ($h$)**: Functie die een willekeurige sleutel in $O(1)$ omzet in een vectorindex. Goede eigenschappen: **snel, sterk, simpel**.
- **Home address**: De primaire tabelindex $h(k) \bmod M$ waar een sleutel als eerste gezocht wordt.
- **Kwadratisch Proben** *(Quadratic Probing)*: Open Addressing methode $h'(k, i) = (h(k) + c_1 i + c_2 i^2) \bmod M$ (in cursus: telkens volgende oneven getal optellen). Vermijdt primary, niet secondary clustering.
- **Lineair Proben** *(Linear Probing)*: Open Addressing methode $h'(k, i) = (h(k) + i \cdot c) \bmod M$ met $\gcd(c, M) = 1$. Lijdt aan primary én secondary clustering.
- **Load factor ($\alpha$)**: Bezettingsgraad $\alpha = n / M$ (aantal elementen / tabelgrootte). Vuistregel: hou $\alpha < 0.75$.
- **Multiplication method**: Hashmethode $h(k) = \lfloor M \cdot (kC \bmod 1) \rfloor$ (klassiek $C \approx 0.618034$); werkt goed met $M = 2^a$.
- **Open Addressing**: Botsingsstrategie zonder gelinkte lijsten, waarbij botsende sleutels via herhashen een vrij vakje in de tabel zelf zoeken ($\alpha \le 1$).
- **Perfecte hashfunctie**: Hashfunctie zonder enige botsing ($h(k) = h(k') \implies k = k'$); enkel realistisch als alle sleutels vooraf vastliggen (bv. gereserveerde Scheme-woorden).
- **Primary clustering**: Botsingsfenomeen waarbij twee probe sequences die elkaar *ergens* kruisen ($h'(k_1, i) = h'(k_2, j)$) vanaf dat punt volledig samenvallen. Impliceert secondary clustering.
- **Probe / Probe sequence**: Eén stap (`probe`) resp. de volledige rij onderzochte adressen bij Open Addressing.
- **Secondary clustering**: Fenomeen waarbij sleutels met *hetzelfde home address* ($h(k_1) = h(k_2)$) exact dezelfde probe sequence volgen.
- **Tombstone (`'deleted`)**: Speciaal markeerteken bij verwijdering in Open Addressing: `insert!` ziet het als vrij, maar `find`/`delete!` zoekt verder i.p.v. te stoppen zoals bij `'empty`.
- **Verjaardagsparadox**: Kansrekenkundig resultaat dat in een kleine groep (23 mensen $\to 50\%$, 60 mensen $\to 99\%$) botsingen al bijna onvermijdelijk zijn.

---

[[00 - Voorblad & Studiestrategie|⬅️ Voorblad]] | [[09 - Core Procedures & Code Analyse|Core Procedures ➡️]]
