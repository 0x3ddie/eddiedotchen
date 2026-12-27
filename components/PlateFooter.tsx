import { Flex } from "@chakra-ui/react";
import Script from "next/script";
import { createElement, CSSProperties } from "react";

// A tiny plate of dotted pixel art at the bottom right of the home page. Hot
// dishes steam, and clicking the plate serves the next of six. It is the
// <small-plate> element from public/home/plates.js, which draws itself.
const PLATE = { width: 90, height: 75 }; // px; the art is 6:5

export default function PlateFooter() {
  return (
    <Flex
      justify="flex-end"
      flexShrink={0}
      mt="auto"
      px={{ base: 4, md: 10 }}
      pb={3}
      minHeight={`${PLATE.height + 12}px`} // so nothing moves when it appears
    >
      {createElement("small-plate", {
        dish: "spaghetti",
        style: { "--plate-width": `${PLATE.width}px` } as CSSProperties,
      })}
      <Script src="/home/plates.js" />
    </Flex>
  );
}
