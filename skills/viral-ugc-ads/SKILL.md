---
name: viral-ugc-ads
description: >-
  Create scroll-stopping viral UGC video ads with the official Higgsfield
  connector (generate_image / generate_video / generate_audio). Use whenever the
  task is making ads, UGC clips, TikTok/Reels/Shorts/Facebook video creative,
  hooks, testimonials, product demos, or "viral" short-form video. Bundles the
  UGC prompt formula, 12 copy-paste ad templates, viral hook patterns, a
  photoreal character/headshot formula, human-imperfection realism rules, model
  selection, and the image→2-part-video pipeline for consistent characters.
---

# Viral UGC Ads (Higgsfield)

Adapted from the `viral-ugc-ads` skill in github.com/nukIeer/higgsfield-unlimited-mcp
(MIT). Only the prompting guidance is kept; it targets the official Higgsfield
connector, not that repo's "unlimited" MCP server.

Build native-feeling, scroll-stopping short-form video ads. Native UGC feels
**specific, casual, and lightly imperfect** — not a polished commercial. Describe
*creator behavior*, not just the product.

## 0. Golden rules

1. **First 2 seconds decide everything.** Lead every prompt with the hook — a
   problem, contradiction, curiosity gap, or hyper-specific moment.
2. **Make people slightly imperfect.** Real humans have small flaws. Add them
   explicitly to every character/person prompt (see §4) or output looks fake.
3. **Pick the right model for the job, and check cost first.** Generations spend
   the user's Higgsfield credits: run `estimate_image_cost` / `estimate_video_cost`
   before a batch and tell the user the cost.
4. **Test angles, change one variable at a time.** Per concept generate ≥3
   variations: problem-led, curiosity-led, benefit-led. Keep the rest constant.
5. **Research the GENERAL viral category, not only your niche.** Copy the *format*
   of what's viral broadly (POV, "tell me without telling me", green-screen react,
   day-in-the-life, text-message story, satisfying loop) and pour your product in.
6. **Vertical 9:16, leave caption room** (lower third + center), many watch muted.
7. **Claim safety.** No medical/financial/body/unrealistic guarantees. Use
   experience wording ("here's what I noticed", "I like how…"). Never imply a
   fictional/AI creator is a real customer; no real celebrities or copied likeness.

## 1. The UGC prompt formula

```
Creator type + product + setting + first-2s hook + demo action + proof point
+ camera style + lighting + voiceover line + caption text + CTA + 9:16
```

Every field ties the output to a testable ad job. Be specific about the hook and
the proof point ("my desk felt less cluttered" beats "amazing results").

## 2. The 12 copy-paste templates

Replace every `[bracket]`. Generate 3 hook variations of each.

1. **Talking-head review** — "Create a vertical UGC talking-head of a [creator]
   reviewing [product] in [setting]. Hook: 'I didn't expect [benefit] to be this
   easy.' Handheld phone footage, natural indoor light, slight framing
   imperfections, captions <8 words, CTA: 'Try it if you want [benefit].' 9:16."
2. **Problem-solution** — frustrated-with-[problem] shot → "This is what finally
   helped me with [problem]" → quick demo → soft result. Casual home light.
3. **Unboxing** — hands opening package, texture close-up, reaction, one practical
   feature. Daylight, small camera shake, captions "First impression / Actually
   useful", CTA "Would you try this?"
4. **Beauty/skincare demo** — mirror + soft morning light. Hook "My routine
   needed one simple upgrade." Texture on hand, natural application, calm reaction.
   NO before/after or medical claims.
5. **Fashion try-on** — neck-down mirror, outfit reveal, 3 angles (front/side/
   walk), fast jump cuts, captions "fit check / easy to style".
6. **App / SaaS walkthrough** — "I found a faster way to [task]" → phone-screen
   shots of 3 simple steps. Show ONE task, not every feature.
7. **Gadget demo** — "This tiny thing fixed my [problem]" → pick up/use → one
   clear result. Hands-on close-ups.
8. **Food / beverage** — open on pour/bite/steam/plating. "I tried this because I
   wanted something [benefit]." Texture, serving, reaction. Warm kitchen light.
9. **Fitness product** — "I needed something simple for [goal]." Use in home
   gym/outdoor, detail shots, realistic effort. No body-transformation claims.
10. **Faceless UGC** — hands, product close-ups, phone screen, lifestyle only.
    Text overlay "I wish I found this earlier." Captions <8 words, CTA "See how
    it works." Great for product-image→video.
