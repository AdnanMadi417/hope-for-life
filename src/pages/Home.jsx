import React from "react";
import HeroSection from "components/HeroSection";
import Needs       from "components/Needs";
import StoryBanner from "components/StoryBanner";
import Story       from "components/Story";
import HelpSection from "components/HelpSection";

/** The whole site is this one page; the menu jumps to #needs, #story and #help. */
export default function Home() {
  return (
    <>
      <HeroSection />
      <Needs />
      <StoryBanner />
      <Story />
      <HelpSection />
    </>
  );
}
