/**
 * What the current App Store version does, in plain sentences. The page shows
 * these words; the structured data repeats only what the page shows.
 * Check them against the app before changing the version.
 */
export const APP_FACTS = {
  name: "Visage AI: Skin Advisor",
  appStoreId: "6748892785",
  storeUrl: "https://apps.apple.com/app/visage-ai-skin-advisor/id6748892785",
  operatingSystem: "iOS 16 or later",
  description:
    "An iPhone and iPad app that reads five things from one face photo (texture, brightness, clarity, lip line and eye area) and sets them beside your earlier results only when the two can be compared.",
};

export const APP_QUESTIONS: { question: string; answer: string }[] = [
  {
    question: "What is Visage AI?",
    answer: `${APP_FACTS.description} It is free to download.`,
  },
  {
    question: "Can it compare two skin photos taken on different days?",
    answer:
      "Only when both were measured the same way and the photo quality matches. When they do not match, the app says it has not compared them and gives the reason. It cannot tell whether the light was the same, so similar light still matters.",
  },
  {
    question: "Does it give a skin score or a skin age?",
    answer:
      "No. There is no overall score, no skin age and no skin type. Each reading runs from 0 to 100, and higher is not better or worse.",
  },
  {
    question: "Can I ask an AI assistant about my result?",
    answer:
      "Yes, on iPhone. The report has a button that shares your five readings, as text or as data, with the assistant app you choose. You see everything before it is shared, and your photo is not included. Visage AI does not send it for you.",
  },
  {
    question: "Can Siri open it?",
    answer:
      "Yes, on iPhone, in English. Siri and Shortcuts can open the photo screen or your Skin Journey. They can also get your latest record as text, if you turn that on in Settings. The camera never starts by itself.",
  },
  {
    question: "Which app is it on the App Store?",
    answer: `Its full name is ${APP_FACTS.name}, App Store ID ${APP_FACTS.appStoreId}. Other apps have similar names.`,
  },
];
