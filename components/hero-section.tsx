"use client";

import { Shield, AlertTriangle, Lock, ChevronRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onStartAssessment: () => void;
  onViewDemo: () => void;
  isLoggedIn?: boolean;
}

const stats = [
  {
    icon: AlertTriangle,
    value: "85%",
    label: "Organizations at Risk",
    change: "+12%",
    color: "from-[#ee5d50] to-[#ff8c7f]",
    glow: "shadow-[#ee5d50]/30",
  },
  {
    icon: Lock,
    value: "$4.5M",
    label: "Average Attack Cost",
    change: "+8%",
    color: "from-[#0075ff] to-[#39b3ff]",
    glow: "shadow-[#0075ff]/30",
  },
  {
    icon: TrendingUp,
    value: "97%",
    label: "Prevention Rate",
    change: "+4%",
    color: "from-[#01b574] to-[#3ee7ad]",
    glow: "shadow-[#01b574]/30",
  },
];

export function HeroSection({ onStartAssessment, onViewDemo, isLoggedIn }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -right-60 h-[500px] w-[500px] rounded-full bg-[#4318ff]/20 blur-[100px] animate-float" />
        <div className="absolute -bottom-60 -left-60 h-[500px] w-[500px] rounded-full bg-[#0075ff]/20 blur-[100px] animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-[#7551ff]/10 blur-[80px] animate-pulse-glow" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#4318ff]/40 bg-[#4318ff]/10 px-5 py-2 text-sm font-medium text-[#a3aed0] backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-[#01b574] animate-pulse" />
            <Shield className="h-4 w-4 text-[#0075ff]" />
            <span>AI-Powered Ransomware Defense Platform</span>
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-balance leading-tight">
            <span className="text-white">Evaluate Your</span>
            <br />
            <span className="bg-gradient-to-r from-[#4318ff] via-[#0075ff] to-[#39b3ff] bg-clip-text text-transparent">
              Ransomware Readiness
            </span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-[#a3aed0] leading-relaxed text-pretty">
            Comprehensive ransomware defense assessment powered by AI. Identify vulnerabilities,
            strengthen defenses, and protect your organization from evolving cyber threats.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Button
              size="lg"
              onClick={onStartAssessment}
              className="bg-gradient-to-r from-[#4318ff] to-[#0075ff] text-white border-0 hover:opacity-90 shadow-xl shadow-[#4318ff]/40 font-semibold px-8 h-12 rounded-xl"
            >
              Start Free Assessment
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onViewDemo}
              className="border-white/10 text-white hover:bg-white/5 bg-white/5 backdrop-blur-sm font-semibold px-8 h-12 rounded-xl"
            >
              View Demo Dashboard
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`relative group flex flex-col items-center p-6 rounded-2xl border border-white/8 bg-[#111c44]/80 backdrop-blur-sm shadow-xl ${stat.glow} hover:border-white/15 transition-all duration-300`}
              >
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg shadow-black/20`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-3xl font-extrabold text-white mb-1">{stat.value}</span>
                <span className="text-sm text-[#a3aed0] mb-2">{stat.label}</span>
                <span className="text-xs font-medium text-[#01b574] flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change} this year
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
