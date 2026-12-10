# Motion language: "ignite"

Motion exists for three jobs only: show that something switched on, show that something changed, and guide attention once. There are no ambient loops.

## Tokens (also in `design-system/tokens.json`)
| Token | Value | Use |
| --- | --- | --- |
| press | 120 ms | Button press: 2 px sink, no bounce |
| state | 200 ms | Toggles, chips, filters, icons switching to their live state |
| reveal | 320 ms, 12 px | Content entering view (used sparingly, see rules) |
| ignite | 600 ms | The logo knob and big on-moments |
| scene | 1400 ms, once | The hero's first-visit sequence |
| ease out | `cubic-bezier(.2,.7,.2,1)` | Default |
| ease in-out | `cubic-bezier(.65,0,.35,1)` | Moves between two resting places |
| ease ignite | `cubic-bezier(.3,0,.2,1)` | Knob and light-up moments |

## Rules
1. Only `transform`, `opacity` and SVG stroke offset are animated. Never width, height, top, left, margin or filter blur on a large area.
2. "On" is a rise of light: opacity and a soft glow come up together. Off is the reverse, a little faster.
3. One orchestrated moment per page at most. The home page has two: the hero sequence and nothing else loud. Below the hero, scroll reveals are limited to the four-step ordering line and the finish wall.
4. Nothing loops except a water ripple or flame that the user started, which stops by itself after 4 seconds. Status dots do not pulse.
5. Content is never hidden behind an animation. Without JavaScript or when motion fails, everything is visible.
6. `prefers-reduced-motion: reduce`: all durations drop to 1 ms, the hero shows a complete still, the knob is shown on. State changes remain visible through colour and shape, not movement.
7. Pause everything that is off screen or in a hidden tab. One shared IntersectionObserver.
8. No scroll-jacking, no parallax on text, no autoplay video, no cursor-following effects on text. A soft sheen following the pointer is allowed only on the finish wall.
9. No animation library. CSS first, a few lines of JavaScript for sequencing. View Transitions where the browser supports them, plain navigation elsewhere.
10. Budget: no long task over 50 ms during any animation on the throttled mobile profile.

## The first-visit hero sequence (1400 ms, once per visit)
0 ms hood light comes up · 300 ms the first burner ignites · 700 ms the headline settles (opacity only, no slide) · done at 1400 ms. Stored in `sessionStorage`; skipped under reduced motion and on devices that report low memory or a save-data preference.

## Demos
See the motion section of `design-system/board.html`.
