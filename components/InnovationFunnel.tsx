"use client";
import React, { useState } from "react";

interface FunnelSection {
  id: string;
  title: string;
  description: string;
  counter: string;
}

const InnovationFunnel: React.FC = () => {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  const sections: FunnelSection[] = [
    {
      id: "idea_generation",
      title: "Idea Generation",
      description:
        "There is no greater creative cauldron than the skunkworks of academia. We turbocharge it to fuel our technology pipeline.",
      counter: "1/5",
    },
    {
      id: "concept_refinement",
      title: "Concept Refinement",
      description:
        "Ideas that pop up spontaneously in our labs are selected based on input from our staff with industrial experience and business development teams, as well as our strategic intellectual property group. Greater resources are provided to those technologies that survive through natural selection.",
      counter: "2/5",
    },
    {
      id: "technology_validation",
      title: "Technology Validation",
      description:
        "Technologies that have market potential are initially de-risked. Teams leverage technical, business development, and intellectual property expertise at the Institute to start moving projects from the benchtop toward the market.",
      counter: "3/5",
    },
    {
      id: "technology_optimization",
      title: "Technology Optimization",
      description:
        "Technologies with the greatest potential value and ability to bring about transformative change are further de-risked technically and commercially by our multi-faceted collaborative teams, increasing their likelihood of succeed in the market.",
      counter: "4/5",
    },
    {
      id: "commercialization",
      title: "Commercialization",
      description:
        "Our Entrepreneurs-in-Residence or other members of our business development team engage investors and industrial partners, and working with Harvard's Office of Technology Development, negotiate license agreements and launch new startups.",
      counter: "5/5",
    },
  ];

  return (
    <section className="bg-white text-gray-900 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our Translation Model
            </h1>
          </div>
          <div>
            <p className="text-lg text-gray-600">
              Through our Innovation Funnel, we harness the creative freedom of
              academia to generate a pipeline of new ideas and potential
              breakthrough technologies; enable our staff with product
              development experience to prototype, mature and de-risk these
              technologies; and leverage our internal business development team,
              intellectual property experts, and entrepreneurs-in-residence to
              drive commercialization, through{" "}
              <a href="#" className="text-blue-600 underline">
                unique collaborations
              </a>
              ,{" "}
              <a href="#" className="text-blue-600 underline">
                licensing agreements
              </a>
              , and the creation of{" "}
              <a href="#" className="text-blue-600 underline">
                startups
              </a>
              .
            </p>
          </div>
        </div>

        {/* Funnel Visualization */}
        <div className="relative mb-12">
          {/* Main SVG Container */}
          <div className="relative h-96 overflow-hidden">
            <svg
              viewBox="0 0 1200 400"
              className="w-full h-full transition-all duration-300"
              preserveAspectRatio="xMidYMid slice"
              style={{
                filter: `blur(0px)`, // This will be dynamically controlled by the overlay
              }}
            >
              {/* Background gradient */}
              <defs>
                <linearGradient id="leftfade" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="rightfade"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="100%" stopColor="#ffffff" />
                </linearGradient>
                <linearGradient id="linegrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="5%" stopColor="#374151" stopOpacity="0" />
                  <stop offset="25%" stopColor="#374151" stopOpacity="0.6" />
                  <stop offset="85%" stopColor="#374151" stopOpacity="0.6" />
                  <stop offset="95%" stopColor="#374151" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="arrowgrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#f3f4f6" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#e5e7eb" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#d1d5db" stopOpacity="0.7" />
                </linearGradient>
              </defs>

              {/* Arrow bar for headings */}
              <path
                fill="url(#arrowgrad)"
                stroke="url(#arrowgrad)"
                strokeWidth="1"
                d="M50,35 L1150,35 L1165,56 L1150,75 L50,75 L50,35 Z"
              />

              {/* Funnel shape */}
              <path
                fill="none"
                stroke="url(#linegrad)"
                strokeWidth="2"
                strokeLinecap="round"
                d="M1200,270 C679,245 393,380 1,371 M1,100 C370,134 778,89 1199,144"
              />

              {/* Section separators */}
              <g className="opacity-60">
                <line
                  x1="20%"
                  y1="0%"
                  x2="20%"
                  y2="18.5%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="20%"
                  y1="88.25%"
                  x2="20%"
                  y2="100%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="40%"
                  y1="0%"
                  x2="40%"
                  y2="26%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="40%"
                  y1="76.5%"
                  x2="40%"
                  y2="100%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="60%"
                  y1="0%"
                  x2="60%"
                  y2="29.5%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="60%"
                  y1="68%"
                  x2="60%"
                  y2="100%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="80%"
                  y1="0%"
                  x2="80%"
                  y2="29.5%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
                <line
                  x1="80%"
                  y1="68%"
                  x2="80%"
                  y2="100%"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                />
              </g>

              {/* Animated particles */}
              {Array.from({ length: 30 }).map((_, i) => {
                const colors = [
                  "#F59E0B",
                  "#10B981",
                  "#3B82F6",
                  "#8B5CF6",
                  "#F97316",
                ];
                const color = colors[i % colors.length];
                const size = Math.random() * 8 + 4;
                const duration = Math.random() * 10 + 8;
                const delay = Math.random() * -15;
                return (
                  <circle
                    key={i}
                    r={size}
                    fill={Math.random() > 0.5 ? color : "transparent"}
                    stroke={color}
                    strokeWidth="2"
                    opacity="0.8"
                  >
                    <animateMotion
                      dur={`${duration}s`}
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                      calcMode="linear"
                    >
                      <mpath href={`#path${i % 3}`} />
                    </animateMotion>
                    <animate
                      attributeName="opacity"
                      values="0.8;0.8;0;0"
                      keyTimes="0;0.7;0.9;1"
                      dur={`${duration}s`}
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                );
              })}

              {/* Hidden paths for animation */}
              <defs>
                {/* <path id="path0" d="M-20,100 C400,180 800,160 1220,200" /> */}
                <path id="path0" d="M100,130 C400,250 800,150 1100,160" />
                <path id="path1" d="M-20,300 C400,140 800,220 1400,250" />
                <path id="path2" d="M-20,350 C250,180 600,250 1220,200" />
              </defs>

              {/* Fade edges */}
              <rect
                fill="url(#leftfade)"
                x="0"
                y="0"
                width="15%"
                height="100%"
              />
              <rect
                fill="url(#rightfade)"
                x="85%"
                y="0"
                width="15%"
                height="100%"
              />
            </svg>

            {/* Blur overlay for non-active sections - only show when there's an active section */}
            {activeSection !== null && (
              <div className="absolute top-0 left-0 w-full h-full flex z-15 pointer-events-none">
                {sections.map((section, index) => (
                  <div
                    key={`blur-${section.id}`}
                    className="flex-1 transition-all duration-300"
                    style={{
                      // ADJUST THESE VALUES TO CONTROL BLUR EFFECT:
                      filter: activeSection !== index ? "blur(1.5px)" : "none", // Change blur(1.5px) to adjust blur intensity
                      backgroundColor:
                        activeSection !== index
                          ? "rgba(255, 255, 255, 0.8)"
                          : "transparent", // Change 0.8 to adjust overlay opacity
                    }}
                  />
                ))}
              </div>
            )}

            {/* Hoverable section areas */}
            <div
              className="absolute top-0 left-0 w-full h-full flex z-20"
              onMouseLeave={() => setActiveSection(null)}
            >
              {sections.map((section, index) => (
                <div
                  key={section.id}
                  className={`flex-1 cursor-pointer hover:bg-transparent hover:bg-opacity-10 ${
                    activeSection === index
                      ? "border-2 border-gray-900"
                      : "border-2 border-transparent"
                  }`}
                  style={{
                    transition: "border-color 150ms ease-in-out",
                  }}
                  onMouseEnter={() => setActiveSection(index)}
                >
                  {/* Section label at top - always show */}
                  <div className="flex items-start justify-center pt-4">
                    <div
                      className={`px-3 py-2 border transition-all duration-300 pointer-events-none ${
                        activeSection === index
                          ? "border-transparent bg-transparent bg-opacity-60 shadow-lg"
                          : "border-transparent"
                      }`}
                    >
                      <span className="text-sm font-semibold text-gray-900">
                        {section.title}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Content overlay - only show when there's an active section */}
            {activeSection !== null && (
              <div
                className={`absolute inset-0 flex items-center pointer-events-none z-30 ${
                  activeSection === 0
                    ? "justify-center pr-50"
                    : activeSection === 1
                    ? "justify-end pr-50"
                    : activeSection === 2
                    ? "justify-start pl-20"
                    : activeSection === 3
                    ? "justify-start pl-70"
                    : "justify-center"
                }`}
              >
                <div className="max-w-md text-left p-6">
                  <p className="text-gray-900 leading-relaxed">
                    {sections[activeSection].description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationFunnel;
