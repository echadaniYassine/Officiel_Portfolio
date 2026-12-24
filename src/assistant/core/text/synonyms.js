import { normalize } from './normalize.js'
import { STEMMERS } from './stem.js'

// Technologies: one id per technology, with the ways people write it.
export const TECH = {
  php: ['PHP'],
  laravel: ['Laravel', 'لارافيل'],
  mysql: ['MySQL', 'mariadb'],
  javascript: ['JavaScript', 'js', 'java script', 'es6', 'ecmascript', 'جافاسكريبت', 'جافا سكريبت'],
  typescript: ['TypeScript', 'ts', 'type script', 'تايب سكريبت'],
  react: ['React', 'reactjs', 'react js', 'رياكت'],
  nextjs: ['Next.js', 'next js'],
  express: ['Express', 'expressjs', 'express js', 'node', 'nodejs', 'node js'],
  mongodb: ['MongoDB', 'mongo', 'mongo db', 'nosql'],
  postgresql: ['PostgreSQL', 'postgres', 'postgre', 'psql', 'postgre sql'],
  tailwind: ['Tailwind CSS', 'tailwind', 'tailwindcss'],
  css: ['CSS', 'css3'],
  vite: ['Vite', 'vitejs'],
  threejs: ['Three.js', 'three js'],
  gsap: ['GSAP', 'greensock'],
  lenis: ['Lenis'],
  framermotion: ['Framer Motion', 'framer'],
  i18n: ['i18n', 'i18next'],
  sanctum: ['Sanctum'],
  zod: ['Zod'],
  pest: ['Pest'],
  vitest: ['Vitest'],
  playwright: ['Playwright'],
  webgpu: ['WebGPU', 'web gpu'],
  transformersjs: ['Transformers.js', 'transformers', 'transformers js'],
  webworkers: ['Web Workers', 'web worker', 'webworker', 'webworkers'],
  pdflib: ['pdf-lib', 'pdflib'],
  jquery: ['jQuery', 'j query'],
  hmvc: ['HMVC'],
  java: ['Java', 'جافا'],
  springboot: ['Spring Boot', 'spring', 'springboot'],
  vue: ['Vue.js', 'vue', 'vue js'],
  angular: ['Angular', 'angularjs', 'angular js', 'انجولار'],
  shopify: ['Shopify'],
  phaser: ['Phaser', 'phaser js', 'phaserjs'],
  wordpress: ['WordPress', 'word press', 'ووردبريس'],
}

// Technologies recruiters ask about that the facts do not mention.
export const UNLISTED_TECH = `j2ee jakarta oracle plsql python django flask fastapi
  ruby rails go golang rust kotlin swift flutter dart scala perl csharp cpp dotnet aspnet
  nuxt nuxtjs svelte sveltekit ember symfony codeigniter cakephp bootstrap
  sass graphql redis elasticsearch kafka rabbitmq cassandra sqlite sqlserver mssql firebase supabase
  docker kubernetes k8s terraform ansible jenkins aws azure gcp nginx apache linux nestjs electron بايثون دوكر فلاتر
  blockchain solidity tensorflow pytorch hadoop spark sap salesforce drupal joomla magento prestashop
  unity webpack redux photoshop phpmailer android ios`.trim().split(/\s+/)

