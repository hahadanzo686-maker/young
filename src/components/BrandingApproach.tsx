'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const easing = [0.22, 1, 0.36, 1];

interface GlitchBlock {
  left: number;
  top: number;
  width: number;
  height: number;
}

const glitchBlocks: GlitchBlock[] = [
  { left: 2, top: -3, width: 22, height: 22 },
  { left: 12, top: -5, width: 14, height: 10 },
  { left: 28, top: -2, width: 10, height: 10 },
  { left: 82, top: 22, width: 8, height: 8 },
  { left: -4, top: 75, width: 16, height: 12 },
  { left: 8, top: 82, width: 10, height: 10 },
  { left: -2, top: 88, width: 18, height: 16 },
  { left: 56, top: 82, width: 12, height: 14 },
  { left: 70, top: 90, width: 10, height: 10 },
  { left: 42, top: 94, width: 8, height: 6 },
];

interface DiagramLabel {
  text: string;
  angle: number;
}

const diagramLabels: DiagramLabel[] = [
  { text: 'websites', angle: 215 },
  { text: 'brands', angle: 335 },
  { text: 'ui/ux design', angle: 110 },
];

// SVG Plus Icon Component
const PlusIcon = () => (
  <svg
    viewBox="0 0 12 12"
    className="h-3 w-3"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
  >
    <line x1="6" y1="1" x2="6" y2="11" />
    <line x1="1" y1="6" x2="11" y2="6" />
  </svg>
);

// Circle Diagram Component
const CircleDiagram = () => {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const calculatePosition = (angle: number, radius: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    const x = 50 + radius * Math.cos(rad);
    const y = 50 + radius * Math.sin(rad);
    return { x, y };
  };

  const getLineEndpoint = (angle: number) => {
    const pos = calculatePosition(angle, 36);
    return pos;
  };

  const getLabelPosition = (angle: number) => {
    return calculatePosition(angle, 46);
  };

  return (
    <div
      ref={ref}
      className="flex w-full max-w-[360px] shrink-0 items-center justify-center self-center sm:max-w-[400px] lg:max-w-[440px]"
    >
      <motion.div
        className="relative w-full"
        style={{ aspectRatio: '1/1' }}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.4, duration: 0.8, ease: easing }}
      >
        {/* SVG Diagram */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Center circle */}
          <circle
            cx="50"
            cy="50"
            r="30"
            stroke="white"
            strokeWidth="0.18"
            fill="none"
            opacity="0.45"
          />

          {/* Radiating lines */}
          {diagramLabels.map((label) => {
            const endpoint = getLineEndpoint(label.angle);
            const isHovered = hoveredLabel === label.text;
            return (
              <motion.line
                key={`line-${label.text}`}
                x1="50"
                y1="50"
                x2={endpoint.x}
                y2={endpoint.y}
                stroke="white"
                animate={{
                  strokeWidth: isHovered ? 0.6 : 0.18,
                  opacity: isHovered ? 1 : 0.45,
                }}
                transition={{ duration: 0.3, ease: easing }}
              />
            );
          })}
        </svg>

        {/* Text labels */}
        {diagramLabels.map((label, index) => {
          const pos = getLabelPosition(label.angle);
          const isHovered = hoveredLabel === label.text;

          return (
            <motion.div
              key={`label-${label.text}`}
              className="absolute whitespace-nowrap text-white"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                x: pos.x - 50,
                y: pos.y - 50,
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                delay: 0.6 + index * 0.15,
                duration: 0.7,
                ease: easing,
              }}
              onMouseEnter={() => setHoveredLabel(label.text)}
              onMouseLeave={() => setHoveredLabel(null)}
            >
              <motion.span
                className="block cursor-pointer"
                style={{
                  fontSize: 'clamp(1.25rem, 2.8vw, 2.4rem)',
                  letterSpacing: '-0.01em',
                  fontWeight: isHovered ? 700 : 300,
                }}
                transition={{ duration: 0.25, ease: easing }}
              >
                {label.text}
              </motion.span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

// Portrait with Glitch Blocks Component
const GlitchPortrait = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="relative shrink-0"
      style={{ width: '250px', height: '310px' }}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ delay: 0.2, duration: 0.8, ease: easing }}
    >
      {/* Portrait Image */}
      <img
        src="https://images.pexels.com/photos/3778212/pexels-photo-3778212.jpeg?auto=compress&cs=tinysrgb&w=600"
        alt="Portrait"
        className="h-full w-full object-cover"
      />

      {/* Glitch Blocks */}
      {glitchBlocks.map((block, index) => (
        <motion.div
          key={`glitch-${index}`}
          className="absolute bg-white"
          style={{
            left: `${block.left}%`,
            top: `${block.top}%`,
            width: `${block.width}px`,
            height: `${block.height}px`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={
            isInView
              ? { scale: 1, opacity: [0, 1, 0.9] }
              : { scale: 0, opacity: 0 }
          }
          transition={{
            delay: 0.5 + index * 0.05,
            duration: 0.35,
            ease: easing,
          }}
        />
      ))}
    </motion.div>
  );
};

