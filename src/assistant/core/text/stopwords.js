// Words that carry no topic. Already normalised: no accents, no harakat.
const list = (words) => new Set(words.trim().split(/\s+/))

export const STOP_WORDS = {
  en: list(`
    a an the and or but if of to in on at by for from with without about into over as is are was were
    be been being am do does did doing done have has had having can could will would shall should may
    might must i me my you your yours he him his she her it its we us our they them their this that
    these those there here what which who whom whose when where why how s t d ll re ve m don didn
    doesn isn not no yes so than then too very just also any some all each every more most other
    please tell give show let get got want like really exactly anything something thing things
    much many now currently up out one ones okay ok well oh hey whats hes shes thats im need use using used user people person someone
    anyone somebody explain describe curious wondering possible able quick question right still ever wich wht waht find help helps together
    several consider considering kind kinds sort type types overview exactly basically actual whole entire
    look looks there here behind next last such rather quite maybe perhaps guess think thinking say says
    talk chat ask asking answer hear heard read reading learn learned interested wonder made make makes
    being thing go goes going come comes take takes put set way ways bit lot lots at all really truly
    simply briefly short quickly quick else away across through between during while because though somewhere somehow anywhere works way happens happen dev`),
  fr: list(`
    le la les l un une des du de d et ou mais si a au aux en dans sur sous par pour avec sans chez
    est es sont etait etre ete suis ai as avez ont avait avoir je j me m moi tu te toi vous
    votre vos il elle ils elles on nous notre nos lui leur leurs son sa ses mon ma mes ce c cet cette
    ces ca cela que qu qui quoi quel quelle quels quelles dont ou quand comment pourquoi combien
    ne n pas plus moins tres aussi bien s se y t donc alors car comme tout tous toute toutes autre
    autres peut peux pouvez veux voulez voudrais svp plait dis dites donne donnez moi montre montrez
    oui non chose choses quelque quelques vraiment maintenant actuellement deja qqch
    besoin utiliser utilisant quelqu expliquer expliquez decrire possible question faut fait faire trouver aide aider aimerais savoir
    peu pouvoir pourrait pourriez voudriez plutot encore toujours meme afin ainsi parmi entre pendant depuis
    vers selon exactement brievement rapidement simplement genre sorte type types  chacun certaines
    certains plusieurs beaucoup trop assez raconte racontez interesse interessee interesser
    demander demande repondre reponse avoir etes sera serait seront mot mots gros bref coup es peux puis moyen facon maniere chose cote moment poursuit poursuivre suit suivi suivie voulu truc trucs`),
  ar: list(`
    في من الي علي عن مع هذا هذه ذلك تلك هو هي هم انت انا نحن ما ماذا مادا من هل كيف متي اين لماذا كم
    اي ايه الذي التي الذين و او ثم لكن ان انه انها كان كانت يكون تكون قد لقد لا لم لن ليس نعم كل بعض
    غير بين عند لدي لديه لديها له لها لي لك به بها فيه فيها منه منها عنه عنها عليه اليه يا اذا حتي بعد
    قبل ايضا جدا فقط الان حاليا هنا هناك شي شيء اريد ممكن يمكن يمكنك تستطيع اخبرني قل اعطني ارني
    شنو واش فين علاش كيفاش ديال ديالو ديالك لي هاد
    ماهي ماهو اللي كي ديالك بغيت عندو عندك واحد اشرح اعرف نعرف سؤال تعرف يوجد توجد ام
    مدي اجد اجده اجدها حدثني كلمني نوع مناسب
    بدون يرغب يريد يقبل يستطيع نقدر قادر بشكل بصفه خلال اثناء حول ضمن فريقنا فريق باختصار بسرعه
    يساعد يساعدني دابا بزاف شويه كاين كاينه عنده عندها اخر اخري احد احدي عده متعدد يمكنني يمكننا تعرفون شركتنا يواصل يحدد اجري اجرا اجريت استطيع الوقت نوعيه فالباكند`),
}

export const isStopWord = (word, lang) => STOP_WORDS[lang].has(word)
export const isAnyStopWord = (word) => Object.values(STOP_WORDS).some((set) => set.has(word))