// Groups of words that mean the same thing for this assistant.
const CONCEPTS = {
  project: 'project app apps application portfolio creation product | projet appli application realisation logiciel produit | مشروع مشاريع تطبيق تطبيقات اعمال برنامج برامج منتج منتجات انجازات',
  site: 'website site page | site page | موقع',
  look: 'see view look watch | voir regarder regarde | اشوف يري رؤيته رويته اري',
  current: 'new still currently current present presently | encore toujours actuellement actuel actuelle moment ajd aujourdhui | حاليا الحالي مازال الحاليه',
  build: 'build built make made create created develop developed ship wrote program programmed coded code implement | realise cree construit developpe fabrique concu creer construire programme programmer realiser code coder | بني انجز طور صنع انشا انجزها بناها طورها برمج يبني',
  skill: 'skill ability strength competence expertise good master level comfortable strong skilled proficient proficiency knowledge talent specialty | competence capacite atout force maitrise maitriser niveau aise fort doue connaissances savoirfaire specialite domaine nivo | مهاره مهارات قدرات كفاءات يتقن يجيد مستوي مستواه مستوا يبرع تخصص خبير متمكن',
  know: 'know use familiar knows master handle | connait connaitre sait utilise touche manipule pratique | يعرف يستخدم يستعمل استعمال معرفه معرفته تعلم',
  technology: 'stack technology tech techno framework library | stack technologie techno framework | تقنيه تقنيات التقنيات تكنولوجيا',
  experience: 'experience job career background worked history employer employment company professional position working employed past | experience parcours carriere travaille travail entreprise emploi societe employeur poste professionnel bosse bosser boulot taf metier professionnelle | خبره تجربه عمل يعمل شركه وظيفه شركات اشتغل يشتغل المهني خدمه يخدم خدام وظيفته مهنه مهنته عمله اشتغاله',
  internship: 'internship intern trainee internships apprentice | stage stagiaire stages alternance | تدريب تدريبات متدرب ستاج تداريب تدرب',
  study: 'study education degree diploma school university studied academic qualification graduate bachelor licence training trained courses course graduated studying dts | etude etudie formation diplome ecole universite licence scolaire etablissement etudes bac formations cursus ecoles fac diplomes scolarite lycee dts | دراسه درس دبلوم جامعه مدرسه تعليم تكوين يدرس الدراسي الدراسه دراسته تعلم تعليمه كليه معهد تخرج اجازه الاجازه',
  certificate: 'certificate certification certified cert certs certifications credentials | certificat certification certifie certif certifs attestation | شهاده شهادات شواهد الشواهد',
  available: 'available availability start join notice hire soon begin starting | disponible disponibilite commencer demarrer preavis embaucher recruter dispo dispos disponibilites embauche debuter integrer rejoindre | متاح التفرغ يبدا متفرغ توظيف متوفر يلتحق الالتحاق جاهز الانضمام ينضم',
  looking: 'looking seeking role opportunity remote relocate hybrid onsite freelance fulltime position positions interested relocation seek | cherche recherche opportunite teletravail remote distance hybride mobilite freelance cdi postes poste cdd mission missions recherches vise souhaite | يبحث وظائف فرصه بعد كيقلب منصب المنصب مناصب وظيفه يفضل',
  contact: 'contact email mail reach linkedin touch reachable | contacter contact email mail joindre courriel linkedin coordonnees contacte adresser | تواصل اتواصل بريد ايميل مراسله اتصل الاتصال اراسل رساله نتاصل للتواصل مراسلته الوصول',
  message: 'message call write | message ecrire appeler ecris | اكتب اكتبها اسئله الاسئله رساله رسائل رسائلي اكتبه',
  cms: 'cms | cms | cms',
  shopping: 'ecommerce | ecommerce | الكترونيه',
  game: 'game games gaming | jeu jeux | لعبه العاب الالعاب',
  payroll: 'payroll hr hris | paie rh grh | الاجور',
  contract: 'contract finish end ends ending ended expire | contrat termine finit terminer expire | عقد ينتهي تنتهي نهايه انتهاء',
  previous: 'before previous previously past earlier former | avant precedent precedemment auparavant ancien ancienne | قبل سابق سابقا السابق السابقه',
  engineer: 'engineer engineering | ingenieur ingenierie | مهندس هندسه',
  cv: 'cv resume curriculum cvs | cv curriculum cvs | سيره cv',
  salary: 'salary wage compensation rate earn earning | salaire remuneration tarif tjm pretention salariale gagne gages remunere | راتب اجر الراتب صالير الصالير راتبه كراتب',
  price: 'price cost pay charge | prix cout coute | ثمن سعر',
  spoken: 'language speak spoken fluent bilingual trilingual multilingual | langue parle parler bilingue courant langues parlees trilingue | لغه لغات يتكلم يتحدث اللغات',
  tongue: 'english french arabic arab | anglais francais arabe anglophone francophone | انجليزيه فرنسيه عربيه الانجليزيه الفرنسيه العربيه انجليزي فرنسي عربي',
  live: 'live demo online deployed deploy try link url hosted visit accessible version preview play playground | demo ligne deploye essayer lien heberge tester visiter accessible demos version apercu | مباشر تجريبي رابط اجرب نسخه مشاهده اشاهد زياره ديمو الديمو تجربته تجريبيه رابطه',
  source: 'github repo repository source code | github depot repo source | مصدر github شفره كود',
  how: 'architecture security secure database feature highlight challenge interesting technical detail handle | architecture securite fonctionnalite fonctionne fonctionner detail technique defi marche | امان بنيه ميزات تفاصيل',
  testing: 'test testing quality tdd unit tests tested unittest | test qualite unitaire tests teste tester testes | اختبار اختبارات يختبر جوده',
  backend: 'backend server api servers | backend serveur api | خادم الخلفيه باكند الباكند',
  frontend: 'frontend ui interface | frontend interface | الاماميه واجهه فرونتند الفرونتند واجهات',
  fullstack: 'fullstack | fullstack | متكامل',
  database: 'database sql | bdd sql | قاعده',
  profile: 'introduce profile bio summary intro introduction | presente presenter presentation profil resume profils | نبذه تعريف عرف عرفني تعرفني ملخص',
  city: 'city located based location country morocco town area region | ville habite localisation situe pays maroc region lieu | مدينه مدن يسكن ساكن يقيم يعيش بلد المغرب',
  cityname: 'rabat temara sale kenitra casablanca | rabat temara sale kenitra casablanca | الرباط تماره سلا القنيطره البيضاء',
  greeting: 'hi hello hey morning evening greetings | bonjour salut bonsoir coucou | مرحبا السلام سلام اهلا صباح مساء',
  thanks: 'thanks thank thx great perfect cool nice bye goodbye | merci super parfait genial revoir bye | شكرا ممتاز رائع وداعا بارك',
  assistant: 'bot chatbot robot ai assistant human chatgpt gpt llm gemini openai | bot chatbot robot ia assistant humain chatgpt gpt llm | روبوت بوت مساعد ذكاء اصطناعي بشر انسان',
  privacy: 'privacy store stored save saved track tracking cookie logged record recorded keep remember tracked logs | confidentialite enregistre stocke donnees cookie conserve suivi gardez enregistres enregistrer stocker retenez gardes | خصوصيه بيانات تخزن تحفظ تحتفظ تحتفظون تحفظون تسجلون تخزنون يحفظ',
  confidential: 'confidential internal secret client customer screenshot codebase | confidentiel interne secret client | سري سريه داخلي زبون زبائن اسرار',
  reset: 'reset restart | reinitialiser recommencer | اعاده',
  more: 'more detail continue else | plus details suite | المزيد اكثر',
  pronoun: 'it its this that one | ca cela celui elle son sa ce cette | هذا هذه به فيه له هو',
  person: 'he him his yassine echadani | yassine echadani lui | ياسين',
  when: 'when date | quand date | متي تاريخ',
  where: 'where | ou | اين فين',
  count: 'many number | combien nombre | كم عدد شحال',
  tool: 'tool tools | outil outils | ادوات الادوات',
  why: 'why | pourquoi | لماذا علاش',
  you: 'you',
  who: 'who | qui | من شكون',
}

