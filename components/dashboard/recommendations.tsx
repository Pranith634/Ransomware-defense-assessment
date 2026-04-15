"use client";

import { useState } from "react";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Target,
  Clock,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecommendationsProps {
  riskLevel: "low" | "medium" | "high";
  categoryScores: Record<string, number>;
}

interface Recommendation {
  id: string;
  category: string;
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
  technicalSteps: string[];
  nonTechnicalExplanation: string;
  estimatedEffort: string;
  impactArea: string[];
}

const allRecommendations: Recommendation[] = [
  {
    id: "rec-1",
    category: "Access Control",
    priority: "critical",
    title: "Implement Zero-Trust Architecture",
    description: "Transition from perimeter-based security to zero-trust model with continuous verification.",
    technicalSteps: [
      "Deploy identity-aware proxy for all applications",
      "Implement micro-segmentation across network",
      "Enable MFA for all user accounts",
      "Configure conditional access policies based on risk signals",
      "Implement just-in-time privileged access management",
    ],
    nonTechnicalExplanation: "Instead of trusting anyone inside your network, verify every user and device every time they try to access something.",
    estimatedEffort: "3-6 months",
    impactArea: ["Access Control", "Network Security"],
  },
  {
    id: "rec-2",
    category: "Backup & Recovery",
    priority: "critical",
    title: "Deploy Immutable Backup Strategy",
    description: "Implement air-gapped, immutable backups that cannot be encrypted by ransomware.",
    technicalSteps: [
      "Configure WORM storage for critical backups",
      "Set up air-gapped backup infrastructure",
      "Implement 3-2-1-1-0 backup rule",
      "Enable backup encryption with separately stored keys",
      "Automate backup verification and restoration testing",
    ],
    nonTechnicalExplanation: "Create backup copies that attackers cannot modify or delete, stored completely disconnected from your main systems.",
    estimatedEffort: "1-2 months",
    impactArea: ["Backup & Recovery"],
  },
  {
    id: "rec-3",
    category: "Phishing Defense",
    priority: "high",
    title: "Enhanced Email Security with AI Detection",
    description: "Deploy advanced email protection with machine learning-based threat detection.",
    technicalSteps: [
      "Deploy email security gateway with sandboxing",
      "Enable URL rewriting and time-of-click analysis",
      "Implement DMARC, DKIM, and SPF policies",
      "Configure attachment analysis with detonation chamber",
      "Enable AI-powered impersonation detection",
    ],
    nonTechnicalExplanation: "Use smart technology to analyze every email for suspicious content before it reaches your inbox.",
    estimatedEffort: "2-4 weeks",
    impactArea: ["Phishing Defense"],
  },
  {
    id: "rec-4",
    category: "Detection & Response",
    priority: "high",
    title: "Deploy XDR with Automated Response",
    description: "Implement extended detection and response across all endpoints with automated containment.",
    technicalSteps: [
      "Deploy EDR agents on all endpoints",
      "Configure behavioral analysis rules for ransomware patterns",
      "Implement automated isolation playbooks",
      "Integrate with SIEM for correlation",
      "Enable 24/7 managed detection and response",
    ],
    nonTechnicalExplanation: "Install monitoring software that can automatically quarantine infected computers before ransomware spreads.",
    estimatedEffort: "1-3 months",
    impactArea: ["Detection & Response", "Incident Response"],
  },
  {
    id: "rec-5",
    category: "Patch Management",
    priority: "medium",
    title: "Automated Vulnerability Management",
    description: "Implement continuous vulnerability scanning with risk-based patch prioritization.",
    technicalSteps: [
      "Deploy authenticated vulnerability scanning",
      "Configure automated patch deployment for critical updates",
      "Implement virtual patching for legacy systems",
      "Create exception process with compensating controls",
      "Monitor threat intelligence for active exploitation",
    ],
    nonTechnicalExplanation: "Automatically find and fix security weaknesses in your software before attackers can exploit them.",
    estimatedEffort: "4-8 weeks",
    impactArea: ["Patch Management"],
  },
  {
    id: "rec-6",
    category: "Network Security",
    priority: "medium",
    title: "Implement Network Micro-Segmentation",
    description: "Divide network into isolated segments to contain potential breaches.",
    technicalSteps: [
      "Map all network traffic flows",
      "Define security zones based on data sensitivity",
      "Deploy next-gen firewalls between segments",
      "Implement east-west traffic inspection",
      "Configure automated containment policies",
    ],
    nonTechnicalExplanation: "Divide your network into smaller, isolated sections so a compromise in one area can't spread easily.",
    estimatedEffort: "2-4 months",
    impactArea: ["Network Security"],
  },
  {
    id: "rec-7",
    category: "Incident Response",
    priority: "high",
    title: "Develop Ransomware Incident Playbook",
    description: "Create and test detailed response procedures specific to ransomware attacks.",
    technicalSteps: [
      "Document ransomware-specific IR procedures",
      "Establish communication protocols and contact lists",
      "Create decision tree for ransom payment considerations",
      "Define roles and responsibilities for IR team",
      "Schedule quarterly tabletop exercises",
    ],
    nonTechnicalExplanation: "Have a detailed, practiced plan for exactly what to do if ransomware strikes.",
    estimatedEffort: "2-4 weeks",
    impactArea: ["Incident Response"],
  },
];

