# Effects & hooks notes

Notes on the interactive effects on this site: what each one does, where it
lives, and what to watch out for. Several were inspired by
[sabariks.web.app](https://sabariks.web.app/) and rebuilt in this site's own
dark indigo style (no code or content copied).

Every effect respects `prefers-reduced-motion` (it jumps to its final state or
stops animating) and none of them run on the GPU while off screen.

## Hooks — `src/hooks/`

| Hook | File | What it does |
|---|---|---|
| `useCountUp(to, { duration, decimals })` | `effects.js` | Counts from 0 to `to` with an ease-out curve the first time the element scrolls into view. Returns `[ref, value]`. |
| `useTypewriter(text, { speed, startDelay })` | `effects.js` | Types text one letter at a time once in view (spaces take twice as long, which reads more naturally). Returns `[ref, typed, done]`. |
| `useLiveClock(timeZone)` | `effects.js` | A `HH:MM:SS` clock for a time zone, ticking every second. |
| `useDockVisible()` | `useDockVisible.js` | `false` while the visitor scrolls down, `true` on scroll up and at the top/bottom of the page. Used by the dock and the floating buttons so they never cover text while someone reads. |

Also in `src/lib/scroll.js`: `scrollToId` (smooth scroll through Lenis that
re-checks where it landed and corrects itself while lazy sections load),
`lockScroll`, `prefersReducedMotion`, `hasFinePointer`.

## Effects — `src/components/effects/`

| Effect | Component | Where it's used | Notes |
|---|---|---|---|
| Live HUD | `HeroHud.jsx` | Hero, laptop/desktop only | IST clock, coordinates of Shimla, availability line, rotating circular badge. The badge text uses `textLength` equal to the circle's circumference so it closes the ring exactly; change the text freely. |
| Crossing marquee band | `MarqueeBand.jsx` | Between hero and About | Two tilted strips scrolling in opposite directions. Pure CSS animation (`.band-track` in `index.css`), so it costs almost nothing. Content is tripled and doubled so `translateX(-50%)` loops seamlessly. |
| Scroll-reveal text | `ScrollRevealText.jsx` | "By the numbers" (`Highlights.jsx`) | Each word's opacity is tied to scroll progress through the paragraph. Pass `highlight={['word']}` to tint words. Screen readers get the full sentence via `aria-label`. |
| Skill keyboard | `SkillKeyboard.jsx` | Skills section, after the marquees | Every skill from `src/data/skills.js` is a keycap, coloured by area. Hover/tap an area to light its keys, hover a key to see its name. 3D tilt is CSS (`.keyboard-stage`, `.keyboard-board`): flatter on phones. |
| Quick answers + WhatsApp | `AskKapil.jsx` | Every page, bottom-right | Answers come from a fixed list built from the resume (`QA` array) with keyword matching. No AI service, so it's instant, free and never makes things up. Edit the `QA` array to change answers. |

## Section components using the effects

- `Highlights.jsx`: scroll-reveal paragraph plus four count-up "sticker" cards (hard offset shadow). **The numbers come from the resume.** Update them there and here together.
- `Experience.jsx`: typed heading, "save file" cards (`SAVE_03` = newest), a timeline line that fills as you scroll (`useScroll` + `useSpring`), and "unlocked" achievement cards that pop in with a spring.
- `Projects.jsx` → `FeaturedRail`: on screens ≥1024px (and when reduced motion is off), the section pins and the featured cards slide sideways as you scroll, with a progress bar and `01 / 03` counter. Built with a sticky container and `useScroll`, not GSAP pinning, so it can't fight Lenis or the lazy-loaded sections. Phones and tablets keep the normal grid.
- `ContactForm.jsx` → `TopicRow`: "What's this about?" chips (a real radio group, so keyboards and screen readers work), included in the WhatsApp message.

## Gotchas learned the hard way

- **No `overflow: hidden` above a sticky element.** It turns the ancestor into a scroll container and silently breaks `position: sticky`. The Projects section uses `overflow-x: clip` instead, and `#projects, #experience` opt out of the global `section { contain: content }`.
- **Don't use `content-visibility: auto` with anchor links.** Sections change height as they render, so smooth scrolls land in the wrong place.
- **rough-notation (`Highlighter`)** positions its SVG relative to the element's *parent*, so the parent must be positioned and hug the text. The component wraps the text for you and redraws (without replaying) when the layout moves.
- **`scrollIntoView` inside a widget scrolls the whole page too.** Scroll the widget's own container (`el.scrollTo`) instead, as `AskKapil` does.
- **Fixed UI over content**: anything fixed at the bottom should hide while scrolling down (`useDockVisible`) or it will cover text on phones.

## Ideas not built (yet)

- Floating pixel-particle canvas behind sections: skipped to protect scroll performance.
- An AI chat assistant: needs a server-side function and an API key, so it was left as the local quick-answers widget.
- Category tabs for the full project archive (business sites / web apps / mobile), once there are enough projects in each category.
