import { chakra, keyframes } from "@chakra-ui/react";

// Draws lines and words as if a pen were writing them, one stroke at a time.
// Every letter is stored as pen strokes, traced from the font Gaegu Bold: its
// width, then a string of points per stroke, in the order a hand makes them.
// Units are 1/100 of the font size, y is 0 on the baseline, and a point given
// twice is a sharp corner.
const LETTERS: Record<string, [width: number, ...strokes: string[]]> = {
  a: [47, "29,-34 19,-32 12,-25 10,-16 12,-10 19,-6 25,-8 29,-13 32,-15", "29,-34 31,-28 32,-20 32,-15 36,-13 40,-9"],
  b: [46, "10,-50 12,-38 14,-28 14,-17 14,-7", "14,-28 21,-29 28,-30 34,-26 36,-20 34,-12 28,-6 20,-6 14,-6"],
  c: [43, "30,-35 26,-36 20,-34 14,-27 10,-18 12,-10 18,-7 24,-6 30,-8 35,-11"],
  d: [48, "34,-30 28,-31 20,-30 14,-26 10,-17 12,-10 18,-6 25,-6 31,-7", "34,-54 35,-41 34,-30 33,-16 32,-6"],
  e: [48, "11,-17 21,-18 30,-19 34,-24 31,-30 25,-32 18,-31 13,-26 11,-17 13,-8 18,-2 25,-1 32,-3 38,-6"],
  f: [35, "25,-57 20,-55 16,-50 16,-41 16,-34 17,-18 18,-5", "6,-33 16,-34 28,-36"],
  g: [50, "38,-30 29,-31 20,-30 13,-26 10,-18 13,-11 19,-8 28,-9 36,-10", "38,-30 37,-18 36,-8 35,5 30,14 21,17 11,15 4,10"],
  h: [48, "16,-54 14,-44 14,-30 12,-18 12,-6", "13,-30 20,-31 27,-32 32,-29 35,-21 36,-5"],
  i: [31, "16,-27 14,-17 13,-6", "16,-46 18,-46 17,-44 16,-46"],
  j: [31, "14,-24 16,-14 15,-4 12,6 8,14 0,16", "12,-44 14,-43 13,-42 12,-43"],
  k: [43, "17,-52 14,-41 14,-27 12,-16 12,-3", "32,-35 26,-32 16,-25 16,-25 22,-22 29,-14 34,-8"],
  l: [30, "17,-50 14,-38 14,-25 13,-11 14,-6 17,-4"],
  m: [73, "12,-33 14,-29 13,-20 13,-7", "14,-31 20,-32 26,-32 31,-30 34,-25 34,-16 33,-4", "34,-26 41,-28 49,-30 55,-28 59,-20 61,-8"],
  n: [47, "12,-32 14,-28 12,-17 12,-4", "14,-29 20,-30 25,-30 30,-27 33,-20 34,-6"],
  o: [42, "20,-29 14,-26 10,-18 12,-10 18,-5 26,-5 31,-10 32,-18 28,-26 20,-29"],
  p: [46, "14,-28 13,-6 13,17", "14,-28 20,-29 27,-29 34,-27 36,-20 33,-12 27,-7 20,-6 14,-6"],
  q: [47, "33,-29 25,-30 19,-30 13,-26 10,-17 13,-9 19,-6 26,-8 33,-9", "34,-30 34,-18 33,-8 34,4 35,14"],
  r: [38, "14,-28 14,-16 14,-4", "14,-27 20,-29 25,-30 31,-30"],
  s: [40, "27,-34 21,-35 14,-32 10,-28 12,-22 19,-20 25,-17 28,-11 25,-4 17,-2 10,-3 3,-5"],
  t: [34, "19,-51 17,-44 16,-34 16,-16 18,-7 24,-4", "6,-32 16,-33 28,-34"],
  u: [49, "15,-32 12,-24 13,-12 19,-7 26,-8 34,-11", "37,-35 36,-25 34,-14 35,-6"],
  v: [45, "9,-31 12,-20 16,-10 20,-6 20,-6 25,-10 30,-20 36,-34"],
  w: [65, "9,-32 12,-21 16,-13 20,-8 20,-8 25,-14 30,-21 34,-30 34,-30 37,-21 40,-12 44,-8 44,-8 49,-12 53,-22 58,-36"],
  x: [47, "10,-32 20,-24 30,-15 38,-5", "34,-33 24,-21 16,-11 10,-2"],
  y: [47, "8,-25 15,-16 21,-10 26,-8", "38,-29 34,-19 29,-9 24,2 19,12 14,19"],
  z: [40, "11,-32 19,-33 27,-31 27,-31 24,-23 16,-16 12,-8 12,-8 16,-5 22,-4 31,-4"],
};
const SPACE = 42;
const PEN = 9.25;
const TOP = -64; // the tallest letters and the longest tails, plus the pen
const HEIGHT = 90;

