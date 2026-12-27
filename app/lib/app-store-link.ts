/**
 * The App Store link of the /app page. Apple counts installs for each campaign
 * name in total, never by person. Visits from an AI assistant get a name of
 * their own; every other visit keeps the name used since October 2026.
 */
const PRODUCT = "https://apps.apple.com/app/visage-ai-skin-advisor/id6748892785";
const link = (campaign: string) => `${PRODUCT}?pt=127999842&ct=${campaign}&mt=8`;

export const APP_STORE_URL = link("owned-web-pvf-oct26");
export const APP_STORE_URL_FROM_CHAT = link("ai-chat-dec26");

const ASSISTANTS = [
  "chatgpt.com",
  "chat.openai.com",
  "claude.ai",
  "gemini.google.com",
  "perplexity.ai",
  "copilot.microsoft.com",
];

const isAssistant = (host: string) =>
  ASSISTANTS.some((name) => host === name || host.endsWith(`.${name}`));

/** Only what the link or the browser says. Unknown stays unknown. */
export function appStoreUrl(utmSource?: string, referrer?: string): string {
  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname : "";
  } catch {
    // Not an address, so it says nothing.
  }
  return isAssistant((utmSource ?? "").trim().toLowerCase()) || isAssistant(host)
    ? APP_STORE_URL_FROM_CHAT
    : APP_STORE_URL;
}
