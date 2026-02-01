"use client";

import { Cpu, ExternalLink, ArrowLeft, MessageSquare, Sparkles, Palette, Bot } from "lucide-react";
import { HelpButton } from "@/components/help/help-button";

const tools = [
  {
    id: "claude",
    name: "Claude",
    description: "Anthropic's AI assistant — perfect for writing, analysis, strategy documents, and deep thinking.",
    url: "https://claude.ai/new",
    icon: MessageSquare,
    gradient: "from-amber-500 to-orange-600",
    label: "AI Assistant",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "OpenAI's versatile chatbot — great for brainstorming, coding help, and creative ideas.",
    url: "https://chatgpt.com/",
    icon: Bot,
    gradient: "from-emerald-500 to-green-600",
    label: "AI Chatbot",
  },
  {
    id: "gemini",
    name: "Gemini",
    description: "Google's AI — excellent for research, data analysis, and integrating with Google Workspace.",
    url: "https://gemini.google.com/app",
    icon: Sparkles,
    gradient: "from-blue-500 to-indigo-600",
    label: "AI Research",
  },
  {
    id: "canva",
    name: "Canva",
    description: "Design platform — create social media graphics, flyers, presentations, and marketing materials.",
    url: "https://www.canva.com/",
    icon: Palette,
    gradient: "from-violet-500 to-purple-600",
    label: "Design Tool",
  },
];

export default function AIToolsPage() {
  const handleLaunch = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50/30">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-600 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-200">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                AI Tools
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                Quick-launch your AI platforms
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <HelpButton />
            <a
              href="https://masters-edge-portal.vercel.app"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Portal</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-4">
            <Cpu className="w-4 h-4" />
            Your AI Toolkit
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Launch Your AI Tools
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Click any card below to open that platform in a new tab. Each tool connects to your business accounts.
          </p>
        </div>

        {/* Tool Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => handleLaunch(tool.url)}
              className="group relative rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <tool.icon className="w-7 h-7 text-white" />
              </div>

              {/* Label Badge */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium mb-3 group-hover:bg-orange-100 group-hover:text-orange-700 transition-colors">
                {tool.label}
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-700 transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {tool.description}
              </p>

              {/* Launch indicator */}
              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Open in new tab</span>
                <ExternalLink className="w-4 h-4" />
              </div>

              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50/0 to-amber-50/0 group-hover:from-orange-50/50 group-hover:to-amber-50/50 transition-all duration-300 pointer-events-none" />
            </button>
          ))}
        </div>

        {/* Quick Tip */}
        <div className="mt-10 rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 p-6 text-center">
          <p className="text-sm text-orange-800 font-medium mb-1">
            Pro Tip: Use the right tool for the job!
          </p>
          <p className="text-xs text-orange-600">
            Claude &amp; ChatGPT for writing and strategy. Gemini for research and Google integrations. Canva for all your visual design needs.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/60 backdrop-blur-sm mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 text-center text-xs text-gray-400">
          The Master&apos;s Edge Business Program &bull; Total Success AI
        </div>
      </footer>
    </div>
  );
}
