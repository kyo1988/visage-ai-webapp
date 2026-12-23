import {
  APP_CHECKS,
  APP_DOES_NOT_CHECK,
  COMPARISON_STATUSES,
  COMPARISON_STATUS_IDS,
  LIMIT,
  PHOTO_CHANGES,
  PHOTO_CHANGE_IDS,
  READINGS,
  READING_IDS,
  TEST_NOTE,
  type ReadingId,
} from "@/content/photo-guide";

/**
 * A stateless MCP server with fixed answers. It has no session, no login, no
 * storage and no outgoing request, and it logs nothing. Inputs are choices from
 * short lists, so a photo, a value, a date or a name has nowhere to go.
 */
export const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18"];

type Json = Record<string, unknown>;
type Tool = { definition: Json; run: (args: Json) => Json };

const text = { type: "string" };
const texts = { type: "array", items: text };
const object = (properties: Json) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

const tool = (name: string, title: string, description: string, input: Json, output: Json, run: Tool["run"]): Tool => {
  const securitySchemes = [{ type: "noauth" }];
  return {
    definition: {
      name,
      title,
      description,
      inputSchema: { type: "object", additionalProperties: false, ...input },
      outputSchema: object(output),
      annotations: {
        title,
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      securitySchemes,
      _meta: { securitySchemes },
    },
    run,
  };
};

const readingsArgument = {
  type: "array",
  items: { type: "string", enum: READING_IDS },
  minItems: 1,
  maxItems: READING_IDS.length,
  uniqueItems: true,
};
const chosen = (args: Json) => (args.readings as ReadingId[] | undefined) ?? READING_IDS;

const TOOLS: Tool[] = [
  tool(
    "explain_readings",
    "Explain Visage AI readings",
    "Explains what the five Visage AI photo readings (texture, brightness, clarity, lip line, eye area) describe, what they do not measure, and which photo differences move them. Use when someone asks what a reading means. It gives general information only: do not send values, dates or photos, and it cannot interpret a person's result.",
    {
      properties: { readings: { ...readingsArgument, description: "The readings to explain. Leave out for all five." } },
    },
    {
      readings: {
        type: "array",
        items: object({ id: text, name: text, name_ja: text, meaning: text, does_not_measure: text, moved_most_by: texts }),
      },
      limit: text,
      evidence: text,
    },
    (args) => ({
      readings: chosen(args).map((id) => ({
        id,
        ...READINGS[id],
        moved_most_by: Object.values(PHOTO_CHANGES)
          .filter(({ effects }) => effects[id].size === "large" || effects[id].size === "some")
          .map(({ label, effects }) => `${label}: ${describe(effects[id])}`),
      })),
      limit: LIMIT,
      evidence: TEST_NOTE,
    }),
  ),
  tool(
    "check_photo_differences",
    "Check how photo differences affect readings",
    "Says which Visage AI readings a difference between two photos could move, in which direction, and what to keep the same next time. Use when two photos were taken under different conditions, or when someone asks whether a change could come from the photo and not the skin. Pick only from the listed differences. It does not see the photos and cannot say what caused a person's result.",
    {
      properties: {
        differences: {
          type: "array",
          items: { type: "string", enum: PHOTO_CHANGE_IDS },
          minItems: 1,
          maxItems: PHOTO_CHANGE_IDS.length,
          uniqueItems: true,
          description: "How the newer photo differs from the older one.",
        },
        readings: { ...readingsArgument, description: "The readings to check. Leave out for all five." },
      },
      required: ["differences"],
    },
    {
      readings: {
        type: "array",
        items: object({
          id: text,
          name: text,
          could_move: { type: "string", enum: ["a lot", "somewhat", "little", "not measured"] },
          effects: {
            type: "array",
            items: object({ difference: text, effect: text, basis: { type: "string", enum: ["tested", "expected"] } }),
          },
        }),
      },
      keep_the_same_next_time: texts,
      limit: text,
      evidence: text,
    },
    (args) => {
      const changes = (args.differences as string[]).map((id) => PHOTO_CHANGES[id]);
      return {
        readings: chosen(args).map((id) => {
          const sizes = changes.map(({ effects }) => effects[id].size);
          return {
            id,
            name: READINGS[id].name,
            could_move: sizes.includes("large")
              ? "a lot"
              : sizes.includes("some")
                ? "somewhat"
                : sizes.includes("unknown")
                  ? "not measured"
                  : "little",
            effects: changes.map(({ label, effects }) => ({
              difference: label,
              effect: describe(effects[id]),
              basis: effects[id].basis,
            })),
          };
        }),
        keep_the_same_next_time: Array.from(new Set(changes.map(({ keep }) => keep))),
        limit: LIMIT,
        evidence: TEST_NOTE,
      };
    },
  ),
  tool(
    "explain_comparison_status",
    "Explain why results can or cannot be compared",
    "Explains why Visage AI did or did not set two results side by side, what can still be said, and what to do next. Use when a Visage AI record or screen says results can or cannot be compared. For the record codes method_changed, calibration_changed and target_changed use measured_differently; for a code not listed use unknown. It does not look up any result.",
    {
      properties: {
        status: { type: "string", enum: COMPARISON_STATUS_IDS, description: "What the record or the app says." },
      },
      required: ["status"],
    },
    {
      can_compare: { type: "boolean" },
      why: text,
      what_you_can_say: text,
      next_step: text,
      app_checks: texts,
      app_does_not_check: text,
      limit: text,
    },
    (args) => ({
      ...COMPARISON_STATUSES[args.status as string],
      app_checks: APP_CHECKS,
      app_does_not_check: APP_DOES_NOT_CHECK,
      limit: LIMIT,
    }),
  ),
];

function describe({ size, direction }: { size: string; direction: string }): string {
  if (size === "unknown") return "Can change it. We have not measured how much.";
  if (size === "little") return "Changes it little.";
  const amount = size === "large" ? "a lot" : "somewhat";
  return direction === "either" ? `Can move it ${amount}, up or down.` : `Tends to make it read ${amount} ${direction}.`;
}

/** Only the parts of JSON Schema the inputs above use. */
function problem(args: Json, schema: Json): string | null {
  const properties = schema.properties as Record<string, Json>;
  for (const key of Object.keys(args)) {
    if (!Object.hasOwn(properties, key)) return "Only the listed inputs are accepted.";
  }
  for (const key of (schema.required as string[] | undefined) ?? []) {
    if (args[key] === undefined) return `"${key}" is needed.`;
  }
  for (const [key, rule] of Object.entries(properties)) {
    const value = args[key];
    if (value === undefined) continue;
    const list = rule.type === "array";
    const allowed = (list ? (rule.items as Json).enum : rule.enum) as string[];
    const values = list ? value : [value];
    if (
      !Array.isArray(values) ||
      values.length === 0 ||
      new Set(values).size !== values.length ||
      !values.every((item) => typeof item === "string" && allowed.includes(item))
    ) {
      return `"${key}" must be ${list ? "a list of different choices" : "one"} from: ${allowed.join(", ")}.`;
    }
  }
  return null;
}

const isObject = (value: unknown): value is Json => typeof value === "object" && value !== null && !Array.isArray(value);
const failure = (id: unknown, code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });

