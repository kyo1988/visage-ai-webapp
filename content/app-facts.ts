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

export const CHAT_RETURN_QUESTION =
  "I came from a chat with an AI assistant. How do I go back with my result?";

export const APP_QUESTIONS: { question: string; answer: string }[] = [
  {
    question: "What is Visage AI?",
    answer: `${APP_FACTS.description} It is free to download.`,
  },
  {
    question: "Can it compare two skin photos taken on different days?",
    answer:
      "Only when both were measured the same way and the photo quality matches. When they do not match, the app says it has not compared them and gives the reason. It also says when the newer photo is darker, blurrier, farther away or at a different angle, because that alone can move a reading. It does not check the color of the light or makeup.",
  },
  {
    question: "Does it help me take the next photo the same way as the last one?",
    answer:
      "Yes, from the second photo you take with version 4.20 or later. While the camera is open, the app says one thing at a time, for example that the picture is darker or farther away than last time. You can take the photo anyway. It cannot make two photos identical, and it does not check the color of the light or makeup.",
  },
  {
    question: "Does it give a skin score or a skin age?",
    answer:
      "No. There is no overall score, no skin age and no skin type. Each reading runs from 0 to 100, and higher is not better or worse.",
  },
  {
    question: "Can I ask an AI assistant about my result?",
    answer:
      "Yes, on iPhone. The report has a button that shares your five readings, as text or as data, with the assistant app you choose. Skin Journey can share several photos over time in the same way, or only the ones taken since you last shared. You can add the products you keep in My Routine, with the days you started, added or removed them. That order in time does not show that a product caused a change. You see everything before it is shared, and your photo is not included. Visage AI does not send it for you.",
  },
  {
    question: CHAT_RETURN_QUESTION,
    answer:
      "On iPhone, take your photo and open the report. Choose See it and copy, check the text, copy it, then go back to your chat and paste it. The text has your five readings and no photo. Copying lets you carry on in the same chat.",
  },
  {
    question: "Can I add products an AI assistant listed?",
    answer:
      "Yes, on iPhone. Copy the list from your chat and paste it in My Routine. The app shows each name so you can compare it with your pack, says when a name could mean more than one product, and adds only what you choose. The text is read on your phone and is not sent anywhere.",
  },
  {
    question: "Will it remind me to take the next photo?",
    answer:
      "Only if you ask. On iPhone you can choose a day for your next photo and turn on one reminder for it. It is shown once and does not repeat, and it says nothing about your skin or your products.",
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