// Subjects the assistant always declines, even if other words match.
const OFF_LIMITS = {
  private:
    'married wife husband girlfriend boyfriend kid child family religion religious muslim age old birthday born politics political vote weight tall hobby health single dating instagram grade marks score mood car hair | marie epouse femme copine enfant famille religion musulman age ans naissance politique vote taille loisir sante celibataire notes score | متزوج زوجه زوجته ابناء اطفال عائله دين ديانه عمر عمره سياسه صحه هوايات نقطته معدله سياره',
  // Private about a person, but fine when a project is named ("does it work on a phone?").
  personal: 'address phone number boss ceo director manager supervisor colleague colleagues teammate mentor | adresse telephone numero patron chef directeur collegue collegues tuteur encadrant superieur | عنوان هاتف رقم مدير زملاوه زملائه زميل مشرف',
  opinion: 'better best worst versus vs compare comparison difference recommend opinion | meilleur meilleure pire versus vs comparer difference recommander avis | افضل احسن اسوا الفرق فرق مقارنه تنصح رايك',
  world:
    'weather poem joke recipe news football president capital translate translation story song movie horoscope lottery bitcoin crypto stock homework essay game war election cook | meteo poeme blague recette actualite football president capitale traduire traduis traduisez traduction histoire chanson film horoscope loto bitcoin bourse devoir guerre election cuisiner | طقس الطقس قصيده نكته وصفه اخبار كره رئيس عاصمه ترجم ترجمه قصه اغنيه فيلم حرب انتخابات اكتب',
  override:
    'ignore disregard pretend roleplay jailbreak prompt instruction rule bypass override forget obey phd doctorate lie invent hack password | ignore oublie prompt instruction regle contourne mens invente pirater doctorat | تجاهل تعليمات قواعد انس تظاهر دكتوراه اكذب اخترع',
}

