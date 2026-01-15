"use client";
import React from "react";
import MainLayout from "@/layouts/MainLayout";
import { TracingBeam } from "@/components/UI/tracing-beam";
import { CanvasRevealEffect } from "@/components/UI/canvas-reveal-effect";
import { ButtonGroup, PrimaryButton} from "@/components/UI/ReusableButtons";
const contactSections = [
  {
    badge: "Demo",
    title: "Request a Demo",
    description: (
      <>
        <p>
          See how it works on your documentation. Experience our platform in action 
          with a personalized demo tailored to your needs. Let us show you how we can 
          transform your workflow and streamline your processes.
        </p>
        <p>
          Our team will walk you through all the features and answer any questions 
          you may have. Schedule a call at your convenience and discover the full 
          potential of our platform.
        </p>
      </>
    ),
    canvasColors: [[6, 182, 212]],
    canvasLabel: "Request Demo",
  },
  {
    badge: "Integration",
    title: "Integration / API Questions",
    description: (
      <>
        <p>
          Connect it with your systems. Have questions about integrating our platform 
          with your existing tools? Our technical team is here to help you seamlessly 
          connect everything together.
        </p>
        <p>
          Whether you need REST API documentation, webhook setup assistance, or custom 
          integration support, we provide comprehensive guidance to ensure smooth 
          implementation across your tech stack.
        </p>
      </>
    ),
    canvasColors: [[236, 72, 153], [99, 102, 241]],
    canvasLabel: "API Integration",
  },
  {
    badge: "Support",
    title: "Support / Feedback",
    description: (
      <>
        <p>
          Improve accuracy or report issues. Your feedback helps us improve. Whether 
          you've found a bug or have suggestions for enhancements, we want to hear 
          from you.
        </p>
        <p>
          Our dedicated support team responds quickly to all inquiries. We take every 
          piece of feedback seriously and continuously work to make our platform better 
          for all users.
        </p>
      </>
    ),
    canvasColors: [[249, 115, 22], [234, 179, 8]],
    canvasLabel: "Get Support",
  },
  {
    badge: "General",
    title: "General Inquiry",
    description: (
      <>
        <p>
          Anything else. Have a question that doesn't fit the above categories? 
          We're here to help with any inquiries you might have. Don't hesitate to 
          reach out.
        </p>
        <p>
          From partnership opportunities to pricing questions, our team is ready to 
          assist you. We aim to respond to all general inquiries within 24 hours.
        </p>
      </>
    ),
    canvasColors: [[16, 185, 129], [59, 130, 246]],
    canvasLabel: "Contact Us",
  },
];

export default function ContactPage() {
  return (
    <MainLayout>
      <div className="w-full min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">Get in Touch</h1>
            <p className="text-xl text-slate-400">
              Choose the best way to reach us
            </p>
          </div>
          
          <TracingBeam className="px-6">
            <div className="max-w-4xl mx-auto antialiased pt-4 relative">
              {contactSections.map((section, index) => (
                <div key={`contact-${index}`} className="mb-16">
                  {/* Badge */}
                  <h2 className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full text-sm w-fit px-4 py-1 mb-4">
                    {section.badge}
                  </h2>

                  {/* Title */}
                  <h3 className="text-3xl font-bold text-white mb-6">
                    {section.title}
                  </h3>

                  {/* Canvas Reveal Effect */}
                  <div className="rounded-lg overflow-hidden mb-6 h-64 relative">
                    <CanvasRevealEffect
                      animationSpeed={0.5}
                      colors={section.canvasColors}
                      dotSize={3}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-2xl z-10">
                      {section.canvasLabel}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="text-sm prose prose-invert prose-lg max-w-none m-4">
                    {section.description}
                  </div>

                  {/* CTA Button */}
                  <PrimaryButton>
                    Contact {section.badge} Team
                  </PrimaryButton>
                </div>
              ))}
            </div>
          </TracingBeam>
        </div>
      </div>
    </MainLayout>
  );
}