// Testimonial Component
const Testimonial = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="min-w-0 max-w-[420px]"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Opening Quote */}
      <motion.div
        className="text-[#555]"
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: '3.2rem',
          lineHeight: 0.7,
        }}
        initial={{ y: 14, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: easing }}
      >
        &ldquo;
      </motion.div>

      {/* Quote Text */}
      <motion.p
        className="text-white/90"
        style={{
          fontSize: 'clamp(1.05rem, 1.5vw, 1.28rem)',
          fontWeight: 400,
          lineHeight: 1.58,
        }}
        initial={{ y: 20, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{ delay: 0.4, duration: 0.7, ease: easing }}
      >
        We kept seeing the same pattern &mdash; brands with potential lost
        between messy processes, scattered visuals, and forgettable websites.
        This studio exists to align it all into one clear, consistent story.
      </motion.p>

      {/* Attribution */}
      <motion.div
        className="mt-10"
        initial={{ y: 14, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }}
        transition={{ delay: 0.55, duration: 0.7, ease: easing }}
      >
        <div className="text-[1.15rem] font-medium tracking-[0.01em] text-white">
          Alex West
        </div>
        <div className="mt-1 text-[0.85rem] tracking-wide text-[#6e6e6e]">
          Founder &amp; Creative Director
        </div>
      </motion.div>
    </motion.div>
  );
};

// Header Component
const SectionHeader = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="mb-20 flex items-start gap-4"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Text Container */}
      <div className="flex flex-col">
        {/* Line 1: "Our Comprehensive" */}
        <motion.h2
          className="text-[#6e6e6e] font-light leading-[1.18] tracking-[-0.01em]"
          style={{
            fontSize: 'clamp(2rem, 3.4vw, 2.6rem)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: easing }}
        >
          Our Comprehensive
        </motion.h2>

        {/* Line 2: "Branding Approach" */}
        <motion.h2
          className="text-white font-light leading-[1.18] tracking-[-0.01em]"
          style={{
            fontSize: 'clamp(2rem, 3.4vw, 2.6rem)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.7, ease: easing }}
        >
          Branding Approach
        </motion.h2>
      </div>

      {/* Plus Button */}
      <motion.button
        className="mt-2 flex h-7 w-7 items-center justify-center border border-white/20 text-white/70 transition-all hover:bg-white/10 hover:text-white"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
        transition={{ delay: 0.25, duration: 0.7, ease: easing }}
        aria-label="Expand section"
      >
        <PlusIcon />
      </motion.button>
    </motion.div>
  );
};

// Main Component
export default function OurComprehensiveBrandingApproach() {
  return (
    <section
      className="overflow-x-hidden bg-[#0f0f0f] text-white"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        {/* Header */}
        <SectionHeader />

        {/* Content Row */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-10">
          {/* Left: Portrait and Testimonial */}
          <div className="flex min-w-0 flex-1 flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
            <GlitchPortrait />
            <Testimonial />
          </div>

          {/* Right: Circle Diagram */}
          <CircleDiagram />
        </div>
      </div>

      {/* Google Fonts Link in Head - ensure this is in your HTML head */}
      <link
        href="https://fonts.googleapis.com/css?family=DM+Sans:500,400"
        rel="stylesheet"
      />
    </section>
  );
}
