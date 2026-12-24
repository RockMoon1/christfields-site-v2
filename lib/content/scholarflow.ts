const graceFlowUrl = 'https://graceflows.netlify.app/';
const desk = `${graceFlowUrl}learnflow/`;

export const learnFlow = {
  name: 'LearnFlow',
  href: desk,
  description: 'Search Scripture, compare two translations and keep notes on your device. Follow a Greek word through John 3.',
  cta: 'Open LearnFlow',
  // These are public word links copied from the app. The matching QR assets
  // encode only those URLs, without a redirect service or any reader data.
  studies: [
    {
      word: 'Loved',
      greek: 'ἠγάπησεν',
      transliteration: 'ēgapēsen',
      verse: 16,
      href: `${desk}#/read/JHN/3/16/w261`,
      question: 'Who loves whom or what in verses 16, 19 and 35?',
    },
    {
      word: 'Wind',
      greek: 'πνεῦμα',
      transliteration: 'pneuma',
      verse: 8,
      href: `${desk}#/read/JHN/3/8/w135`,
      question: 'What does Jesus compare to the wind in verse 8?',
    },
    {
      word: 'Light',
      greek: 'φῶς',
      transliteration: 'phōs',
      verse: 19,
      href: `${desk}#/read/JHN/3/19/w335`,
      question: 'Who comes to the light and who avoids it in verses 19–21?',
    },
  ] as const,
};

export const graceFlow = {
  name: 'GraceFlow',
  href: graceFlowUrl,
  description: 'Bring what’s on your mind to Scripture. Read a passage in context, pause for a short reflection and pray.',
  cta: 'Open GraceFlow',
};

export const studyNotesPath = '/scholarflow/notes';
