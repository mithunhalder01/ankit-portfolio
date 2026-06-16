import React from "react";
import BubbleMenu from "./BubbleMenu";

export default function Navbar() {
  return (
    <BubbleMenu
      logo={
        <div className="flex items-center gap-2 group">
          <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-[#78FFD6] to-[#A8FF78] inline-block animate-pulse duration-[3000ms]" />
          ANKIT<span className="text-[#A8FF78] group-hover:text-white transition-colors">.DESIGN</span>
        </div>
      }
      menuAriaLabel="Explore navigation"
      menuBg="#111111"
      menuContentColor="#ffffff"
      useFixedPosition={true}
      animationEase="back.out(1.4)"
      animationDuration={0.4}
      staggerDelay={0.08}
    />
  );
}
