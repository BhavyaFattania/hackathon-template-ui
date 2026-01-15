"use client"

import React, { forwardRef, useRef } from "react"
import { AnimatedBeam } from "@/registry/magicui/animated-beam"

// Utility function for class names
const cn = (...classes) => classes.filter(Boolean).join(" ")

// Circle component
const Circle = forwardRef(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "border-border z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      {children}
    </div>
  )
})

Circle.displayName = "Circle"

export function AnimatedBeamIntegration({
  integrations,
  centerIcon,
  centerIconSize = "size-16",
  outputIcon,
  className,
  showOutput = true,
  beamOptions = {}
}) {
  const containerRef = useRef(null)
  const centerRef = useRef(null)
  const outputRef = useRef(null)
  
  // Create refs dynamically based on number of integrations
  const integrationRefs = useRef([])

  return (
    <div
      className={cn(
        "relative flex h-[500px] w-full items-center justify-center overflow-hidden p-10",
        className
      )}
      ref={containerRef}
    >
      <div className="flex size-full max-w-lg flex-row items-stretch justify-between gap-10">
        {/* Left side - Integration icons */}
        <div className="flex flex-col justify-center gap-2">
          {integrations.map((integration, index) => (
            <Circle
              key={integration.name}
              ref={(el) => {
                integrationRefs.current[index] = el
              }}
            >
              {integration.icon}
            </Circle>
          ))}
        </div>

        {/* Center - Main icon */}
        <div className="flex flex-col justify-center">
          <Circle ref={centerRef} className={centerIconSize}>
            {centerIcon}
          </Circle>
        </div>

        {/* Right side - Output icon (optional) */}
        {showOutput && (
          <div className="flex flex-col justify-center">
            <Circle ref={outputRef}>
              {outputIcon || <Icons.user />}
            </Circle>
          </div>
        )}
      </div>

      {/* Beams from integrations to center */}
      {integrations.map((_, index) => (
        <AnimatedBeam
          key={`beam-in-${index}`}
          containerRef={containerRef}
          fromRef={{ current: integrationRefs.current[index] }}
          toRef={centerRef}
          {...beamOptions}
        />
      ))}

      {/* Beam from center to output */}
      {showOutput && (
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={centerRef}
          toRef={outputRef}
          {...beamOptions}
        />
      )}
    </div>
  )
}

