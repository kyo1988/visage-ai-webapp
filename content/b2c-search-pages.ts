// Typed content source for the /learn organic-acquisition surface.
// Each entry drives a statically generated page at /learn/[slug].
//
// `hypothesis` tags each page against the canonical Growth hypothesis
// taxonomy (H1-H4), so CTA analytics (seo_app_cta_click) can be grouped
// by message rather than URL.

export type Hypothesis = "H1" | "H2" | "H3" | "H4";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** One page outside this site, shown below the text. */
  link?: { label: string; href: string };
}

export interface CtaCopy {
  heading: string;
  body: string;
  label: string;
}

export interface PageImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface B2CSearchPage {
  slug: string;
  title: string;
  description: string;
  h1: string;
  shortAnswer: string;
  sections: ContentSection[];
  faqs: FaqItem[];
  hypothesis: Hypothesis;
  cta: CtaCopy;
  image: PageImage;
  relatedSlugs: string[];
  /** Descriptive anchor text used by other pages when linking to this one. */
  linkLabel: string;
}

export const b2cSearchPages: B2CSearchPage[] = [
  {
    slug: "is-my-skincare-routine-enough",
    title: "Is My Skincare Routine Enough? What a Routine Check Can Tell You",
    description:
      "A product count cannot establish whether a routine is adequate. Decide what matters to you now, then review your saved categories without treating category presence as proof of effectiveness.",
    h1: "Is My Skincare Routine Enough?",
    shortAnswer:
      "A product count or a photo cannot establish whether your routine is adequate. Start by deciding what matters to you now, then review what you have saved. Visage AI's Routine Check reports saved category presence; it does not determine whether products suit you or work.",
    sections: [
      {
        heading: "\"Enough\" is about coverage, not count",
        paragraphs: [
          "It's tempting to judge a routine by how many steps it has — three products feels minimal, ten feels thorough. Step count alone does not show whether products are suitable or effective. A list of saved categories cannot establish that either.",
          "The more useful question isn't \"how much am I doing,\" it's \"is what I'm doing pointed at the right thing.\"",
        ],
      },
      {
        heading: "Start by naming one priority",
        paragraphs: [
          "Before you can judge whether a routine is enough, you need to know what it's supposed to be enough for. Skin priorities shift — with season, sleep, stress, and sun exposure — so the honest starting point is figuring out what actually matters today, rather than defaulting to whatever you focused on last year.",
          "Visage AI can add one thing to look at: five readings of how your skin looks in a photo (texture, brightness, clarity, lip line and eye area), each shown from lower to higher. Higher is not better or worse, and the app does not choose a priority from your photo. It is cosmetic information, not a medical diagnosis.",
        ],
      },
      {
        heading: "Then review your saved categories separately",
        paragraphs: [
          "Review the products you have saved and their categories. Routine Check looks for category registration in that list. It is based only on the categories you listed.",
          "A listed category means it is registered, not that its ingredients or effects address a priority. An unlisted category is a saved-list gap, not proof that another purchase is necessary.",
        ],
      },
      {
        heading: "Enough today doesn't mean enough forever",
        paragraphs: [
          "You can revisit your saved routine when it changes. The list does not confirm consistent use, ingredient compatibility or overall adequacy. Re-checking a category does not require buying another product.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does using more products make a routine more likely to be enough?",
        answer:
          "Not on its own. The number of steps cannot show whether a routine is suitable or effective. Check each product’s intended role and your own experience; saved categories alone cannot confirm adequate care.",
      },
      {
        question: "How do I know what my current priority even is?",
        answer:
          "That is your call. Visage AI shows five readings from a photo, and a separate daily plan that draws on the weather, the habits you log and everyday care. It does not choose a priority from your photo, and it does not provide a medical diagnosis.",
      },
      {
        question: "What if my routine covers my priority but I still feel unsure?",
        answer:
          "It is reasonable to pause before adding anything new. A saved product category cannot prove that a concern is addressed, and an unlisted one does not mean you need to buy a product.",
      },
    ],
    hypothesis: "H4",
    cta: {
      heading: "Start with one photo",
      body: "Take a photo to see five plain readings of how your skin looks, then separately review saved product categories. Routine Check does not establish ingredient compatibility or product effectiveness.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/report-readings.png",
      width: 1206,
      height: 1490,
      alt: "App report with sample data: five readings from lower to higher, with the earlier values beside them",
    },
    relatedSlugs: [
      "do-i-need-another-skincare-product",
      "skincare-checklist-before-buying",
      "how-to-simplify-skincare-routine",
    ],
    linkLabel: "how to tell if your routine is enough",
  },
  {
    slug: "do-i-need-another-skincare-product",
    title: "Do I Need Another Skincare Product? A 3-Question Framework",
    description:
      "Before adding anything new, ask what need you have in mind, what your existing products are intended for, and whether a new item would replace a step or simply add one.",
    h1: "Do I Need Another Skincare Product?",
    shortAnswer:
      "Not necessarily. Before buying, ask what specific need you are considering, what your existing products are meant to do, and whether a new item would replace a step or simply add another one. A saved category alone cannot answer those questions for you.",
    sections: [
      {
        heading: "Start with the gap, not the product",
        paragraphs: [
          "It's easy to get pulled toward a product because it's popular, on sale, or recommended by someone whose skin looks nothing like yours. None of that tells you whether you actually need it.",
          "A more reliable starting point is naming the specific gap you're trying to close. \"My skin looks dull\" is a start; \"I don't have anything addressing dullness right now\" is a gap you can actually check against.",
        ],
      },
      {
        heading: "Question 1: What specific gap are you trying to solve?",
        paragraphs: [
          "Be precise. \"General improvement\" is too broad to check against your routine. A specific goal, such as hydration, sun protection, or a texture concern, gives you a starting point for reviewing product information and your own experience. Owning something in a category does not prove it addresses that goal.",
        ],
      },
      {
        heading: "Question 2: Does something you already use cover that role?",
        paragraphs: [
          "This is the step most people skip. Review your current products and ask whether one might serve that role, based on its intended use and your own experience. That can inform your decision, but a saved product or category alone cannot establish that the gap is closed.",
          "Visage AI's Routine Check checks whether a category is registered in the products you saved. It does not check whether a product suits you or works.",
        ],
      },
      {
        heading: "Question 3: Would it replace something, or just add another layer?",
        paragraphs: [
          "If a new product would genuinely replace something that isn't working, that's a real decision to weigh. If it would just sit on top of an already-full routine without displacing anything, it's worth asking what problem the extra layer is actually solving — more steps aren't automatically more coverage.",
        ],
      },
      {
        heading: "What a photo can add to the decision",
        paragraphs: [
          "Visage AI can show how your skin looks in one photo, as five readings from lower to higher. Higher is not better or worse, and light, angle, focus and makeup can change the values. This is cosmetic information, not a diagnosis or a product prescription.",
          "You can then separately review the categories you registered in My Routine. A saved category does not prove actual product use, ingredient compatibility, or whether that product does what you want. The decision to keep, change, or buy a product remains yours.",
        ],
      },
      {
        heading: "You may not need another product",
        paragraphs: [
          "If you decide your current products meet your goals, buying more is optional. Review their intended uses and your own experience; a saved product category or a photo reading cannot establish whether a concern is addressed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Isn't it safer to just add a product in case it helps?",
        answer:
          "Not necessarily — adding products without a clear, uncovered gap mostly adds cost and routine complexity without a defined purpose. It's more useful to confirm the gap first.",
      },
      {
        question: "What if I can't tell whether my current products cover the gap?",
        answer:
          "Routine Check cannot answer whether your products address a concern. It checks saved category presence only, not ingredient compatibility, product effectiveness or whether your routine is sufficient.",
      },
      {
        question: "Does this mean I should never buy new skincare?",
        answer:
          "No — when a real, specific gap remains after checking what you already own, considering a product for that gap makes sense. The framework just makes sure the gap is real before you spend on it.",
      },
    ],
    hypothesis: "H2",
    cta: {
      heading: "See how your skin looks in one photo",
      body: "Explore the free iPhone app: a photo gives you five readings of how your skin looks, and Routine Check separately shows saved product categories. Neither step confirms that a purchase is needed.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/action-plan-routine.png",
      width: 1206,
      height: 1310,
      alt: "App screen with sample data: a daily action plan, and My Routine described as a list of the products you use",
    },
    relatedSlugs: [
      "is-my-skincare-routine-enough",
      "skincare-checklist-before-buying",
      "how-to-simplify-skincare-routine",
    ],
    linkLabel: "a 3-question framework for deciding if you need a new product",
  },
  {
    slug: "how-to-simplify-skincare-routine",
    title: "How to Simplify Your Skincare Routine, by Role Not Rules",
    description:
      "Skip the arbitrary product-count rules. Simplifying a routine means knowing what job each step is doing, cutting what duplicates, and keeping what covers a real role.",
    h1: "How to Simplify Your Skincare Routine",
    shortAnswer:
      "Simplifying isn't about hitting a magic number of products — it's about knowing what role each step in your routine is actually playing, keeping the ones that cover something real, and dropping the ones that duplicate another step or don't map to a clear purpose.",
    sections: [
      {
        heading: "Forget the product-count rule",
        paragraphs: [
          "Advice like \"use no more than five products\" treats every routine as identical, which they aren't. Two people with three products each can have very different levels of actual coverage — one might be missing something essential, the other might have real duplication hiding in those same three steps.",
          "A count-based rule can't tell the difference. A role-based approach can.",
        ],
      },
      {
        heading: "List what each product is actually for",
        paragraphs: [
          "Go through your current routine and, for each product, write down the one role it's playing — not the marketing description, but what you're actually using it for. If you can't state a clear role for something, that's worth noting.",
          "My Routine in Visage AI holds the products you choose to save. It does not verify that you use them consistently. Routine Check reports saved category presence, not a product's actual role or effectiveness.",
        ],
      },
      {
        heading: "Cut duplication first",
        paragraphs: [
          "A role list can help you ask whether products overlap. Category labels alone cannot prove duplication: two products in one category may differ. Routine Check does not assess that overlap or tell you which product to remove.",
        ],
      },
      {
        heading: "Keep what maps to a current priority",
        paragraphs: [
          "Review the purpose of each product yourself rather than treating any single suggestion as a reason to stop everything else. Routine Check does not determine whether a product is needed, should be paused or works for you.",
          "This is a routine check, not a skin diagnosis — the goal is clarity about what each step is for, not judgments about skin health or conditions.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a shorter routine always simpler and better?",
        answer:
          "Shorter isn't automatically simpler in the sense that matters. A short routine with unclear roles can be just as confusing as a long one — the goal is clarity about purpose, not step count.",
      },
      {
        question: "How do I know if two products are actually duplicating each other?",
        answer:
          "Compare the role you'd assign each one, not the product category. Two items can share a category but serve different roles, and two differently labeled products can quietly do the same job.",
      },
      {
        question: "Should I remove everything I'm unsure about at once?",
        answer:
          "Gradual changes make it easier to notice what a removal actually affects. Removing several unclear steps at once makes it harder to tell what changed and why.",
      },
    ],
    hypothesis: "H4",
    cta: {
      heading: "See what you have saved",
      body: "Start with five readings from one photo, then review the products you have saved in My Routine. Category registration does not prove duplication or effectiveness.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/action-plan-routine.png",
      width: 1206,
      height: 1310,
      alt: "App screen with sample data: a daily action plan, and My Routine described as a list of the products you use",
    },
    relatedSlugs: [
      "is-my-skincare-routine-too-complicated",
      "is-my-skincare-routine-enough",
      "how-to-track-skincare-routine-progress",
    ],
    linkLabel: "simplifying a routine by role instead of product count",
  },
  {
    slug: "is-my-skincare-routine-too-complicated",
    title: "Is My Skincare Routine Too Complicated? Signs to Look For",
    description:
      "Complexity shows up as duplication, confusion about what changed, and steps with no clear purpose — not as a specific product count. Here's how to spot it.",
    h1: "Is My Skincare Routine Too Complicated?",
    shortAnswer:
      "A routine is too complicated when you can't clearly say what each step is for, when steps quietly duplicate each other, or when you can no longer tell what changed after adding or dropping something — not simply because it has many steps.",
    sections: [
      {
        heading: "Complexity isn't about the number of steps",
        paragraphs: [
          "A routine with eight carefully chosen steps, each serving a distinct role, can be easier to manage than a four-step routine where you're not sure what each product is actually doing. The signal to look for isn't length — it's clarity.",
        ],
      },
      {
        heading: "Sign 1: Duplication you didn't notice",
        paragraphs: [
          "Over time it's common to accumulate more than one product covering the same role, especially after switching brands without removing the old one. If you lined up your products and grouped them by actual purpose, would any group have more than one item in it?",
        ],
      },
      {
        heading: "Sign 2: You can't say what changed",
        paragraphs: [
          "If you added or removed something recently and can't clearly connect it to a specific reason or a specific result, that's a sign the routine has outpaced your ability to track it. This isn't about diagnosing a reaction — it's simply about whether the routine is legible to you.",
          "Skin Journey in Visage AI follows one reading at a time across your saved results. Differences between them do not establish which product caused a change, or whether skin improved.",
        ],
      },
      {
        heading: "Sign 3: Steps with no clear purpose",
        paragraphs: [
          "Ask, honestly, why each product is in your routine. \"It was recommended\" or \"I've always used it\" aren't roles — they're history. A step that can't be tied to a current purpose is a candidate to simplify, not because it's doing harm, but because it isn't doing an identifiable job.",
        ],
      },
      {
        heading: "What this isn't",
        paragraphs: [
          "None of this is meant to diagnose irritation, sensitivity, or any skin condition — that's a matter for a dermatologist, not a routine check. This is about whether your routine is legible and intentional, which is a separate question from whether your skin is reacting to something.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a complicated routine cause skin problems?",
        answer:
          "Routine Check cannot diagnose irritation or skin reactions, or determine whether steps are non-duplicated and purposeful. It checks saved category presence only. For skin conditions or reactions, seek a dermatologist's advice.",
      },
      {
        question: "How many products is too many?",
        answer:
          "There isn't a universal number. The more useful check is whether every product has a distinct, current role — a routine can be long and still be clear, or short and still be confusing.",
      },
      {
        question: "What's the easiest first step to reduce complexity?",
        answer:
          "Identify genuinely duplicated roles first. Consolidating genuine duplication can preserve the intended role while reducing complexity.",
      },
    ],
    hypothesis: "H4",
    cta: {
      heading: "Get a clear read on what you're actually using",
      body: "See five readings from one photo, then separately review your saved routine. Routine Check reports category registration, not whether the whole routine is adequate.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/action-plan-routine.png",
      width: 1206,
      height: 1310,
      alt: "App screen with sample data: a daily action plan, and My Routine described as a list of the products you use",
    },
    relatedSlugs: [
      "how-to-simplify-skincare-routine",
      "do-i-need-another-skincare-product",
      "how-to-track-skincare-routine-progress",
    ],
    linkLabel: "the signs a skincare routine has become too complicated",
  },
  {
    slug: "how-to-track-skincare-routine-progress",
    title: "How to Track Skincare Routine Progress Without Guessing",
    description:
      "Reliable tracking means consistent comparisons over time, tied to dates and routine context — not vague impressions. Here's how to do it.",
    h1: "How to Track Skincare Routine Progress",
    shortAnswer:
      "Tracking progress reliably means comparing measurements taken the same way over time, tied to specific dates and to what your routine actually was at the time — not relying on memory or a general sense of \"looking better.\"",
    sections: [
      {
        heading: "Memory is an unreliable baseline",
        paragraphs: [
          "It's hard to accurately recall what your skin looked like a month ago, let alone three months ago — and it's even harder to separate a real change from normal day-to-day variation like sleep, lighting, stress, and weather. Without something dated to compare against, \"progress\" is mostly a feeling, not a measurement.",
        ],
      },
      {
        heading: "Compare like with like",
        paragraphs: [
          "A useful comparison needs some consistency — similar conditions, a similar method, and enough time between checks for a real change to be visible. Comparing a photo from a bright morning against one from a dim evening will show lighting differences more than skin differences.",
          "Visage AI sets two results side by side only when both were measured the same way and the photo quality matches. When they do not match, it says it has not compared them and gives the reason. It cannot tell whether the light was the same, so that part is up to you.",
        ],
      },
      {
        heading: "Attach dates and routine context, not just images",
        paragraphs: [
          "A photo alone doesn't tell you why anything changed. What makes a comparison useful is knowing when it was taken and what your routine looked like at that point — otherwise, even a real change is hard to attribute to anything.",
          "Skin Journey in Visage AI lets you pick one reading and follow it across your saved results. Higher is not better or worse. It does not establish product causation or automatically reconstruct what your routine was at each analysis; keep any routine-change notes separately.",
        ],
      },
      {
        heading: "Be careful with what \"progress\" means",
        paragraphs: [
          "Tracking is about seeing measured differences over time — it isn't a promise that a particular result will happen, or that a specific product caused a specific change. Multiple things affect skin between two check-ins, and an honest comparison acknowledges that rather than crediting one variable outright.",
        ],
      },
    ],
    faqs: [
      {
        question: "How often should I check in to see progress?",
        answer:
          "No fixed interval guarantees a meaningful change. Compare available measured results under similar capture conditions, and treat differences as measurements rather than proof of improvement.",
      },
      {
        question: "Does Visage AI guarantee visible improvement over time?",
        answer:
          "No — it shows the values from each check-in so you can see how they differ. Light, angle, focus and makeup can change them, so a difference does not prove that skin has improved.",
      },
      {
        question: "What if my routine changed between two check-ins?",
        answer:
          "Keep your own dated notes about routine changes. Skin Journey's measured comparison does not establish which change caused a result, and Routine Check does not supply a verified historical usage record.",
      },
    ],
    hypothesis: "H3",
    cta: {
      heading: "How do I compare readings from two dates?",
      body: "Take a photo in Visage AI on iPhone and save the five readings. Take your next photo in similar light, then follow one reading in Skin Journey. A difference is not proof of improvement, and it cannot tell you which product caused it.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/skin-journey.png",
      width: 1206,
      height: 1830,
      alt: "Skin Journey with sample data: texture at 66 on Dec 22 and 71 on Jan 19, with a note that higher is not better or worse",
    },
    relatedSlugs: [
      "how-to-tell-if-two-skin-photos-are-comparable",
      "share-skin-readings-with-ai-assistant-without-photos",
      "skin-tracking-without-skin-age-or-overall-score",
      "is-my-skincare-routine-enough",
    ],
    linkLabel: "tracking skincare progress with dated comparisons",
  },
  {
    slug: "skincare-checklist-before-buying",
    title: "Skincare Checklist: What to Check Before Buying Anything New",
    description:
      "A five-point checklist to consider before buying skincare: your goals, your existing products and whether another item really has a role. Saved categories cannot verify coverage.",
    h1: "A Skincare Checklist Before You Buy",
    shortAnswer:
      "Before buying, ask five questions: what goal you have, what your current products are intended to do, whether another item would replace a step, what matters to you now, and what you can verify without buying.",
    sections: [
      {
        heading: "Why check before you buy",
        paragraphs: [
          "Marketing does not know what you have saved in your routine. Reviewing that list can inform a buying decision, but it cannot establish product suitability or replace product research.",
        ],
      },
      {
        heading: "The checklist",
        list: [
          "What specific gap am I trying to solve? Name it precisely, not as a general wish for better skin.",
          "Does something I already own cover that role? Check honestly, not optimistically.",
          "Would this replace a step, or just add another layer on top? Replacing something can be worth it; adding on top of full coverage rarely is.",
          "Does this map to a priority I actually have right now? A product aimed at a concern that isn't currently relevant is easy to postpone.",
          "What can I check without spending first? A saved category tells me only what is listed; reviewing product information and my own experience is separate.",
        ],
      },
      {
        heading: "If the checklist comes back clear",
        paragraphs: [
          "If a category is already registered, you have confirmed a fact about the saved list. That does not establish whether a concern is addressed. You can still choose not to buy; a purchase is not required to complete the check.",
        ],
      },
      {
        heading: "If a real gap remains",
        paragraphs: [
          "An unlisted category is not proof that you need a product. Consider what you want to change and review product information separately. Routine Check does not guarantee suitability or effects.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I run this checklist for every purchase, even small ones?",
        answer:
          "It takes little effort and mostly prevents adding things that duplicate what you already have, so it's reasonable to use it as a habit, however small the purchase.",
      },
      {
        question: "What if I don't know what's actually in my current routine?",
        answer:
          "My Routine holds the products you save, so keep it up to date yourself. It does not verify actual use. Routine Check reports category presence only: whether a saved category is listed, not whether products suit you or work.",
      },
      {
        question: "Can this checklist replace advice from a dermatologist?",
        answer:
          "No — it's a purchasing decision checklist, not medical advice or proof that any routine is adequate. Skin conditions or reactions are a separate question for a dermatologist.",
      },
    ],
    hypothesis: "H2",
    cta: {
      heading: "Run the checklist against your real routine",
      body: "Start with five readings from one photo, then separately review saved categories. Routine Check does not evaluate your products or determine a purchase need.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/action-plan-routine.png",
      width: 1206,
      height: 1310,
      alt: "App screen with sample data: a daily action plan, and My Routine described as a list of the products you use",
    },
    relatedSlugs: [
      "do-i-need-another-skincare-product",
      "is-my-skincare-routine-enough",
      "how-to-track-skincare-routine-progress",
    ],
    linkLabel: "a checklist to run before buying a new skincare product",
  },
  {
    slug: "how-to-tell-if-two-skin-photos-are-comparable",
    title: "How to Tell If Two Skin Photos Are Comparable",
    description:
      "Light, angle, focus, makeup and timing can change how skin looks in a photo when your skin has not changed. What to check before you read anything into a difference.",
    h1: "How to Tell If Two Skin Photos Are Comparable",
    shortAnswer:
      "Two photos are worth comparing when the light, angle, distance, focus and point in your routine are close enough that the camera is not the main thing that changed. Visage AI: Skin Advisor sets two saved results side by side only when both were measured the same way and the photo quality matches. It cannot tell whether the light was the same, so that part is up to you.",
    sections: [
      {
        heading: "Why two ordinary selfies rarely compare cleanly",
        paragraphs: [
          "Two selfies taken weeks apart usually differ in more than your skin. A ceiling light casts shadows that daylight softens. A little motion blur smooths over detail. Skin looks different just after moisturizer than it does bare.",
          "Put two mismatched photos side by side and it is easy to read a brighter window or a sharper focus as a change in your skin.",
        ],
      },
      {
        heading: "Five things to check first",
        list: [
          "Light: face the same window or lamp at about the same time of day, and do not mix warm evening bulbs with daylight.",
          "Point in your routine: pick one you can repeat, such as clean, dry skin before any product.",
          "Distance and angle: keep the camera at eye level and about the same distance from your face.",
          "Focus: wipe the lens, hold still and check that the photo is sharp.",
          "Hair, glasses and makeup: keep them the same in both photos, or leave them out of both.",
        ],
      },
      {
        heading: "What the app checks, and what it cannot know",
        paragraphs: [
          "Visage AI: Skin Advisor on iPhone reads five things from one photo: texture, brightness, clarity, lip line and eye area. Before it shows an earlier value beside a new one, it checks that both results were measured the same way and that the photo quality matches. When they do not match, it says it has not compared them and gives the reason.",
          "You can take a photo in the app or choose one from your library. Either way, the record carries the day you measured the photo, not the day it was taken. An old photo measured today is dated today, so measure a new photo on the day you take it if you want the dates to mean something.",
        ],
      },
      {
        heading: "When two photos do not match",
        paragraphs: [
          "Treat the odd one as a single snapshot rather than part of a trend, and take the next photo in your usual spot at your usual point in the routine.",
          "Even when two results can be set side by side, a difference is cosmetic information. It is not proof of improvement, and it does not show which product, if any, caused it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can Visage AI tell whether the light was the same as last time?",
        answer:
          "No. It checks how the results were measured and whether the photo quality matches. It cannot tell whether the light was the same, so use the same spot and similar light.",
      },
      {
        question: "Can I compare two old selfies from my photo library?",
        answer:
          "Not as a dated before and after. You can choose a photo from your library and measure it, but the record is dated the day you measure it, and the app does not know when or where the photo was taken.",
      },
      {
        question: "If two results can be compared and a number changed, did my product work?",
        answer:
          "The number cannot tell you that. Each reading runs from 0 to 100, and higher is not better or worse. Light, sleep, weather and makeup can all change how skin looks in a photo.",
      },
    ],
    hypothesis: "H3",
    cta: {
      heading: "Start with one photo you can repeat",
      body: "Take a photo in Visage AI on iPhone and save the five readings. Next time, use similar light and the same point in your routine, so the two are easier to set side by side.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/skin-journey.png",
      width: 1206,
      height: 1830,
      alt: "Skin Journey with sample data: texture at 66 on Dec 22 and 71 on Jan 19, with a note that higher is not better or worse",
    },
    relatedSlugs: [
      "how-to-track-skincare-routine-progress",
      "share-skin-readings-with-ai-assistant-without-photos",
      "skin-tracking-without-skin-age-or-overall-score",
    ],
    linkLabel: "how to tell whether two skin photos are comparable",
  },
  {
    slug: "share-skin-readings-with-ai-assistant-without-photos",
    title: "How to Ask an AI Assistant About Your Skin Without Sending a Face Photo",
    description:
      "Measure on your iPhone first, then share only the numbers you have checked. How to talk to ChatGPT, Claude or another assistant about skin readings with no photo in the chat.",
    h1: "How to Ask an AI Assistant About Your Skin Without Sending a Face Photo",
    shortAnswer:
      "Keep the measuring and the conversation apart. Measure a photo on your iPhone, then share only the readings, as text or as data, with the assistant you choose. In Visage AI: Skin Advisor you see everything before it is shared, your photo is not included, and the app does not send it for you.",
    sections: [
      {
        heading: "Why leave the photo out",
        paragraphs: [
          "A close-up of your face says who you are. If you would rather not have one in a chat history, you can still have a useful conversation from a few dated numbers and your own notes.",
          "Numbers measured the same way each time are also easier to discuss than a fresh description of each selfie, because an assistant's wording can change with how you ask.",
        ],
      },
      {
        heading: "What Visage AI shares, and when",
        paragraphs: [
          "On iPhone, the report has a button that shares your five readings: texture, brightness, clarity, lip line and eye area, each from 0 to 100. You choose text or data (JSON). When an earlier result can be set beside the new one, its values are included too. When it cannot, the text says so.",
          "You see the whole text first and pick the app it goes to. Your photo is not included. The photo is analysed on your device and is not uploaded for the analysis. Outside guest mode, the readings themselves are saved to our cloud under a user ID, as the privacy policy explains.",
        ],
      },
      {
        heading: "Questions that work well",
        list: [
          "What does each reading describe, and what can it not tell me?",
          "Which of these two results can be compared, and what could have changed besides my skin?",
          "How should I take the next photo so that it is easier to compare?",
          "Here are my notes on what I used and when. What do they not show?",
        ],
      },
      {
        heading: "Where the answer stops",
        paragraphs: [
          "The readings are cosmetic information, and an assistant's reply about them is not a diagnosis or treatment advice. If something about your skin worries you, ask a doctor or pharmacist.",
          "For assistants that support plugins, there is also a public reference, Visage AI Photo Record. It explains the readings and the rules for comparing them. It does not connect to the app, and it cannot see your photos or your saved records.",
        ],
        link: {
          label: "See this reference on Glama, a public directory of services for AI assistants",
          href: "https://glama.ai/mcp/connectors/io.github.kyo1988/visage-ai-photo-guide",
        },
      },
    ],
    faqs: [
      {
        question: "Does Visage AI send my readings or photos to ChatGPT or Claude?",
        answer:
          "No. Nothing goes to an assistant unless you tap share, look at the text and choose the app yourself. Your photo is not included.",
      },
      {
        question: "Is Visage AI made by or partnered with an AI assistant company?",
        answer:
          "No. Visage AI: Skin Advisor is an independent iPhone app by Kyoichiro Harada, App Store ID 6748892785. It shares plain text or JSON, which you can use with the assistant you prefer.",
      },
      {
        question: "Can an assistant diagnose a skin condition from these readings?",
        answer:
          "No. The five readings describe how skin looks in one photo. They are not a medical test, and neither the app nor an assistant can diagnose a condition from them.",
      },
    ],
    hypothesis: "H3",
    cta: {
      heading: "Share the numbers, keep the photo",
      body: "Measure one photo in Visage AI on iPhone, look over the five readings, and share them as text with the assistant you choose.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/report-readings.png",
      width: 1206,
      height: 1490,
      alt: "App report with sample data: five readings from lower to higher, with the earlier values beside them",
    },
    relatedSlugs: [
      "how-to-tell-if-two-skin-photos-are-comparable",
      "how-to-track-skincare-routine-progress",
      "skin-tracking-without-skin-age-or-overall-score",
    ],
    linkLabel: "asking an AI assistant about your skin without sending a photo",
  },
  {
    slug: "skin-tracking-without-skin-age-or-overall-score",
    title: "Skin Tracking Without a Skin Age or an Overall Score",
    description:
      "One score or a guessed skin age hides what changed and why. How to follow separate readings over time, and keep them apart from decisions about products.",
    h1: "Skin Tracking Without a Skin Age or an Overall Score",
    shortAnswer:
      "You can follow how your skin looks over time without a grade. Look at separate readings, compare only photos that match, and treat a difference as something to notice rather than a result. Visage AI: Skin Advisor shows five readings from 0 to 100, where higher is not better or worse, and shows no overall score, skin age or skin type.",
    sections: [
      {
        heading: "What one number leaves out",
        paragraphs: [
          "Texture, brightness, clarity, the lip line and the eye area do not move together. Rolled into one score, a brighter room and a real change can look the same, and you cannot tell which part moved.",
          "A guessed skin age has the same problem, and it adds a judgement: older or younger than you are. Neither tells you what was different about the photo.",
        ],
      },
      {
        heading: "Five separate readings instead",
        paragraphs: [
          "Visage AI reads texture, brightness, clarity, lip line and eye area from one photo. Each has its own line from 0 to 100. The ends are lower and higher, not bad and good, and the app does not pick a goal for you.",
          "In Skin Journey you choose one reading and follow it across your saved results. A difference between two comparable results is a description of two photos. It is not proof of improvement and not a medical diagnosis.",
        ],
      },
      {
        heading: "Keep the readings apart from your shopping list",
        paragraphs: [
          "When a lower number comes with a product suggestion, every dip starts to look like a reason to buy. It helps to keep the two questions apart: how your skin looks in a photo, and what is on your shelf.",
          "In Visage AI, My Routine is the list of products you save yourself, and Routine Check reports category presence in that list only. It does not establish effectiveness, whether a product suits you, or whether your routine is adequate. A category that is not listed is not a reason to buy something.",
        ],
      },
      {
        heading: "When this way of tracking fits",
        paragraphs: [
          "It fits when you want a calm record: a photo every few weeks in similar light, a short note about what you used, and no grade to chase. It does not fit if you need a diagnosis. For that, see a health professional.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does Visage AI not show an overall score or a skin age?",
        answer:
          "Because the five readings describe different things, and one number would hide which of them changed. The app shows each reading on its own.",
      },
      {
        question: "If higher is not better, how do I read the numbers?",
        answer:
          "Read each one as a position between lower and higher for that photo. When two results can be compared, you can see whether a reading moved. Light, angle, focus and makeup can move it too.",
      },
      {
        question: "Does Routine Check tell me what to buy when a reading changes?",
        answer:
          "No. Routine Check only reports which categories are in the list you saved. It cannot judge effectiveness or tell you whether you need another product.",
      },
    ],
    hypothesis: "H4",
    cta: {
      heading: "Five readings, no grade",
      body: "Take one photo in Visage AI on iPhone and see five separate readings, with no overall score and no skin age.",
      label: "Explore Visage AI",
    },
    image: {
      src: "/images/app-landing/411/report-readings.png",
      width: 1206,
      height: 1490,
      alt: "App report with sample data: texture, brightness, clarity, lip line and eye area, each from lower to higher, with no overall score",
    },
    relatedSlugs: [
      "how-to-track-skincare-routine-progress",
      "how-to-tell-if-two-skin-photos-are-comparable",
      "how-to-simplify-skincare-routine",
    ],
    linkLabel: "skin tracking without a skin age or an overall score",
  },
];

export function getB2CSearchPage(slug: string): B2CSearchPage | undefined {
  return b2cSearchPages.find((page) => page.slug === slug);
}

export function getRelatedPages(page: B2CSearchPage): B2CSearchPage[] {
  return page.relatedSlugs
    .map((slug) => getB2CSearchPage(slug))
    .filter((related): related is B2CSearchPage => Boolean(related));
}
