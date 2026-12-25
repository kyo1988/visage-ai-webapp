const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

type UtmKey = (typeof UTM_KEYS)[number];
type UtmParams = Partial<Record<UtmKey, string>>;

const labels: Record<UtmKey, readonly string[]> = {
  utm_source: ['google','chatgpt.com','claude.ai','chat.openai.com','gemini.google.com','perplexity.ai','www.perplexity.ai','copilot.microsoft.com','threads','meta','instagram','qa','creator','qa_internal'],
  utm_medium: ['organic','ai-assistant','social','paid_social','manual','qa','internal_qa','readiness_test'],
  utm_campaign: ['visage_retest','owned-web-pvf-oct26','ai-chat-dec26','b1_lp_20261020','w1_message_test'],
  utm_term: ['consent_accept'],
  utm_content: ['qa_test','hero'],
};
const accepted = (key: UtmKey, value: unknown): value is string =>
  typeof value === "string" && labels[key].includes(value);

const SESSION_KEY = "visage_utms";

/**
 * URLのクエリパラメータからUTMを読み取り sessionStorage に保存する。
 * ページ遷移をまたいでUTMを引き継ぐために使用する。
 * クライアントサイドのみで呼び出すこと。
 */
export function captureUtms(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const found: UtmParams = {};

  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (params.getAll(key).length === 1 && accepted(key, value)) found[key] = value;
  }

  if (UTM_KEYS.some(key => params.has(key))) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(found));
  }
}

/**
 * sessionStorage に保存済みの UTM パラメータを返す。
 * 未保存の場合は空オブジェクトを返す。
 */
export function getStoredUtms(): UtmParams {
  if (typeof window === "undefined") return {};

  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    const saved = raw ? JSON.parse(raw) : {};
    const safe: UtmParams = {};
    for (const key of UTM_KEYS) if (accepted(key, saved[key])) safe[key] = saved[key];
    return safe;
  } catch {
    return {};
  }
}

/**
 * 現在のUTM（URL優先、なければ sessionStorage）を返す。
 * analytics イベントに付与するために使用する。
 */
export function getCurrentUtms(): UtmParams {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const fromUrl: UtmParams = {};

  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (params.getAll(key).length === 1 && accepted(key, value)) fromUrl[key] = value;
  }

  if (UTM_KEYS.some(key => params.has(key))) return fromUrl;
  return getStoredUtms();
}
