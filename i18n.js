(function () {
  const STORAGE_KEY = 'aure_lang';
  const SUPPORTED = ['pl', 'en', 'uk'];

  // Exact text node translations (Polish -> EN / UA) for repeated labels & badges
  const PHRASE_MAP = {
    en: {
      // Top bar & Nav
      'Warszawa i okolice, woj. mazowieckie': 'Warsaw area, Masovian Voivodeship',
      'Hodowla FCI • ZKwP': 'Kennel FCI • ZKwP',
      'O hodowli': 'About',
      'Nasze psy': 'Our Dogs',
      'Mioty & Rodowody': 'Litters & Pedigrees',
      'Szczenięta': 'Puppies',
      'Badania DNA': 'DNA Tests',
      'O rasie': 'Breed',
      'Wyprawka': 'Puppy Pack',
      'Ankieta & Kontakt': 'Apply & Contact',
      'Zobacz szczenięta': 'View Puppies',

      // Hero
      'ZKwP Oddział Warszawa • FCI 95/2022': 'ZKwP Warsaw Branch • FCI 95/2022',
      'Domowa Hodowla Owczarków Australijskich Typu Amerykańskiego': 'Home Kennel of American-Type Australian Shepherds',
      'Pasja, miłość i profesjonalizm. Hodujemy zdrowe, zrównoważone owczarki australijskie o wybitnych rodowodach międzynarodowych i kompleksowych badaniach genetycznych.': 'Passion, love, and professionalism. We breed healthy, well-balanced Australian Shepherds with outstanding international pedigrees and comprehensive genetic testing.',
      'Poznaj Rodziców (Psy)': 'Meet the Parents',
      '95/2022 Rejestracja': '95/2022 Registration',
      'Nr 5608/A Warszawa': 'No. 5608/A Warsaw',
      'Czysty panel DNA': 'Clear DNA Panel',
      'Stawy wolne od dysplazji': 'Dysplasia-Free Joints',

      // About
      'Domowa hodowla': 'Home kennel',
      'Wychowanie z ludźmi i dziećmi': 'Raised with people and children',
      'O naszej hodowli': 'About our kennel',
      'Gwarancja 100% czystości rasy': '100% guaranteed pure breed',
      'Testy DNA & RTG': 'DNA & X-Ray Tests',
      'HD-A/A, ED-0/0, oczy czyste': 'HD-A/A, ED-0/0, eyes clear',
      'Edukacja & Socjalizacja': 'Education & Socialization',
      'Pewne siebie, zrównoważone szczenięta': 'Confident, well-balanced puppies',
      'Dożywotnie wsparcie': 'Lifetime support',
      'Pomoc hodowcy na każdym etapie': 'Breeder guidance at every stage',

      // Parents
      'Stado Hodowlane • Rodzice': 'Breeding Stock • Parents',
      'Oficjalne dane ze skojarzeń i rodowodów Aure Le Shepherd FCI. Każdy rodzic posiada udokumentowane pochodzenie wielopokoleniowe oraz pełny profil badań zdrowotnych.': 'Official pairing and pedigree data from Aure Le Shepherd FCI. Every parent has documented multi-generation ancestry and a full health testing profile.',
      'Wszyscy Rodzice': 'All Parents',
      '♂ Reproduktory (Ojcowie)': '♂ Sires (Fathers)',
      '♀ Suki Hodowlane (Matki)': '♀ Dams (Mothers)',
      '♂ Ojciec / Reproduktor': '♂ Sire / Stud',
      '♂ Ojciec / Import Francja': '♂ Sire / Import France',
      '♀ Matka / Suka Hodowlana': '♀ Dam / Breeding Female',
      'Prestiżowa Linia': 'Prestigious Line',
      'Black Tricolor • Typ Amerykański': 'Black Tricolor • American Type',
      'Black Tricolor • Import z Francji': 'Black Tricolor • Imported from France',
      'Red Tricolor • Suka Założycielska': 'Red Tricolor • Foundation Dam',
      'Merle • Wybitna Linia Mateczna': 'Merle • Outstanding Dam Line',
      'Blue Merle • Typ Amerykański': 'Blue Merle • American Type',
      'Rodowód FCI (Linie Przodków):': 'FCI Pedigree (Ancestor Lines):',
      'Rodowód FCI (Linie Francuskie & USA):': 'FCI Pedigree (French & USA Lines):',
      'Rodowód FCI:': 'FCI Pedigree:',
      'Ojciec:': 'Sire:',
      'Matka:': 'Dam:',
      'Biodra / Łokcie': 'Hips / Elbows',
      'Certyfikat Oczu': 'Eye Certificate',
      'Badanie Oczu': 'Eye Exam',
      'DNA Oczy & Zaćma': 'DNA Eyes & Cataract',
      'DNA Oczy': 'DNA Eyes',
      'DNA Zaćma & Oczy': 'DNA Cataract & Eyes',
      'Panel Genetyczny': 'Genetic Panel',
      'Panel DNA Oczy': 'DNA Eye Panel',
      'Układ Nerwowy': 'Nervous System',
      'Mielopatia DM': 'Myelopathy DM',
      'MDR1 Wrażliwość': 'MDR1 Sensitivity',
      'MDR1 -/- (zbadany)': 'MDR1 -/- (tested)',
      'MDR +/+ (czysty)': 'MDR +/+ (clear)',
      'DM1A +/+ (czysty)': 'DM1A +/+ (clear)',
      'Egzamin Pasterski': 'Herding Test',
      'Test Pasterski': 'Herding Test',
      'Genotyp Umaszczenia': 'Coat Genotype',
      'Dodatkowe Loci': 'Additional Loci',
      'Socjalizacja': 'Socialization',
      'Domowy charakter': 'Family temperament',
      'Umaszczenie': 'Coat Color',
      'Zobacz plakat rodowodu miotu': 'View litter pedigree poster',
      '2 zdjęcia': '2 photos',
      '3 zdjęcia': '3 photos',
      '4 zdjęcia': '4 photos',
      '5 zdjęć': '5 photos',

      // Posters
      'Oficjalne Plakaty Miotów': 'Official Litter Posters',
      'Oto oryginalne grafiki hodowlane Aure Le Shepherd FCI. Kliknij na dowolny plakat, aby otworzyć go w pełnym powiększeniu i przeanalizować wszystkie pokolenia przodków oraz certyfikaty rodziców.': 'Original breeding graphics from Aure Le Shepherd FCI. Click any poster to open it full size and inspect all generations of ancestors and parent certificates.',
      '6 piesków & 2 suczki • FCI': '6 males & 2 females • FCI',
      '3 suczki Red Tri • 2 suczki Black Tri • 1 piesek Black Tri': '3 Red Tri females • 2 Black Tri females • 1 Black Tri male',
      '3 pieski Black Tri • 2 pieski Red Tri • 1 suczka Red Merle': '3 Black Tri males • 2 Red Tri males • 1 Red Merle female',
      '4 pieski & 6 suczek: Red Merle, Blue Merle, Red Tri, Black Tri': '4 males & 6 females: Red Merle, Blue Merle, Red Tri, Black Tri',
      'Powiększ plakat rodowodu': 'Enlarge pedigree poster',

      // Puppies
      'Galeria Szczeniąt': 'Puppy Gallery',
      'Każde szczenię z naszych miotów jest starannie socjalizowane i wychowywane z miłością. Filtruj według płci oraz maści, a jeśli maluch skradnie Twoje serce — kliknij "Zapytaj".': 'Every puppy from our litters is carefully socialized and raised with love. Filter by sex and coat color, and if a puppy steals your heart — click "Inquire".',
      'Wszystkie Szczenięta': 'All Puppies',
      'Pieski ♂': 'Males ♂',
      'Suczki ♀': 'Females ♀',
      '♂ Piesek 1': '♂ Male 1',
      '♂ Piesek 2': '♂ Male 2',
      '♂ Piesek 3': '♂ Male 3',
      '♂ Piesek 4': '♂ Male 4',
      '♂ Piesek 5': '♂ Male 5',
      '♂ Piesek 6': '♂ Male 6',
      '♀ Suczka 1': '♀ Female 1',
      '♀ Suczka 2': '♀ Female 2',
      'Piesek 1': 'Male 1',
      'Piesek 2': 'Male 2',
      'Piesek 3': 'Male 3',
      'Piesek 4': 'Male 4',
      'Piesek 5': 'Male 5',
      'Piesek 6': 'Male 6',
      'Suczka 1': 'Female 1',
      'Suczka 2': 'Female 2',
      'Postawa wystawowa': 'Show stance',
      'Cudowny wyraz': 'Sweet expression',
      'Błękitne plamki': 'Blue speckles',
      'Cudowny maluszek': 'Adorable little boy',
      'Czysta słodycz': 'Pure sweetness',
      'Zapytaj': 'Inquire',

      // Health
      'Profilaktyka i Odpowiedzialność': 'Prevention & Responsibility',
      'Stawy Biodrowe (HD) i Łokciowe (ED)': 'Hip (HD) and Elbow (ED) Joints',
      'RTG potwierdzone przez uprawnionych lekarzy weterynarii ZKwP. Wszystkie psy mają wynik HD-A i ED-0/0.': 'X-rays certified by authorized ZKwP veterinarians. All dogs are scored HD-A and ED-0/0.',
      'Oczy: CEA, PRA-prcd, Zaćma HSF4': 'Eyes: CEA, PRA-prcd, HSF4 Cataract',
      'Badania genetyczne DNA wykluczające anomalie oczu collie, postępujący zanik siatkówki oraz zaćmę dziedziczną.': 'DNA genetic testing ruling out collie eye anomaly, progressive retinal atrophy, and hereditary cataract.',
      'CLEAR / CZYSTE': 'CLEAR',
      'Mutacja genu MDR1 (Wrażliwość na leki)': 'MDR1 Gene Mutation (Drug Sensitivity)',
      'Status genu oporności wielolekowej zbadany u każdego rodzica. Właściciele otrzymują pełną informację.': 'Multidrug resistance gene status tested in every parent. Owners receive full documentation.',
      'ZBADANY STATUS': 'TESTED STATUS',
      'Oficjalny egzamin predyspozycji pasterskich FCI zdany z najwyższą oceną EXCELLENT!': 'Official FCI Natural Herding Aptitude Test passed with the highest EXCELLENT rating!',
      'Gwarancja Zdrowia': 'Health Guarantee',
      'Kupując szczenię w Aure Le Shepherd otrzymujesz pełną dokumentację weterynaryjną, wyniki badań genetycznych rodziców oraz pisemną umowę kupna-sprzedaży z gwarancją pochodzenia.': 'When you bring home a puppy from Aure Le Shepherd, you receive full veterinary documentation, parent genetic test results, and a written purchase agreement guaranteeing pedigree.',

      // Breed
      'O Rasie': 'About the Breed',
      'Aussie to pies o niezwykłej inteligencji, oddaniu człowiekowi i wszechstronnych zdolnościach. Sprawdź, czy ta wspaniała rasa pasuje do Twojego stylu życia.': 'The Aussie is a dog of extraordinary intelligence, devotion to people, and versatile abilities. See if this wonderful breed fits your lifestyle.',
      'Niezwykła Inteligencja': 'Extraordinary Intelligence',
      'Owczarki australijskie uczą się błyskawicznie i uwielbiają współpracę z człowiekiem (tzw. "will to please"). Świetnie odnajdują się w sportach kynologicznych: agility, frisbee, obedience czy pasieniu.': 'Australian Shepherds learn fast and love working with people ("will to please"). They excel in dog sports: agility, frisbee, obedience, and herding.',
      'Typ Amerykański': 'American Type',
      'Psy z naszej hodowli reprezentują ceniony typ amerykański: mocną kość, piękną, obfitą szatę, wyrazistą głowę i harmonijny, elegancki ruch o niesamowitej dynamice.': 'Our dogs represent the prized American type: strong bone, rich abundant coat, expressive head, and harmonious, elegant, dynamic movement.',
      'Wierny Przyjaciel Rodziny': 'Loyal Family Friend',
      'Mocno przywiązuje się do swoich opiekunów, wspaniale dogaduje się z dziećmi oraz innymi zwierzętami domowymi. Odpowiednio wybiegany i stymulowany umysłowo, w domu jest oazą spokoju.': 'Deeply devoted to its family, gets along wonderfully with children and other pets. With proper exercise and mental stimulation, it is calm and relaxed indoors.',

      // Offer
      'Standard Aure Le Shepherd': 'Aure Le Shepherd Standard',
      'Dbamy o każdy detal, aby zmiana domu była dla malucha i nowych właścicieli bezstresowa i pełna radości.': 'We take care of every detail so the transition to a new home is stress-free and joyful for both the puppy and its new family.',
      'Metryka FCI / ZKwP': 'FCI / ZKwP Birth Certificate',
      'Oficjalny dokument uprawniający do wyrobienia międzynarodowego rodowodu FCI honorowanego na całym świecie.': 'Official document entitling you to register an international FCI pedigree recognized worldwide.',
      'Mikrochip & Baza': 'Microchip & Registry',
      'Zarejestrowany numer mikrochip zgodny z normami ISO, wpisany do ogólnopolskiej i europejskiej bazy danych.': 'ISO-compliant registered microchip number recorded in national and European databases.',
      'Książeczka Zdrowia': 'Health Booklet',
      'Komplet szczepień stosownych do wieku, regularne odrobaczenia oraz przegląd miotu wykonany przez komisję ZKwP.': 'Age-appropriate vaccinations, regular deworming, and an official litter inspection by the ZKwP commission.',
      'Bogata Wyprawka': 'Generous Puppy Pack',
      'Zapas karmy super-premium na start, kocyk z zapachem mamy, zabawki, gryzaki oraz poradnik pielęgnacji i wychowania.': 'Starter supply of super-premium food, blanket with mom\'s scent, toys, chews, and a care & training guide.',

      // FAQ
      'Częste pytania': 'FAQ',
      'Jak wygląda proces rezerwacji szczenięcia?': 'How does the puppy reservation process work?',
      'Pierwszym krokiem jest kontakt telefoniczny, mailowy lub przez formularz. Chcemy poznać przyszłych właścicieli, ich tryb życia i oczekiwania względem psa. Po wstępnej akceptacji podpisujemy umowę rezerwacyjną i wpłacany jest zadatek, gwarantujący wybór szczenięcia z danego miotu.': 'The first step is contacting us by phone, email, or the application form. We like to get to know future owners, their lifestyle, and expectations. After initial approval, we sign a reservation agreement and a deposit secures your pick from the litter.',
      'W jakim wieku szczenię może opuścić hodowlę?': 'At what age can a puppy leave the kennel?',
      'Szczenięta opuszczają naszą hodowlę po ukończeniu 8. tygodnia życia. Są wtedy po formalnym przeglądzie miotu przez sędziego ZKwP, zaszczepione, kilkukrotnie odrobaczone i zaczipowane. Dla szczeniąt wyjeżdżających za granicę organizujemy wyrobienie paszportu i niezbędne szczepienia przeciwko wściekliźnie.': 'Puppies leave our kennel after reaching 8 weeks of age. By then they have passed the official ZKwP litter inspection, are vaccinated, dewormed multiple times, and microchipped. For puppies traveling abroad, we arrange a pet passport and required rabies vaccinations.',
      'Czy owczarek australijski nadaje się do mieszkania w bloku?': 'Is an Australian Shepherd suitable for an apartment?',
      'Jak najbardziej! Dla owczarka australijskiego najważniejszy jest czas spędzony z właścicielem i aktywność umysłowa oraz fizyczna, a nie metraż lokalu. Nawet pies z dużym ogrodem potrzebuje codziennych spacerów poza posesję i ciekawych zadań.': 'Absolutely! What matters most to an Australian Shepherd is quality time with its owner along with mental and physical activity — not floor space. Even a dog with a big yard still needs daily walks outside and engaging tasks.',
      'Czy pomagacie nowym opiekunom po zakupie?': 'Do you support new owners after adoption?',
      'Tak, oferujemy dożywotni kontakt i doradztwo hodowlane. Służymy radą w kwestiach żywienia, pielęgnacji szaty, zdrowia, wychowania oraz przygotowania psa do wystaw kynologicznych.': 'Yes, we offer lifetime contact and breeder guidance. We are always happy to advise on nutrition, coat care, health, training, and preparing your dog for conformation shows.',

      // Contact
      'Kontakt Bezpośredni': 'Direct Contact',
      'Zapraszamy do kontaktu telefonicznego, przez WhatsApp lub wiadomość e-mail. Z przyjemnością odpowiemy na wszystkie pytania dotyczące rasy i dostępnych szczeniąt.': 'Feel free to reach out by phone, WhatsApp, or email. We will gladly answer all your questions about the breed and available puppies.',
      'Telefon / WhatsApp': 'Phone / WhatsApp',
      'Adres E-mail': 'Email Address',
      'Lokalizacja': 'Location',
      'Warszawa & okolice, woj. mazowieckie, Polska': 'Warsaw area, Masovian Voivodeship, Poland',
      'Zadzwoń teraz': 'Call Now',
      'Napisz na WhatsApp': 'Message on WhatsApp',
      'Oficjalna Ankieta Rezerwacji • FCI': 'Official Reservation Application • FCI',
      'Wypełnij poniższą ankietę dla przyszłych właścicieli. Odpowiedzi pozwolą nam lepiej poznać Twoje oczekiwania i dobrać idealne szczenię z naszej hodowli.': 'Fill out the application below for prospective owners. Your answers help us understand your expectations and match you with the ideal puppy.',
      'Otwórz w nowej karcie': 'Open in new tab',
      'Ładowanie formularza aplikacji...': 'Loading application form...',
      'Otwórz formularz Google Forms': 'Open Google Forms',

      // Footer
      'Domowa hodowla owczarków australijskich typu amerykańskiego zarejestrowana w Związku Kynologicznym w Polsce (ZKwP Oddział Warszawa, nr rej. 5608/A) oraz Fédération Cynologique Internationale (FCI nr rej. 95/2022).': 'Home kennel of American-type Australian Shepherds registered with the Polish Kennel Club (ZKwP Warsaw Branch, reg. no. 5608/A) and Fédération Cynologique Internationale (FCI reg. no. 95/2022).',
      'Hodowcy: Svitlana & Oleg': 'Breeders: Svitlana & Oleg',
      'Nawigacja': 'Navigation',
      'O nas': 'About Us',
      'Nasze psy (Rodzice)': 'Our Dogs (Parents)',
      'Dostępne szczenięta': 'Available Puppies',
      'Wyniki badań DNA': 'DNA Test Results',
      'Co otrzymujesz': 'What\'s Included',
      'Ankieta (Application)': 'Application Form',
      'Media & Kontakt': 'Media & Contact',
      'Warszawa / woj. mazowieckie, Polska': 'Warsaw / Masovian Voivodeship, Poland',
      '© 2021–2026 Aure Le Shepherd FCI • Wszelkie prawa zastrzeżone': '© 2021–2026 Aure Le Shepherd FCI • All rights reserved',
      'Owczarek Australijski': 'Australian Shepherd',
    },

    uk: {
      // Top bar & Nav
      'Warszawa i okolice, woj. mazowieckie': 'Варшава та околиці, Мазовецьке воєводство',
      'Hodowla FCI • ZKwP': 'Розплідник FCI • ZKwP',
      'O hodowli': 'Про розплідник',
      'Nasze psy': 'Наші собаки',
      'Mioty & Rodowody': 'Посліди & Родоводи',
      'Szczenięta': 'Цуценята',
      'Badania DNA': 'ДНК-тести',
      'O rasie': 'Про породу',
      'Wyprawka': 'Посаг',
      'Ankieta & Kontakt': 'Анкета & Контакти',
      'Zobacz szczenięta': 'Дивитись цуценят',

      // Hero
      'ZKwP Oddział Warszawa • FCI 95/2022': 'ZKwP Відділ Варшава • FCI 95/2022',
      'Domowa Hodowla Owczarków Australijskich Typu Amerykańskiego': 'Домашній розплідник австралійських вівчарок американського типу',
      'Pasja, miłość i profesjonalizm. Hodujemy zdrowe, zrównoważone owczarki australijskie o wybitnych rodowodach międzynarodowych i kompleksowych badaniach genetycznych.': 'Пристрасть, любов і професіоналізм. Ми вирощуємо здорових, врівноважених австралійських вівчарок із видатними міжнародними родоводами та повним пакетом генетичних тестів.',
      'Poznaj Rodziców (Psy)': 'Познайомитись із батьками',
      '95/2022 Rejestracja': '95/2022 Реєстрація',
      'Nr 5608/A Warszawa': '№ 5608/A Варшава',
      'Czysty panel DNA': 'Чиста ДНК-панель',
      'Stawy wolne od dysplazji': 'Суглоби без дисплазії',

      // About
      'Domowa hodowla': 'Домашній розплідник',
      'Wychowanie z ludźmi i dziećmi': 'Виховання з людьми та дітьми',
      'O naszej hodowli': 'Про наш розплідник',
      'Gwarancja 100% czystości rasy': '100% гарантія чистоти породи',
      'Testy DNA & RTG': 'ДНК-тести & Рентген',
      'HD-A/A, ED-0/0, oczy czyste': 'HD-A/A, ED-0/0, очі чисті',
      'Edukacja & Socjalizacja': 'Виховання & Соціалізація',
      'Pewne siebie, zrównoważone szczenięta': 'Впевнені, врівноважені цуценята',
      'Dożywotnie wsparcie': 'Довічна підтримка',
      'Pomoc hodowcy na każdym etapie': 'Допомога заводчика на кожному етапі',

      // Parents
      'Stado Hodowlane • Rodzice': 'Племінне поголів\'я • Батьки',
      'Oficjalne dane ze skojarzeń i rodowodów Aure Le Shepherd FCI. Każdy rodzic posiada udokumentowane pochodzenie wielopokoleniowe oraz pełny profil badań zdrowotnych.': 'Офіційні дані в\'язок і родоводів Aure Le Shepherd FCI. Кожен із батьків має документально підтверджене багатопоколінне походження та повний профіль обстежень здоров\'я.',
      'Wszyscy Rodzice': 'Усі батьки',
      '♂ Reproduktory (Ojcowie)': '♂ Плідники (Батьки)',
      '♀ Suki Hodowlane (Matki)': '♀ Племінні суки (Матері)',
      '♂ Ojciec / Reproduktor': '♂ Батько / Плідник',
      '♂ Ojciec / Import Francja': '♂ Батько / Імпорт Франція',
      '♀ Matka / Suka Hodowlana': '♀ Мати / Племінна сука',
      'Prestiżowa Linia': 'Престижна лінія',
      'Black Tricolor • Typ Amerykański': 'Black Tricolor • Американський тип',
      'Black Tricolor • Import z Francji': 'Black Tricolor • Імпорт із Франції',
      'Red Tricolor • Suka Założycielska': 'Red Tricolor • Сука-засновниця',
      'Merle • Wybitna Linia Mateczna': 'Merle • Видатна материнська лінія',
      'Blue Merle • Typ Amerykański': 'Blue Merle • Американський тип',
      'Rodowód FCI (Linie Przodków):': 'Родовід FCI (Лінії предків):',
      'Rodowód FCI (Linie Francuskie & USA):': 'Родовід FCI (Французькі та США лінії):',
      'Rodowód FCI:': 'Родовід FCI:',
      'Ojciec:': 'Батько:',
      'Matka:': 'Мати:',
      'Biodra / Łokcie': 'Стегна / Лікті',
      'Certyfikat Oczu': 'Сертифікат очей',
      'Badanie Oczu': 'Обстеження очей',
      'DNA Oczy & Zaćma': 'ДНК очі & катаракта',
      'DNA Oczy': 'ДНК очі',
      'DNA Zaćma & Oczy': 'ДНК катаракта & очі',
      'Panel Genetyczny': 'Генетична панель',
      'Panel DNA Oczy': 'ДНК-панель очей',
      'Układ Nerwowy': 'Нервова система',
      'Mielopatia DM': 'Мієлопатія DM',
      'MDR1 Wrażliwość': 'MDR1 чутливість',
      'MDR1 -/- (zbadany)': 'MDR1 -/- (протестовано)',
      'MDR +/+ (czysty)': 'MDR +/+ (чистий)',
      'DM1A +/+ (czysty)': 'DM1A +/+ (чистий)',
      'Egzamin Pasterski': 'Пастуший іспит',
      'Test Pasterski': 'Пастуший тест',
      'Genotyp Umaszczenia': 'Генотип забарвлення',
      'Dodatkowe Loci': 'Додаткові локуси',
      'Socjalizacja': 'Соціалізація',
      'Domowy charakter': 'Домашній характер',
      'Umaszczenie': 'Забарвлення',
      'Zobacz plakat rodowodu miotu': 'Переглянути постер родоводу посліду',
      '2 zdjęcia': '2 фото',
      '3 zdjęcia': '3 фото',
      '4 zdjęcia': '4 фото',
      '5 zdjęć': '5 фото',

      // Posters
      'Oficjalne Plakaty Miotów': 'Офіційні постери послідів',
      'Oto oryginalne grafiki hodowlane Aure Le Shepherd FCI. Kliknij na dowolny plakat, aby otworzyć go w pełnym powiększeniu i przeanalizować wszystkie pokolenia przodków oraz certyfikaty rodziców.': 'Оригінальні постери розплідника Aure Le Shepherd FCI. Натисніть на будь-який постер, щоб відкрити його у повному розмірі та переглянути всі покоління предків і сертифікати батьків.',
      '6 piesków & 2 suczki • FCI': '6 хлопчиків & 2 дівчинки • FCI',
      '3 suczki Red Tri • 2 suczki Black Tri • 1 piesek Black Tri': '3 дівчинки Red Tri • 2 дівчинки Black Tri • 1 хлопчик Black Tri',
      '3 pieski Black Tri • 2 pieski Red Tri • 1 suczka Red Merle': '3 хлопчики Black Tri • 2 хлопчики Red Tri • 1 дівчинка Red Merle',
      '4 pieski & 6 suczek: Red Merle, Blue Merle, Red Tri, Black Tri': '4 хлопчики & 6 дівчаток: Red Merle, Blue Merle, Red Tri, Black Tri',
      'Powiększ plakat rodowodu': 'Збільшити постер родоводу',

      // Puppies
      'Galeria Szczeniąt': 'Галерея цуценят',
      'Każde szczenię z naszych miotów jest starannie socjalizowane i wychowywane z miłością. Filtruj według płci oraz maści, a jeśli maluch skradnie Twoje serce — kliknij "Zapytaj".': 'Кожне цуценя з наших послідів дбайливо соціалізується та виховується з любов\'ю. Фільтруйте за статтю й забарвленням, а якщо малюк підкорить ваше серце — натисніть «Запитати».',
      'Wszystkie Szczenięta': 'Усі цуценята',
      'Pieski ♂': 'Хлопчики ♂',
      'Suczki ♀': 'Дівчатка ♀',
      '♂ Piesek 1': '♂ Хлопчик 1',
      '♂ Piesek 2': '♂ Хлопчик 2',
      '♂ Piesek 3': '♂ Хлопчик 3',
      '♂ Piesek 4': '♂ Хлопчик 4',
      '♂ Piesek 5': '♂ Хлопчик 5',
      '♂ Piesek 6': '♂ Хлопчик 6',
      '♀ Suczka 1': '♀ Дівчинка 1',
      '♀ Suczka 2': '♀ Дівчинка 2',
      'Piesek 1': 'Хлопчик 1',
      'Piesek 2': 'Хлопчик 2',
      'Piesek 3': 'Хлопчик 3',
      'Piesek 4': 'Хлопчик 4',
      'Piesek 5': 'Хлопчик 5',
      'Piesek 6': 'Хлопчик 6',
      'Suczka 1': 'Дівчинка 1',
      'Suczka 2': 'Дівчинка 2',
      'Postawa wystawowa': 'Виставкова стійка',
      'Cudowny wyraz': 'Чудовий вираз',
      'Błękitne plamki': 'Блакитні цятки',
      'Cudowny maluszek': 'Чарівний малюк',
      'Czysta słodycz': 'Сама ніжність',
      'Zapytaj': 'Запитати',

      // Health
      'Profilaktyka i Odpowiedzialność': 'Профілактика та відповідальність',
      'Stawy Biodrowe (HD) i Łokciowe (ED)': 'Тазостегнові (HD) і ліктьові (ED) суглоби',
      'RTG potwierdzone przez uprawnionych lekarzy weterynarii ZKwP. Wszystkie psy mają wynik HD-A i ED-0/0.': 'Рентген підтверджений уповноваженими ветеринарами ZKwP. Усі собаки мають результати HD-A та ED-0/0.',
      'Oczy: CEA, PRA-prcd, Zaćma HSF4': 'Очі: CEA, PRA-prcd, катаракта HSF4',
      'Badania genetyczne DNA wykluczające anomalie oczu collie, postępujący zanik siatkówki oraz zaćmę dziedziczną.': 'Генетичні ДНК-тести, що виключають аномалію очей колі, прогресуючу атрофію сітківки та спадкову катаракту.',
      'CLEAR / CZYSTE': 'CLEAR / ЧИСТІ',
      'Mutacja genu MDR1 (Wrażliwość na leki)': 'Мутація гена MDR1 (чутливість до ліків)',
      'Status genu oporności wielolekowej zbadany u każdego rodzica. Właściciele otrzymują pełną informację.': 'Статус гена множинної лікарської стійкості перевірено у кожного з батьків. Власники отримують повну інформацію.',
      'ZBADANY STATUS': 'СТАТУС ПЕРЕВІРЕНО',
      'Oficjalny egzamin predyspozycji pasterskich FCI zdany z najwyższą oceną EXCELLENT!': 'Офіційний іспит FCI із пастуших інстинктів складено з найвищою оцінкою EXCELLENT!',
      'Gwarancja Zdrowia': 'Гарантія здоров\'я',
      'Kupując szczenię w Aure Le Shepherd otrzymujesz pełną dokumentację weterynaryjną, wyniki badań genetycznych rodziców oraz pisemną umowę kupna-sprzedaży z gwarancją pochodzenia.': 'Обираючи цуценя в Aure Le Shepherd, ви отримуєте повну ветеринарну документацію, результати генетичних тестів батьків та письмовий договір із гарантією походження.',

      // Breed
      'O Rasie': 'Про породу',
      'Aussie to pies o niezwykłej inteligencji, oddaniu człowiekowi i wszechstronnych zdolnościach. Sprawdź, czy ta wspaniała rasa pasuje do Twojego stylu życia.': 'Ауссі — це собака надзвичайного інтелекту, відданості людині та різнобічних здібностей. Перевірте, чи пасує ця чудова порода вашому способу життя.',
      'Niezwykła Inteligencja': 'Надзвичайний інтелект',
      'Owczarki australijskie uczą się błyskawicznie i uwielbiają współpracę z człowiekiem (tzw. "will to please"). Świetnie odnajdują się w sportach kynologicznych: agility, frisbee, obedience czy pasieniu.': 'Австралійські вівчарки навчаються блискавично й обожнюють співпрацю з людиною («will to please»). Вони чудово проявляють себе в кінологічних видах спорту: аджиліті, фризбі, обідієнс та пасінні.',
      'Typ Amerykański': 'Американський тип',
      'Psy z naszej hodowli reprezentują ceniony typ amerykański: mocną kość, piękną, obfitą szatę, wyrazistą głowę i harmonijny, elegancki ruch o niesamowitej dynamice.': 'Собаки нашого розплідника представляють цінний американський тип: міцний кістяк, розкішну густу шерсть, виразну голову та гармонійні, елегантні, динамічні рухи.',
      'Wierny Przyjaciel Rodziny': 'Вірний друг родини',
      'Mocno przywiązuje się do swoich opiekunów, wspaniale dogaduje się z dziećmi oraz innymi zwierzętami domowymi. Odpowiednio wybiegany i stymulowany umysłowo, w domu jest oazą spokoju.': 'Щиро прив\'язується до своїх господарів, чудово ладнає з дітьми та іншими домашніми улюбленцями. За достатнього фізичного й розумового навантаження вдома є оазою спокою.',

      // Offer
      'Standard Aure Le Shepherd': 'Стандарт Aure Le Shepherd',
      'Dbamy o każdy detal, aby zmiana domu była dla malucha i nowych właścicieli bezstresowa i pełna radości.': 'Ми дбаємо про кожну деталь, щоб переїзд у новий дім був для малюка та нових власників спокійним і радісним.',
      'Metryka FCI / ZKwP': 'Метрика FCI / ZKwP',
      'Oficjalny dokument uprawniający do wyrobienia międzynarodowego rodowodu FCI honorowanego na całym świecie.': 'Офіційний документ, що дає право на отримання міжнародного родоводу FCI, який визнається в усьому світі.',
      'Mikrochip & Baza': 'Мікрочіп & База',
      'Zarejestrowany numer mikrochip zgodny z normami ISO, wpisany do ogólnopolskiej i europejskiej bazy danych.': 'Зареєстрований номер мікрочіпа стандарту ISO, внесений до національної та європейської баз даних.',
      'Książeczka Zdrowia': 'Ветеринарний паспорт',
      'Komplet szczepień stosownych do wieku, regularne odrobaczenia oraz przegląd miotu wykonany przez komisję ZKwP.': 'Повний комплекс щеплень за віком, регулярна дегельмінтизація та огляд посліду комісією ZKwP.',
      'Bogata Wyprawka': 'Багатий посаг',
      'Zapas karmy super-premium na start, kocyk z zapachem mamy, zabawki, gryzaki oraz poradnik pielęgnacji i wychowania.': 'Запас корму супер-преміум на перший час, пледик із запахом мами, іграшки, смаколики та поради з догляду й виховання.',

      // FAQ
      'Częste pytania': 'Часті запитання',
      'Jak wygląda proces rezerwacji szczenięcia?': 'Як відбувається процес бронювання цуценяти?',
      'Pierwszym krokiem jest kontakt telefoniczny, mailowy lub przez formularz. Chcemy poznać przyszłych właścicieli, ich tryb życia i oczekiwania względem psa. Po wstępnej akceptacji podpisujemy umowę rezerwacyjną i wpłacany jest zadatek, gwarantujący wybór szczenięcia z danego miotu.': 'Першим кроком є зв\'язок телефоном, електронною поштою або через анкету. Ми хочемо познайомитись із майбутніми власниками, їхнім стилем життя та очікуваннями. Після попереднього узгодження підписується договір бронювання і вноситься завдаток.',
      'W jakim wieku szczenię może opuścić hodowlę?': 'У якому віці цуценя може поїхати до нового дому?',
      'Szczenięta opuszczają naszą hodowlę po ukończeniu 8. tygodnia życia. Są wtedy po formalnym przeglądzie miotu przez sędziego ZKwP, zaszczepione, kilkukrotnie odrobaczone i zaczipowane. Dla szczeniąt wyjeżdżających za granicę organizujemy wyrobienie paszportu i niezbędne szczepienia przeciwko wściekliźnie.': 'Цуценята залишають наш розплідник після досягнення 8-тижневого віку — після офіційного огляду ZKwP, щеплень, багаторазової дегельмінтизації та чіпування. Для переїзду за кордон оформлюємо паспорт та щеплення від сказу.',
      'Czy owczarek australijski nadaje się do mieszkania w bloku?': 'Чи підходить австралійська вівчарка для життя у квартирі?',
      'Jak najbardziej! Dla owczarka australijskiego najważniejszy jest czas spędzony z właścicielem i aktywność umysłowa oraz fizyczna, a nie metraż lokalu. Nawet pies z dużym ogrodem potrzebuje codziennych spacerów poza posesję i ciekawych zadań.': 'Звісно! Для австралійської вівчарки найважливіші час із власником, фізична й розумова активність, а не площа житла. Навіть собака з великим подвір\'ям потребує щоденних прогулянок і цікавих занять.',
      'Czy pomagacie nowym opiekunom po zakupie?': 'Чи допомагаєте ви новим власникам після придбання?',
      'Tak, oferujemy dożywotni kontakt i doradztwo hodowlane. Służymy radą w kwestiach żywienia, pielęgnacji szaty, zdrowia, wychowania oraz przygotowania psa do wystaw kynologicznych.': 'Так, ми надаємо довічний зв\'язок і консультаційну підтримку з питань харчування, догляду за шерстю, здоров\'я, виховання та підготовки до виставок.',

      // Contact
      'Kontakt Bezpośredni': 'Прямий контакт',
      'Zapraszamy do kontaktu telefonicznego, przez WhatsApp lub wiadomość e-mail. Z przyjemnością odpowiemy na wszystkie pytania dotyczące rasy i dostępnych szczeniąt.': 'Звертайтесь телефоном, у WhatsApp або на електронну пошту. Ми з радістю відповімо на всі запитання щодо породи та доступних цуценят.',
      'Telefon / WhatsApp': 'Телефон / WhatsApp',
      'Adres E-mail': 'Електронна пошта',
      'Lokalizacja': 'Локація',
      'Warszawa & okolice, woj. mazowieckie, Polska': 'Варшава та околиці, Мазовецьке воєводство, Польща',
      'Zadzwoń teraz': 'Зателефонувати',
      'Napisz na WhatsApp': 'Написати в WhatsApp',
      'Oficjalna Ankieta Rezerwacji • FCI': 'Офіційна анкета бронювання • FCI',
      'Wypełnij poniższą ankietę dla przyszłych właścicieli. Odpowiedzi pozwolą nam lepiej poznać Twoje oczekiwania i dobrać idealne szczenię z naszej hodowli.': 'Заповніть анкету нижче для майбутніх власників. Ваші відповіді допоможуть нам краще зрозуміти ваші очікування та підібрати ідеальне цуценя.',
      'Otwórz w nowej karcie': 'Відкрити в новій вкладці',
      'Ładowanie formularza aplikacji...': 'Завантаження форми анкети...',
      'Otwórz formularz Google Forms': 'Відкрити Google Forms',

      // Footer
      'Domowa hodowla owczarków australijskich typu amerykańskiego zarejestrowana w Związku Kynologicznym w Polsce (ZKwP Oddział Warszawa, nr rej. 5608/A) oraz Fédération Cynologique Internationale (FCI nr rej. 95/2022).': 'Домашній розплідник австралійських вівчарок американського типу, зареєстрований у Кінологічній спілці Польщі (ZKwP Відділ Варшава, № 5608/A) та Міжнародній кінологічній федерації (FCI № 95/2022).',
      'Hodowcy: Svitlana & Oleg': 'Заводчики: Світлана та Олег',
      'Nawigacja': 'Навігація',
      'O nas': 'Про нас',
      'Nasze psy (Rodzice)': 'Наші собаки (Батьки)',
      'Dostępne szczenięta': 'Доступні цуценята',
      'Wyniki badań DNA': 'Результати ДНК-тестів',
      'Co otrzymujesz': 'Що ви отримуєте',
      'Ankieta (Application)': 'Анкета (Application)',
      'Media & Kontakt': 'Соцмережі & Контакти',
      'Warszawa / woj. mazowieckie, Polska': 'Варшава / Мазовецьке воєводство, Польща',
      '© 2021–2026 Aure Le Shepherd FCI • Wszelkie prawa zastrzeżone': '© 2021–2026 Aure Le Shepherd FCI • Усі права захищено',
      'Owczarek Australijski': 'Австралійська вівчарка',
    }
  };

  // Rich HTML replacements for headings/paragraphs containing <span>, <strong>, <em>, <a>
  const HTML_SELECTORS = {
    en: {
      '.about-body .section-title': 'Passion, heart, and <span>exceptional genetics</span>',
      '.about-body > p:nth-of-type(1)': '<strong>Aure Le Shepherd FCI</strong> is a professional home kennel of <strong>Australian Shepherds (American type)</strong>, run by Svitlana and Oleg. We are registered with the Polish Kennel Club (ZKwP Warsaw Branch, no. 5608/A) and the Fédération Cynologique Internationale (FCI, no. 95/2022).',
      '.about-body > p:nth-of-type(2)': 'Our mission is breeding dogs with <strong>outstanding health</strong>, a stable and balanced temperament, and exemplary anatomical structure. Our breeding stock is built on carefully selected lines from renowned kennels in France, the USA, Germany, and Ukraine.',
      '.about-body > p:nth-of-type(3)': 'Puppies are born and raised directly in our home as part of everyday family life. We apply early neurological stimulation (ENS) and a rich sound and environmental socialization program.',
      '#dogs .section-title': 'Our wonderful <span>breeding dogs</span>',
      '#posters .section-title': 'Litter announcements &amp; <span>FCI pedigrees</span>',
      '#puppies .section-title': 'Meet our <span>wonderful puppies</span>',
      '#health .section-title': 'Joint health &amp; <span>uncompromising genetics</span>',
      '.health-content > p': 'The Australian Shepherd is a breed full of energy and eagerness to work. At <strong>Aure Le Shepherd</strong>, the health of our puppies comes first. Every pairing is carefully analyzed for recessive mutations to rule out hereditary diseases.',
      '#breed .section-title': 'Why an <span>Australian Shepherd?</span>',
      '#offer .section-title': 'What you get with <span>our puppy</span>',
      '#faq .section-title': 'Everything you <span>need to know</span>',
      '#contact .contact-info-panel .section-title': 'Let\'s talk about <span>your new best friend</span>',
      '.application-footer-note span': 'If the form does not load properly in your browser, you can fill it out directly: <a href="https://forms.gle/HxAnGdB3tJ92WyRJA" target="_blank" rel="noopener noreferrer">Open Google Forms</a>.',
    },
    uk: {
      '.about-body .section-title': 'Пристрасть, серце і <span>досконала генетика</span>',
      '.about-body > p:nth-of-type(1)': '<strong>Aure Le Shepherd FCI</strong> — це професійний домашній розплідник <strong>австралійських вівчарок (американського типу)</strong>, яким опікуються Світлана Зяблицька та Олег. Ми зареєстровані у Кінологічній спілці Польщі (ZKwP Відділ Варшава, № 5608/A) та Міжнародній кінологічній федерації (FCI, № 95/2022).',
      '.about-body > p:nth-of-type(2)': 'Наша місія — розведення собак із <strong>відмінним здоров\'ям</strong>, стабільним і врівноваженим темпераментом та зразковою анатомією. Наше племінне поголів\'я базується на добірних лініях відомих розплідників Франції, США, Німеччини та України.',
      '.about-body > p:nth-of-type(3)': 'Цуценята народжуються і ростуть безпосередньо в нашому домі, беручи участь у щоденному житті родини. Ми застосовуємо ранню неврологічну стимуляцію та насичену програму звукової і середовищної соціалізації.',
      '#dogs .section-title': 'Наші чудові <span>племінні собаки</span>',
      '#posters .section-title': 'Анонси послідів &amp; <span>родоводи FCI</span>',
      '#puppies .section-title': 'Знайомтесь із нашими <span>чудовими малюками</span>',
      '#health .section-title': 'Здоров\'я суглобів &amp; <span>генетика без компромісів</span>',
      '.health-content > p': 'Австралійська вівчарка — порода, сповнена енергії та бажання працювати. У розпліднику <strong>Aure Le Shepherd</strong> здоров\'я цуценят стоїть на першому місці. Кожна в\'язка ретельно аналізується на носійство рецесивних мутацій, щоб виключити спадкові захворювання.',
      '#breed .section-title': 'Чому <span>австралійська вівчарка?</span>',
      '#offer .section-title': 'Що ви отримуєте з <span>нашим цуценям</span>',
      '#faq .section-title': 'Усе, що <span>варто знати</span>',
      '#contact .contact-info-panel .section-title': 'Поговорімо про <span>вашого нового друга</span>',
      '.application-footer-note span': 'Якщо форма не завантажується коректно у вашому браузері, ви можете заповнити її напряму: <a href="https://forms.gle/HxAnGdB3tJ92WyRJA" target="_blank" rel="noopener noreferrer">Відкрити Google Forms</a>.',
    }
  };

  const META = {
    pl: {
      title: 'Aure Le Shepherd FCI — Domowa Hodowla Owczarków Australijskich (Aussie)',
      desc: 'Aure Le Shepherd FCI — profesjonalna domowa hodowla psów rasy Owczarek Australijski (typ amerykański) w Warszawie / woj. mazowieckie. ZKwP i FCI. Poznaj naszych rodziców, rodowody i przebadane genetycznie szczenięta.',
      zoomTitle: 'Kliknij, aby powiększyć 1:1',
      closeLabel: 'Zamknij',
      prevLabel: 'Poprzednie',
      nextLabel: 'Następne',
      openFormTitle: 'Otwórz ankietę w nowej karcie',
      menuLabel: 'Menu mobilne',
      fabWa: 'Napisz na WhatsApp',
      fabPhone: 'Zadzwoń do hodowcy',
    },
    en: {
      title: 'Aure Le Shepherd FCI — Australian Shepherd Kennel (Aussie)',
      desc: 'Aure Le Shepherd FCI — professional home kennel of American-type Australian Shepherds near Warsaw, Poland. ZKwP & FCI. Meet our parents, pedigrees, and genetically tested puppies.',
      zoomTitle: 'Click to toggle 1:1 zoom',
      closeLabel: 'Close',
      prevLabel: 'Previous',
      nextLabel: 'Next',
      openFormTitle: 'Open application form in a new tab',
      menuLabel: 'Mobile menu',
      fabWa: 'Message on WhatsApp',
      fabPhone: 'Call the breeder',
    },
    uk: {
      title: 'Aure Le Shepherd FCI — Домашній розплідник австралійських вівчарок (Ауссі)',
      desc: 'Aure Le Shepherd FCI — професійний домашній розплідник австралійських вівчарок (американського типу) біля Варшави, Польща. ZKwP та FCI. Знайомтесь із батьками, родоводами та протестованими цуценятами.',
      zoomTitle: 'Натисніть, щоб збільшити 1:1',
      closeLabel: 'Закрити',
      prevLabel: 'Попереднє',
      nextLabel: 'Наступне',
      openFormTitle: 'Відкрити анкету в новій вкладці',
      menuLabel: 'Мобільне меню',
      fabWa: 'Написати в WhatsApp',
      fabPhone: 'Зателефонувати заводчику',
    }
  };

  // Lightbox/caption substring replacements for dynamic captions (data-title, data-photos)
  const CAPTION_REPL = {
    en: [
      ['Plakat Rodowodowy:', 'Pedigree Poster:'],
      ['Miot:', 'Litter:'],
      ['Piesek ', 'Male '],
      ['Suczka ', 'Female '],
      ['Profil', 'Profile'],
      ['Spojrzenie', 'Gaze'],
      ['Uśmiechnięty Blue Merle', 'Smiling Blue Merle'],
      ['Portret Red Merle', 'Red Merle Portrait'],
      ['Portret', 'Portrait'],
      ['Uroczy Pyszczek', 'Adorable Face'],
    ],
    uk: [
      ['Plakat Rodowodowy:', 'Постер родоводу:'],
      ['Miot:', 'Послід:'],
      ['Piesek ', 'Хлопчик '],
      ['Suczka ', 'Дівчинка '],
      ['Profil', 'Профіль'],
      ['Spojrzenie', 'Погляд'],
      ['Uśmiechnięty Blue Merle', 'Усміхнений Blue Merle'],
      ['Portret Red Merle', 'Портрет Red Merle'],
      ['Portret', 'Портрет'],
      ['Uroczy Pyszczek', 'Чарівна мордочка'],
    ]
  };

  // Snapshot original Polish state once on load
  const origTextNodes = [];
  const origHtml = new Map();
  const origDataTitle = new Map();
  const origDataPhotos = new Map();

  function captureOriginals() {
    // Capture rich HTML selectors
    const allSelectors = new Set([
      ...Object.keys(HTML_SELECTORS.en),
      ...Object.keys(HTML_SELECTORS.uk),
    ]);
    allSelectors.forEach(sel => {
      const el = document.querySelector(sel);
      if (el) origHtml.set(sel, el.innerHTML);
    });

    // Walk text nodes outside scripts/styles and rich HTML blocks
    const richEls = new Set();
    allSelectors.forEach(sel => {
      const el = document.querySelector(sel);
      if (el) richEls.add(el);
    });

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.parentElement) return NodeFilter.FILTER_REJECT;
        const tag = node.parentElement.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
          return NodeFilter.FILTER_REJECT;
        }
        if (node.parentElement.closest('.lang-switcher')) {
          return NodeFilter.FILTER_REJECT;
        }
        for (const r of richEls) {
          if (r.contains(node)) return NodeFilter.FILTER_REJECT;
        }
        const trimmed = node.nodeValue.trim();
        if (!trimmed) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let n;
    while ((n = walker.nextNode())) {
      const raw = n.nodeValue;
      const key = raw.replace(/\s+/g, ' ').trim();
      if (PHRASE_MAP.en[key] || PHRASE_MAP.uk[key]) {
        const leading = raw.match(/^\s*/)[0];
        const trailing = raw.match(/\s*$/)[0];
        origTextNodes.push({ node: n, key, raw, leading, trailing });
      }
    }

    document.querySelectorAll('[data-title]').forEach(el => {
      origDataTitle.set(el, el.dataset.title);
    });
    document.querySelectorAll('[data-photos]').forEach(el => {
      origDataPhotos.set(el, el.dataset.photos);
    });
  }

  function translateCaption(str, lang) {
    if (lang === 'pl' || !CAPTION_REPL[lang]) return str;
    let out = str;
    for (const [pl, tr] of CAPTION_REPL[lang]) {
      out = out.split(pl).join(tr);
    }
    return out;
  }

  function applyLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'pl';
    document.documentElement.lang = lang;

    // Meta & title
    const meta = META[lang];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);

    // Rich HTML blocks
    origHtml.forEach((plHtml, sel) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.innerHTML = lang === 'pl' ? plHtml : (HTML_SELECTORS[lang][sel] || plHtml);
    });

    // Simple text nodes
    origTextNodes.forEach(({ node, key, raw, leading, trailing }) => {
      node.nodeValue = lang === 'pl' ? raw : leading + (PHRASE_MAP[lang][key] || key) + trailing;
    });

    // Dynamic captions
    origDataTitle.forEach((plTitle, el) => {
      el.dataset.title = translateCaption(plTitle, lang);
    });
    origDataPhotos.forEach((plJson, el) => {
      if (lang === 'pl') {
        el.dataset.photos = plJson;
        return;
      }
      try {
        const arr = JSON.parse(plJson);
        const mapped = arr.map(item => ({
          src: item.src,
          title: translateCaption(item.title || '', lang)
        }));
        el.dataset.photos = JSON.stringify(mapped);
      } catch (e) {
        el.dataset.photos = plJson;
      }
    });

    // Attributes / aria-labels
    const lbImg = document.getElementById('lightboxImgEl');
    if (lbImg) lbImg.title = meta.zoomTitle;
    const lbClose = document.querySelector('.lightbox-btn-close');
    if (lbClose) lbClose.setAttribute('aria-label', meta.closeLabel);
    const lbPrev = document.getElementById('lightboxPrevBtn');
    if (lbPrev) lbPrev.setAttribute('aria-label', meta.prevLabel);
    const lbNext = document.getElementById('lightboxNextBtn');
    if (lbNext) lbNext.setAttribute('aria-label', meta.nextLabel);
    const appExt = document.querySelector('.app-external-btn');
    if (appExt) appExt.title = meta.openFormTitle;
    const ham = document.getElementById('hamburger');
    if (ham) ham.setAttribute('aria-label', meta.menuLabel);
    const fabWa = document.querySelector('.fab-whatsapp');
    if (fabWa) fabWa.setAttribute('aria-label', meta.fabWa);
    const fabPh = document.querySelector('.fab-phone');
    if (fabPh) fabPh.setAttribute('aria-label', meta.fabPhone);

    // Active button state
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function initI18n() {
    captureOriginals();

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    let initial = 'pl';
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      const saved = localStorage.getItem(STORAGE_KEY);
      if (param && SUPPORTED.includes(param.toLowerCase())) {
        initial = param.toLowerCase();
      } else if (param && param.toLowerCase() === 'ua') {
        initial = 'uk';
      } else if (saved && SUPPORTED.includes(saved)) {
        initial = saved;
      }
    } catch (e) {}

    if (initial !== 'pl') applyLanguage(initial);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
  } else {
    initI18n();
  }
})();
