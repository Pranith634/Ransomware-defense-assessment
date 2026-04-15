"use client";

import {
  Brain,
  ShieldCheck,
  Activity,
  Database,
  Users,
  FileSearch,
  AlertCircle,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Driven Threat Prediction",
    description: "Machine learning algorithms analyze patterns to predict potential attack vectors before they materialize.",
    color: "from-[#4318ff] to-[#7551ff]",
    glow: "group-hover:shadow-[#4318ff]/30",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Trust Evaluation",
    description: "Comprehensive assessment of your zero-trust architecture implementation and access control policies.",
    color: "from-[#0075ff] to-[#39b3ff]",
    glow: "group-hover:shadow-[#0075ff]/30",
  },
  {
    icon: Activity,
    title: "Behavioral Analytics",
    description: "Monitor user behavior patterns and detect anomalies that could indicate compromise or insider threats.",
    color: "from-[#01b574] to-[#3ee7ad]",
    glow: "group-hover:shadow-[#01b574]/30",
  },
  {
    icon: Database,
    title: "Backup Integrity Check",
    description: "Verify your backup and recovery strategies including immutable backups and version-controlled snapshots.",
    color: "from-[#ffb547] to-[#ffda9f]",
    glow: "group-hover:shadow-[#ffb547]/30",
  },
  {
    icon: Users,
    title: "User Risk Profiling",
    description: "Identify high-risk user behaviors including phishing susceptibility and privilege escalation patterns.",
    color: "from-[#7551ff] to-[#b39ddb]",
    glow: "group-hover:shadow-[#7551ff]/30",
  },
  {
    icon: FileSearch,
    title: "Vulnerability Scanning",
    description: "Deep analysis of system configurations, patch management, and known vulnerability exposure.",
    color: "from-[#0075ff] to-[#4318ff]",
    glow: "group-hover:shadow-[#0075ff]/30",
  },
  {
    icon: AlertCircle,
    title: "Real-Time Anomaly Detection",
    description: "Continuous monitoring for abnormal encryption activity and file system changes.",
    color: "from-[#ee5d50] to-[#ff8c7f]",
    glow: "group-hover:shadow-[#ee5d50]/30",
  },
  {
    icon: BarChart3,
    title: "Readiness Scoring",
    description: "Comprehensive scoring system that translates complex security posture into actionable metrics.",
    color: "from-[#01b574] to-[#0075ff]",
    glow: "group-hover:shadow-[#01b574]/30",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 h-[400px] w-[400px] rounded-full bg-[#4318ff]/10 blur-[100px]" />
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4318ff]/30 bg-[#4318ff]/10 px-4 py-1.5 text-xs font-medium text-[#a3aed0] mb-4">
            CAPABILITIES
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Comprehensive Defense Assessment
          </h2>
          <p className="text-[#a3aed0] max-w-2xl mx-auto leading-relaxed">
            Our platform combines multiple security assessment methodologies to provide
            a complete picture of your ransomware readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative p-6 rounded-2xl border border-white/6 bg-[#111c44]/80 backdrop-blur-sm hover:border-white/12 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg ${feature.glow} transition-shadow duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#a3aed0] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
