import { useEffect, useRef } from "react";
import {
  AspectRatio,
  Box,
  Heading,
  Image,
  Link,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import type { NextPageWithLayout } from "next";
import Layout from "../../components/Layout";
import { Build, getAllBuildData } from "../../lib/engineering";
import { NextSeo } from "next-seo";

// Every thumbnail is a 720x480 file, shown at 3:2 so nothing shifts as it loads.
const THUMB_WIDTH = 720;
const THUMB_HEIGHT = 480;

// The first row is on screen when the page opens; the rest load as they near it.
const EAGER_COUNT = 3;

// Three columns from 1280px. The text column beside the sidebar is 564px wide,
// too narrow for three readable cards, so from there the grid also takes most
// of the empty margin to its right (the sidebar is on the left), up to 880px.
const GRID_WIDTH = {
  base: "100%",
  xl: "min(880px, calc(100% + (100vw - 100%) / 2 - 64px))",
};

interface EngineeringProps {
  builds: Build[];
}

/**
 * A muted, looping clip that plays only while it is on screen. It downloads
 * nothing until then (preload="none"), and with reduced motion it never plays,
 * so the visitor sees the poster frame alone.
 */
function ProjectClip({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Browsers only autoplay muted video; React does not always set the
    // attribute, so set the property before the first play().
    video.muted = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;

    const update = () => {
      if (onScreen && !reduceMotion.matches) {
        // A refused play() leaves the poster in place, which is fine.
        video.play().catch(() => undefined);
        return;
      }
      video.pause();
      // The poster is the clip's first frame, so this shows it again.
      if (reduceMotion.matches && video.currentTime > 0) video.currentTime = 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    reduceMotion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      reduceMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      width={THUMB_WIDTH}
      height={THUMB_HEIGHT}
      preload="none"
      muted
      loop
      playsInline
    />
  );
}

function Thumbnail({ build, eager }: { build: Build; eager: boolean }) {
  if (!build.image && !build.video) return null;

  return (
    <AspectRatio
      ratio={THUMB_WIDTH / THUMB_HEIGHT}
      borderRadius="md"
      overflow="hidden"
      mb={4}
      transition="opacity 0.2s"
      _groupHover={{ opacity: 0.85 }}
      // A faint edge, so a white screenshot does not melt into the white page.
      _after={{
        content: '""',
        position: "absolute",
        inset: 0,
        borderRadius: "inherit",
        boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.08)",
        pointerEvents: "none",
      }}
    >
      {build.video ? (
        <ProjectClip src={build.video} poster={build.image} label={build.alt} />
      ) : (
        <Image
          src={build.image}
          alt={build.alt ?? ""}
          htmlWidth={THUMB_WIDTH}
          htmlHeight={THUMB_HEIGHT}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      )}
    </AspectRatio>
  );
}

function ProjectCard({ build, index }: { build: Build; index: number }) {
  const content = (
    <>
      <Thumbnail build={build} eager={index < EAGER_COUNT} />
      <Heading
        as="h2"
        size="md"
        mb={1}
        textUnderlineOffset="3px"
        _groupHover={{ textDecoration: "underline" }}
      >
        {build.title}
      </Heading>
      <Text color="gray.600">{build.description}</Text>
    </>
  );

  if (!build.url) return <Box>{content}</Box>;

  return (
    // data-group drives the _groupHover styles; role="group" would hide that
    // this is a link from screen readers.
    <Link
      href={build.url}
      isExternal
      data-group=""
      display="block"
      borderRadius="md"
      _hover={{ textDecoration: "none" }}
      _focusVisible={{
        outline: "2px solid",
        outlineColor: "blue.500",
        outlineOffset: "6px",
        boxShadow: "none",
      }}
    >
      {content}
    </Link>
  );
}

const Engineering: NextPageWithLayout<EngineeringProps> = ({ builds }) => {
  return (
    <>
      <NextSeo title="Projects | Eddie Chen" />
      {/* Newest first; content/engineering/index.json is already in that order. */}
      <SimpleGrid
        columns={{ base: 1, md: 2, xl: 3 }}
        spacingX={{ base: 6, xl: 8 }}
        spacingY={{ base: 10, md: 12 }}
        width={GRID_WIDTH}
        maxWidth={{ base: "100%", xl: "none" }}
      >
        {builds.map((build, index) => (
          <ProjectCard build={build} index={index} key={build.title} />
        ))}
      </SimpleGrid>
    </>
  );
};

export default Engineering;

Engineering.getLayout = (page) => <Layout>{page}</Layout>;

export async function getStaticProps() {
  const builds = getAllBuildData();
  return { props: { builds } };
}
