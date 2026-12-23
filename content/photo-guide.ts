/**
 * What the public MCP server at /mcp can say. Fixed text only: it knows
 * nothing about any person, and the wording of the readings, the comparison
 * rule and the limits is the app's own.
 *
 * The "tested" effects come from one test in our Beauty Pipeline research:
 * 32 photos were edited on a computer and measured again with the model the app
 * uses. Median move of a reading: 10 points or more is "large", 3 or more is
 * "some", less is "little". Lip line and eye area were not in that test.
 */
export const READINGS = {
  texture: {
    name: "Texture",
    name_ja: "なめらかさ",
    meaning: "How smooth the surface looks in this photo. A soft or dark photo can read higher.",
    does_not_measure: "Pores, dryness or oil. It cannot tell smooth skin from a blurred photo.",
  },
  brightness: {
    name: "Brightness",
    name_ja: "明るさ",
    meaning:
      "The balance of light and dark tones on the face in this photo. Light, shadow and natural skin tone all affect it.",
    does_not_measure: "How bright the room was, or whether skin is dull. A darker photo does not simply read lower.",
  },
  clarity: {
    name: "Clarity",
    name_ja: "クリア感",
    meaning: "How even the color looks in this photo. It does not measure hydration.",
    does_not_measure: "Hydration, blood flow or pigment.",
  },
  lip_line: {
    name: "Lip line",
    name_ja: "リップライン",
    meaning: "How defined the edge of the lips looks in this photo. Lipstick and focus can change it.",
    does_not_measure: "The shape, size or condition of the lips.",
  },
  eye_area: {
    name: "Eye area",
    name_ja: "目元",
    meaning:
      "How close the area under the eyes looks to the cheeks in this photo. The direction of light can change it.",
    does_not_measure: "Tiredness, sleep or the cause of a shadow.",
  },
} as const;

export type ReadingId = keyof typeof READINGS;
export const READING_IDS = Object.keys(READINGS) as ReadingId[];

type Effect = {
  size: "large" | "some" | "little" | "unknown";
  direction: "higher" | "lower" | "either" | "none";
  basis: "tested" | "expected";
};

const tested = (size: Effect["size"], direction: Effect["direction"]): Effect => ({
  size,
  direction: size === "little" ? "none" : direction,
  basis: "tested",
});
/** Follows from how the reading is made; we have not measured how much. */
const expected: Effect = { size: "unknown", direction: "either", basis: "expected" };
const allExpected: Record<ReadingId, Effect> = {
  texture: expected,
  brightness: expected,
  clarity: expected,
  lip_line: expected,
  eye_area: expected,
};

export const PHOTO_CHANGES: Record<
  string,
  { label: string; keep: string; effects: Record<ReadingId, Effect> }
> = {
  darker: {
    label: "The newer photo is darker",
    keep: "Use the same room, lamp and time of day, so the photo is as bright as before.",
    effects: {
      ...allExpected,
      texture: tested("large", "higher"),
      brightness: tested("little", "none"),
      clarity: tested("some", "higher"),
    },
  },
  brighter: {
    label: "The newer photo is brighter",
    keep: "Use the same room, lamp and time of day, so the photo is as bright as before.",
    effects: {
      ...allExpected,
      texture: tested("large", "lower"),
      brightness: tested("little", "none"),
      clarity: tested("some", "lower"),
    },
  },
  blurrier: {
    label: "The newer photo is softer or out of focus",
    keep: "Clean the lens, hold still and check that the face is sharp before you use the photo.",
    effects: {
      ...allExpected,
      texture: tested("large", "higher"),
      brightness: tested("little", "none"),
      clarity: tested("little", "none"),
    },
  },
  warmer_light: {
    label: "The newer photo is in warmer, more orange light",
    keep: "Use the same light source. Daylight and a warm lamp do not match.",
    effects: {
      ...allExpected,
      texture: tested("little", "none"),
      brightness: tested("little", "none"),
      clarity: tested("some", "lower"),
    },
  },
  farther_away: {
    label: "The face is smaller in the newer photo, with more background",
    keep: "Hold the phone at the same distance, with the face filling the same part of the frame.",
    effects: {
      ...allExpected,
      texture: tested("large", "either"),
      brightness: tested("some", "either"),
      clarity: tested("some", "either"),
    },
  },
  light_direction: {
    label: "The light comes from a different side",
    keep: "Face the light, such as a window, from the same spot.",
    effects: allExpected,
  },
  angle: {
    label: "The head or the phone is at a different angle",
    keep: "Look straight at the phone, held at eye level.",
    effects: allExpected,
  },
  makeup: {
    label: "Makeup is different",
    keep: "Wear no makeup, or the same makeup.",
    effects: allExpected,
  },
  skincare_step: {
    label: "The photo was taken at a different point in the skincare routine",
    keep: "Take it at the same point, such as before any product.",
    effects: allExpected,
  },
};
export const PHOTO_CHANGE_IDS = Object.keys(PHOTO_CHANGES);

const NEXT_MATCH = "Take the next photo in similar light, at the same angle and distance, and in focus.";

export const COMPARISON_STATUSES: Record<
  string,
  { can_compare: boolean; why: string; what_you_can_say: string; next_step: string }
> = {
  comparable: {
    can_compare: true,
    why: "Both photos were measured the same way and their photo quality matches.",
    what_you_can_say:
      "How many points higher or lower each reading is. Not that skin improved or got worse, and not what caused it.",
    next_step: "Keep the same setup for the next photo.",
  },
  no_earlier_result: {
    can_compare: false,
    why: "This is the first result, so there is nothing to set beside it.",
    what_you_can_say: "What each reading describes in this one photo.",
    next_step: NEXT_MATCH,
  },
  earlier_results_not_loaded: {
    can_compare: false,
    why: "The app could not load the earlier results. This result is not affected.",
    what_you_can_say: "What each reading describes in this one photo.",
    next_step: "Open the result again with a connection. No new photo is needed for this.",
  },
  quality_not_comparable: {
    can_compare: false,
    why: "The photos or readings did not match closely enough.",
    what_you_can_say: "Each result on its own. A difference between them could come from the photos.",
    next_step: NEXT_MATCH,
  },
  measured_differently: {
    can_compare: false,
    why: "The two photos were measured in different ways, for example before and after an app update.",
    what_you_can_say: "Each result on its own. The numbers are not on the same footing.",
    next_step: "Take a new photo with the current app. Later photos can then be set beside that one.",
  },
  unknown: {
    can_compare: false,
    why: "The earlier result lacks the details a comparison needs.",
    what_you_can_say: "Each result on its own.",
    next_step: "Take a new photo with the current app. Later photos can then be set beside that one.",
  },
};
export const COMPARISON_STATUS_IDS = Object.keys(COMPARISON_STATUSES);

export const APP_CHECKS = [
  "Both were measured with the same method and model",
  "The readings are defined the same way in both",
  "Both photos have the same quality grade",
];
export const APP_DOES_NOT_CHECK = "Whether the light was the same in both photos.";

export const LIMIT =
  "Values run from 0 to 100 and describe one photo. Higher is not better or worse. Cosmetic information only, not a medical diagnosis.";
export const TEST_NOTE =
  "Tested effects come from 32 photos edited on a computer and measured again with the app's model. They show what can happen, not how often it happens to users. Expected effects follow from how a reading is made and were not measured.";
