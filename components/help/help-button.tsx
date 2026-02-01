"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  HelpCircle,
  Cpu,
  MousePointerClick,
  ExternalLink,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    color: "from-orange-500 to-amber-600",
    title: "Step 1: Choose Your AI Tool",
    subtitle: "Pick the right tool for the job",
    description:
      "Click on any card to open that AI platform in a new tab. Each tool has different strengths — Claude for writing and analysis, ChatGPT for brainstorming, Gemini for research, and Canva for design.",
    tip: "Use Claude for business documents and strategy. Use Canva for social media graphics and flyers.",
  },
  {
    icon: ExternalLink,
    color: "from-amber-500 to-yellow-600",
    title: "Step 2: Work in Your Account",
    subtitle: "Each tool opens to your business account",
    description:
      "The links go directly to your team's accounts. You'll be logged in automatically if you've previously signed in on this browser. Create content, analyze data, or design materials right away.",
    tip: "Keep your AI tools open in separate tabs so you can switch between them quickly during your workflow.",
  },
];

export function HelpButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="gap-2"
        onClick={() => setOpen(true)}
      >
        <HelpCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Help</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-600 to-amber-600 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              AI Tools Guide
            </DialogTitle>
            <DialogDescription>
              Quick-launch your AI platforms from one place.
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-y-auto flex-1 -mx-6 px-6 space-y-4 py-4">
            <div className="rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/40 dark:to-amber-950/40 border border-orange-200 dark:border-orange-800 p-5 space-y-3">
              <h3 className="font-semibold text-orange-900 dark:text-orange-100 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Your AI Toolkit
              </h3>
              <p className="text-sm text-orange-800 dark:text-orange-200">
                These are the AI tools your team uses daily to create content,
                analyze data, write documents, and design materials. This
                launcher gives you one-click access to all of them.
              </p>
            </div>

            {steps.map((step, index) => (
              <div key={index} className="rounded-lg border p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0`}
                  >
                    <step.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
                <div className="flex items-start gap-2 rounded-md bg-amber-50 p-3">
                  <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-800">{step.tip}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <Button
              onClick={() => setOpen(false)}
              className="w-full bg-orange-600 hover:bg-orange-700"
            >
              Got it!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