const priorityConfig: Record<string, { color: string; bg: string; border: string; icon: typeof AlertTriangle }> = {
  critical: { color: "#ee5d50", bg: "rgba(238,93,80,0.12)", border: "rgba(238,93,80,0.3)", icon: AlertTriangle },
  high: { color: "#ffb547", bg: "rgba(255,181,71,0.12)", border: "rgba(255,181,71,0.3)", icon: Target },
  medium: { color: "#0075ff", bg: "rgba(0,117,255,0.12)", border: "rgba(0,117,255,0.3)", icon: Clock },
  low: { color: "#01b574", bg: "rgba(1,181,116,0.12)", border: "rgba(1,181,116,0.3)", icon: CheckCircle },
};

export function Recommendations({ riskLevel, categoryScores }: RecommendationsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "critical" | "high" | "medium">("all");

  const weakCategories = Object.entries(categoryScores)
    .filter(([, score]) => score < 70)
    .map(([category]) => category);

  const relevantRecommendations = allRecommendations
    .filter((rec) => {
      if (filter !== "all" && rec.priority !== filter) return false;
      if (riskLevel === "low") return rec.priority === "medium";
      if (riskLevel === "high") return true;
      return weakCategories.some((cat) => rec.impactArea.includes(cat)) || rec.priority === "critical";
    })
    .sort((a, b) => {
      const order = { critical: 0, high: 1, medium: 2, low: 3 };
      return order[a.priority] - order[b.priority];
    });

  const filters: Array<"all" | "critical" | "high" | "medium"> = ["all", "critical", "high", "medium"];

  return (
    <div className="rounded-2xl border border-white/6 bg-[#111c44] p-6">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-base font-bold text-white">Recommended Actions</h3>
          <p className="text-xs text-[#a3aed0]">Prioritized mitigation steps</p>
        </div>
        <div className="flex gap-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-2 py-1 rounded-lg text-[10px] font-semibold capitalize transition-all duration-200",
                filter === f
                  ? "bg-[#4318ff] text-white shadow-md shadow-[#4318ff]/30"
                  : "text-[#a3aed0] hover:text-white hover:bg-white/5"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1 mt-4">
        {relevantRecommendations.length === 0 ? (
          <div className="text-center py-12 text-[#a3aed0]">
            <Shield className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No recommendations match this filter.</p>
          </div>
        ) : (
          relevantRecommendations.map((rec) => {
            const cfg = priorityConfig[rec.priority];
            const PriorityIcon = cfg.icon;
            const isExpanded = expandedId === rec.id;

            return (
              <div
                key={rec.id}
                className="rounded-xl overflow-hidden border transition-all duration-200"
                style={{
                  borderColor: isExpanded ? cfg.border : "rgba(255,255,255,0.06)",
                  background: isExpanded ? cfg.bg : "rgba(27,37,75,0.5)",
                }}
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                  className="w-full p-3 flex items-center gap-3 text-left"
                >
                  <div className="h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                    <PriorityIcon className="h-4 w-4" style={{ color: cfg.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-md capitalize"
                        style={{ color: cfg.color, background: cfg.bg }}
                      >
                        {rec.priority}
                      </span>
                      <span className="text-[10px] text-[#a3aed0]">{rec.category}</span>
                    </div>
                    <h4 className="text-xs font-semibold text-white truncate">{rec.title}</h4>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-[#a3aed0] flex-shrink-0" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[#a3aed0] flex-shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-white/5 space-y-3">
                    {/* Simple explanation */}
                    <div className="rounded-lg p-3" style={{ background: "rgba(67,24,255,0.08)", border: "1px solid rgba(67,24,255,0.2)" }}>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Users className="h-3 w-3 text-[#7551ff]" />
                        <span className="text-[10px] font-semibold text-[#7551ff]">Simple Explanation</span>
                      </div>
                      <p className="text-xs text-[#a3aed0] leading-relaxed">{rec.nonTechnicalExplanation}</p>
                    </div>

                    {/* Technical steps */}
                    <div>
                      <h5 className="text-[10px] font-semibold text-white mb-2">Technical Steps</h5>
                      <ol className="space-y-1">
                        {rec.technicalSteps.map((step, idx) => (
                          <li key={idx} className="text-[10px] text-[#a3aed0] flex items-start gap-2">
                            <span className="text-[#4318ff] font-mono font-bold">{idx + 1}.</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                      <div className="flex items-center gap-1 text-[10px] text-[#a3aed0]">
                        <Clock className="h-3 w-3" />
                        <span>{rec.estimatedEffort}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#a3aed0]">
                        <Target className="h-3 w-3" />
                        <span>{rec.impactArea.join(", ")}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
