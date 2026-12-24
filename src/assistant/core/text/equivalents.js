import { normalize } from './normalize.js'
import { STEMMERS } from './stem.js'

// Words that visitors use instead of the words in the facts. Unlike the
// concepts, they do not choose an intent: they only help the search.
// Order: English | French | Arabic.
const GROUPS = {
  phone: 'phone iphone mobile smartphone android tablet | telephone portable mobile smartphone tablette | هاتف هواتف الهاتف الهواتف جوال موبايل ايفون',
  photo: 'photo picture pic image | photo image | صوره صور',
  upload: 'upload uploaded sent send leave | envoye envoyer partent televerse televerser | ترسل ترفع رفع ارسال',
  free: 'free paid pay account signup register | gratuit gratuitement payant payer compte inscription inscrire | مجاني مجانا حساب تسجيل',
  offline: 'offline internet connection wifi | horsligne connexion internet wifi | انترنت اتصال',
  background: 'background backdrop | fond arriereplan | خلفيه',
  file: 'file document scan attach attachment | fichier document piece | ملف ملفات وثيقه وثائق',
  merge: 'merge combine join assemble | fusionner assembler combiner regrouper | دمج جمع',
  compress: 'compress shrink reduce smaller lighter heavy big | reduire compresser alleger lourd | ضغط تصغير تقليص ثقيل',
  price: 'price | prix tarif | سعر اسعار ثمن',
  purchase: 'purchase buy buying procurement | achat achats acheter commande | شراء اشتري مشتريات',
  shop: 'shop shopkeeper store grocery grocer | commerce epicerie epicier magasin boutique hanout commercant | محل محلات متجر دكان دكاكين بقاله بقال حانوت بقالتي',
  credit: 'credit debt owe owing tab | credit dette doivent ardoise | ديون كريدي',
  booking: 'booking book slot reservation reserve | reservation creneau seance reserver | حجز حصه',
  double: 'double twice same | double fois | مزدوج مرتين نفس',
  driving: 'drivingschool driving | autoecole permis conduite | سياقه قياده',
  clothes: 'clothing clothes fashion apparel | vetement vetements mode habits | ملابس ازياء ثياب',
  approve: 'approval approve signoff sign validate | valider validation approuver approbation | موافقه يوافق اعتماد',
  compute: 'compute calculate | calcule calculer | يحسب حساب',
  log: 'log history trace | journal historique trace | سجل',
  permission: 'permission role access right | permission role droit acces | صلاحيه صلاحيات ادوار دور',
  restaurant: 'restaurant sushi japanese | restaurant sushi japonais | مطعم سوشي ياباني',
}

const PHRASES = [
  ['arriere plan', 'arriereplan'], ['hors ligne', 'horsligne'], ['sign up', 'signup'],
  ['sign off', 'signoff'], ['log in', 'account'],
].map(([phrase, word]) => [` ${phrase} `, ` ${word} `])

const LANG_ORDER = ['en', 'fr', 'ar']
const canonical = new Map()
for (const [name, words] of Object.entries(GROUPS)) {
  words.split('|').forEach((group, index) => {
    for (const word of group.trim().split(/\s+/).map(normalize)) {
      canonical.set(word, name)
      canonical.set(STEMMERS[LANG_ORDER[index]](word), name)
    }
  })
}

export function joinSearchPhrases(normalised) {
  let text = ` ${normalised} `
  for (const [phrase, word] of PHRASES) text = text.replaceAll(phrase, word)
  return text.trim()
}

/** The shared name of a word that has equivalents, or its stem. */
export function searchTerm(word, lang) {
  const stem = STEMMERS[lang](word)
  return canonical.get(word) ?? canonical.get(stem) ?? stem
}
