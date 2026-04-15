"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Network,
  Activity,
  Eye,
  GitCompare,
  AlertTriangle,
  Lock,
  Database,
  Users,
  Server,
  Zap,
  CheckCircle,
  XCircle,
} from "lucide-react";

const visualDescriptions = [
  {
    id: "attack-flow",
    title: "Ransomware Attack Simulation Flow",
    icon: AlertTriangle,
    description: "A flowchart visualization showing the typical ransomware attack lifecycle from initial infection to data encryption and ransom demand.",
    elements: [
      "Initial Access: Phishing email with malicious attachment",
      "Execution: Payload downloads and executes on victim machine",
      "Persistence: Malware establishes persistence mechanisms",
      "Lateral Movement: Spreads across network to other systems",
      "Encryption: Files encrypted with strong encryption algorithm",
      "Ransom Demand: Ransom note displayed with payment instructions",
    ],
    usage: "This visualization educates users about attack progression, helping them understand which defensive measures block which stages of an attack.",
  },
  {
    id: "dashboard",
    title: "AI-Powered Security Dashboard",
    icon: Eye,
    description: "A comprehensive dashboard view showing real-time security metrics, threat indicators, and system health status.",
    elements: [
      "Central readiness score gauge (0-100 scale)",
      "Risk level indicator with color-coded status",
      "Category breakdown bar chart",
      "Active threat timeline with severity markers",
      "System health indicators for critical assets",
      "AI prediction confidence levels",
    ],
    usage: "The dashboard provides executives and security teams with an at-a-glance view of organizational security posture, enabling quick decision-making.",
  },
  {
    id: "zero-trust",
    title: "Zero-Trust Architecture Visualization",
    icon: Lock,
    description: "A network diagram illustrating zero-trust security principles with verification points at every access request.",
    elements: [
      "Identity verification layer with MFA",
      "Device health check gateway",
      "Network segmentation boundaries",
      "Micro-perimeters around sensitive resources",
      "Continuous monitoring checkpoints",
      "Least-privilege access indicators",
    ],
    usage: "Helps organizations understand how zero-trust principles apply to their infrastructure and identifies areas needing improvement.",
  },
  // the remaining data
];

export function VisualDescriptions() {
  return (
    <section className="py-24 px-4 bg-[#0b1437]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-6 border-[#01b574]/30 text-[#01b574] bg-[#01b574]/10 hover:bg-[#01b574]/20 px-4 py-1.5 backdrop-blur-sm">
            Visual Documentation
          </Badge>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 text-balance">
            System Visualizations
          </h2>
          <p className="text-[#a3aed0] max-w-2xl mx-auto text-lg leading-relaxed">
            Detailed descriptions of key visual components and their role in the ransomware defense assessment system.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {visualDescriptions.map((visual) => (
            <Card key={visual.id} className="bg-[#111c44]/80 backdrop-blur-xl border-white/10 shadow-xl overflow-hidden group hover:border-white/20 transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-white/5 to-transparent border-b border-white/5 pb-4">
                <CardTitle className="flex items-center gap-4 text-white text-xl">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#4318ff] to-[#01b574] shadow-lg shadow-[#4318ff]/20">
                    <visual.icon className="w-5 h-5 text-white" />
                  </div>
                  {visual.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col gap-6">
                  {/* Description */}
                  <p className="text-[#a3aed0] leading-relaxed text-base">{visual.description}</p>
                  
                  {/* Elements List */}
                  <div>
                    <h4 className="text-sm font-bold text-white mb-3 tracking-wide uppercase">Core Elements</h4>
                    <ul className="space-y-2">
                      {visual.elements.map((element, idx) => (
                        <li key={idx} className="text-sm text-[#a3aed0] flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-[#01b574] shrink-0" />
                          {element}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Usage */}
                  <div className="p-4 bg-[#1b254b]/50 rounded-xl border border-white/5 backdrop-blur-sm mt-auto">
                    <h4 className="text-xs font-bold text-white mb-2 uppercase tracking-wide">Usage Context</h4>
                    <p className="text-sm text-[#0075ff]">{visual.usage}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
