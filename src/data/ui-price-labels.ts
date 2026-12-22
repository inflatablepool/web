/**
 * Price-label translations for product cards (machine-reviewed).
 *
 * Technical strings (FOB Qingdao) stay untranslated; the surrounding labels do
 * not change commercial meaning.
 */

export interface PriceLabels {
  from: string;
  fob: string;
  quoteCta: string;
}

const EN: PriceLabels = {
  from: 'From',
  fob: 'FOB Qingdao · quotation basis',
  quoteCta: 'Request Wholesale Quote',
};

const LABELS: Record<string, PriceLabels> = {
  de: { from: 'Ab', fob: 'FOB Qingdao · Angebotsgrundlage', quoteCta: 'Großhandelsangebot anfordern' },
  fr: { from: 'À partir de', fob: 'FOB Qingdao · base de devis', quoteCta: 'Demander un devis de gros' },
  es: { from: 'Desde', fob: 'FOB Qingdao · base de cotización', quoteCta: 'Solicitar cotización mayorista' },
  it: { from: 'Da', fob: 'FOB Qingdao · base di preventivo', quoteCta: 'Richiedi preventivo all’ingrosso' },
  nl: { from: 'Vanaf', fob: 'FOB Qingdao · offertebasis', quoteCta: 'Groothandelsofferte aanvragen' },
  pt: { from: 'A partir de', fob: 'FOB Qingdao · base de cotação', quoteCta: 'Solicitar cotação de atacado' },
  ru: { from: 'От', fob: 'FOB Qingdao · основа предложения', quoteCta: 'Запросить оптовое предложение' },
  uk: { from: 'Від', fob: 'FOB Qingdao · основа пропозиції', quoteCta: 'Запросити оптову пропозицію' },
  pl: { from: 'Od', fob: 'FOB Qingdao · podstawa oferty', quoteCta: 'Poproś o ofertę hurtową' },
  cs: { from: 'Od', fob: 'FOB Qingdao · základ nabídky', quoteCta: 'Vyžádat velkoobchodní nabídku' },
  sk: { from: 'Od', fob: 'FOB Qingdao · základ ponuky', quoteCta: 'Vyžiadať veľkoobchodnú ponuku' },
  sl: { from: 'Od', fob: 'FOB Qingdao · osnova ponudbe', quoteCta: 'Zahtevaj veleprodajno ponudbo' },
  hr: { from: 'Od', fob: 'FOB Qingdao · osnova ponude', quoteCta: 'Zatraži veleprodajnu ponudu' },
  sr: { from: 'Од', fob: 'FOB Qingdao · основа понуде', quoteCta: 'Затражи велепродајну понуду' },
  bg: { from: 'От', fob: 'FOB Qingdao · база на оферта', quoteCta: 'Заявете предложение за едро' },
  ro: { from: 'De la', fob: 'FOB Qingdao · bază de ofertă', quoteCta: 'Solicită ofertă angro' },
  hu: { from: 'Ettől:', fob: 'FOB Qingdao · ajánlati alap', quoteCta: 'Nagykereskedelmi ajánlat kérése' },
  el: { from: 'Από', fob: 'FOB Qingdao · βάση προσφοράς', quoteCta: 'Ζητήστε προσφορά χονδρικής' },
  tr: { from: 'Başlangıç', fob: 'FOB Qingdao · teklif esası', quoteCta: 'Toptan teklif isteyin' },
  az: { from: 'Başlayan', fob: 'FOB Qingdao · təklif əsası', quoteCta: 'Topdan təklif tələb edin' },
  kk: { from: 'Бастап', fob: 'FOB Qingdao · ұсыныс негізі', quoteCta: 'Көтерме ұсынысты сұрау' },
  uz: { from: 'Dan', fob: 'FOB Qingdao · taklif asosi', quoteCta: 'Ulgurji taklif so‘rash' },
  lt: { from: 'Nuo', fob: 'FOB Qingdao · pasiūlymo pagrindas', quoteCta: 'Prašyti didmeninio pasiūlymo' },
  lv: { from: 'No', fob: 'FOB Qingdao · piedāvājuma pamats', quoteCta: 'Pieprasīt vairumtirdzniecības piedāvājumu' },
  et: { from: 'Alates', fob: 'FOB Qingdao · pakkumise alus', quoteCta: 'Küsi hulgipakkumist' },
  fi: { from: 'Alkaen', fob: 'FOB Qingdao · tarjouksen peruste', quoteCta: 'Pyydä tukkuhintatarjous' },
  da: { from: 'Fra', fob: 'FOB Qingdao · tilbudsgrundlag', quoteCta: 'Anmod om engroshandelstilbud' },
  sv: { from: 'Från', fob: 'FOB Qingdao · offertunderlag', quoteCta: 'Begär grossistoffert' },
  no: { from: 'Fra', fob: 'FOB Qingdao · tilbudsgrunnlag', quoteCta: 'Be om engroshandelstilbud' },
  ar: { from: 'ابتداءً من', fob: 'FOB Qingdao · أساس عرض السعر', quoteCta: 'اطلب عرض سعر بالجملة' },
  he: { from: 'החל מ-', fob: 'FOB Qingdao · בסיס הצעת מחיר', quoteCta: 'בקש הצעת מחיר סיטונאית' },
  fa: { from: 'از', fob: 'FOB Qingdao · مبنای پیشنهاد قیمت', quoteCta: 'درخواست پیشنهاد عمده‌فروشی' },
  th: { from: 'เริ่มต้นที่', fob: 'FOB Qingdao · ฐานใบเสนอราคา', quoteCta: 'ขอใบเสนอราคาขายส่ง' },
  id: { from: 'Mulai', fob: 'FOB Qingdao · dasar penawaran', quoteCta: 'Minta penawaran grosir' },
  ms: { from: 'Bermula', fob: 'FOB Qingdao · asas sebut harga', quoteCta: 'Minta sebut harga borong' },
  tl: { from: 'Mula sa', fob: 'FOB Qingdao · batayan ng quote', quoteCta: 'Humingi ng wholesale quote' },
};

export function getPriceLabels(lang: string | undefined): PriceLabels {
  return (lang && LABELS[lang]) || EN;
}
