/**
 * Product names a chat put in a link: /add#p=Cleanser:Name&p=Name
 *
 * Everything after the "#" stays in the browser. It is not part of what a
 * server is asked for, so the names are in no access log.
 */
const MAX_PRODUCTS = 12;
const MAX_NAME = 100;

export function readChatProducts(hash: string): string[] {
  const found: string[] = [];
  for (const part of hash.replace(/^#/, "").split("&")) {
    if (!part.startsWith("p=") || found.length === MAX_PRODUCTS) continue;
    let raw = part.slice(2);
    // Some writers put "+" for a space. One at the end is part of the name.
    if (!raw.includes("%20")) raw = raw.replace(/\+(?=[^+])/g, " ");
    let name: string;
    try {
      name = decodeURIComponent(raw);
    } catch {
      continue;
    }
    if (/[\u0000-\u001f]/.test(name)) continue;
    name = name.replace(/\s+/g, " ").trim();
    // Only names are shown: this page must not carry someone else's message.
    if (name.length < 3 || name.length > MAX_NAME || /https?:|www\.|@/i.test(name)) continue;
    if (!found.includes(name)) found.push(name);
  }
  return found;
}
