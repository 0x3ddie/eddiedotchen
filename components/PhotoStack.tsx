import { Box, chakra, Flex, VisuallyHidden } from "@chakra-ui/react";
import { Children, isValidElement, PropsWithChildren, ReactElement, ReactNode, useEffect, useRef, useState } from "react";
import Handwriting, { Drawing, inkStyles, strokeTiming } from "./Handwriting";

// A small pile of photo prints with a handwritten note beside it. Clicking the
// pile slides the top print out and tucks it under the others, and the arrow and
// the next note are drawn. Each child is a <figure> holding an <img> and a
// <figcaption> (the note, in plain lowercase words), first one on top; add
// another <figure> to add a photo.
const TOP_TILT = -2; // degrees
const BACK_TILT = 5; // shared by every other print, so only one shows behind
const SLIDE_MS = 180;

// The arrow comes first, tail to tip and then the head, and the note after it.
const ARROW = [
  { path: "M70 6C60 24 34 32 7 24", timing: strokeTiming(40, 160) },
  { path: "M19 13C14 17 10 20 6 24C11 28 15 31 20 36", timing: strokeTiming(200, 80) },
];
const NOTE_START_MS = 260;

const print = {
  position: "absolute",
  inset: 0,
  padding: "6px",
  background: "white",
  boxShadow: "0 0 0 1px rgba(0,0,0,.06), 0 2px 6px rgba(0,0,0,.16)",
  transition: `transform ${SLIDE_MS}ms ease`,
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;

type AnyElement = ReactElement<{ alt?: string; children?: ReactNode }>;
const elements = (nodes: ReactNode) => Children.toArray(nodes).filter(isValidElement) as AnyElement[];

export default function PhotoStack({ children }: PropsWithChildren) {
  const photos = elements(children).map((figure) => {
    const parts = elements(figure.props.children);
    return {
      key: figure.key,
      image: parts.find((part) => part.type === "img"),
      note: String(parts.find((part) => part.type === "figcaption")?.props.children ?? ""),
    };
  });
  const [top, setTop] = useState(0);
  const [sliding, setSliding] = useState(false);
  const count = photos.length;

  // The first photo shows before anything is drawn, however slowly it loads.
  const pile = useRef<HTMLButtonElement>(null);
  const [drawing, setDrawing] = useState<Drawing>("waiting");
  useEffect(() => {
    const photo = pile.current?.querySelector("img");
    const start = () => setDrawing("now");
    if (!photo || photo.complete) return start();
    photo.addEventListener("load", start);
    photo.addEventListener("error", start);
    return () => {
      photo.removeEventListener("load", start);
      photo.removeEventListener("error", start);
    };
  }, []);

  const showNext = () => {
    if (sliding || count < 2) return;
    const swap = () => {
      setTop((current) => (current + 1) % count);
      setDrawing("now");
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();
    setSliding(true);
    setTimeout(() => {
      swap();
      setSliding(false);
    }, SLIDE_MS);
  };

  return (
    <Flex
      align="center"
      gap={{ base: 5, sm: 7 }}
      mt={3}
      mb={6}
      ml={2}
      // Only reached with enlarged text on a small screen: the note goes below.
      sx={{ "@media (max-width: 15em)": { flexWrap: "wrap" } }}
    >
      <chakra.button
        ref={pile}
        type="button"
        onClick={showNext}
        aria-label={`Photo ${top + 1} of ${count}: ${photos[top]?.image?.props.alt}. Show the next photo.`}
        flexShrink={0}
        position="relative"
        zIndex={1}
        width="150px"
        height="196px"
        _focusVisible={{ outline: "2px solid", outlineColor: "blue.500", outlineOffset: "10px" }}
        sx={{ img: { width: "100%", height: "100%", objectFit: "cover", margin: 0 } }}
      >
        {photos.map(({ key, image }, i) => {
          const place = (i - top + count) % count; // 0 is the top of the pile
          const out = sliding && place === 0;
          return (
            <Box
              key={key}
              sx={print}
              style={{
                zIndex: count - place,
                transform: out
                  ? "translateX(75%) rotate(10deg)"
                  : `rotate(${place === 0 ? TOP_TILT : BACK_TILT}deg)`,
              }}
            >
              {image}
            </Box>
          );
        })}
      </chakra.button>
      <Box
        color="gray.600"
        transform="rotate(-2deg)"
        opacity={sliding ? 0 : 1}
        transition={sliding ? `opacity ${SLIDE_MS / 2}ms` : "none"}
      >
        <chakra.svg
          key={top} // a new arrow for each photo, so it is drawn again
          aria-hidden
          width="70px"
          height="38px"
          viewBox="0 0 78 42"
          strokeWidth="2.4"
          data-drawing={drawing}
          sx={inkStyles}
        >
          {ARROW.map(({ path, timing }) => (
            <path key={path} d={path} pathLength={1} style={timing} />
          ))}
        </chakra.svg>
        {/* Every note takes the same grid cell, so nothing moves when they swap. */}
        <Box display="grid" ml={{ base: 2, sm: 5 }} maxWidth="170px" fontSize={{ base: "20px", sm: "22px" }} lineHeight="1.05">
          {photos.map(({ key, note }, i) => (
            <Box
              key={key}
              gridArea="1 / 1"
              visibility={i === top ? "visible" : "hidden"}
            >
              <VisuallyHidden>{note}</VisuallyHidden>
              <Handwriting text={note} drawing={i === top ? drawing : undefined} startMs={NOTE_START_MS} />
            </Box>
          ))}
        </Box>
      </Box>
    </Flex>
  );
}