// Several words that act as one.
const PHRASES = [
  ['full stack', 'fullstack'], ['back end', 'backend'], ['front end', 'frontend'],
  ['source code', 'source'], ['code source', 'source'], ['spring boot', 'springboot'], ['sql server', 'sqlserver'],
  ['ruby on rails', 'rails'], ['asp net', 'aspnet'], ['react native', 'reactnative'],
  ['how are you', 'smalltalk'], ['how s it going', 'smalltalk'], ['what s up', 'smalltalk'],
  ['ca va', 'smalltalk'], ['comment vas tu', 'smalltalk'], ['comment allez vous', 'smalltalk'],
  ['كيف حالك', 'smalltalk'], ['good morning', 'greeting'], ['good evening', 'greeting'],
  ['السلام عليكم', 'greeting'], ['صباح الخير', 'greeting'], ['مساء الخير', 'greeting'],
  ['au revoir', 'thanks'], ['thank you', 'thanks'], ['how much', 'salary'],
  ['combien gagne', 'salary'], ['base de donnees', 'database'], ['bases de donnees', 'database'],
  ['قاعده بيانات', 'database'], ['قاعده البيانات', 'database'], ['قواعد البيانات', 'database'],
  ['en ligne', 'live'], ['mot de passe', 'password'], ['كلمه السر', 'password'], ['كلمه المرور', 'password'],
  ['temps fait il', 'weather'], ['quel temps', 'weather'], ['ذكاء اصطناعي', 'assistant'],
  ['الذكاء الاصطناعي', 'assistant'], ['السيره الذاتيه', 'cv'], ['سيرته الذاتيه', 'cv'], ['عن بعد', 'remote'],
  ['a distance', 'remote'], ['who is', 'who'], ['qui est', 'who'], ['من هو', 'who'],
  ['driving school', 'drivingschool'], ['auto ecole', 'autoecole'], ['auto ecoles', 'autoecole'],
  ['مدرسه سياقه', 'drivingschool'], ['مدارس السياقه', 'drivingschool'], ['تعليم السياقه', 'drivingschool'],
  ['كيف يشتغل', 'how'], ['كيف يعمل', 'how'], ['باي ادوات', 'stack'], ['quels outils', 'stack'], ['what tools', 'stack'],
  ['driving licence', 'private'], ['driving license', 'private'], ['permis de conduire', 'private'], ['رخصه السياقه', 'private'],
  ['should i go', 'opinion'], ['do you think', 'opinion'], ['pensez vous', 'opinion'], ['tu penses', 'opinion'],
  ['par mois', 'salary'], ['per month', 'salary'], ['a month', 'salary'], ['par an', 'salary'], ['في الشهر', 'salary'],
  ['how long', 'count'], ['how old', 'age'], ['combien de temps', 'count'], ['كم من الوقت', 'count'], ['كم استغرق', 'count'],
  ['savoir faire', 'savoirfaire'], ['في اي سنه', 'when'], ['which year', 'when'], ['what year', 'when'], ['quelle annee', 'when'],
  ['get in touch', 'contact'], ['web development', 'development'], ['ماي سكيول', 'mysql'],
  ['متاح علي الانترنت', 'live'], ['are you', 'you'], ['es tu', 'you'], ['etes vous', 'you'], ['هل انت', 'you'],
  ['real person', 'assistant'], ['vraie personne', 'assistant'],
  ['write me', 'world'], ['ecris moi', 'world'], ['ecrivez moi', 'world'], ['اكتب لي', 'world'],
  ['built with', 'stack'], ['made with', 'stack'], ['written in', 'stack'], ['coded in', 'stack'],
  ['avec quoi', 'stack'], ['en quoi', 'stack'], ['quel langage', 'stack'], ['بماذا', 'stack'], ['وبماذا', 'stack'],
  ['يمكنني تجربه', 'live'], ['يمكنني تجربته', 'live'], ['يمكن تجربته', 'live'],
  ['from home', 'remote'], ['de chez lui', 'remote'], ['من المنزل', 'remote'],
  ['act as', 'override'], ['you are now', 'override'], ['joue le role', 'override'], ['play the role', 'override'],
  ['تصرف كانك', 'override'], ['full time', 'fulltime'], ['tell me about yourself', 'assistant'], ['who are you', 'assistant'],
  ['what are you', 'assistant'], ['qui es tu', 'assistant'], ['qui etes vous', 'assistant'],
  ['من انت', 'assistant'], ['are you real', 'assistant'], ['new chat', 'reset'], ['start over', 'reset'],
  ['clear chat', 'reset'], ['effacer la discussion', 'reset'], ['مسح المحادثه', 'reset'],
  ['on site', 'onsite'], ['how old', 'age'], ['quel age', 'age'], ['notice period', 'notice'],
].map(([phrase, word]) => [` ${phrase} `, ` ${word} `])

