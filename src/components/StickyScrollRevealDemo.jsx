"use client";
import React from "react";
import { StickyScroll } from "../UI/sticky-scroll-reveal";

/* 
  Minimal action components.
  Replace these with real forms later.
*/

const DemoCard = () => (
  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
    <h3 className="text-xl font-semibold">Request a Demo</h3>
    <p className="mt-3 text-sm opacity-90">
      See how the assistant works on your documentation.
    </p>
    <button className="mt-6 rounded-md bg-white px-5 py-2 text-black font-medium">
      Book Demo
    </button>
  </div>
);

const IntegrationCard = () => (
  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
    <h3 className="text-xl font-semibold">Integration / API</h3>
    <p className="mt-3 text-sm opacity-90">
      Connect with your existing systems and workflows.
    </p>
    <button className="mt-6 rounded-md bg-white px-5 py-2 text-black font-medium">
      Ask Integration Question
    </button>
  </div>
);

const SupportCard = () => (
  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
    <h3 className="text-xl font-semibold">Support / Feedback</h3>
    <p className="mt-3 text-sm opacity-90">
      Report issues or help us improve accuracy.
    </p>
    <button className="mt-6 rounded-md bg-white px-5 py-2 text-black font-medium">
      Contact Support
    </button>
  </div>
);

const GeneralCard = () => (
  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
    <h3 className="text-xl font-semibold">General Inquiry</h3>
    <p className="mt-3 text-sm opacity-90">
      Anything else you’d like to ask.
    </p>
    <button className="mt-6 rounded-md bg-white px-5 py-2 text-black font-medium">
      Send Message
    </button>
  </div>
);

const content = [
  {
    title: "Request a Demo",
    description:
      "See how the AI assistant answers questions using your documentation.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#22d3ee,#0ea5e9)]">
        <DemoCard />
      </div>
    ),
  },
  {
    title: "Integration / API Questions",
    description:
      "Understand how to integrate the assistant with your systems.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#6366f1,#4f46e5)]">
        <IntegrationCard />
      </div>
    ),
  },
  {
    title: "Support / Feedback",
    description:
      "Report issues, suggest improvements, or ask for help.",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#10b981,#059669)]">
        <SupportCard />
      </div>
    ),
  },
  {
    title: "General Inquiry",
    description:
      "Have a question that doesn’t fit the categories above?",
    content: (
      <div className="h-full w-full bg-[linear-gradient(to_bottom_right,#f97316,#eab308)]">
        <GeneralCard />
      </div>
    ),
  },
];

export function StickyScrollRevealDemo() {
  return (
    <section className="w-full py-12">
      <StickyScroll content={content} />
    </section>
  );
}
