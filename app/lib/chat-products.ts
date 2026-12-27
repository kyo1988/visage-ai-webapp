/**
 * Product names a chat put in a link: /add#p=Cleanser:Name&p=Name
 *
 * Everything after the "#" stays in the browser. It is not part of what a
 * server is asked for, so the names are in no access log.
 */
const MAX_PRODUCTS = 12;
const MAX_NAME = 100;

/** The text after each "p=". Some writers leave the "&" of a name as it is. */
function readParts(hash: string): string[] {
  const parts: string[] = [];
  let open = false;
  for (const piece of hash.replace(/^#/, "").split(/&(?:amp;)?/)) {
    if (piece.startsWith("p=")) {
      parts.push(piece.slice(2));
      open = true;
    } else if (/^[\w.-]*=/.test(piece)) {
      open = false;
    } else if (open) {
      parts[parts.length - 1] += `&${piece}`;
    }
  }
  return parts;
}

function decode(raw: string): string | null {
  // Some writers put "+" for a space. One at the end is part of the name.
  if (!/%20|\s/.test(raw)) raw = raw.replace(/\+(?=[^+])/g, " ");
  // "10% Zinc" is often left as it is, and is no code for another letter.
  const read = (value: string) => decodeURIComponent(value.replace(/%(?![0-9a-f]{2})/gi, "%25"));
  try {
    const name = read(raw);
    // Encoded twice on the way here.
    return name.includes("%20") && !/\s/.test(name) ? read(name) : name;
  } catch {
    return null;
  }
}

export function readChatProducts(hash: string): string[] {
  const found: string[] = [];
  for (const raw of readParts(hash)) {
    if (found.length === MAX_PRODUCTS) break;
    let name = decode(raw);
    if (name === null || /[\u0000-\u001f]/.test(name)) continue;
    // Versions of the app up to 4.20 read a step only with a space after it.
    name = name.replace(/\s+/g, " ").trim().replace(/^([^:\d]{2,30}?) ?:(?=\S)/, "$1: ");
    // Only names are shown: this page must not carry someone else's message.
    if (name.length < 3 || name.length > MAX_NAME || /https?:|www\.|@/i.test(name)) continue;
    if (!found.includes(name)) found.push(name);
  }
  return found;
}