/** The reply to one message, or null when none is due. */
export function reply(message: unknown): Json | null {
  if (!isObject(message) || message.jsonrpc !== "2.0") return failure(null, -32600, "Invalid request");
  const { id, method } = message;
  if (typeof method !== "string") {
    // A client's answer to a request. This server never sends one.
    return "result" in message || "error" in message ? null : failure(null, -32600, "Invalid request");
  }
  if (id === undefined) return null;
  if (typeof id !== "string" && typeof id !== "number") return failure(null, -32600, "Invalid request");

  const params = isObject(message.params) ? message.params : {};
  const result = (value: Json) => ({ jsonrpc: "2.0", id, result: value });
  switch (method) {
    case "initialize": {
      const asked = params.protocolVersion as string;
      return result({
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "visage-ai-photo-guide", title: "Visage AI Photo Guide", version: "1.0.0" },
        instructions:
          "General facts about Visage AI photo readings and how photo conditions affect them. Never send photos, values, dates or anything about a person: the tools take only choices from fixed lists. Say higher or lower, never better or worse.",
      });
    }
    case "ping":
      return result({});
    case "tools/list":
      return result({ tools: TOOLS.map(({ definition }) => definition) });
    case "tools/call": {
      const found = TOOLS.find(({ definition }) => definition.name === params.name);
      if (!found) return failure(id, -32602, "Unknown tool");
      const args = params.arguments ?? {};
      const wrong = isObject(args)
        ? problem(args, found.definition.inputSchema as Json)
        : "The inputs must be an object.";
      if (wrong) return result({ content: [{ type: "text", text: wrong }], isError: true });
      const structuredContent = found.run(args as Json);
      return result({ content: [{ type: "text", text: JSON.stringify(structuredContent) }], structuredContent });
    }
    default:
      return failure(id, -32601, "Method not found");
  }
}