// Letters sit a little differently each time, so repeats do not look typed.
const LEAN = [-2, 1.5, 0, 2.5, -1, 1];
const LIFT = [0, -1, 1, 0, 1.5, -0.5, 0.5];

// Quick writing: within a word each stroke starts before the last one ends, so
// the lines can still be seen growing. A word is finished before the next.
const MS_PER_UNIT = 0.5;
const NEXT_STROKE = 0.28; // how far into a stroke the next one starts

// The dash is as long as the line, and slides in from just before its start.
// Nothing is dashed once the animation ends, so the finished line is whole.
const write = keyframes`
  from { stroke-dasharray: 1 1.1; stroke-dashoffset: 1.05; }
  to { stroke-dasharray: 1 1.1; stroke-dashoffset: 0; }
`;
export const inkStyles = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  overflow: "visible",
  "&[data-drawing] path": { animation: `${write} 1ms cubic-bezier(.35,.1,.6,.95) backwards` },
  "&[data-drawing=waiting] path": { animationPlayState: "paused" },
  "@media (prefers-reduced-motion: reduce)": { "&[data-drawing] path": { animation: "none" } },
  "@media (scripting: none)": { "&[data-drawing] path": { animation: "none" } },
} as const;

/** When a stroke starts and how long it takes, for a path inside `inkStyles`. */
export const strokeTiming = (delay: number, duration: number) => ({
  animationDelay: `${Math.round(delay)}ms`,
  animationDuration: `${Math.round(duration)}ms`,
});

// A smooth curve through the points (Catmull-Rom), and its rough length.
function curve(stroke: string) {
  const p = stroke.split(" ").map((point) => point.split(",").map(Number));
  const at = (i: number) => p[Math.min(Math.max(i, 0), p.length - 1)];
  let path = `M${p[0]}`;
  let length = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const step = Math.hypot(c[0] - b[0], c[1] - b[1]);
    if (!step) continue; // a corner
    const near = (from: number[], to: number[], base: number[], sign: number) =>
      base.map((v, k) => +(v + (sign * (to[k] - from[k])) / 6).toFixed(1));
    path += `C${near(a, c, b, 1)} ${near(b, d, c, -1)} ${c}`;
    length += step;
  }
  return { path, length };
}

/** Lays out a note word by word and works out when each stroke is written. */
export function layOut(text: string, startMs: number) {
  let time = startMs;
  let wordEnd = startMs;
  let count = 0;
  return text.split(/\s+/).filter(Boolean).map((word) => {
    let width = 0;
    time = wordEnd;
    const letters = Array.from(word).map((letter) => {
      const shape = LETTERS[letter];
      if (!shape) throw new Error(`No pen strokes for "${letter}" in the note "${text}". Add them to LETTERS in components/Handwriting.tsx.`);
      const [advance, ...strokes] = shape;
      const place = `translate(${width} ${LIFT[count % LIFT.length]}) rotate(${LEAN[count % LEAN.length]} ${advance / 2} -15)`;
      width += advance;
      count++;
      return {
        place,
        strokes: strokes.map((stroke) => {
          const { path, length } = curve(stroke);
          const duration = 30 + length * MS_PER_UNIT;
          const timing = strokeTiming(time, duration);
          wordEnd = time + duration;
          time += duration * NEXT_STROKE;
          return { path, timing };
        }),
      };
    });
    return { word, width, letters };
  });
}

// "waiting" keeps the paper blank until the pen may start; without a value the
// writing is simply there.
export type Drawing = "waiting" | "now" | undefined;

type Props = { text: string; drawing: Drawing; startMs?: number };

/** A note in handwriting. It wraps between words and scales with the font size. */
export default function Handwriting({ text, drawing, startMs = 0 }: Props) {
  return (
    <chakra.span aria-hidden display="flex" flexWrap="wrap" columnGap={`${SPACE / 100}em`} rowGap="0.15em">
      {layOut(text, startMs).map(({ word, width, letters }, w) => (
        <chakra.svg
          key={`${word}-${w}`}
          viewBox={`0 ${TOP} ${width} ${HEIGHT}`}
          width={`${width / 100}em`}
          height={`${HEIGHT / 100}em`}
          strokeWidth={PEN}
          data-drawing={drawing}
          sx={inkStyles}
        >
          {letters.map(({ place, strokes }, i) => (
            <g key={i} transform={place}>
              {strokes.map(({ path, timing }) => (
                <path key={path} d={path} pathLength={1} style={timing} />
              ))}
            </g>
          ))}
        </chakra.svg>
      ))}
    </chakra.span>
  );
}
