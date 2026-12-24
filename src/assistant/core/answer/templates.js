// Everything the assistant can say that is not a fact. {tech} is only ever
// filled with a name from the technology list, never with the visitor's words.

export const TEMPLATES = {
  greeting: {
    en: 'Hello! Ask me about Yassine’s projects, skills or experience.',
    fr: 'Bonjour ! Posez-moi vos questions sur les projets, les compétences ou l’expérience de Yassine.',
    ar: 'مرحبا! اسألني عن مشاريع ياسين أو مهاراته أو تجربته.',
  },
  thanks: {
    en: 'You’re welcome. Is there anything else you’d like to know?',
    fr: 'Avec plaisir. Voulez-vous savoir autre chose ?',
    ar: 'على الرحب والسعة. هل تريد معرفة شيء آخر؟',
  },
  smalltalk: {
    en: 'I’m a program, so always the same. Ask me something about Yassine’s work.',
    fr: 'Je suis un programme, donc toujours pareil. Posez-moi une question sur le travail de Yassine.',
    ar: 'أنا برنامج، فحالي لا يتغير. اسألني عن عمل ياسين.',
  },
  empty: {
    en: 'Type a question, or pick one of these:',
    fr: 'Écrivez une question, ou choisissez-en une :',
    ar: 'اكتب سؤالا، أو اختر واحدا من هذه:',
  },
  refusal: {
    en: 'I don’t know that. Here is what I can answer:',
    fr: 'Je ne sais pas. Voici ce à quoi je peux répondre :',
    ar: 'لا أعرف ذلك. هذا ما يمكنني الإجابة عنه:',
  },
  unlistedTech: {
    en: 'My facts about Yassine don’t mention that technology. Here is what I can answer:',
    fr: 'Mes informations sur Yassine ne mentionnent pas cette technologie. Voici ce à quoi je peux répondre :',
    ar: 'معلوماتي عن ياسين لا تذكر هذه التقنية. هذا ما يمكنني الإجابة عنه:',
  },
  otherTech: {
    en: 'My facts don’t mention the other technology you named.',
    fr: 'Mes informations ne mentionnent pas l’autre technologie que vous citez.',
    ar: 'معلوماتي لا تذكر التقنية الأخرى التي ذكرتها.',
  },
  noCv: {
    en: 'I have no CV link to share.',
    fr: 'Je n’ai pas de lien vers le CV à partager.',
    ar: 'ليس لدي رابط للسيرة الذاتية.',
  },
  reset: {
    en: 'Done, I forgot the conversation. What would you like to know?',
    fr: 'C’est fait, j’ai oublié la conversation. Que voulez-vous savoir ?',
    ar: 'تم، نسيت المحادثة. ماذا تريد أن تعرف؟',
  },
  projects: {
    en: 'These are the projects on his portfolio:',
    fr: 'Voici les projets de son portfolio :',
    ar: 'هذه هي المشاريع في معرض أعماله:',
  },
  projectsWith: {
    en: 'Projects on his portfolio that use {tech}:',
    fr: 'Projets de son portfolio qui utilisent {tech} :',
    ar: 'مشاريع في معرض أعماله تستخدم {tech}:',
  },
}

// Suggestion chips. The text is also the question that gets asked.
export const CHIPS = {
  projects: { en: 'What projects has he built?', fr: 'Quels projets a-t-il réalisés ?', ar: 'ما هي مشاريعه؟' },
  skills: { en: 'What are his skills?', fr: 'Quelles sont ses compétences ?', ar: 'ما هي مهاراته؟' },
  experience: { en: 'What is his experience?', fr: 'Quelle est son expérience ?', ar: 'ما هي خبرته؟' },
  availability: { en: 'When is he available?', fr: 'Quand est-il disponible ?', ar: 'متى يكون متاحًا؟' },
  contact: { en: 'How can I contact him?', fr: 'Comment le contacter ?', ar: 'كيف أتواصل معه؟' },
  what: { en: 'What is {project}?', fr: 'C’est quoi, {project} ?', ar: 'ما هو {project}؟' },
  stack: { en: 'What is the {project} stack?', fr: 'Quelle est la stack de {project} ?', ar: 'ما تقنيات {project}؟' },
  demo: { en: 'Is {project} live?', fr: '{project} est-il en ligne ?', ar: 'هل {project} متاح على الإنترنت؟' },
  how: { en: 'How does {project} work?', fr: 'Comment fonctionne {project} ?', ar: 'كيف يشتغل {project}؟' },
}

// Shorter names for the first chips, used on the buttons.
export const CHIP_LABELS = {
  projects: { en: 'His projects', fr: 'Projets', ar: 'مشاريعه' },
  skills: { en: 'His skills', fr: 'Compétences', ar: 'مهاراته' },
  experience: { en: 'His experience', fr: 'Expérience', ar: 'خبرته' },
  availability: { en: 'His availability', fr: 'Disponibilité', ar: 'موعد تفرغه' },
  contact: { en: 'Contact him', fr: 'Contact', ar: 'التواصل معه' },
}

export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
