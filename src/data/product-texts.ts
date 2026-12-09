import type { ProductRecord } from '~/data/products';

export type ProductTexts = Partial<
  Pick<
    ProductRecord,
    | 'name'
    | 'desc'
    | 'definition'
    | 'problem'
    | 'howItWorks'
    | 'audience'
    | 'ai_use_cases'
    | 'ai_specs'
    | 'ai_comparison'
    | 'ai_faq'
  >
>;

// Per-language product text overrides. Languages not listed here fall back
// to the English pool records in ~/data/products. Technical terms such as
// "Drop Stitch" and "SPA" are intentionally kept untranslated.
export const productTexts: Record<string, Record<string, ProductTexts>> = {
  fr: {
    'rectangular-drop-stitch-pool': {
      name: 'Piscine gonflable rectangulaire Drop Stitch',
      desc: 'Piscine gonflable rectangulaire familiale avec des parois rigides Drop Stitch à haute pression.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Piscine gonflable ronde bleue Drop Stitch',
      desc: 'Piscine gonflable ronde bleue classique avec des parois rigides Drop Stitch à haute pression.',
    },
    'hot-tub-square-rect': {
      name: 'Bain à remous SPA gonflable carré et rectangulaire',
      desc: 'Bain à remous SPA gonflable carré et rectangulaire quatre saisons avec sièges intégrés et fond isolant de 5 mm.',
    },
    'hot-tub-round': {
      name: 'Bain à remous SPA gonflable rond',
      desc: 'Bain à remous SPA gonflable rond compact avec sièges intégrés et fond isolant de 5 mm.',
    },
  },
  de: {
    'rectangular-drop-stitch-pool': {
      name: 'Rechteckiges Drop Stitch Aufblaspool',
      desc: 'Familiengroßes rechteckiges Aufblaspool mit steifen Drop-Stitch-Wänden unter hohem Druck.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Rundes blaues Drop Stitch Aufblaspool',
      desc: 'Klassisches rundes blaues Aufblaspool mit steifen Drop-Stitch-Wänden unter hohem Druck.',
    },
    'hot-tub-square-rect': {
      name: 'Quadratischer und rechteckiger Aufblas-Whirlpool-SPA',
      desc: 'Ganzjähriger quadratischer und rechteckiger Aufblas-Whirlpool-SPA mit integrierten Sitzen und 5 mm isoliertem Boden.',
    },
    'hot-tub-round': {
      name: 'Runder Aufblas-Whirlpool-SPA',
      desc: 'Kompakter runder Aufblas-Whirlpool-SPA mit integrierten Sitzen und 5 mm isoliertem Boden.',
    },
  },
  es: {
    'rectangular-drop-stitch-pool': {
      name: 'Piscina hinchable rectangular Drop Stitch',
      desc: 'Piscina hinchable rectangular familiar con paredes rígidas Drop Stitch de alta presión.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Piscina hinchable redonda azul Drop Stitch',
      desc: 'Piscina hinchable redonda azul clásica con paredes rígidas Drop Stitch de alta presión.',
    },
    'hot-tub-square-rect': {
      name: 'Spa de hidromasaje hinchable cuadrado y rectangular',
      desc: 'Spa de hidromasaje hinchable cuadrado y rectangular de cuatro estaciones con asientos integrados y fondo aislado de 5 mm.',
    },
    'hot-tub-round': {
      name: 'Spa de hidromasaje hinchable redondo',
      desc: 'Spa de hidromasaje hinchable redondo compacto con asientos integrados y fondo aislado de 5 mm.',
    },
  },
  pt: {
    'rectangular-drop-stitch-pool': {
      name: 'Piscina insuflável retangular Drop Stitch',
      desc: 'Piscina insuflável retangular familiar com paredes rígidas Drop Stitch de alta pressão.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Piscina insuflável redonda azul Drop Stitch',
      desc: 'Piscina insuflável redonda azul clássica com paredes rígidas Drop Stitch de alta pressão.',
    },
    'hot-tub-square-rect': {
      name: 'Banheira de hidromassagem SPA insuflável quadrada e retangular',
      desc: 'Banheira de hidromassagem SPA insuflável quadrada e retangular para as quatro estações, com assentos integrados e fundo isolado de 5 mm.',
    },
    'hot-tub-round': {
      name: 'Banheira de hidromassagem SPA insuflável redonda',
      desc: 'Banheira de hidromassagem SPA insuflável redonda compacta com assentos integrados e fundo isolado de 5 mm.',
    },
  },
  it: {
    'rectangular-drop-stitch-pool': {
      name: 'Piscina gonfiabile rettangolare Drop Stitch',
      desc: 'Piscina gonfiabile rettangolare per famiglie con pareti rigide Drop Stitch ad alta pressione.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Piscina gonfiabile rotonda blu Drop Stitch',
      desc: 'Piscina gonfiabile rotonda blu classica con pareti rigide Drop Stitch ad alta pressione.',
    },
    'hot-tub-square-rect': {
      name: 'Vasca SPA gonfiabile quadrata e rettangolare',
      desc: 'Vasca SPA gonfiabile quadrata e rettangolare a quattro stagioni con sedili integrati e fondo isolato da 5 mm.',
    },
    'hot-tub-round': {
      name: 'Vasca SPA gonfiabile rotonda',
      desc: 'Vasca SPA gonfiabile rotonda compatta con sedili integrati e fondo isolato da 5 mm.',
    },
  },
  ru: {
    'rectangular-drop-stitch-pool': {
      name: 'Прямоугольный надувной бассейн Drop Stitch',
      desc: 'Семейный прямоугольный надувной бассейн с жёсткими стенками Drop Stitch высокого давления.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Круглый синий надувной бассейн Drop Stitch',
      desc: 'Классический круглый синий надувной бассейн с жёсткими стенками Drop Stitch высокого давления.',
    },
    'hot-tub-square-rect': {
      name: 'Квадратная и прямоугольная надувная джакузи-SPA',
      desc: 'Круглогодичная квадратная и прямоугольная надувная джакузи-SPA со встроенными сиденьями и утеплённым дном 5 мм.',
    },
    'hot-tub-round': {
      name: 'Круглая надувная джакузи-SPA',
      desc: 'Компактная круглая надувная джакузи-SPA со встроенными сиденьями и утеплённым дном 5 мм.',
    },
  },
  pl: {
    'rectangular-drop-stitch-pool': {
      name: 'Prostokątny dmuchany basen Drop Stitch',
      desc: 'Rodzinny prostokątny dmuchany basen z sztywnymi ścianami Drop Stitch wysokiego ciśnienia.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Okrągły niebieski dmuchany basen Drop Stitch',
      desc: 'Klasyczny okrągły niebieski dmuchany basen z sztywnymi ścianami Drop Stitch wysokiego ciśnienia.',
    },
    'hot-tub-square-rect': {
      name: 'Kwadratowa i prostokątna dmuchana wanna SPA',
      desc: 'Czterosezonowa kwadratowa i prostokątna dmuchana wanna SPA z wbudowanymi siedziskami i izolowanym dnem 5 mm.',
    },
    'hot-tub-round': {
      name: 'Okrągła dmuchana wanna SPA',
      desc: 'Kompaktowa okrągła dmuchana wanna SPA z wbudowanymi siedziskami i izolowanym dnem 5 mm.',
    },
  },
  ar: {
    'rectangular-drop-stitch-pool': {
      name: 'مسبح قابل للنفخ مستطيل Drop Stitch',
      desc: 'مسبح قابل للنفخ مستطيل بحجم عائلي بجدران صلبة Drop Stitch عالية الضغط.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'مسبح أزرق قابل للنفخ دائري Drop Stitch',
      desc: 'مسبح أزرق دائري كلاسيكي قابل للنفخ بجدران صلبة Drop Stitch عالية الضغط.',
    },
    'hot-tub-square-rect': {
      name: 'حوض سبا قابل للنفخ مربع ومستطيل',
      desc: 'حوض سبا قابل للنفخ مربع ومستطيل لجميع الفصول مع مقاعد مدمجة وقاع معزول بسماكة 5 مم.',
    },
    'hot-tub-round': {
      name: 'حوض سبا دائري قابل للنفخ',
      desc: 'حوض سبا دائري مدمج قابل للنفخ مع مقاعد مدمجة وقاع معزول بسماكة 5 مم.',
    },
  },
  az: {
    'rectangular-drop-stitch-pool': {
      name: 'Düzbucaqlı şişirilən Drop Stitch üzgüçülük hovuzu',
      desc: 'Ailə ölçülü düzbucaqlı Drop Stitch hovuzu, sərt yüksək təzyiqli Drop Stitch divarlarla.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Dəyirmi göy şişirilən Drop Stitch üzgüçülük hovuzu',
      desc: 'Klassik dəyirmi göy Drop Stitch hovuzu, sərt yüksək təzyiqli Drop Stitch divarlarla.',
    },
    'hot-tub-square-rect': {
      name: 'Kvadrat və düzbucaqlı şişirilən jakuzi SPA hovuzu',
      desc: 'Dörd mövsümlük kvadrat və düzbucaqlı şişirilən jakuzi SPA, daxili oturacaqlar və 5 mm izolyasiyalı döşəmə ilə.',
    },
    'hot-tub-round': {
      name: 'Dəyirmi şişirilən jakuzi SPA hovuzu',
      desc: 'Kompakt dəyirmi şişirilən jakuzi SPA, daxili oturacaqlar və 5 mm izolyasiyalı döşəmə ilə.',
    },
  },
  bg: {
    'rectangular-drop-stitch-pool': {
      name: 'Правоъгълен надуваем Drop Stitch басейн',
      desc: 'Семеен правоъгълен надуваем Drop Stitch басейн с твърди Drop Stitch стени под високо налягане.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Кръгъл син надуваем Drop Stitch басейн',
      desc: 'Класически кръгъл син надуваем Drop Stitch басейн с твърди Drop Stitch стени под високо налягане.',
    },
    'hot-tub-square-rect': {
      name: 'Квадратен и правоъгълен надуваем SPA басейн',
      desc: 'Целогодишен квадратен и правоъгълен надуваем SPA басейн с вградени седалки и 5 мм изолирано дъно.',
    },
    'hot-tub-round': {
      name: 'Кръгъл надуваем SPA басейн',
      desc: 'Компактен кръгъл надуваем SPA басейн с вградени седалки и 5 мм изолирано дъно.',
    },
  },
  cs: {
    'rectangular-drop-stitch-pool': {
      name: 'Obdélníkový nafukovací Drop Stitch bazén',
      desc: 'Rodinný obdélníkový nafukovací Drop Stitch bazén s tuhými Drop Stitch stěnami pod vysokým tlakem.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Kulatý modrý nafukovací Drop Stitch bazén',
      desc: 'Klasický kulatý modrý nafukovací Drop Stitch bazén s tuhými Drop Stitch stěnami pod vysokým tlakem.',
    },
    'hot-tub-square-rect': {
      name: 'Čtvercový a obdélníkový nafukovací vířivý SPA bazén',
      desc: 'Celoroční čtvercový a obdélníkový nafukovací vířivý SPA bazén s vestavěnými sedátky a 5 mm izolovaným dnem.',
    },
    'hot-tub-round': {
      name: 'Kulatý nafukovací vířivý SPA bazén',
      desc: 'Kompaktní kulatý nafukovací vířivý SPA bazén s vestavěnými sedátky a 5 mm izolovaným dnem.',
    },
  },
  da: {
    'rectangular-drop-stitch-pool': {
      name: 'Rektangulær oppustelig Drop Stitch swimmingpool',
      desc: 'Familiestor rektangulær Drop Stitch pool med stive Drop Stitch-vægge under højt tryk.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Rund blå oppustelig Drop Stitch swimmingpool',
      desc: 'Klassisk rund blå Drop Stitch pool med stive Drop Stitch-vægge under højt tryk.',
    },
    'hot-tub-square-rect': {
      name: 'Firkantet og rektangulær oppustelig spabad SPA',
      desc: 'Helårs firkantet og rektangulært oppusteligt spabad SPA med indbyggede sæder og 5 mm isoleret gulv.',
    },
    'hot-tub-round': {
      name: 'Rundt oppusteligt spabad SPA',
      desc: 'Kompakt rundt oppusteligt spabad SPA med indbyggede sæder og 5 mm isoleret gulv.',
    },
  },
  el: {
    'rectangular-drop-stitch-pool': {
      name: 'Ορθογώνια φουσκωτή πισίνα Drop Stitch',
      desc: 'Οικογενειακού μεγέθους ορθογώνια φουσκωτή πισίνα Drop Stitch με άκαμπτους τοίχους Drop Stitch υψηλής πίεσης.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Στρογγυλή μπλε φουσκωτή πισίνα Drop Stitch',
      desc: 'Κλασική στρογγυλή μπλε φουσκωτή πισίνα Drop Stitch με άκαμπτους τοίχους Drop Stitch υψηλής πίεσης.',
    },
    'hot-tub-square-rect': {
      name: 'Τετράγωνη και ορθογώνια φουσκωτή υδρομασάζ SPA',
      desc: 'Τετράγωνη και ορθογώνια φουσκωτή υδρομασάζ SPA τεσσάρων εποχών με ενσωματωμένα καθίσματα και δάπεδο με μόνωση 5 mm.',
    },
    'hot-tub-round': {
      name: 'Στρογγυλή φουσκωτή υδρομασάζ SPA',
      desc: 'Συμπαγής στρογγυλή φουσκωτή υδρομασάζ SPA με ενσωματωμένα καθίσματα και δάπεδο με μόνωση 5 mm.',
    },
  },
  et: {
    'rectangular-drop-stitch-pool': {
      name: 'Ristkülikukujuline täispuhutav Drop Stitch ujumisbassein',
      desc: 'Perekonna suuruses ristkülikukujuline Drop Stitch bassein jäigaste kõrgrõhuliste Drop Stitch seintega.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Ümar sinine täispuhutav Drop Stitch ujumisbassein',
      desc: 'Klassikaline ümar sinine Drop Stitch bassein jäigaste kõrgrõhuliste Drop Stitch seintega.',
    },
    'hot-tub-square-rect': {
      name: 'Ruudukujuline ja ristkülikukujuline täispuhutav mullivann SPA',
      desc: 'Aastaringne ruudukujuline ja ristkülikukujuline täispuhutav mullivann SPA sisseehitatud istmete ja 5 mm isoleeritud põhjaga.',
    },
    'hot-tub-round': {
      name: 'Ümar täispuhutav mullivann SPA',
      desc: 'Kompaktne ümar täispuhutav mullivann SPA sisseehitatud istmete ja 5 mm isoleeritud põhjaga.',
    },
  },
  fa: {
    'rectangular-drop-stitch-pool': {
      name: 'استخر بادی مستطیل Drop Stitch',
      desc: 'استخر بادی مستطیل خانوادگی با دیواره‌های سخت Drop Stitch با فشار بالا.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'استخر بادی گرد آبی Drop Stitch',
      desc: 'استخر بادی گرد آبی کلاسیک با دیواره‌های سخت Drop Stitch با فشار بالا.',
    },
    'hot-tub-square-rect': {
      name: 'جکوزی بادی مربع و مستطیل SPA',
      desc: 'جکوزی بادی مربع و مستطیل چهارفصل با صندلی‌های داخلی و کف عایق 5 میلی‌متری.',
    },
    'hot-tub-round': {
      name: 'جکوزی بادی گرد SPA',
      desc: 'جکوزی بادی گرد جمع‌وجور با صندلی‌های داخلی و کف عایق 5 میلی‌متری.',
    },
  },
  fi: {
    'rectangular-drop-stitch-pool': {
      name: 'Suorakulmainen puhallettava Drop Stitch uima-allas',
      desc: 'Perhekokoinen suorakulmainen Drop Stitch allas jäykillä korkeapaineisilla Drop Stitch seinillä.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Pyöreä sininen puhallettava Drop Stitch uima-allas',
      desc: 'Klassinen pyöreä sininen Drop Stitch allas jäykillä korkeapaineisilla Drop Stitch seinillä.',
    },
    'hot-tub-square-rect': {
      name: 'Neliö- ja suorakulmionmuotoinen puhallettava poreallas SPA',
      desc: 'Koko vuoden käytettävä neliö- ja suorakulmionmuotoinen puhallettava poreallas SPA sisäänrakennetuilla istuimilla ja 5 mm eristetyllä pohjalla.',
    },
    'hot-tub-round': {
      name: 'Pyöreä puhallettava poreallas SPA',
      desc: 'Kompakti pyöreä puhallettava poreallas SPA sisäänrakennetuilla istuimilla ja 5 mm eristetyllä pohjalla.',
    },
  },
  he: {
    'rectangular-drop-stitch-pool': {
      name: 'בריכת שחייה מתנפחת מלבנית Drop Stitch',
      desc: 'בריכת Drop Stitch מלבנית בגודל משפחתי עם קירות Drop Stitch קשיחים בלחץ גבוה.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'בריכת שחייה מתנפחת עגולה כחולה Drop Stitch',
      desc: 'בריכת Drop Stitch עגולה כחולה קלאסית עם קירות Drop Stitch קשיחים בלחץ גבוה.',
    },
    'hot-tub-square-rect': {
      name: "ג'קוזי מתנפח מרובע ומלבני SPA",
      desc: "ג'קוזי SPA מתנפח מרובע ומלבני לכל העונות עם מושבים מובנים ורצפה מבודדת של 5 מ״מ.",
    },
    'hot-tub-round': {
      name: "ג'קוזי מתנפח עגול SPA",
      desc: "ג'קוזי SPA מתנפח עגול וקומפקטי עם מושבים מובנים ורצפה מבודדת של 5 מ״מ.",
    },
  },
  hr: {
    'rectangular-drop-stitch-pool': {
      name: 'Pravokutni napuhivi Drop Stitch bazen',
      desc: 'Obiteljski pravokutni Drop Stitch bazen s krutim Drop Stitch stijenkama pod visokim tlakom.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Okrugli plavi napuhivi Drop Stitch bazen',
      desc: 'Klasični okrugli plavi Drop Stitch bazen s krutim Drop Stitch stijenkama pod visokim tlakom.',
    },
    'hot-tub-square-rect': {
      name: 'Kvadratni i pravokutni napuhivi SPA bazen',
      desc: 'Cjelosezonski kvadratni i pravokutni napuhivi SPA bazen s ugrađenim sjedalima i 5 mm izoliranim dnom.',
    },
    'hot-tub-round': {
      name: 'Okrugli napuhivi SPA bazen',
      desc: 'Kompaktni okrugli napuhivi SPA bazen s ugrađenim sjedalima i 5 mm izoliranim dnom.',
    },
  },
  hu: {
    'rectangular-drop-stitch-pool': {
      name: 'Téglalap alakú felfújható Drop Stitch medence',
      desc: 'Családi méretű téglalap alakú Drop Stitch medence merev, nagynyomású Drop Stitch falakkal.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Kerek kék felfújható Drop Stitch medence',
      desc: 'Klasszikus kerek kék Drop Stitch medence merev, nagynyomású Drop Stitch falakkal.',
    },
    'hot-tub-square-rect': {
      name: 'Négyszögletes és téglalap alakú felfújható jakuzzi SPA medence',
      desc: 'Négyévszakos négyszögletes és téglalap alakú felfújható jakuzzi SPA beépített ülésekkel és 5 mm szigetelt paddal.',
    },
    'hot-tub-round': {
      name: 'Kerek felfújható jakuzzi SPA medence',
      desc: 'Kompakt kerek felfújható jakuzzi SPA beépített ülésekkel és 5 mm szigetelt paddal.',
    },
  },
  id: {
    'rectangular-drop-stitch-pool': {
      name: 'Kolam renang tiup Drop Stitch berbentuk persegi panjang',
      desc: 'Kolam Drop Stitch persegi panjang ukuran keluarga dengan dinding Drop Stitch kaku bertekanan tinggi.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Kolam renang tiup Drop Stitch bulat berwarna biru',
      desc: 'Kolam Drop Stitch bulat biru klasik dengan dinding Drop Stitch kaku bertekanan tinggi.',
    },
    'hot-tub-square-rect': {
      name: 'Kolam SPA tiup persegi dan persegi panjang',
      desc: 'Kolam SPA tiup persegi dan persegi panjang untuk empat musim dengan tempat duduk terpasang dan lantai berinsulasi 5 mm.',
    },
    'hot-tub-round': {
      name: 'Kolam SPA tiup bulat',
      desc: 'Kolam SPA tiup bulat yang ringkas dengan tempat duduk terpasang dan lantai berinsulasi 5 mm.',
    },
  },
  kk: {
    'rectangular-drop-stitch-pool': {
      name: 'Тікбұрышты үрлемелі Drop Stitch жүзу бассейні',
      desc: 'Қатты жоғары қысымды Drop Stitch қабырғалары бар отбасылық өлшемді тікбұрышты үрлемелі Drop Stitch бассейні.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Дөңгелек көк үрлемелі Drop Stitch жүзу бассейні',
      desc: 'Қатты жоғары қысымды Drop Stitch қабырғалары бар классикалық дөңгелек көк үрлемелі Drop Stitch бассейні.',
    },
    'hot-tub-square-rect': {
      name: 'Шаршы және тікбұрышты үрлемелі джакузи SPA бассейні',
      desc: 'Төрт маусымға арналған шаршы және тікбұрышты үрлемелі джакузи SPA, орнатылған отырғыштармен және 5 мм оқшауланған еденімен.',
    },
    'hot-tub-round': {
      name: 'Дөңгелек үрлемелі джакузи SPA бассейні',
      desc: 'Ықшам дөңгелек үрлемелі джакузи SPA, орнатылған отырғыштармен және 5 мм оқшауланған еденімен.',
    },
  },
  lt: {
    'rectangular-drop-stitch-pool': {
      name: 'Stačiakampis pripučiamas Drop Stitch baseinas',
      desc: 'Šeimyninis stačiakampis Drop Stitch baseinas su standžiomis aukšto slėgio Drop Stitch sienomis.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Apvalus mėlynas pripučiamas Drop Stitch baseinas',
      desc: 'Klasikinis apvalus mėlynas Drop Stitch baseinas su standžiomis aukšto slėgio Drop Stitch sienomis.',
    },
    'hot-tub-square-rect': {
      name: 'Kvadratinis ir stačiakampis pripučiamas hidromasažinis SPA baseinas',
      desc: 'Keturių sezonų kvadratinis ir stačiakampis pripučiamas hidromasažinis SPA baseinas su įmontuotomis sėdynėmis ir 5 mm izoliuota apačia.',
    },
    'hot-tub-round': {
      name: 'Apvalus pripučiamas hidromasažinis SPA baseinas',
      desc: 'Kompaktiškas apvalus pripučiamas hidromasažinis SPA baseinas su įmontuotomis sėdynėmis ir 5 mm izoliuota apačia.',
    },
  },
  lv: {
    'rectangular-drop-stitch-pool': {
      name: 'Taisnstūra piepūšams Drop Stitch peldbaseins',
      desc: 'Ģimenes lieluma taisnstūra Drop Stitch baseins ar stingrām augsta spiediena Drop Stitch sienām.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Apals zils piepūšams Drop Stitch peldbaseins',
      desc: 'Klasisks apals zils Drop Stitch baseins ar stingrām augsta spiediena Drop Stitch sienām.',
    },
    'hot-tub-square-rect': {
      name: 'Kvadrātveida un taisnstūra piepūšama hidromasāžas SPA vanna',
      desc: 'Vissezonu kvadrātveida un taisnstūra piepūšama hidromasāžas SPA vanna ar iebūvētām sēdvietām un 5 mm izolētu grīdu.',
    },
    'hot-tub-round': {
      name: 'Apala piepūšama hidromasāžas SPA vanna',
      desc: 'Kompakta apala piepūšama hidromasāžas SPA vanna ar iebūvētām sēdvietām un 5 mm izolētu grīdu.',
    },
  },
  ms: {
    'rectangular-drop-stitch-pool': {
      name: 'Kolam renang tiup Drop Stitch berbentuk segi empat tepat',
      desc: 'Kolam Drop Stitch segi empat tepat saiz keluarga dengan dinding Drop Stitch tegar bertekanan tinggi.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Kolam renang tiup Drop Stitch bulat berwarna biru',
      desc: 'Kolam Drop Stitch bulat biru klasik dengan dinding Drop Stitch tegar bertekanan tinggi.',
    },
    'hot-tub-square-rect': {
      name: 'Kolam SPA tiup segi empat sama dan segi empat tepat',
      desc: 'Kolam SPA tiup segi empat sama dan segi empat tepat sepanjang empat musim dengan tempat duduk terbina dalam dan lantai berinsulasi 5 mm.',
    },
    'hot-tub-round': {
      name: 'Kolam SPA tiup bulat',
      desc: 'Kolam SPA tiup bulat yang padat dengan tempat duduk terbina dalam dan lantai berinsulasi 5 mm.',
    },
  },
  nl: {
    'rectangular-drop-stitch-pool': {
      name: 'Rechthoekig opblaasbaar Drop Stitch zwembad',
      desc: 'Rechthoekig Drop Stitch zwembad in familieformaat met stijve Drop Stitch wanden onder hoge druk.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Rond blauw opblaasbaar Drop Stitch zwembad',
      desc: 'Klassiek rond blauw Drop Stitch zwembad met stijve Drop Stitch wanden onder hoge druk.',
    },
    'hot-tub-square-rect': {
      name: 'Vierkant en rechthoekig opblaasbaar bubbelbad SPA',
      desc: 'Vierkant en rechthoekig opblaasbaar bubbelbad SPA voor alle seizoenen met ingebouwde zitplaatsen en 5 mm geïsoleerde bodem.',
    },
    'hot-tub-round': {
      name: 'Rond opblaasbaar bubbelbad SPA',
      desc: 'Compact rond opblaasbaar bubbelbad SPA met ingebouwde zitplaatsen en 5 mm geïsoleerde bodem.',
    },
  },
  no: {
    'rectangular-drop-stitch-pool': {
      name: 'Rektangulær oppustelig Drop Stitch svømmebasseng',
      desc: 'Familiestort rektangulært Drop Stitch basseng med stive Drop Stitch-vegger under høyt trykk.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Rundt blått oppustelig Drop Stitch svømmebasseng',
      desc: 'Klassisk rundt blått Drop Stitch basseng med stive Drop Stitch-vegger under høyt trykk.',
    },
    'hot-tub-square-rect': {
      name: 'Firkantet og rektangulært oppustelig spabad SPA',
      desc: 'Firkantet og rektangulært oppustelig spabad SPA for hele året med innebygde seter og 5 mm isolert gulv.',
    },
    'hot-tub-round': {
      name: 'Rundt oppustelig spabad SPA',
      desc: 'Kompakt rundt oppustelig spabad SPA med innebygde seter og 5 mm isolert gulv.',
    },
  },
  ro: {
    'rectangular-drop-stitch-pool': {
      name: 'Piscină gonflabilă dreptunghiulară Drop Stitch',
      desc: 'Piscină gonflabilă dreptunghiulară de dimensiuni familiale cu pereți rigizi Drop Stitch la presiune înaltă.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Piscină gonflabilă rotundă albastră Drop Stitch',
      desc: 'Piscină gonflabilă rotundă albastră clasică cu pereți rigizi Drop Stitch la presiune înaltă.',
    },
    'hot-tub-square-rect': {
      name: 'Cadă cu hidromasaj SPA gonflabilă pătrată și dreptunghiulară',
      desc: 'Cadă cu hidromasaj SPA gonflabilă pătrată și dreptunghiulară pentru patru sezoane cu scaune integrate și podea izolată de 5 mm.',
    },
    'hot-tub-round': {
      name: 'Cadă cu hidromasaj SPA gonflabilă rotundă',
      desc: 'Cadă cu hidromasaj SPA gonflabilă rotundă compactă cu scaune integrate și podea izolată de 5 mm.',
    },
  },
  sk: {
    'rectangular-drop-stitch-pool': {
      name: 'Obdĺžnikový nafukovací Drop Stitch bazén',
      desc: 'Rodinný obdĺžnikový nafukovací Drop Stitch bazén s tuhými Drop Stitch stenami pod vysokým tlakom.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Okrúhly modrý nafukovací Drop Stitch bazén',
      desc: 'Klasický okrúhly modrý nafukovací Drop Stitch bazén s tuhými Drop Stitch stenami pod vysokým tlakom.',
    },
    'hot-tub-square-rect': {
      name: 'Štvorcový a obdĺžnikový nafukovací vírivý SPA bazén',
      desc: 'Celoročný štvorcový a obdĺžnikový nafukovací vírivý SPA bazén so zabudovanými sedadlami a 5 mm izolovaným dnom.',
    },
    'hot-tub-round': {
      name: 'Okrúhly nafukovací vírivý SPA bazén',
      desc: 'Kompaktný okrúhly nafukovací vírivý SPA bazén so zabudovanými sedadlami a 5 mm izolovaným dnom.',
    },
  },
  sl: {
    'rectangular-drop-stitch-pool': {
      name: 'Pravokotni napihljiv Drop Stitch bazen',
      desc: 'Družinski pravokotni napihljiv Drop Stitch bazen s togimi Drop Stitch stenami pod visokim pritiskom.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Okrogel moder napihljiv Drop Stitch bazen',
      desc: 'Klasičen okrogel moder napihljiv Drop Stitch bazen s togimi Drop Stitch stenami pod visokim pritiskom.',
    },
    'hot-tub-square-rect': {
      name: 'Kvadratni in pravokotni napihljiv SPA bazen',
      desc: 'Celosezonski kvadratni in pravokotni napihljiv SPA bazen z vgrajenimi sedeži in 5 mm izoliranim dnom.',
    },
    'hot-tub-round': {
      name: 'Okrogel napihljiv SPA bazen',
      desc: 'Kompakten okrogel napihljiv SPA bazen z vgrajenimi sedeži in 5 mm izoliranim dnom.',
    },
  },
  sr: {
    'rectangular-drop-stitch-pool': {
      name: 'Pravougaoni naduvni Drop Stitch bazen',
      desc: 'Porodični pravougaoni Drop Stitch bazen sa krutim Drop Stitch zidovima pod visokim pritiskom.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Okrugli plavi naduvni Drop Stitch bazen',
      desc: 'Klasični okrugli plavi Drop Stitch bazen sa krutim Drop Stitch zidovima pod visokim pritiskom.',
    },
    'hot-tub-square-rect': {
      name: 'Kvadratni i pravougaoni naduvni SPA bazen',
      desc: 'Celogodišnji kvadratni i pravougaoni naduvni SPA bazen sa ugrađenim sedištima i 5 mm izolovanim dnom.',
    },
    'hot-tub-round': {
      name: 'Okrugli naduvni SPA bazen',
      desc: 'Kompaktni okrugli naduvni SPA bazen sa ugrađenim sedištima i 5 mm izolovanim dnom.',
    },
  },
  sv: {
    'rectangular-drop-stitch-pool': {
      name: 'Rektangulär uppblåsbar Drop Stitch pool',
      desc: 'Familjestor rektangulär Drop Stitch pool med styva Drop Stitch-väggar under högt tryck.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Rund blå uppblåsbar Drop Stitch pool',
      desc: 'Klassisk rund blå Drop Stitch pool med styva Drop Stitch-väggar under högt tryck.',
    },
    'hot-tub-square-rect': {
      name: 'Fyrkantig och rektangulär uppblåsbar spabad SPA',
      desc: 'Fyrkantigt och rektangulärt uppblåsbart spabad SPA för hela året med inbyggda sittplatser och 5 mm isolerat golv.',
    },
    'hot-tub-round': {
      name: 'Runt uppblåsbart spabad SPA',
      desc: 'Kompakt runt uppblåsbart spabad SPA med inbyggda sittplatser och 5 mm isolerat golv.',
    },
  },
  th: {
    'rectangular-drop-stitch-pool': {
      name: 'สระว่ายน้ำแบบเป่าลมทรงสี่เหลี่ยมผืนผ้า Drop Stitch',
      desc: 'สระว่ายน้ำแบบเป่าลมทรงสี่เหลี่ยมผืนผ้าขนาดสำหรับครอบครัว พร้อมผนัง Drop Stitch แบบแข็งแรงทนแรงดันสูง',
    },
    'round-blue-drop-stitch-pool': {
      name: 'สระว่ายน้ำแบบเป่าลมทรงกลมสีฟ้า Drop Stitch',
      desc: 'สระว่ายน้ำแบบเป่าลมทรงกลมสีฟ้าแบบคลาสสิก พร้อมผนัง Drop Stitch แบบแข็งแรงทนแรงดันสูง',
    },
    'hot-tub-square-rect': {
      name: 'อ่างน้ำร้อน SPA แบบเป่าลมทรงสี่เหลี่ยมและสี่เหลี่ยมผืนผ้า',
      desc: 'อ่างน้ำร้อน SPA แบบเป่าลมทรงสี่เหลี่ยมและสี่เหลี่ยมผืนผ้าใช้งานได้ทุกฤดูกาล พร้อมที่นั่งในตัวและพื้นช่วยกันความร้อนหนา 5 มม.',
    },
    'hot-tub-round': {
      name: 'อ่างน้ำร้อน SPA แบบเป่าลมทรงกลม',
      desc: 'อ่างน้ำร้อน SPA แบบเป่าลมทรงกลมขนาดกะทัดรัด พร้อมที่นั่งในตัวและพื้นช่วยกันความร้อนหนา 5 มม.',
    },
  },
  tl: {
    'rectangular-drop-stitch-pool': {
      name: 'Parihabang nadadagdag ng hangin na Drop Stitch swimming pool',
      desc: 'Pang-pamilyang sukat na parihabang Drop Stitch pool na may matigas na pader na Drop Stitch na mataas ang presyon.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Bilog na asul na nadadagdag ng hangin na Drop Stitch swimming pool',
      desc: 'Klasikong bilog na asul na Drop Stitch pool na may matigas na pader na Drop Stitch na mataas ang presyon.',
    },
    'hot-tub-square-rect': {
      name: 'Parisukat at parihabang hot tub SPA pool na pinupuno ng hangin',
      desc: 'Apat-na-season na parisukat at parihabang inflatable hot tub SPA na may naka-built-in na upuan at 5 mm insulated na sahig.',
    },
    'hot-tub-round': {
      name: 'Bilog na hot tub SPA pool na pinupuno ng hangin',
      desc: 'Compact na bilog na inflatable hot tub SPA na may naka-built-in na upuan at 5 mm insulated na sahig.',
    },
  },
  tr: {
    'rectangular-drop-stitch-pool': {
      name: 'Dikdörtgen şişme Drop Stitch yüzme havuzu',
      desc: 'Sert yüksek basınçlı Drop Stitch duvarlara sahip aile boyutunda dikdörtgen şişme Drop Stitch havuzu.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Yuvarlak mavi şişme Drop Stitch yüzme havuzu',
      desc: 'Sert yüksek basınçlı Drop Stitch duvarlara sahip klasik yuvarlak mavi şişme Drop Stitch havuzu.',
    },
    'hot-tub-square-rect': {
      name: 'Kare ve dikdörtgen şişme jakuzi SPA havuzu',
      desc: 'Dört mevsim kullanılabilen kare ve dikdörtgen şişme jakuzi SPA, yerleşik oturaklar ve 5 mm yalıtımlı taban ile.',
    },
    'hot-tub-round': {
      name: 'Yuvarlak şişme jakuzi SPA havuzu',
      desc: 'Yerleşik oturaklar ve 5 mm yalıtımlı taban ile kompakt yuvarlak şişme jakuzi SPA.',
    },
  },
  uk: {
    'rectangular-drop-stitch-pool': {
      name: 'Прямокутний надувний басейн Drop Stitch',
      desc: 'Сімейний прямокутний надувний басейн Drop Stitch з жорсткими стінками Drop Stitch високого тиску.',
    },
    'round-blue-drop-stitch-pool': {
      name: 'Круглий синій надувний басейн Drop Stitch',
      desc: 'Класичний круглий синій надувний басейн Drop Stitch з жорсткими стінками Drop Stitch високого тиску.',
    },
    'hot-tub-square-rect': {
      name: 'Квадратний і прямокутний надувний джакузі-SPA',
      desc: 'Цілорічний квадратний і прямокутний надувний джакузі-SPA з вбудованими сидіннями та утепленим дном 5 мм.',
    },
    'hot-tub-round': {
      name: 'Круглий надувний джакузі-SPA',
      desc: 'Компактний круглий надувний джакузі-SPA з вбудованими сидіннями та утепленим дном 5 мм.',
    },
  },
  uz: {
    'rectangular-drop-stitch-pool': {
      name: "To'rtburchak shishiriladigan Drop Stitch suzish havzasi",
      desc: "Oila o'lchamidagi to'rtburchak shishiriladigan Drop Stitch havzasi — qattiq yuqori bosimli Drop Stitch devorlar bilan.",
    },
    'round-blue-drop-stitch-pool': {
      name: "Dumaloq ko'k shishiriladigan Drop Stitch suzish havzasi",
      desc: "Klassik dumaloq ko'k shishiriladigan Drop Stitch havzasi — qattiq yuqori bosimli Drop Stitch devorlar bilan.",
    },
    'hot-tub-square-rect': {
      name: "Kvadrat va to'rtburchak shishiriladigan jakuzi SPA havzasi",
      desc: "To'rt faslga mo'ljallangan kvadrat va to'rtburchak shishiriladigan jakuzi SPA — o'rnatilgan o'rindiqlar va 5 mm izolyatsiyali pol bilan.",
    },
    'hot-tub-round': {
      name: 'Dumaloq shishiriladigan jakuzi SPA havzasi',
      desc: "Ixcham dumaloq shishiriladigan jakuzi SPA — o'rnatilgan o'rindiqlar va 5 mm izolyatsiyali pol bilan.",
    },
  },
};