// Icon library - you can export and use these anywhere
export const Icons = {
  notion: () => (
    <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
      <path d="M6.017 4.313l55.333 -4.087c6.797 -0.583 8.543 -0.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277 -1.553 6.807 -6.99 7.193L24.467 99.967c-4.08 0.193 -6.023 -0.39 -8.16 -3.113L3.3 79.94c-2.333 -3.113 -3.3 -5.443 -3.3 -8.167V11.113c0 -3.497 1.553 -6.413 6.017 -6.8z" fill="#ffffff" />
      <path d="M61.35 0.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723 0.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257 -3.89c5.433 -0.387 6.99 -2.917 6.99 -7.193V20.64c0 -2.21 -0.873 -2.847 -3.443 -4.733L74.167 3.143c-4.273 -3.107 -6.02 -3.5 -12.817 -2.917z" fill="#000000" />
    </svg>
  ),
  
  openai: () => (
    <svg width="24" height="24" viewBox="0 0 24 24">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  ),

  googleDrive: () => (
    <svg width="24" height="24" viewBox="0 0 87.3 78">
      <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
      <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47" />
      <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335" />
    </svg>
  ),

  googleDocs: () => (
    <svg width="24" height="24" viewBox="0 0 47 65">
      <path d="M29.375,0 L4.40625,0 C1.9828125,0 0,1.99431818 0,4.43181818 L0,60.5681818 C0,63.0056818 1.9828125,65 4.40625,65 L42.59375,65 C45.0171875,65 47,63.0056818 47,60.5681818 L47,17.7272727 L29.375,0 Z" fill="#4285F4" />
      <path d="M11.75,47.2727273 L35.25,47.2727273 L35.25,44.3181818 L11.75,44.3181818 L11.75,47.2727273 Z M11.75,53.1818182 L29.375,53.1818182 L29.375,50.2272727 L11.75,50.2272727 L11.75,53.1818182 Z M11.75,32.5 L11.75,35.4545455 L35.25,35.4545455 L35.25,32.5 L11.75,32.5 Z M11.75,41.3636364 L35.25,41.3636364 L35.25,38.4090909 L11.75,38.4090909 L11.75,41.3636364 Z" fill="#F1F1F1" />
    </svg>
  ),

  whatsapp: () => (
    <svg width="24" height="24" viewBox="0 0 175.216 175.552">
      <path d="M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z" fill="#25D366" />
      <path d="M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647" fill="#ffffff" />
    </svg>
  ),

  messenger: () => (
    <svg width="24" height="24" viewBox="0 0 48 48">
      <radialGradient id="messengerGradient" cx="11.087" cy="7.022" r="47.612">
        <stop offset="0" stopColor="#1292ff" />
        <stop offset=".079" stopColor="#2982ff" />
        <stop offset=".23" stopColor="#4e69ff" />
        <stop offset=".428" stopColor="#6d53ff" />
        <stop offset=".754" stopColor="#df47aa" />
        <stop offset=".946" stopColor="#ff6257" />
      </radialGradient>
      <path fill="url(#messengerGradient)" d="M44,23.5C44,34.27,35.05,43,24,43c-1.651,0-3.25-0.194-4.784-0.564c-0.465-0.112-0.951-0.069-1.379,0.145L13.46,44.77C12.33,45.335,11,44.513,11,43.249v-4.025c0-0.575-0.257-1.111-0.681-1.499C6.425,34.165,4,29.11,4,23.5C4,12.73,12.95,4,24,4S44,12.73,44,23.5z" />
      <path fill="#ffffff" d="M34.394,18.501l-5.7,4.22c-0.61,0.46-1.44,0.46-2.04,0.01L22.68,19.74c-1.68-1.25-4.06-0.82-5.19,0.94l-1.21,1.89l-4.11,6.68c-0.6,0.94,0.55,2.01,1.44,1.34l5.7-4.22c0.61-0.46,1.44-0.46,2.04-0.01l3.974,2.991c1.68,1.25,4.06,0.82,5.19-0.94l1.21-1.89l4.11-6.68C36.434,18.901,35.284,17.831,34.394,18.501z" />
    </svg>
  ),

  slack: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 15a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2h2v2zm1 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2a2 2 0 0 1-2-2v-5z" fill="#E01E5A"/>
      <path d="M9 6a2 2 0 0 1-2-2a2 2 0 0 1 2-2a2 2 0 0 1 2 2v2H9zm0 1a2 2 0 0 1 2 2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2a2 2 0 0 1 2-2h5z" fill="#36C5F0"/>
      <path d="M18 9a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2V9zm-1 0a2 2 0 0 1-2 2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2a2 2 0 0 1 2 2v5z" fill="#2EB67D"/>
      <path d="M15 18a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2v-2h2zm0-1a2 2 0 0 1-2-2a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-5z" fill="#ECB22E"/>
    </svg>
  ),

  user: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
}

// Example usage component
export default function IntegrationShowcase() {
  // Example 1: Default integrations
  const defaultIntegrations = [
    { icon: <Icons.googleDrive />, name: "Google Drive" },
    { icon: <Icons.googleDocs />, name: "Google Docs" },
    { icon: <Icons.whatsapp />, name: "WhatsApp" },
    { icon: <Icons.messenger />, name: "Messenger" },
    { icon: <Icons.notion />, name: "Notion" },
  ]

  // Example 2: Fewer integrations
  const simpleIntegrations = [
    { icon: <Icons.slack />, name: "Slack" },
    { icon: <Icons.notion />, name: "Notion" },
    { icon: <Icons.googleDrive />, name: "Google Drive" },
  ]

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            Seamless Integrations
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect your favorite tools and workflows with our powerful integration platform
          </p>
        </div>

        {/* Example 1: Full featured integration */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-center text-gray-800">
            Complete Integration Suite
          </h2>
          <AnimatedBeamIntegration
            integrations={defaultIntegrations}
            centerIcon={<Icons.openai />}
            outputIcon={<Icons.user />}
            showOutput={true}
            beamOptions={{
              gradientStartColor: "#ffaa40",
              gradientStopColor: "#9c40ff",
              pathColor: "gray",
              pathOpacity: 0.2,
            }}
          />
        </div>

        {/* Example 2: Simple integration without output */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-center text-gray-800">
            Core Integrations
          </h2>
          <AnimatedBeamIntegration
            integrations={simpleIntegrations}
            centerIcon={<Icons.openai />}
            showOutput={false}
            centerIconSize="size-20"
            beamOptions={{
              gradientStartColor: "#00D4FF",
              gradientStopColor: "#7B2FFF",
            }}
          />
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Easy Setup</h3>
            <p className="text-gray-600">Connect your tools in minutes with our simple configuration</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Secure & Reliable</h3>
            <p className="text-gray-600">Enterprise-grade security for all your integrations</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Always Growing</h3>
            <p className="text-gray-600">New integrations added regularly based on your needs</p>
          </div>
        </div>
      </div>
    </div>
  )
}