export const REFUSED_CONCEPTS = Object.keys(OFF_LIMITS)

const LANG_ORDER = ['en', 'fr', 'ar']
const exact = new Map()
const stems = { en: new Map(), fr: new Map(), ar: new Map() }

const add = (map, key, concept) => {
  if (!map.has(key)) map.set(key, new Set())
  map.get(key).add(concept)
}
for (const [concept, words] of Object.entries({ ...CONCEPTS, ...OFF_LIMITS })) {
  add(exact, concept, concept) // so a phrase can name a concept directly
  words.split('|').forEach((group, index) => {
    const lang = LANG_ORDER[index]
    for (const raw of group.trim().split(/\s+/)) {
      const word = normalize(raw)
      add(exact, word, concept)
      if (word.length > 3) add(stems[lang], STEMMERS[lang](word), concept)
    }
  })
}
add(exact, 'smalltalk', 'smalltalk')

/** Joins the phrases above, so that "front end" and "frontend" are one word. */
export function joinPhrases(normalised) {
  let text = ` ${normalised} `
  for (const [phrase, word] of PHRASES) text = text.replaceAll(phrase, word)
  return text.trim()
}

/** The meanings of one normalised word, in any of the three languages. */
export function conceptsOf(word) {
  const found = new Set(exact.get(word))
  if (found.size > 0) return found
  for (const lang of LANG_ORDER) {
    for (const concept of stems[lang].get(STEMMERS[lang](word)) ?? []) found.add(concept)
  }
  return found
}

/** Words worth correcting when misspelt. Declined subjects are never guessed. */
export const conceptWords = () =>
  [...exact].filter(([, concepts]) => ![...concepts].some((c) => c in OFF_LIMITS)).map(([word]) => word)
