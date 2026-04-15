"use client";

import { ClipboardList, Cpu, BarChart, FileText } from "lucide-react";

interface HowItWorksSectionProps {
  onStartAssessment: () => void;
}

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Complete Assessment",
    description: "Answer scenario-based, behavior-based, and configuration questions designed by security experts.",
    color: "from-[#4318ff] to-[#7551ff]",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analysis",
    description: "Our AI engine processes your responses, analyzing patterns and comparing against threat intelligence.",
    color: "from-[#0075ff] to-[#39b3ff]",
  },
  {
    icon: BarChart,
    step: "03",
    title: "Risk Evaluation",
    description: "Receive a comprehensive readiness score with risk categorization across all security domains.",
    color: "from-[#01b574] to-[#3ee7ad]",
  },
  {
    icon: FileText,
    step: "04",
    title: "Action Plan",
    description: "Get personalized, prioritized recommendations with step-by-step mitigation guidance.",
    color: "from-[#ffb547] to-[#ffda9f]",
  },
];

export function HowItWorksSection({ onStartAssessment }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-[#0075ff]/10 blur-[100px]" />
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0075ff]/30 bg-[#0075ff]/10 px-4 py-1.5 text-xs font-medium text-[#a3aed0] mb-4">
            PROCESS
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-[#a3aed0] max-w-2xl mx-auto leading-relaxed">
            Four simple steps to understand and improve your ransomware defense posture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative">
              {/* Connector line on desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-white/10 to-transparent -translate-x-1/2 z-0" />
              )}

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-xl`}>
                    <item.icon className="h-10 w-10 text-white" />
                  </div>
                  <span className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-[#1b254b] border border-white/10 text-white text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#a3aed0] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