11. **Testimonial-style** — "I've been using this for [time], here's what I
    noticed." Experience wording only; don't imply a real customer.
12. **Hook variation test** — same demo, 3 openings: 1) problem 2) curiosity
    3) result. Change ONLY the first line so you can judge the hook.

## 3. Viral hook patterns

The trend is *away* from "guru" hooks toward lines that read like **a genuine
human moment someone articulated perfectly.** Use these structures:

- **Contradiction / contrast**: "Terrified? Absolutely. Ready? Not really.
  Worth it? 100%." Unresolved tension keeps people watching.
- **Specificity effect**: speak to ONE person, with a weirdly specific moment
  instead of a generic symptom. Specific reads as credible.
- **Timeframe tension**: "3 years of progress in 30 seconds." Punchy timeframe =
  curiosity + hope.
- **POV = advice in disguise**: "POV: you figured out how to not overpay for
  [thing]." Feels like relating, not instruction.

Hook-type menu (test one at a time): **Problem** ("I kept running into [X]") ·
**Curiosity** ("I didn't think this would matter") · **Result** ("Here's what
changed for me") · **Demo** ("Watch how fast this works for [task]") ·
**Contrarian** ("I thought this was unnecessary until…").

CTA menu, match to funnel: cold → "Save this"; education → "See how it works";
warm → "Try it for [use case] / Worth checking out."

## 4. Photoreal character / headshot formula (with imperfections)

```
[role/context] + [wardrobe] + [background] + [expression] + [lighting]
+ [lens/camera] + [composition] + realistic skin texture with small natural
imperfections + [intended use]
```

**Always add imperfection cues** so faces read human, e.g.: *slightly uneven
skin, faint under-eye shadow, a few flyaway hairs, natural skin pores and texture,
tiny asymmetry, no retouching, minor blemish, real not airbrushed.* Avoid
"perfect / flawless / model-like." Handheld selfie framing + natural light sells
UGC. Example: "Sales headshot of a friendly man in a navy blazer, bright office,
natural smile, softbox light, 70mm lens, realistic skin texture with pores and a
faint stubble shadow, LinkedIn-ready."

## 5. Model selection (official Higgsfield connector)

Model ids change: call `models_explore` each run and pick the newest fitting one
rather than hard-coding ids. Choose by job:

- **Photoreal character stills** → the strongest realism image model listed.
- **Talking-head with spoken lines** → a video model with native audio / speech
  sync, image-to-video from a character still for consistency.
- **Dynamic multi-shot / cinematic B-roll** → a multi-shot or motion-strong
  video model.
- **Voiceover only** → `generate_audio` (TTS).

Ad settings: 9:16, ~8s clips, audio on where the model supports it. Estimate
cost first (`estimate_image_cost`, `estimate_video_cost`) and confirm with the
user before large batches.

## 6. Image → 2-part video pipeline (consistent character, longer ads)

An 8s clip is short. For a ~16s ad with ONE consistent face:
1. Generate a character still (`generate_image`, 9:16, imperfection cues from §4).
2. **Part 1 = HOOK** (`generate_video`, image-to-video from that still): person
   delivers the hook line, urgent/relatable energy.
3. **Part 2 = PAYOFF/CTA** (same still, same model): relief/benefit + soft CTA,
   briefly shows phone/product.
4. Stitch Part 1 + Part 2 in an editor (the connector's editing room works).
   Reuse the SAME still across parts so the face stays identical.

## 7. General-category viral formats to adapt

Pour the product into whatever is broadly viral right now, e.g.: green-screen
reaction, "tell me you're X without telling me", day-in-the-life, text-message /
DM story reveal, oddly-satisfying loop, "things I wish I knew", street-interview
vox-pop, ASMR/close-up, expectation-vs-reality split, whisper/confession,
"nobody's talking about this", rating/tier-list, before-the-chaos calm.
Keep the middle+CTA stable, swap the format shell → many distinct styles fast.

## Workflow checklist

- [ ] Pick format (§2/§7) + hook type (§3).
- [ ] Character still with imperfections (§4) if a person appears.
- [ ] Pick model via `models_explore` (§5); estimate cost and confirm.
- [ ] 2-part hook+payoff (§6) for longer/consistent ads.
- [ ] 3 hook variations, one variable changed.
- [ ] Claim-safe, caption room, muted-viewer legible.
