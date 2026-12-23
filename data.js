/* Treść sprawy 1. Pola zakodowane zawierają rozwiązania i zakończenie. */
const DATA={case1:{
 "title": "Giewont nie śpi",
 "titles": [
  "Giewont nie śpi",
  "Hotel przy pasie",
  "Osiem walizek",
  "Symulator numer dwa",
  "Dyżur domowy",
  "Perfumy z wózka",
  "Mgła nad Balicami",
  "Egzamin z dymu",
  "Pasażer z trzynastki",
  "Srebrne skrzydło",
  "Ostatni lot Rysów",
  "Akta Welca"
 ],
 "blurb": "Pasażer klasy biznes nie obudził się na lądowanie. Ośmioro ludzi w śliwkowych mundurach miało do niego dostęp. Winnym uznano tego, który latał najkrócej.",
 "letter": "<p>Warszawa, 4 stycznia 2027</p><p>Witamy w Dziale Zdarzeń Pokładowych.</p><p>Przejmuje Pani lub Pan biurko po inspektorze Ambrożym Welcu, który prowadził u nas sprawy wewnętrzne przez dwadzieścia jeden lat. Zostało po nim dwanaście teczek. Wszystkie są zamknięte, wszystkie mają winnego i prawomocną decyzję.</p><p>Zadanie jest proste. Proszę sprawdzić, czy akta są kompletne, i podpisać protokoły zniszczenia. Teczki idą do pieca 31 marca.</p><p>Nie oczekuję uwag merytorycznych.</p><p class=\"sig\">Regina Sokolnicka, dyrektor personelu pokładowego</p>",
 "how": "<p class=\"note\">Pan Ambroży nigdy nie robił błędów. Dlatego proszę spojrzeć na raport z „Giewontu” dwa razy. Gdyby czegoś brakowało, jestem piętro niżej.<br>Zofia, archiwum</p>\n<dl><dt>Pięć etapów, jedna noc</dt><dd>Każdy etap daje ustalenia, bez których następny się nie domknie. Na końcu wskazujesz winnego i jedno fałszywe zdanie w raporcie Welca.</dd>\n<dt>Zawsze jedno rozwiązanie</dt><dd>Każdą planszę da się rozwiązać samą logiką. Zgadywanie nie jest potrzebne, a gra nie powie, co dokładnie się nie zgadza.</dd>\n<dt>Hipotezy</dt><dd>„Hipoteza” otwiera próbę w osobnym kolorze. Możesz ją przyjąć albo odrzucić w całości, do trzech poziomów w głąb.</dd>\n<dt>Podpowiedzi</dt><dd>Najpierw mówią, które poszlaki połączyć. Dopiero na życzenie pokazują, o kogo chodzi, i sam wniosek.</dd></dl>",
 "people": {
  "I": {
   "k": "I",
   "s": "Iwona",
   "n": "Iwona Radwan",
   "r": "szefowa pokładu",
   "b": "Dwadzieścia sześć lat w powietrzu. Zna na pamięć numery foteli wszystkich, którzy kiedykolwiek złożyli na nią skargę. Skarg było cztery."
  },
  "T": {
   "k": "T",
   "s": "Tadeusz",
   "n": "Tadeusz Mroczek",
   "r": "steward, klasa biznes",
   "b": "Nalewa herbatę tak, że pasażerowie milkną. Zbiera zapalniczki z linii, których już nie ma, choć sam nie pali."
  },
  "L": {
   "k": "L",
   "s": "Lena",
   "n": "Lena Okoń",
   "r": "stewardesa, klasa biznes",
   "b": "Mówi pięcioma językami i w każdym potrafi zmienić temat. W rubryce „kontakt w nagłym wypadku” wpisała numer centrali."
  },
  "S": {
   "k": "S",
   "s": "Sabina",
   "n": "Sabina Wrona",
   "r": "stewardesa, klasa premium",
   "b": "Najlepszy wynik na egzaminie ewakuacyjnym w historii linii. Od roku prosi o loty nocne, bo w dzień „za dobrze widać”."
  },
  "P": {
   "k": "P",
   "s": "Patryk",
   "n": "Patryk Lis",
   "r": "steward, pierwszy samodzielny rejs",
   "b": "Dwadzieścia trzy lata, buty o numer za duże. Wszystko zapisuje w notesie, nawet to, o co nikt nie pytał."
  },
  "N": {
   "k": "N",
   "s": "Nadia",
   "n": "Nadia Kos",
   "r": "stewardesa, klasa ekonomiczna",
   "b": "Umie uspokoić płaczące dziecko z odległości trzech rzędów. Gra w karty wyłącznie na zapałki i zawsze je liczy."
  },
  "O": {
   "k": "O",
   "s": "Oskar",
   "n": "Oskar Zięba",
   "r": "steward, klasa ekonomiczna",
   "b": "Rzeczowy i szybki. Ma na nadgarstku dwa zegarki: jeden na czas warszawski, drugi, jak mówi, na szczęście."
  },
  "B": {
   "k": "B",
   "s": "Bruno",
   "n": "Bruno Halicz",
   "r": "steward, kuchnia tylna",
   "b": "Były bokser. Kuchnię tylną nazywa swoim narożnikiem i niechętnie z niego wychodzi. Wie, kto z kim zamienił się na dyżury."
  },
  "W": {
   "k": "D",
   "s": "Dahl",
   "n": "Wiktor Dahl",
   "r": "pasażer, klasa biznes",
   "b": "Rewident akt personalnych wynajęty przez zarząd. Leciał prywatnie, z kopertą, której nie oddał do schowka."
  }
 },
 "intro": "<p>Noc z 14 na 15 lutego 2011 roku. „Giewont”, największy samolot Polskich Linii Halny, wraca z Nowego Jorku do Warszawy. Godziny w tych aktach podano w czasie uniwersalnym, tak jak w dzienniku pokładowym.</p><p>O 03:10 w kabinie odpoczynku załogi znaleziono pasażera, Wiktora Dahla. Leżał przykryty kocem, jakby spał. Na stoliku został ślad po filiżance, ale filiżanki nie było. Lekarz z klasy ekonomicznej stwierdził zgon, a badanie wykazało w herbacie krople nasenne z apteczki lekarskiej.</p><p>Dahl był rewidentem. Przez trzy miesiące czytał akta personalne załóg. Miał przy sobie kopertę z jedną kartką. Koperta zniknęła razem z filiżanką.</p><p>Inspektor Welc zamknął sprawę w dziewięć dni. Winnym uznał Patryka Lisa, stażystę, który znalazł ciało. Lisa zwolniono. W teczce zostały surowe dane: czujniki, rejestr, zeznania i spis zawartości wózka. Welc ich nie skomentował.</p><i class=\"n\">Na okładce, ołówkiem, ręką Welca: „Policzyć jeszcze raz. Ale nie tutaj”.</i>",
 "zones": {
  "G": {
   "n": "garderoba",
   "h": "Garder.",
   "k": "1"
  },
  "K": {
   "n": "kuchnia przednia",
   "h": "K. przed.",
   "k": "2"
  },
  "B": {
   "n": "klasa biznes",
   "h": "Biznes",
   "k": "3"
  },
  "C": {
   "n": "kabina odpoczynku",
   "h": "Odpocz.",
   "k": "4"
  },
  "R": {
   "n": "klasa premium",
   "h": "Premium",
   "k": "5"
  },
  "M": {
   "n": "kuchnia środkowa",
   "h": "K. środk.",
   "k": "6"
  },
  "E": {
   "n": "klasa ekonomiczna",
   "h": "Ekonom.",
   "k": "7"
  },
  "Z": {
   "n": "kuchnia tylna",
   "h": "K. tylna",
   "k": "8"
  }
 },
 "times": [
  "01:20",
  "01:50",
  "02:14",
  "02:30",
  "02:50",
  "03:10"
 ],
 "plan": {
  "map": [
   "GGKKKKKXX",
   "GBBBBBBBB",
   "BBBBBBBBB",
   "CCRRRRRMM",
   "CCRRRRRMM",
   "EEEEEEEEE",
   "EEEEEEEEE",
   "ZEEEEEEEZ",
   "ZZZZZZZZZ"
  ],
  "block": {
   "2-1": "sleep",
   "2-4": "sleep",
   "2-8": "sleep",
   "3-0": "sleep",
   "3-3": "sleep",
   "3-5": "sleep",
   "4-4": "sleep",
   "5-3": "sleep",
   "5-5": "sleep",
   "6-0": "sleep",
   "6-3": "sleep",
   "6-4": "sleep",
   "7-1": "sleep",
   "7-5": "sleep",
   "7-8": "sleep",
   "8-1": "sleep",
   "8-3": "sleep",
   "8-5": "sleep",
   "1-3": "trol",
   "2-2": "trol",
   "4-8": "trol",
   "7-6": "trol",
   "9-7": "trol"
  },
  "lamp": [
   "2-3",
   "2-7",
   "3-4",
   "3-8",
   "4-5",
   "5-4",
   "6-1",
   "6-7",
   "7-3",
   "7-7",
   "8-4",
   "8-7"
  ]
 },
 "counts": {
  "G": "101010",
  "K": "021101",
  "B": "321111",
  "C": "001223",
  "R": "111121",
  "M": "110101",
  "E": "123111",
  "Z": "211221"
 },
 "tea": [
  "01:50",
  "02:30",
  "02:50"
 ],
 "types": {
  "R": {
   "n": "rzetelny"
  },
  "K": {
   "n": "kłamca"
  },
  "X": {
   "n": "przemienny"
  },
  "S": {
   "n": "stronniczy"
  }
 },
 "catn": {
  "os": "Osoba",
  "it": "Przedmiot",
  "pl": "Plomba",
  "se": "Tajemnica"
 },
 "cats": {
  "it": {
   "gwizdek": "gwizdek ratunkowy",
   "zapalniczka": "zapalniczka",
   "koperta": "pusta koperta",
   "filizanka": "filiżanka",
   "rekawiczka": "rękawiczka",
   "karty": "talia kart",
   "klucz": "klucz do apteczki",
   "latarka": "latarka"
  },
  "pl": {
   "czerwona": "czerwona",
   "biala": "biała",
   "zielona": "zielona",
   "niebieska": "niebieska",
   "zolta": "żółta",
   "czarna": "czarna",
   "szara": "szara",
   "fioletowa": "fioletowa"
  },
  "se": {
   "wypadek": "zatajony wypadek na szkoleniu",
   "hazard": "długi karciane",
   "etat": "drugi etat u konkurencji",
   "badania": "podrobione badania lekarskie",
   "krewny": "krewny w zarządzie",
   "slub": "tajny ślub",
   "zegarki": "przemyt zegarków",
   "grafiki": "handel grafikami"
  }
 },
 "short": {
  "gwizdek": "gwizdek",
  "zapalniczka": "zapaln.",
  "koperta": "koperta",
  "filizanka": "filiżanka",
  "rekawiczka": "rękaw.",
  "karty": "karty",
  "klucz": "klucz",
  "latarka": "latarka",
  "wypadek": "wypadek",
  "hazard": "długi",
  "etat": "2. etat",
  "badania": "badania",
  "krewny": "krewny",
  "slub": "ślub",
  "zegarki": "zegarki",
  "grafiki": "grafiki"
 },
 "hex": {
  "czerwona": "#d62839",
  "biala": "#ffffff",
  "zielona": "#2a9d4a",
  "niebieska": "#2a6fdb",
  "zolta": "#ffd60a",
  "czarna": "#1d1a20",
  "szara": "#a3a0a8",
  "fioletowa": "#8a3ffc"
 },
 "dark": [
  "czerwona",
  "zielona",
  "niebieska",
  "czarna",
  "fioletowa"
 ],
 "say": {
  "I": [
   "Klucz wzięła osoba stronnicza.",
   "O 02:50 byłam w klasie biznes.",
   "To nie Sabina wzięła klucz."
  ],
  "T": [
   "To nie Iwona wzięła klucz.",
   "Herbaty nie podano o 01:50.",
   "O 01:20 byłem w kuchni środkowej."
  ],
  "L": [
   "Iwona i Nadia są świadkami tego samego typu.",
   "Kopertę zabrała osoba rzetelna.",
   "Nie wzięłam klucza."
  ],
  "S": [
   "Iwona jest świadkiem przemiennym.",
   "Kopertę zabrała ta sama osoba, która podała herbatę.",
   "Herbatę podano o 02:50."
  ],
  "P": [
   "Tadeusz jest świadkiem stronniczym.",
   "To nie Tadeusz wziął klucz.",
   "Oskar nie jest świadkiem rzetelnym."
  ],
  "N": [
   "O 03:10 byłam w klasie ekonomicznej.",
   "To nie Sabina wzięła klucz.",
   "Nie wzięłam klucza."
  ],
  "O": [
   "Klucz i kopertę wzięły osoby różnej płci.",
   "Lena jest świadkiem przemiennym.",
   "O 01:20 byłem w kuchni tylnej."
  ],
  "B": [
   "Nie wziąłem klucza.",
   "Lena jest świadkiem rzetelnym.",
   "Wśród czterech kobiet z załogi są dokładnie dwie osoby rzetelne."
  ]
 },
 "st": {
  "1": {
   "t": "Turbulencja, 02:14",
   "story": "<p>O 02:14 „Giewont” spadł o osiemdziesiąt metrów w cztery sekundy. Zgasło światło w przejściach. Kto stał, chwycił się najbliższej rzeczy, kto siedział, wbił palce w podłokietniki.</p><p>Czujniki nacisku w podłodze zapisały tę jedną sekundę. Było ich dziewięcioro: ośmioro z załogi i Wiktor Dahl, który nie spał. Reszta kabiny to śpiący pasażerowie i wózki.</p><p>Żeby odtworzyć noc, trzeba zacząć od chwili, w której nikt nie mógł się ruszyć.</p>",
   "rules": [
    "Ustaw dziewięć osób na planie. <b>W każdym rzędzie i w każdej kolumnie jest dokładnie jedna z nich.</b> Kolumn jest dziewięć, przejścia też się liczą.",
    "Kokpit jest u góry. „Bliżej kokpitu” znaczy: w rzędzie o niższym numerze.",
    "Nikt nie stoi na polu śpiącego pasażera, wózka ani toalety. Fotel to tylko pole z narysowanym fotelem.",
    "„Tuż przy wózku” znaczy: pole stykające się z wózkiem bokiem, nie rogiem. Granica stref nie ma znaczenia.",
    "„Gdzieś między” dotyczy kolumn i nie znaczy „tuż obok”. „Dokładnie w połowie” znaczy: tyle samo rzędów w obie strony.",
    "Dwie osoby są na jednej przekątnej, gdy dzieli je tyle samo rzędów co kolumn.",
    "„Zachodzi dokładnie jedno” znaczy: jedno z dwóch zdań jest prawdziwe, drugie fałszywe."
   ],
   "clues": [
    "Zapalona lampka świeciła nad dokładnie jedną kobietą.",
    "Na fotelach siedzieli dokładnie dwaj mężczyźni.",
    "W klasie premium nie było żadnej kobiety.",
    "Iwona była bliżej kokpitu niż Dahl.",
    "Sabina i Tadeusz byli na jednej przekątnej planu.",
    "Patryk był dokładnie pięć kolumn na prawo od Sabiny.",
    "Oskar był bliżej kokpitu niż Patryk.",
    "Dahl był bliżej kokpitu niż Sabina.",
    "Rząd Tadeusza leżał dokładnie w połowie między rzędami Iwony i Nadii.",
    "Kolumna Oskara leżała gdzieś między kolumnami Iwony i Dahla.",
    "Kolumna Brunona leżała gdzieś między kolumnami Iwony i Sabiny.",
    "Kolumna Nadii leżała gdzieś między kolumnami Leny i Patryka.",
    "Kolumna Brunona leżała gdzieś między kolumnami Nadii i Oskara.",
    "Zachodzi dokładnie jedno: Iwona była w garderobie albo Nadia była w klasie ekonomicznej.",
    "Zachodzi dokładnie jedno: Patryk był tuż przy wózku albo Iwona była w kabinie odpoczynku.",
    "Zachodzi dokładnie jedno: Iwona była tuż przy wózku albo Nadia była pod zapaloną lampką.",
    "Zachodzi dokładnie jedno: Oskar był w klasie ekonomicznej albo Sabina była tuż przy wózku."
   ],
   "done": "+A3L84SmEfnclpncwBSYCWcYp1GIlxbxgwSb5RHIvBSY39mgFPHIh1GIllmbgU3ap5mbllmekByVg4SYu9mcXBSYulmYhNFIhJYx5JGIs82ZvtWauByhEnnYg8mbul2dvBHIllmbgUmey9GcgoWZ0BybgUWa6R2ZgwSdr5We6N2bwR2bgUWaulmYhtGIX5Dc84DcvwjLZSMdyVGcvtGIh5GICWce6JHdhBFIuUIxrBXbhxGIFSsbvxWYwFmegQ2bwBCLzVmb6lmYgUWazFGbrBialJYxhNGI3BSbhNHIss0MgEmbgIYxhlmekVWazBCboFGR+AHP",
   "facts": "dJiLqVmbslHdgkmboNWdrBydg8mb1JnQgwial5mejlWbv52brVGIll2chx2agcHIrlnc0FGUgkGIhlGZh5EIsIXYrN3TgoDNxojMwAyTiwiIuU3aulnej9Gck9GIllmbpJWYrBydgEmbpJWYTBCLtVXatVmcwBSZpNXYstGI3BiezVXZkFGVgwycl5mepJGIll2chx2agcHIshWYEBCLllmYvJXZkJXYnBydgEmblxEIsoWZp5GZlpncwBSauh2Y1tGI3BSYu92dJBiO0EjOyADIPJyW"
  },
  "2": {
   "t": "Rejestr kabinowy",
   "story": "<p>Każda strefa „Giewontu” liczy ludzi, którzy nie śpią. Robi to, żeby wiedzieć, gdzie dogrzać kabinę. Nie wie, kto to jest. Wie tylko, ilu.</p><p>Welc wyciągnął z rejestru sześć odczytów, od 01:20 do 03:10. Środkowy znasz już co do osoby. Pozostałe trzeba odtworzyć z liczb i z tego, co kto pamiętał.</p><p>Gdzieś w tej tabeli Dahl zostaje z kimś sam na sam. Więcej niż raz.</p>",
   "rules": [
    "Ustal, w której z ośmiu stref była każda z dziewięciu osób w każdej z sześciu chwil. Kolumna 02:14 pochodzi z etapu I.",
    "Między sąsiednimi odczytami każdy albo został w swojej strefie, albo przeszedł do strefy <b>bezpośrednio połączonej</b> na schemacie. Innych ruchów nie było.",
    "Strefy mają numery od 1 do 8, takie same w tabeli, w rejestrze i na schemacie. Rejestr podaje dokładną liczbę osób w strefie. Dahl też się liczy.",
    "„Razem” znaczy: w tej samej strefie w tej samej chwili. „Osoby” i „mężczyźni” obejmują także Dahla.",
    "Przejście liczone jest w obie strony."
   ],
   "clues": [
    "O 02:50 w klasie biznes była dokładnie jedna kobieta.",
    "O 02:50 Bruno był w swojej strefie sam.",
    "O 03:10 w kuchni środkowej była dokładnie jedna kobieta.",
    "Patryk i Bruno byli razem w dokładnie jednej z sześciu chwil.",
    "Iwona była w garderobie w dokładnie jednej z sześciu chwil.",
    "Między kolejnymi odczytami Nadia tylko raz została w tej samej strefie.",
    "Między kolejnymi odczytami Oskar dokładnie trzy razy został w tej samej strefie.",
    "Oskar był w klasie ekonomicznej w dokładnie dwóch z sześciu chwil.",
    "W kabinie odpoczynku pojawiło się w ciągu tych sześciu chwil dokładnie dwóch różnych mężczyzn.",
    "Przez całą noc granicę między klasą biznes a klasą premium przekroczono dokładnie dwa razy.",
    "Między 01:20 a 01:50 nikt nie przeszedł między kuchnią środkową a klasą premium.",
    "Między 02:14 a 02:30 nikt nie przeszedł między kuchnią środkową a klasą ekonomiczną.",
    "Między 01:50 a 02:14 nikt nie przeszedł między klasą ekonomiczną a kuchnią tylną.",
    "Między 02:30 a 02:50 dokładnie trzy osoby zostały w swoich strefach.",
    "Między 02:50 a 03:10 dokładnie trzy osoby zostały w swoich strefach."
   ],
   "done": "==gPw9CPukmb0FGdz9GICWceiBybiBCL1RncvBXYyBybkBigFnmZhJHdgsWeyRXYQBiLsl2doNGIoNWe0BiegoWZkxbxhtGI3ByhEHGdz9GZgIYxnN7wtBSmETXYiJXZI5Dc84DcvwjLtVWarlnc0FGUgoHIsU3YzpWZp1GItlXbhNHItlHdgcHIsATN6IDMg8EIuU3aulnej9Gck9GIllmbpJWYrBydgUIxulmYhNFI6BCMzojMwAyTg4ycl5mepJGIll2chx2agcHItVmezVXZkFGVgoHIwUjOxADIPBiLpd2bCWcY6BiegsZxtl2agoHItF2cgEmbg0WYzBigFnnYgwGahREI5N2buBialRHI1dWhEn2YgcHI5pXYyBSe6JHV+AHP",
   "facts": "=0lIuU3aulnej9Gck9GIh5WaiF2agATM6MDMgwSdr5We6N2bwR2bgEmbpJWYrBCM1ojMwACL1tmb5p3YvBHZvBSYulmYhtGIwMjOyADIsMXZupXaiBSYzFGbrBCNxojMwACLzVmb6lmYgE2chx2agATN6EDMgwycl5mepJGIhNXYstGIwIjOxADI6wGahRkIsIiLtVXatVmcwBSYzFGbrBCMxozMwACLh5mejlWbv52brVGIhNXYstGIwUjOyADIsEmbslHdgEWauh2Y1tGIwMjOyADIsEmbslHdgEWauh2Y1tGI0EjOyADIsEmbslHdgEWauh2Y1tGIwUjOxADIsEmbslHdgEWauh2Y1tGIwIjOxADI68mb1JnQiwiIuEmbslHdgEWauh2Y1tGIwEjOzADIsEmbslHdgEWauh2Y1tGIwUjOyADIsEmbslHdgEWauh2Y1tGIwMjOyADIsEmb6NWat9mbvtWZgE2chx2agQTM6IDMgwSYup3Yp12bu92alBSYzFGbrBCM1oTMwACLhd3brR2bytZxgEWauh2Y1tGIwIjOxADI6IXYrN3TiwiIuEmb6NWat9mbvtWZgE2chx2agATM6MDMgwSYuxWe0BSYp5GajV3agATN6IDMgwSYup3Yp12bu92alBSYzFGbrBCMzojMwACLh5mejlWbv52brVGIhNXYstGI0EjOyADIsE2dvtGZvJ3mFDSYp5GajV3agATN6EDMgwSYup3Yp12bu92alBSYzFGbrBCMyoTMwAiOhlGZh5kIsIiL1tmb5p3YvBHZvBSYulmYhtGIwEjOzADIsU3aulnej9Gck9GIh5WaiF2agATN6IDMgwSb1lWblJHcgE2chx2agAzM6IDMgwSYup3Yp12bu92alBSYzFGbrBCNxojMwACLh5mejlWbv52brVGIhNXYstGIwUjOxADIsEmbslHdgEWauh2Y1tGIwIjOxADI6sWeyRXYQJCLi4SY392ak9mcbWMIhlmboNWdrBCMxozMwACLtVXatVmcwBSYzFGbrBCM1ojMwACL1tmb5p3YvBHZvBSYulmYhtGIwMjOyADIsU3aulnej9Gck9GIh5WaiF2agQTM6IDMgwSb1lWblJHcgE2chx2agATN6EDMgwSb1lWblJHcgE2chx2agAjM6EDMgoTYulmYhNlIsIiLhlmbkVmeyBHIhlmboNWdrBCMxozMwACLhJ2byVGZyF2ZgATN6IDMgwSYp5GZlpncwBSYp5GajV3agAzM6IDMgwSYi9mclRmchdGI0EjOyADIsEWauRWZ6JHcgEWauh2Y1tGIwUjOxADIsMXZupXaiBSYzFGbrBCMyoTMwAiOh5WZMJCLi4ycl5mepJGIhNXYstGIwEjOzADIs0Wdp1WZyBHIhNXYstGIwUjOyADIsE2dvtGZvJ3mFDSYp5GajV3agAzM6IDMgwSb1lWblJHcgE2chx2agQTM6IDMgwycl5mepJGIhNXYstGIwUjOxADIsMXZupXaiBSYzFGbrBCMyoTMwAiO6NXdlRWYUJCLi4Sdr5We6N2bwR2bgEmbpJWYrBCMxozMwACLzVmb6lmYgE2chx2agATN6IDMgwycl5mepJGIhNXYstGIwMjOyADIsEWauRWZ6JHcgEWauh2Y1tGI0EjOyADIsEWauRWZ6JHcgEWauh2Y1tGIwUjOxADIsEmYvJXZkJXYnBCMyoTMwAiOh52b3lkIsIiLpU3aulnej9Gck9GIh5WaiF2aoASbll2a5JHdhBFI6BCM1ojMwAybgkGIFSsbpJWYTBiegAzM6IDMg8GIskycl5mepJGIhNXYstGKg0WZ6NXdlRWYUBiegATN6EDMg8GI6knehJHI5pnc0BSan9mgFHmeg0WZptmbvJYx6NGI6BSbhNHIh5GItF2cgIYx5JGIshWYEJyW"
  },
  "3": {
   "t": "Osiem zeznań",
   "story": "<p>Welc przesłuchał całą ósemkę jeszcze na lotnisku, w pokoju bez okien. Od każdego wziął trzy zdania i podpis.</p><p>Na marginesie zanotował, z kim ma do czynienia. Nie napisał, kto jest kim, tylko ilu: „Troje rzetelnych, dwoje przemiennych, dwoje stronniczych, jeden kłamca. Klucz do apteczki i kopertę wzięły dwie różne osoby, obie z załogi. Herbatę podał ten, kto był z nim wtedy sam”.</p>",
   "rules": [
    "<b>Rzetelny</b> mówi trzy zdania prawdziwe. Takich świadków jest troje.",
    "<b>Kłamca</b> mówi trzy zdania fałszywe. Jest jeden.",
    "<b>Przemienny</b> mówi na zmianę prawdę i fałsz, zaczynając od dowolnego: prawda, fałsz, prawda albo fałsz, prawda, fałsz. Jest ich dwoje.",
    "<b>Stronniczy</b> kłamie zawsze, gdy mówi o sobie, i tylko wtedy. Jest ich dwoje.",
    "Zdanie „o sobie” to wyłącznie zdanie w pierwszej osobie („byłam”, „nie wziąłem”). Każde inne liczy się jako zdanie o innych, nawet jeśli pośrednio dotyczy mówiącego.",
    "Słowa „rzetelny”, „stronniczy” i pozostałe znaczą w zeznaniach dokładnie to, co powyżej.",
    "Herbatę podano w jednej z trzech chwil, gdy Dahl był z kimś sam na sam. Podała ją ta właśnie osoba. Klucz i kopertę wzięły dwie różne osoby z załogi.",
    "Zdania o tym, gdzie kto był, sprawdzisz w ustaleniach z etapu II."
   ],
   "clues": [],
   "done": "=4DcvwjLwMjOyADIvBybuFGZvBHIZSMdhJmclhkPwxjPw9CPuoWZjlJxpdHIvdWZ6NWauBybkBSagwSZ3lnezJYxhZGIvJYx5JGIv5GZlpGIoNWeyN7w0tGI6BCLEWcYkpHIoNWZ6JHdg8GZgkJxpNHIhJYxh5me5pncQBiLh5WZMBSYCWcYyJWY6BSmETnclB3bL5Dc84DcvwjL5RGvFH2agcIxhJnYhpHICW8ZzOcbgUGbw9mcrBSasl2doNGIqVGdgQ2Tg4ShETnchdHdvBSmEvmejVGdwFGICWca3FGdz9megkGI3ASdklJx6JHI6BSarJXZ8WcYzFGcgEGbkBSeulncpB3chBigFH2a1p3Ug4icht2cPBigFXIxpp3dgo3Y1x2S+AHP",
   "facts": "=0lIuAzM6IDMg8GIv5WYk9GcgkJx0FmYyVGSiwiIuEmblxEIhJYxhJnYhpHIZSMdyVGcvtGIsIXYrN3TgIYxFSca6dHIptmejVGdwFGIvRGI6NWdstkIsIiLh5WaiF2UgoTYj1WYCW8Sg4icht2cPBCL6NXdlRWYUBiO5p3Yp5mbvJHdTBiLv5WdyJEIsEmblxEI6kmbuVWatVmeyBFIuEWakFmTgwya5JHdhBFIsEmbvdXSgoTauxWZ0VmeSJyW"
  },
  "4": {
   "t": "Wózek numer siedem",
   "story": "<p>Po lądowaniu celnicy zaplombowali wózek numer siedem. Załoga trzymała w nim prywatne drobiazgi, każdy w swojej szufladzie.</p><p>Szuflad było osiem. W każdej leżał jeden przedmiot i jeden pasek papieru. Paski wycięto z tej samej kartki, zapisanej drobnym pismem Dahla. Na każdym była jedna tajemnica, bez nazwiska.</p><p>Ktoś znalazł czas, żeby rozdać je właścicielom. Każdy pasek trafił do szuflady osoby, której dotyczył.</p>",
   "rules": [
    "Szuflady mają numery od 1 (na samej górze) do 8 (na samym dole). „Wyżej” znaczy: niższy numer.",
    "Każda szuflada ma jedną osobę, jeden przedmiot, jedną plombę i jedną tajemnicę. Nic się nie powtarza.",
    "Klucz leżał w szufladzie osoby, która go wzięła. Pusta koperta leżała w szufladzie osoby, która ją zabrała. To wiesz z etapu III.",
    "„Gdzieś między” nie znaczy „tuż obok”. Kolejność skrajnych szuflad jest dowolna.",
    "„Różnica numerów” liczona jest w dowolną stronę.",
    "Kilka poszlak nazywa ludzi przez to, co robili tej nocy. Pomogą ustalenia z poprzednich etapów."
   ],
   "clues": [
    "Tajny ślub leżał gdzieś między białą plombą a szufladą osoby, która o 01:50 była z Dahlem sam na sam.",
    "Różnica numerów zapalniczki i szuflady osoby, która o 02:50 była z Dahlem sam na sam, wynosi 4.",
    "Talia kart leżała gdzieś między zieloną a czarną plombą.",
    "Różnica numerów szuflady kłamcy i zatajonego wypadku wynosi 5.",
    "Numery szuflady z zapalniczką i szuflady Iwony dają w sumie 9.",
    "Gwizdek leżał wyżej niż pusta koperta.",
    "Żółta plomba była gdzieś między tajnym ślubem a kluczem do apteczki.",
    "Różnica numerów zielonej i niebieskiej plomby wynosi 5.",
    "Szara plomba była gdzieś między podrobionymi badaniami a szufladą Tadeusza.",
    "Talii kart nie było pod białą plombą.",
    "Numer szuflady z gwizdkiem jest dwa razy większy niż numer szuflady z zapalniczką.",
    "Szuflada osoby, która o 02:14 była w garderobie, zatajony wypadek i biała plomba to trzy różne szuflady.",
    "Numery drugiego etatu i szuflady Nadii są oba parzyste albo oba nieparzyste.",
    "Różnica numerów czerwonej i czarnej plomby wynosi 3.",
    "Różnica numerów tajnego ślubu i rękawiczki wynosi 3.",
    "Gwizdek i krewny w zarządzie leżeli w sąsiednich szufladach.",
    "Różnica numerów filiżanki i handlu grafikami wynosi 4.",
    "Rękawiczka leżała bezpośrednio nad pustą kopertą.",
    "Niebieska plomba była wyżej niż drugi etat.",
    "Różnica numerów filiżanki i długów karcianych wynosi 2.",
    "Czarna plomba była wyżej niż fioletowa.",
    "Numer tajnego ślubu jest dwa razy większy niż numer szarej plomby."
   ],
   "done": "+A3L84Seu9mcXBSeulmYhNFIhRWYsZWd6NHIvRlPwxjPw9CPu0JgiXWarNnchtWZsBSYp5WYkFmYgUmbvlmYvJHZvBnnAKOI6sWZzFGcgoWZp5GIr9mYPBiLZS8a6NXYwFGIFS8dvt2dpx2mFDydgEGdZScaul2dvBCLFSsYt9GbwBShE72bsVWa6BCZvBHIsUmeyN7wnBial1WYzBSYuBSYCWcY8WcZsBSYr5WY8WcaslmR+AHP",
   "facts": "dJiL0FGdlBSanVnckBCLhd3b0VGbvlmZgwSY0JXZw92agEGdzVHcgwSYuVGTgoDOgEGZhxmZ1p3UiwiIuUWa6RWhErnchpHI3BSeudXZytGIsEmbyFmejBCLhtmejl2dhtWmELHIssWeyRXYQBiO3ASYkFGbmVneTJCLi4yalRWYwl3dgknbvpWY0FmegwSYrNXZpJWZp5GIssWZkpXa3dGIsEmbvdXSgojNgEGZhxmZ1p3UiwiIukWbhtWamFmcnBCblRmbhhGIsEmgFHWaiBCLhtmchRXYsBCLv5WdyJEI6UDIhRWYsZWd6NlIsIiLiVHbbWMI55mahRHIsEmbvdnclp3YgwCdyF2agEWasFGdgwSYpRWYOBiO0ASYkFGbmVneTJCLi4SZuFWajJXYrBSanVngFTGIsEGdCW8sDzbxgwSYrp3Yp5GbhBXY6BCL6NXdlRWYUBiOzASYkFGbmVneTJCLi4ydzO8ayF2ZlpHI0lXblpncwBCLhJXY6NHIso3Y1x2agwicht2cPBiOyASYkFGbmVneTJCLi4SYp5WYkFmYgUmbvlmYvJHZvBHIsEmbvxWZppHIsE2auFGvFnGbpZGIsEmbpJWYTBiOxASYkFGbmVneTJyW"
  },
  "5": {
   "t": "Raport Welca",
   "story": "<p>Raport ma jedną stronę, siedem ustaleń i jeden wniosek. Podpis jest równy, bez zawahania.</p><p>Masz już całą noc: kto gdzie był, kto kłamał i co leżało w szufladach. Dokładnie <b>jedno</b> z siedmiu ustaleń jest fałszywe. Wniosek nie jest ustaleniem, tylko skutkiem.</p>",
   "done": "==gPw9CPu82ZhNWaoNEI3BSb5d3b0JXY0NHIll2chBHI5pncwBSdsVGdvhGI3BSmEn2cgEmb5p3YhpHIhtmejVGdgEmbwlJx0NXYOBiLbWca6RGIvRGIhRXYsBSYu9mcXBSYulmYhNlPwxjPp9CPu0JgibDoCLphiDqwx4JgiDiOtVWard3sDLYxvBCL1NXeyR2bgUWaj9mc3R2bgEmT+Iibi0zczFGbjBSa84DcvwjLHScmEn2dllmekBCajlGIhJYxhlWbgE2a0JXYL5Dc84DcvwjLrVmap5WasBSdp12mF/GI6Byb0lJxpNWe3BCLkFGbmVnezBybkBybu9GvF/mgFr3byBSZyN7w0tGIsk2azFGUg4SYshWYEBSarRnchtGIzlnck9GIvRHIhdWdyREIuE2YsV2Vg4SQgEGdu92ag82Zl5GdhdXeyBHI6BSaqNnblBHI1t2byBigFP7wwBigFHGdz9GZgMXaMBya5JHdhBFI1lmbllmbs92d6BybwBSZp5GZvdWe0BSY3RGI6U3dlxWZ6JHcgQ2sDf3bkByb0BSY6N3dyVWaQBiLll2cpB3cgcHIh1GIllmbgg2Y5J3sDT3agwSe6NWZ6JHIll2dkBSZ6NmezVmag8GdZScawlneyBHIptmejVGdg8GR+AHP+A3L84ybud3sDLHIFScauBCZvBHIZScazBigFH2cpBHZvBHIpBSZp12bkFWa3tZxgkJxkdXYyBXZp5GICWcYzlGch5EIucIxpxWet9Gcg0WauBydgkJxpNHICW8ZzOcbgUWauBSagkHVg82YgIHdzVmalJHItF2cg4WZ0BShEL2bzBCZlpncwBigFHWatByYsV2Vg4Sb1lWblJHcgUWazFGbrBydgIYxhR3cgsWeyRXYQBCMzojMwAyTg4iNgIXZtVnbgUWauVGbhR3c1BybCWceiBSZ3lnezJYxhZkPwxjPw9CPukGcbWMIHS8mF/2ZgUGvFDCL55WYu92alpncwBCLzlGTgsWeyRXYQBSblN2brBybnBigFnncrlneyBHIqVWaupbxzOMcgQXdulWbgEWajtZxllmekF2dEBiLZSMdhJmclhGI11GIhJYxhR2bwBCMzojMwAyTg4Sdr5We6N2bwR2bgUWaulmYhtGI3BybnVWauBSYuBSYCWcYrVmejBCNxojMwAyT+AHP+A3L84SZjpWaulGbgoWZuRWZqBydgwSZjRnchtGIqVmavd3cgEmbg8GdgIYxhlWbgwGahREIucIxyFGcvBSYrlHdvRGI11WZ6NGIsEGd5BHIllmbgQ3ap5GI1t2by1mgFP7wwBydg8mYgwSezpWZyBSZuN2buBSYCWcYyJGIpBCLCWcai9mck9GcgoWZqBymF/GdrBSZyN7w0tGIsg2YhlmbhRWYiBSYuBSYCWcY0FGbgU3avJHIk9EIuoWZ6J3bnBiehJ3bjBSYCWcYppHZpdHIh52bydFIh5WaiF2U+AHP"
  }
 },
 "find": [
  "O 02:14 w klasie biznes nie było nikogo z załogi.",
  "W żadnej z sześciu chwil Nadia i Bruno nie byli w tej samej strefie.",
  "Osoba, która wzięła klucz do apteczki, kłamie wyłącznie wtedy, gdy mówi o sobie.",
  "Szuflada osoby, która zabrała kopertę, miała fioletową plombę.",
  "Świadek, który skłamał w każdym zdaniu, był o 03:10 w kuchni środkowej.",
  "W chwili, gdy podano herbatę, Patryk Lis był w kabinie odpoczynku.",
  "Zapalniczka leżała bezpośrednio nad talią kart."
 ],
 "concl": "Wniosek: herbatę z kroplami podał steward Patryk Lis. Wnoszę o rozwiązanie umowy ze skutkiem natychmiastowym. A. Welc",
 "sol": "=0XfiYjI6IybuJCLiEWauFGZhJmI6ISeodnIsISMiojIyRmIsISMiojIuVGa3JCLiMlI6IybodnI7pjI1ICL9JCdhRXZiojI4U2ciwiIhd3b0VGbvlmZiojI4wGciwiIhRnclB3brJiOigDdpJCLiwkI6ICOz9mIsISeudXZytmI6IyNlNnIsISYuJXY6NmI6IyNsBnIsISYrp3YpdXYrVmciojI3QXaiwiIQJiOiczcvJCLisWZkFGc5dnI6IiNlNnIsISYrNXZpJWZp5mI6IiNsBnIsIyalRmepd3ZiojI2QXaiwiIJJiOiYzcvJCLik2apZWYydmI6ISNlNnIsISYsFWaiJiOiUDbwJCLiE2ayFGdhxmI6ISN0lmIsIiQiojI1M3biwiIiVHbzJiOiQTZzJCLiEmbvdnclp3YiojI0wGciwiI5RnchtmI6ICN0lmIsIiTiojI0M3biwiIkJXY6FGaiojIzU2ciwiIhRHbvpnI6IyMsBnIsISYrp3Yp5GbhBXY6JiOiMDdpJCLiQlI6IyMz9mIsISarJXYnVmeiojIyU2ciwiIhJXY6NnI6IiMsBnIsIiejVHbrJiOiIDdpJCLi8kI6IiMz9mIsISYp5WYkFmYiojIxU2ciwiIh52bsVWa6JiOiEDbwJCLiE2auFmepxWamJiOiEDdpJCLiMlI6ISMz9mI7pjI0ICL9JCTiojIFJCLi8kI6ISQiwiIxIiOigkIsICWiojICRnIsIyUiojIPRnIsIiUiojIORnIsIiUiojIQRnIsIySiojITRnIsICWiojIMRnIsIyUiojIURnIsIiUiojIJRnI7pjIzICL9JyQiojI1clIsIyQiojI0clIsIyQiojIzclIsIiQiojIyclIsIiQiojIxclIsIiQiojIwclIsIiUiojI1IkIsISRiojI0IkIsIiWiojIzIkIsIiWiojIyIkIsIiWiojIxIkIsIiWiojIwIkIsIiWiojI18kIsIiWiojI08kIsIiWiojIz8kIsISRiojIy8kIsISRiojIx8kIsISTiojIw8kIsISRiojI14kIsIiWiojI04kIsISRiojIz4kIsISRiojIy4kIsISTiojIx4kIsISRiojIw4kIsIyQiojI1AlIsIyQiojI0AlIsIiUiojIzAlIsISRiojIyAlIsISRiojIxAlIsIiWiojIwAlIsISTiojI1MlIsIiUiojI0MlIsIyQiojIzMlIsIyQiojIyMlIsIiUiojIxMlIsIiUiojIwMlIsIySiojI1wkIsIyRiojI0wkIsIySiojIzwkIsIyRiojIywkIsIySiojIxwkIsIiQiojIwwkIsIiQiojI1QlIsIiUiojI0QlIsISTiojIzQlIsIiUiojIyQlIsIiQiojIxQlIsIiQiojIwQlIsIyQiojI1kkIsIiQiojI0kkIsIiQiojIzkkIsIySiojIykkIsIySiojIxkkIsIyRiojIwkkI7pjIyICL9JCNtkjI6IiQiwiI20COiojIQJCLiMTL3IiOi4kIsIyNtYjI6IyTiwiIx0SNiojITJCLiITL0IiOiQlIsICOtMjI6IyViwiIw0iMiojIMJCLiUTLxIiOikkI7pjIxIye",
 "hints": "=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ISMPJyWs0lIDJCLiAzTisFLdJySiwiIw8kIbxSXickIsICMPJyWs0lILJCLiUjTisFLdJyRiwiI14kIbxSXi0kIsICNOJyWs0lILJCLiQjTisFLdJyRiwiI04kIbxSXiMkIsIyMOJyWs0lICJCLiMjTisFLdJySiwiIz4kIbxSXickIsIyMOJyWs0lIaJCLiIjTisFLdJSTiwiIy4kIbxSXiIlIsIiMOJyWs0lIDJCLiIjTisFLdJiQiwiIy4kIbxSXiskIsIiMOJyWs0lIHJCLiIjTisFLdJyQiwiIx4kIbxSXiIkIsISMOJyWs0lILJCLiEjTisFLdJyRiwiIx4kIbxSXiMkIsICMOJyWs0lILJCLiAjTisFLdJyRiwiIw4kIbxSXiskIsISNQJyWs0lIHJCLiUDUisFLdJSTiwiI0AlIbxSXiskIsICNQJyWs0lIHJCLiQDUisFLdJyQiwiIzAlIbxSXiIkIsIyMQJyWs0lILJCLiMDUisFLdJyRiwiIzAlIbxSXiolIsIiMQJyWs0lINJCLiIDUisFLdJiUiwiIyAlIbxSXiMkIsIiMQJyWs0lICJCLiIDUisFLdJySiwiIyAlIbxSXickIsIiMQJyWs0lIDJCLiEDUisFLdJiQiwiIxAlIbxSXiskIsISMQJyWs0lIHJCLiEDUisFLdJyQiwiIwAlIbxSXiskIsICMQJyWs0lIHJCLiADUisFLdJiWiwiI1MlIbxSXiUkIsISNTJyWs0lILJCLiUzUisFLdJyRiwiI1MlIbxSXiolIsICNTJyWs0lINJCLiQzUisFLdJySiwiI0MlIbxSXickIsICNTJyWs0lIaJCLiMzUisFLdJSRiwiIzMlIbxSXi0kIsIyMTJyWs0lICJCLiMzUisFLdJySiwiIzMlIbxSXickIsIyMTJyWs0lIaJCLiIzUisFLdJSRiwiIyMlIbxSXi0kIsIiMTJyWs0lISJCLiIzUisFLdJiQiwiIyMlIbxSXiskIsIiMTJyWs0lIHJCLiIzUisFLdJiWiwiIxMlIbxSXiUkIsISMTJyWs0lINJCLiEzUisFLdJyQiwiIxMlIbxSXiskIsISMTJyWs0lIHJCLiEzUisFLdJiWiwiIwMlIbxSXiMkIsICMTJyWs0lILJCLiAzUisFLdJyRiwiIwMlIbxSXiolIsISNMJyWs0lIFJCLiUDTisFLdJSTiwiI1wkIbxSXiIlIsISNMJyWs0lIDJCLiUDTisFLdJiQiwiI1wkIbxSXickIsISNMJyWs0lIaJCLiQDTisFLdJSRiwiI0wkIbxSXi0kIsICNMJyWs0lISJCLiQDTisFLdJyQiwiI0wkIbxSXiIkIsICNMJyWs0lILJCLiQDTisFLdJiWiwiIzwkIbxSXiUkIsIyMMJyWs0lINJCLiMDTisFLdJiUiwiIzwkIbxSXiMkIsIyMMJyWs0lICJCLiMDTisFLdJyRiwiIzwkIbxSXiolIsIiMMJyWs0lIFJCLiIDTisFLdJSTiwiIywkIbxSXiIlIsIiMMJyWs0lIDJCLiIDTisFLdJiQiwiIywkIbxSXiskIsIiMMJyWs0lIaJCLiEDTisFLdJSRiwiIxwkIbxSXi0kIsISMMJyWs0lISJCLiEDTisFLdJyQiwiIxwkIbxSXiIkIsISMMJyWs0lIHJCLiEDTisFLdJiWiwiIwwkIbxSXiUkIsICMMJyWs0lINJCLiADTisFLdJiUiwiIwwkIbxSXiMkIsICMMJyWs0lILJCLiADTisFLdJySiwiI1QlIbxSXickIsISNUJyWs0lINJCLiQDVisFLdJySiwiI0QlIbxSXickIsICNUJyWs0lIaJCLiMDVisFLdJiQiwiIzQlIbxSXiskIsIyMUJyWs0lIHJCLiMDVisFLdJiWiwiIyQlIbxSXiUkIsIiMUJyWs0lINJCLiIDVisFLdJyQiwiIyQlIbxSXiIkIsIiMUJyWs0lILJCLiIDVisFLdJyRiwiIyQlIbxSXiolIsISMUJyWs0lIDJCLiEDVisFLdJySiwiIxQlIbxSXickIsISMUJyWs0lIDJCLiADVisFLdJySiwiIwQlIbxSXickIsICMUJyWs0lIaJCLiUTSisFLdJSRiwiI1kkIbxSXiskIsISNJJyWs0lIHJCLiUTSisFLdJiWiwiI0kkIbxSXiUkIsICNJJyWs0lINJCLiQTSisFLdJySiwiI0kkIbxSXickIsICNJJyWs0lIaJCLiMTSisFLdJSRiwiIzkkIbxSXi0kIsIyMJJyWs0lISJCLiMTSisFLdJyQiwiIzkkIbxSXiskIsIyMJJyWs0lIHJCLiMTSisFLdJiWiwiIykkIbxSXiUkIsIiMJJyWs0lINJCLiITSisFLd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"
}};
