/**
 * Copy for the post-inquiry confirmation page.
 *
 * The page is `noindex, follow` and only reached after a successful
 * submission, so it carries no search value. Graduated languages get a
 * translated confirmation; the remaining locale routes fall back to English
 * (they are already whole-site noindex, see src/config/seo-suppress.json).
 */
export interface ThankYouCopy {
  title: string;
  intro: string;
  nextTitle: string;
  step1: string;
  step2: string;
  step3: string;
  ctaPrimary: string;
  ctaSecondary: string;
  help: string;
}

const EN: ThankYouCopy = {
  title: 'Thank you — your inquiry has been received',
  intro:
    'Our sales team has your details. We review every inquiry and reply within one business day, usually much sooner.',
  nextTitle: 'What happens next',
  step1: 'A sales engineer reviews your requirements and confirms the specifications.',
  step2: 'We reply by email with pricing, MOQ and lead time — or ask a clarifying question.',
  step3: 'If the project fits, we arrange samples, artwork proofs and a formal quotation.',
  ctaPrimary: 'Browse inflatable pools',
  ctaSecondary: 'Back to home',
  help: 'Need to add something? Reply to our email or contact us at',
};

export const THANK_YOU: Record<string, ThankYouCopy> = {
  en: EN,
  de: {
    title: 'Vielen Dank — Ihre Anfrage ist eingegangen',
    intro:
      'Unser Vertriebsteam hat Ihre Angaben erhalten. Wir prüfen jede Anfrage und antworten innerhalb eines Werktags, meist deutlich schneller.',
    nextTitle: 'Wie es weitergeht',
    step1: 'Ein Vertriebsingenieur prüft Ihre Anforderungen und bestätigt die Spezifikationen.',
    step2: 'Wir antworten per E-Mail mit Preis, Mindestbestellmenge und Lieferzeit — oder stellen eine Rückfrage.',
    step3: 'Wenn das Projekt passt, organisieren wir Muster, Designfreigaben und ein formelles Angebot.',
    ctaPrimary: 'Aufblasbare Pools ansehen',
    ctaSecondary: 'Zur Startseite',
    help: 'Möchten Sie etwas ergänzen? Antworten Sie auf unsere E-Mail oder kontaktieren Sie uns unter',
  },
  fr: {
    title: 'Merci — votre demande a bien été reçue',
    intro:
      'Notre équipe commerciale a reçu vos informations. Nous examinons chaque demande et répondons sous un jour ouvré, souvent bien plus rapidement.',
    nextTitle: 'Les prochaines étapes',
    step1: 'Un ingénieur commercial examine vos besoins et confirme les spécifications.',
    step2:
      'Nous répondons par e-mail avec le prix, la quantité minimale et le délai — ou une question de précision.',
    step3: 'Si le projet correspond, nous organisons des échantillons, des BAT et un devis formel.',
    ctaPrimary: 'Voir les piscines gonflables',
    ctaSecondary: "Retour à l'accueil",
    help: "Besoin d'ajouter une information ? Répondez à notre e-mail ou contactez-nous à",
  },
  es: {
    title: 'Gracias — hemos recibido su consulta',
    intro:
      'Nuestro equipo comercial tiene sus datos. Revisamos cada consulta y respondemos en un día hábil, normalmente antes.',
    nextTitle: 'Qué ocurre a continuación',
    step1: 'Un ingeniero comercial revisa sus requisitos y confirma las especificaciones.',
    step2:
      'Respondemos por correo con precio, pedido mínimo y plazo de entrega, o con una pregunta de aclaración.',
    step3: 'Si el proyecto encaja, organizamos muestras, pruebas de arte y una cotización formal.',
    ctaPrimary: 'Ver piscinas inflables',
    ctaSecondary: 'Volver al inicio',
    help: '¿Necesita añadir algo? Responda a nuestro correo o contáctenos en',
  },
  pt: {
    title: 'Obrigado — recebemos a sua consulta',
    intro:
      'A nossa equipa comercial tem os seus dados. Analisamos cada consulta e respondemos no prazo de um dia útil, normalmente antes.',
    nextTitle: 'O que acontece a seguir',
    step1: 'Um engenheiro comercial analisa os seus requisitos e confirma as especificações.',
    step2:
      'Respondemos por e-mail com preço, quantidade mínima e prazo de entrega — ou com uma pergunta de esclarecimento.',
    step3: 'Se o projeto se adequar, organizamos amostras, provas de arte e uma cotação formal.',
    ctaPrimary: 'Ver piscinas insufláveis',
    ctaSecondary: 'Voltar ao início',
    help: 'Precisa de acrescentar algo? Responda ao nosso e-mail ou contacte-nos em',
  },
  it: {
    title: 'Grazie — abbiamo ricevuto la tua richiesta',
    intro:
      'Il nostro team commerciale ha i tuoi dati. Esaminiamo ogni richiesta e rispondiamo entro un giorno lavorativo, di solito prima.',
    nextTitle: 'Cosa succede ora',
    step1: 'Un ingegnere commerciale esamina i requisiti e conferma le specifiche.',
    step2:
      'Rispondiamo via e-mail con prezzo, quantità minima e tempi di consegna — o con una domanda di chiarimento.',
    step3: 'Se il progetto è adatto, organizziamo campioni, bozze grafiche e un preventivo formale.',
    ctaPrimary: 'Scopri le piscine gonfiabili',
    ctaSecondary: 'Torna alla home',
    help: 'Devi aggiungere qualcosa? Rispondi alla nostra e-mail o contattaci a',
  },
  nl: {
    title: 'Bedankt — uw aanvraag is ontvangen',
    intro:
      'Ons salesteam heeft uw gegevens. We beoordelen elke aanvraag en reageren binnen één werkdag, meestal sneller.',
    nextTitle: 'Wat gebeurt er nu',
    step1: 'Een sales engineer bekijkt uw eisen en bevestigt de specificaties.',
    step2:
      'We reageren per e-mail met prijs, minimale afname en levertijd — of met een verduidelijkende vraag.',
    step3: 'Als het project past, regelen we samples, artworkproeven en een formele offerte.',
    ctaPrimary: 'Bekijk opblaasbare zwembaden',
    ctaSecondary: 'Terug naar home',
    help: 'Wilt u iets toevoegen? Antwoord op onze e-mail of neem contact op via',
  },
  sv: {
    title: 'Tack — vi har tagit emot din förfrågan',
    intro:
      'Vårt säljteam har dina uppgifter. Vi granskar varje förfrågan och svarar inom en arbetsdag, oftast snabbare.',
    nextTitle: 'Vad händer nu',
    step1: 'En säljingenjör granskar dina krav och bekräftar specifikationerna.',
    step2: 'Vi svarar via e-post med pris, minsta orderkvantitet och ledtid — eller en förtydligande fråga.',
    step3: 'Om projektet passar ordnar vi prover, artwork-proofs och en formell offert.',
    ctaPrimary: 'Se uppblåsbara pooler',
    ctaSecondary: 'Tillbaka till startsidan',
    help: 'Behöver du lägga till något? Svara på vårt e-postmeddelande eller kontakta oss på',
  },
  no: {
    title: 'Takk — vi har mottatt forespørselen din',
    intro:
      'Salgsteamet vårt har opplysningene dine. Vi gjennomgår hver forespørsel og svarer innen én arbeidsdag, vanligvis raskere.',
    nextTitle: 'Hva skjer videre',
    step1: 'En salgsingeniør gjennomgår kravene dine og bekrefter spesifikasjonene.',
    step2:
      'Vi svarer på e-post med pris, minste bestillingsmengde og ledetid — eller et avklarende spørsmål.',
    step3: 'Hvis prosjektet passer, ordner vi prøver, artwork-godkjenning og et formelt tilbud.',
    ctaPrimary: 'Se oppblåsbare bassenger',
    ctaSecondary: 'Tilbake til forsiden',
    help: 'Trenger du å legge til noe? Svar på e-posten vår eller kontakt oss på',
  },
  da: {
    title: 'Tak — vi har modtaget din forespørgsel',
    intro:
      'Vores salgsteam har dine oplysninger. Vi gennemgår hver forespørgsel og svarer inden for én arbejdsdag, oftest hurtigere.',
    nextTitle: 'Hvad sker der nu',
    step1: 'En salgsingeniør gennemgår dine krav og bekræfter specifikationerne.',
    step2:
      'Vi svarer pr. e-mail med pris, mindste ordremængde og leveringstid — eller et afklarende spørgsmål.',
    step3: 'Hvis projektet passer, arrangerer vi prøver, artwork-godkendelse og et formelt tilbud.',
    ctaPrimary: 'Se oppustelige pools',
    ctaSecondary: 'Tilbage til forsiden',
    help: 'Skal du tilføje noget? Svar på vores e-mail eller kontakt os på',
  },
  fi: {
    title: 'Kiitos — tiedustelusi on vastaanotettu',
    intro:
      'Myyntitiimimme on saanut tietosi. Käymme jokaisen tiedustelun läpi ja vastaamme yhden arkipäivän kuluessa, yleensä nopeammin.',
    nextTitle: 'Mitä seuraavaksi',
    step1: 'Myynti-insinööri tarkistaa vaatimuksesi ja vahvistaa tekniset tiedot.',
    step2:
      'Vastaamme sähköpostilla hinnan, vähimmäistilausmäärän ja toimitusajan — tai esitämme tarkentavan kysymyksen.',
    step3: 'Jos projekti sopii, järjestämme näytteet, painovedokset ja virallisen tarjouksen.',
    ctaPrimary: 'Katso puhallettavat altaat',
    ctaSecondary: 'Takaisin etusivulle',
    help: 'Haluatko lisätä jotain? Vastaa sähköpostiimme tai ota yhteyttä osoitteessa',
  },
  pl: {
    title: 'Dziękujemy — otrzymaliśmy Twoje zapytanie',
    intro:
      'Nasz zespół sprzedaży otrzymał Twoje dane. Analizujemy każde zapytanie i odpowiadamy w ciągu jednego dnia roboczego, zwykle szybciej.',
    nextTitle: 'Co dalej',
    step1: 'Inżynier sprzedaży analizuje wymagania i potwierdza specyfikację.',
    step2:
      'Odpowiadamy e-mailem, podając cenę, minimalne zamówienie i termin realizacji — lub zadając pytanie doprecyzowujące.',
    step3: 'Jeśli projekt pasuje, organizujemy próbki, zatwierdzenie projektów graficznych i formalną ofertę.',
    ctaPrimary: 'Zobacz baseny dmuchane',
    ctaSecondary: 'Powrót do strony głównej',
    help: 'Chcesz coś dodać? Odpowiedz na nasz e-mail lub skontaktuj się z nami pod adresem',
  },
  cs: {
    title: 'Děkujeme — vaše poptávka byla přijata',
    intro:
      'Náš obchodní tým obdržel vaše údaje. Každou poptávku posuzujeme a odpovídáme do jednoho pracovního dne, obvykle dříve.',
    nextTitle: 'Co bude následovat',
    step1: 'Obchodní inženýr posoudí vaše požadavky a potvrdí specifikace.',
    step2: 'Odpovíme e-mailem s cenou, minimálním odběrem a dodací lhůtou — nebo s doplňujícím dotazem.',
    step3: 'Pokud se projekt hodí, zajistíme vzorky, náhledy grafiky a formální nabídku.',
    ctaPrimary: 'Prohlédnout nafukovací bazény',
    ctaSecondary: 'Zpět na úvod',
    help: 'Potřebujete něco doplnit? Odpovězte na náš e-mail nebo nás kontaktujte na',
  },
  el: {
    title: 'Ευχαριστούμε — λάβαμε το αίτημά σας',
    intro:
      'Η ομάδα πωλήσεών μας έχει τα στοιχεία σας. Εξετάζουμε κάθε αίτημα και απαντάμε εντός μίας εργάσιμης ημέρας, συνήθως νωρίτερα.',
    nextTitle: 'Τι ακολουθεί',
    step1: 'Ένας μηχανικός πωλήσεων εξετάζει τις απαιτήσεις σας και επιβεβαιώνει τις προδιαγραφές.',
    step2:
      'Απαντάμε μέσω email με τιμή, ελάχιστη ποσότητα παραγγελίας και χρόνο παράδοσης — ή με διευκρινιστική ερώτηση.',
    step3: 'Εάν το έργο ταιριάζει, οργανώνουμε δείγματα, εγκρίσεις σχεδίων και επίσημη προσφορά.',
    ctaPrimary: 'Δείτε φουσκωτές πισίνες',
    ctaSecondary: 'Επιστροφή στην αρχική',
    help: 'Θέλετε να προσθέσετε κάτι; Απαντήστε στο email μας ή επικοινωνήστε μαζί μας στο',
  },
  ru: {
    title: 'Спасибо — ваш запрос получен',
    intro:
      'Наша команда продаж получила ваши данные. Мы рассматриваем каждый запрос и отвечаем в течение одного рабочего дня, обычно быстрее.',
    nextTitle: 'Что будет дальше',
    step1: 'Инженер по продажам изучит ваши требования и подтвердит спецификацию.',
    step2:
      'Мы ответим по электронной почте с ценой, минимальным заказом и сроком производства — или зададим уточняющий вопрос.',
    step3: 'Если проект подходит, мы организуем образцы, утверждение макетов и официальное коммерческое предложение.',
    ctaPrimary: 'Смотреть надувные бассейны',
    ctaSecondary: 'На главную',
    help: 'Нужно что-то добавить? Ответьте на наше письмо или свяжитесь с нами по адресу',
  },
  ar: {
    title: 'شكرًا — تم استلام استفسارك',
    intro:
      'لدى فريق المبيعات بياناتك. نراجع كل استفسار ونرد خلال يوم عمل واحد، وغالبًا في وقت أقرب.',
    nextTitle: 'ماذا يحدث بعد ذلك',
    step1: 'يراجع مهندس المبيعات متطلباتك ويؤكد المواصفات.',
    step2: 'نرد عبر البريد الإلكتروني بالسعر والحد الأدنى للطلب ومدة التسليم — أو بسؤال توضيحي.',
    step3: 'إذا كان المشروع مناسبًا، نرتب العينات وموافقات التصميم وعرض سعر رسمي.',
    ctaPrimary: 'تصفح المسابح القابلة للنفخ',
    ctaSecondary: 'العودة إلى الرئيسية',
    help: 'هل تحتاج إلى إضافة شيء؟ رد على بريدنا الإلكتروني أو تواصل معنا على',
  },
  az: {
    title: 'Təşəkkürlər — sorğunuz qəbul edildi',
    intro:
      'Satış komandamız məlumatlarınızı aldı. Hər sorğunu nəzərdən keçirir və bir iş günü ərzində, adətən daha tez cavab veririk.',
    nextTitle: 'Növbəti addımlar',
    step1: 'Satış mühəndisi tələblərinizi nəzərdən keçirir və spesifikasiyaları təsdiqləyir.',
    step2: 'E-poçtla qiymət, minimum sifariş miqdarı və istehsal müddəti ilə cavab veririk — yaxud dəqiqləşdirici sual veririk.',
    step3: 'Layihə uyğundursa, nümunələr, dizayn təsdiqləri və rəsmi təklifi təşkil edirik.',
    ctaPrimary: 'Şişirilən hovuzlara baxın',
    ctaSecondary: 'Ana səhifəyə qayıdın',
    help: 'Nəsə əlavə etmək istəyirsiniz? E-poçtumuza cavab verin və ya bizimlə əlaqə saxlayın:',
  },
  bg: {
    title: 'Благодаря — запитването ви е получено',
    intro:
      'Нашият търговски екип разполага с данните ви. Преглеждаме всяко запитване и отговаряме в рамките на един работен ден, обикновено по-бързо.',
    nextTitle: 'Какво следва',
    step1: 'Търговски инженер преглежда изискванията ви и потвърждава спецификациите.',
    step2: 'Отговаряме по имейл с цена, минимална поръчка и срок за производство — или задаваме уточняващ въпрос.',
    step3: 'Ако проектът пасва, организираме проби, одобрение на дизайн и официална оферта.',
    ctaPrimary: 'Разгледайте надуваемите басейни',
    ctaSecondary: 'Обратно към началото',
    help: 'Трябва да добавите нещо? Отговорете на имейла ни или се свържете с нас на',
  },
  et: {
    title: 'Aitäh — teie päring on vastu võetud',
    intro:
      'Meie müügimeeskonnal on teie andmed. Vaatame läbi iga päringu ja vastame ühe tööpäeva jooksul, tavaliselt varem.',
    nextTitle: 'Mis edasi saab',
    step1: 'Müügiinsener vaatab teie nõuded läbi ja kinnitab tehnilised andmed.',
    step2: 'Vastame e-postiga hinnaga, miinimustellimuse mahuga ja tootmisajaga — või esitame täpsustava küsimuse.',
    step3: 'Kui projekt sobib, korraldame proovid, kujunduste kinnitused ja ametliku pakkumise.',
    ctaPrimary: 'Vaata täispuhutavaid basseine',
    ctaSecondary: 'Tagasi avalehele',
    help: 'Soovite midagi lisada? Vastake meie e-kirjale või võtke meiega ühendust aadressil',
  },
  fa: {
    title: 'سپاس — استعلام شما دریافت شد',
    intro:
      'تیم فروش ما اطلاعات شما را دریافت کرده است. هر استعلام را بررسی می‌کنیم و ظرف یک روز کاری، معمولاً زودتر، پاسخ می‌دهیم.',
    nextTitle: 'مراحل بعدی',
    step1: 'کارشناس فروش الزامات شما را بررسی و مشخصات را تأیید می‌کند.',
    step2: 'با ایمیل و همراه با قیمت، حداقل سفارش و زمان تحویل پاسخ می‌دهیم — یا یک سؤال شفاف‌کننده می‌پرسیم.',
    step3: 'اگر پروژه مناسب باشد، نمونه‌ها، تأیید طرح‌ها و پیش‌فاکتور رسمی را هماهنگ می‌کنیم.',
    ctaPrimary: 'مشاهده استخرهای بادی',
    ctaSecondary: 'بازگشت به صفحه اصلی',
    help: 'نیاز به افزودن چیزی دارید؟ به ایمیل ما پاسخ دهید یا با ما تماس بگیرید:',
  },
  he: {
    title: 'תודה — הפנייה שלך התקבלה',
    intro:
      'צוות המכירות שלנו מחזיק בפרטים שלך. אנחנו בודקים כל פנייה ועונים בתוך יום עסקים אחד, בדרך כלל מוקדם יותר.',
    nextTitle: 'מה קורה עכשיו',
    step1: 'מהנדס מכירות בודק את הדרישות שלך ומאשר את המפרט.',
    step2: 'אנחנו עונים במייל עם מחיר, כמות הזמנה מינימלית וזמן אספקה — או שואלים שאלה מבהירה.',
    step3: 'אם הפרויקט מתאים, אנחנו מארגנים דגימות, אישורי עיצוב והצעת מחיר רשמית.',
    ctaPrimary: 'עיין בבריכות מתנפחות',
    ctaSecondary: 'חזרה לדף הבית',
    help: 'צריך להוסיף משהו? השב למייל שלנו או צור איתנו קשר ב',
  },
  hr: {
    title: 'Hvala — primili smo vaš upit',
    intro:
      'Naš prodajni tim ima vaše podatke. Pregledavamo svaki upit i odgovaramo u roku od jednog radnog dana, obično i ranije.',
    nextTitle: 'Što slijedi',
    step1: 'Prodajni inženjer pregledava vaše zahtjeve i potvrđuje specifikacije.',
    step2: 'Odgovaramo e-poštom s cijenom, minimalnom narudžbom i rokom isporuke — ili postavljamo razjašnjavajuće pitanje.',
    step3: 'Ako projekt odgovara, organiziramo uzorke, odobrenje dizajna i službenu ponudu.',
    ctaPrimary: 'Pregledaj napuhive bazene',
    ctaSecondary: 'Natrag na početnu',
    help: 'Trebate nešto dodati? Odgovorite na našu e-poštu ili nas kontaktirajte na',
  },
  hu: {
    title: 'Köszönjük — megkaptuk ajánlatkérését',
    intro:
      'Értékesítési csapatunk megkapta adatait. Minden ajánlatkérést átnézünk és egy munkanapon belül, általában sokkal hamarabb válaszolunk.',
    nextTitle: 'Mi történik ezután',
    step1: 'Egy értékesítési mérnök átnézi a követelményeit és megerősíti a specifikációkat.',
    step2: 'E-mailben válaszolunk árral, minimális rendelési mennyiséggel és szállítási idővel — vagy tisztázó kérdést teszünk fel.',
    step3: 'Ha a projekt megfelelő, mintákat, grafikai jóváhagyásokat és hivatalos ajánlatot készítünk.',
    ctaPrimary: 'Felfújható medencék megtekintése',
    ctaSecondary: 'Vissza a kezdőlapra',
    help: 'Valamit hozzá szeretne adni? Válaszoljon e-mailünkre vagy vegye fel velünk a kapcsolatot:',
  },
  id: {
    title: 'Terima kasih — permintaan Anda telah kami terima',
    intro:
      'Tim penjualan kami memiliki data Anda. Kami meninjau setiap permintaan dan membalas dalam satu hari kerja, biasanya lebih cepat.',
    nextTitle: 'Apa yang terjadi selanjutnya',
    step1: 'Insinyur penjualan meninjau kebutuhan Anda dan mengonfirmasi spesifikasinya.',
    step2: 'Kami membalas melalui email dengan harga, jumlah pesanan minimum, dan waktu produksi — atau mengajukan pertanyaan klarifikasi.',
    step3: 'Jika proyeknya sesuai, kami mengatur sampel, persetujuan desain, dan penawaran resmi.',
    ctaPrimary: 'Lihat kolam renang tiup',
    ctaSecondary: 'Kembali ke beranda',
    help: 'Perlu menambahkan sesuatu? Balas email kami atau hubungi kami di',
  },
  kk: {
    title: 'Рахмет — сұранысыңыз қабылданды',
    intro:
      'Сатушылар командамыз сіздің деректеріңізді алды. Әрбір сұранымды қарап, бір жұмыс күні ішінде, әдетте одан да жылдам жауап береміз.',
    nextTitle: 'Келесі не болады',
    step1: 'Сатылым инженері талаптарыңызды қарап, техникалық сипаттамаларды растайды.',
    step2: 'Бағасы, минималды тапсырыс көлемі және өндіру мерзімімен электрондық пошта арқылы жауап береміз — немесе нақтылаушы сұрақ қоямыз.',
    step3: 'Жоба сәйкес келсе, үлгілерді, дизайн мақұлдауларын және ресми ұсынысты ұйымдастырамыз.',
    ctaPrimary: 'Үрлемелі бассейндерді көру',
    ctaSecondary: 'Басты бетке оралу',
    help: 'Бірдеңе қосу керек пе? Электрондық поштамызға жауап беріңіз немесе мына адреспен байланысыңыз:',
  },
  lt: {
    title: 'Dėkojame — gavome jūsų užklausą',
    intro:
      'Mūsų pardavimų komanda turi jūsų duomenis. Peržiūrime kiekvieną užklausą ir atsakome per vieną darbo dieną, dažniausiai greičiau.',
    nextTitle: 'Kas toliau',
    step1: 'Pardavimų inžinierius peržiūri jūsų reikalavimus ir patvirtina specifikacijas.',
    step2: 'Atsakome el. paštu su kaina, minimaliu užsakymo kiekiu ir gamybos terminu — arba užduodame patikslinantį klausimą.',
    step3: 'Jei projektas tinka, organizuojame pavyzdžius, dizaino patvirtinimus ir oficialų pasiūlymą.',
    ctaPrimary: 'Peržiūrėti pripučiamus baseinus',
    ctaSecondary: 'Grįžti į pradžią',
    help: 'Reikia ką nors pridėti? Atsakykite į mūsų el. laišką arba susisiekite su mumis',
  },
  lv: {
    title: 'Paldies — jūsu pieprasījums ir saņemts',
    intro:
      'Mūsu pārdošanas komandai ir jūsu dati. Izskatām katru pieprasījumu un atbildam viena darba dienas laikā, parasti ātrāk.',
    nextTitle: 'Kas notiks tālāk',
    step1: 'Pārdošanas inženieris izskata jūsu prasības un apstiprina specifikācijas.',
    step2: 'Atbildam pa e-pastu ar cenu, minimālo pasūtījuma apjomu un izpildes laiku — vai uzdodam precizējošu jautājumu.',
    step3: 'Ja projekts atbilst, organizējam paraugus, dizaina apstiprinājumus un oficiālu piedāvājumu.',
    ctaPrimary: 'Skatīt piepūšamos baseinus',
    ctaSecondary: 'Atpakaļ uz sākumlapu',
    help: 'Vajag kaut ko pievienot? Atbildiet uz mūsu e-pastu vai sazinieties ar mums',
  },
  ms: {
    title: 'Terima kasih — pertanyaan anda telah diterima',
    intro:
      'Jualan kami mempunyai butiran anda. Kami menyemak setiap pertanyaan dan membalas dalam satu hari bekerja, biasanya lebih cepat.',
    nextTitle: 'Apa yang berlaku seterusnya',
    step1: 'Jurutera jualan menyemak keperluan anda dan mengesahkan spesifikasi.',
    step2: 'Kami membalas melalui e-mel dengan harga, kuantiti pesanan minimum dan tempoh pengeluaran — atau mengemukakan soalan penjelasan.',
    step3: 'Jika projek sesuai, kami mengaturkan sampel, kelulusan reka bentuk dan sebut harga rasmi.',
    ctaPrimary: 'Lihat kolam tiup',
    ctaSecondary: 'Kembali ke laman utama',
    help: 'Perlu menambah sesuatu? Balas e-mel kami atau hubungi kami di',
  },
  ro: {
    title: 'Vă mulțumim — am primit solicitarea dvs.',
    intro:
      'Echipa noastră de vânzări are datele dvs. Analizăm fiecare solicitare și răspundem în termen de o zi lucrătoare, de obicei mult mai repede.',
    nextTitle: 'Ce urmează',
    step1: 'Un inginer de vânzări analizează cerințele dvs. și confirmă specificațiile.',
    step2: 'Răspundem prin e-mail cu preț, cantitatea minimă de comandă și termenul de producție — sau punem o întrebare de clarificare.',
    step3: 'Dacă proiectul se potrivește, organizăm mostre, aprobările designului și o ofertă formală.',
    ctaPrimary: 'Vezi piscinele gonflabile',
    ctaSecondary: 'Înapoi la pagina principală',
    help: 'Trebuie să adăugați ceva? Răspundeți la e-mailul nostru sau contactați-ne la',
  },
  sk: {
    title: 'Ďakujeme — prijali sme vašu žiadosť',
    intro:
      'Náš obchodný tím má vaše údaje. Každú žiadosť posudzujeme a odpovedáme do jedného pracovného dňa, zvyčajne skôr.',
    nextTitle: 'Čo nasleduje',
    step1: 'Obchodný inžinier posúdi vaše požiadavky a potvrdí špecifikácie.',
    step2: 'Odpovedáme e-mailom s cenou, minimálnym objednávkovým množstvom a dodacou lehotou — alebo s objasňujúcou otázkou.',
    step3: 'Ak projekt sedí, zabezpečíme vzorky, schválenie grafiky a formálnu ponuku.',
    ctaPrimary: 'Pozrieť nafukovacie bazény',
    ctaSecondary: 'Späť na domovskú stránku',
    help: 'Potrebujete niečo doplniť? Odpovedzte na náš e-mail alebo nás kontaktujte na',
  },
  sl: {
    title: 'Hvala — vaše povpraševanje je bilo prejeto',
    intro:
      'Naša prodajna ekipa ima vaše podatke. Pregledamo vsako povpraševanje in odgovorimo v enem delovnem dnevu, običajno prej.',
    nextTitle: 'Kaj se zgodi zdaj',
    step1: 'Prodajni inženir pregleda vaše zahteve in potrdi specifikacije.',
    step2: 'Odgovorimo po e-pošti s ceno, minimalnim naročilom in rokom izdelave — ali z vprašanjem za pojasnitev.',
    step3: 'Če projekt ustreza, organiziramo vzorce, potrditve oblikovanja in uradno ponudbo.',
    ctaPrimary: 'Poglejte napihljive bazene',
    ctaSecondary: 'Nazaj na domačo stran',
    help: 'Želite kaj dodati? Odgovorite na našo e-pošto ali nas kontaktirajte na',
  },
  sr: {
    title: 'Hvala — primili smo vaš upit',
    intro:
      'Naš prodajni tim ima vaše podatke. Pregledamo svaki upit i odgovaramo u roku od jednog radnog dana, obično i ranije.',
    nextTitle: 'Šta sledi',
    step1: 'Prodajni inženjer pregleda vaše zahteve i potvrđuje specifikacije.',
    step2: 'Odgovaramo e-poštom sa cenom, minimalnom porudžbinom i rokom isporuke — ili postavljamo razjašnjavajuće pitanje.',
    step3: 'Ako projekat odgovara, organizujemo uzorke, odobrenje dizajna i zvaničnu ponudu.',
    ctaPrimary: 'Pogledajte naduvne bazene',
    ctaSecondary: 'Nazad na početnu',
    help: 'Trebate nešto da dodate? Odgovorite na naš e-mail ili nas kontaktirajte na',
  },
  th: {
    title: 'ขอบคุณ — ได้รับการสอบถามของคุณแล้ว',
    intro:
      'ทีมขายของเราได้รับข้อมูลของคุณแล้ว เราตรวจสอบการสอบถามทุกครั้งและตอบกลับภายในหนึ่งวันทำการ โดยปกติจะเร็วกว่านั้น',
    nextTitle: 'ขั้นตอนถัดไป',
    step1: 'วิศวกรฝ่ายขายตรวจสอบความต้องการของคุณและยืนยันข้อมูลจำเพาะ',
    step2: 'เราตอบกลับทางอีเมลพร้อมราคา จำนวนสั่งซื้อขั้นต่ำ และระยะเวลาผลิต — หรือสอบถามข้อมูลเพิ่มเติม',
    step3: 'หากโครงการเหมาะสม เราจัดเตรียมตัวอย่าง การอนุมัติแบบ และใบเสนอราคาอย่างเป็นทางการ',
    ctaPrimary: 'ดูสระว่ายน้ำแบบเป่าลม',
    ctaSecondary: 'กลับไปหน้าแรก',
    help: 'ต้องการเพิ่มข้อมูลหรือไม่ ตอบกลับอีเมลของเราหรือติดต่อเราที่',
  },
  tl: {
    title: 'Salamat — nakuha na namin ang iyong inquiry',
    intro:
      'Mayroon na ang aming sales team ng iyong mga detalye. Sinusuri namin ang bawat inquiry at sumasagot sa loob ng isang araw na trabaho, kadalasan mas mabilis.',
    nextTitle: 'Anong susunod',
    step1: 'Sinusuri ng sales engineer ang iyong mga kinakailangan at kinukumpirma ang mga detalye.',
    step2: 'Sumasagot kami sa email na may presyo, minimum order quantity, at lead time — o magtatanong ng paglilinaw.',
    step3: 'Kung angkop ang proyekto, inaayos namin ang mga sample, pag-apruba ng disenyo, at pormal na quotation.',
    ctaPrimary: 'Tingnan ang mga inflatable pool',
    ctaSecondary: 'Bumalik sa home',
    help: 'May idadagdag ka ba? Sumagot sa aming email o makipag-ugnayan sa amin sa',
  },
  tr: {
    title: 'Teşekkürler — talebiniz alındı',
    intro:
      'Satış ekibimiz bilgilerinizi aldı. Her talebi inceliyor ve bir iş günü içinde, genellikle daha kısa sürede yanıt veriyoruz.',
    nextTitle: 'Sıradaki adımlar',
    step1: 'Bir satış mühendisi gereksinimlerinizi inceler ve teknik özellikleri onaylar.',
    step2: 'Fiyat, minimum sipariş miktarı ve üretim süresiyle e-posta yoluyla yanıt veririz — ya da netleştirici bir soru sorarız.',
    step3: 'Proje uygunsa numuneler, tasarım onayları ve resmi teklif düzenleriz.',
    ctaPrimary: 'Şişme havuzları görüntüle',
    ctaSecondary: 'Ana sayfaya dön',
    help: 'Bir şey eklemek ister misiniz? E-postamıza yanıt verin veya bize şu adresten ulaşın:',
  },
  uk: {
    title: 'Дякуємо — ваш запит отримано',
    intro:
      'Наша команда продажів отримала ваші дані. Ми розглядаємо кожен запит і відповідаємо протягом одного робочого дня, зазвичай швидше.',
    nextTitle: 'Що далі',
    step1: 'Інженер з продажів розглядає ваші вимоги та підтверджує специфікацію.',
    step2: 'Ми відповімо електронною поштою з ціною, мінімальним замовленням і терміном виробництва — або поставимо уточнювальне запитання.',
    step3: 'Якщо проєкт підходить, ми організуємо зразки, затвердження макетів та офіційну комерційну пропозицію.',
    ctaPrimary: 'Переглянути надувні басейни',
    ctaSecondary: 'На головну',
    help: "Потрібно щось додати? Відповідайте на наш лист або зв'яжіться з нами за адресою",
  },
  uz: {
    title: "Rahmat — so'rovingiz qabul qilindi",
    intro:
      "Sotuvlar jamoamiz ma'lumotlaringizni oldi. Har bir so'rovni ko'rib chiqamiz va bitta ish kuni ichida, odatda undan ham tezroq javob beramiz.",
    nextTitle: 'Keyingi qadamlar',
    step1: "Sotuv muhandisi talablaringizni ko'rib chiqadi va texnik ko'rsatkichlarni tasdiqlaydi.",
    step2: "Narx, minimal buyurtma miqdori va ishlab chiqarish muddati bilan elektron pochta orqali javob beramiz — yoki aniqlashtiruvchi savol beramiz.",
    step3: "Loyiha mos kelsa, namunalar, dizayn tasdiqlari va rasmiy taklifni tashkil qilamiz.",
    ctaPrimary: "Shishiriladigan havzalarni ko'rish",
    ctaSecondary: 'Bosh sahifaga qaytish',
    help: "Biror narsa qo'shmoqchimisiz? Elektron pochtamizga javob bering yoki biz bilan bog'laning:",
  },
};

export function getThankYouCopy(lang?: string): ThankYouCopy {
  return (lang && THANK_YOU[lang]) || EN;
}
