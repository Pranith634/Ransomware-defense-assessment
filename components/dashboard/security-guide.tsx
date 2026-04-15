"use client";

import { useState } from "react";
import {
  Shield,
  Lock,
  Database,
  Fish,
  Cpu,
  Network,
  Search,
  Siren,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SecurityGuideProps {
  categoryScores: Record<string, number>;
  riskLevel: "low" | "medium" | "high";
}

interface GuideEntry {
  category: string;
  icon: React.ElementType;
  color: string;
  glowColor: string;
  summary: string;
  howToSecure: {
    title: string;
    steps: string[];
    resource?: string;
  }[];
  quickWins: string[];
}

const categoryGuide: GuideEntry[] = [
  {
    category: "Access Control",
    icon: Lock,
    color: "#4318ff",
    glowColor: "rgba(67,24,255,0.15)",
    summary: "Control who can access what within your organization. Weak access control is the #1 entry point for ransomware.",
    howToSecure: [
      {
        title: "Enable Multi-Factor Authentication (MFA)",
        steps: [
          "Go to your email/cloud provider settings (e.g. Google Workspace, Microsoft 365).",
          "Navigate to Security → 2-Step Verification.",
          "Enforce MFA for ALL users, especially admins.",
          "Use an authenticator app (Google Authenticator, Authy) — avoid SMS.",
        ],
        resource: "https://support.google.com/a/answer/9176657",
      },
      {
        title: "Apply Least Privilege Principle",
        steps: [
          "List every user and their current permissions.",
          "Remove any access not required for their daily job.",
          "Give admins a separate admin account (don't use it for daily tasks).",
          "Review access permissions every 3 months.",
        ],
      },
      {
        title: "Implement Password Policy",
        steps: [
          "Require passwords of 12+ characters with mixed case, numbers and symbols.",
          "Deploy a password manager (e.g. Bitwarden, 1Password) company-wide.",
          "Block the use of old/reused passwords.",
          "Force password reset immediately for all accounts.",
        ],
      },
    ],
    quickWins: [
      "Turn on MFA for all email accounts today",
      "Remove ex-employee accounts immediately",
      "Disable default/shared passwords on all devices",
    ],
  },
  {
    category: "Backup & Recovery",
    icon: Database,
    color: "#01b574",
    glowColor: "rgba(1,181,116,0.15)",
    summary: "Ransomware's biggest threat is destroying your data. Proper backups mean you never have to pay a ransom.",
    howToSecure: [
      {
        title: "Follow the 3-2-1 Backup Rule",
        steps: [
          "Keep 3 copies of your data.",
          "Store 2 copies on different storage types (e.g. local NAS + cloud).",
          "Keep 1 copy completely offline (external drive, disconnected from network).",
          "Use tools like Veeam, Acronis, or cloud backup services (AWS Backup, Azure Backup).",
        ],
      },
      {
        title: "Test Your Backup Restores",
        steps: [
          "Schedule a monthly restore test — try recovering a specific file or folder.",
          "Document the exact steps needed to restore from backup.",
          "Measure your Recovery Time Objective (RTO): how fast can you be back up?",
          "Fix any failures found during testing immediately.",
        ],
      },
      {
        title: "Protect Backups from Ransomware",
        steps: [
          "Enable immutable backups (cannot be deleted or changed for a set period).",
          "Use cloud backup with versioning enabled (keeps 30+ days of file history).",
          "Never connect backup drives permanently — plug in, backup, unplug.",
          "Encrypt your backup data with a separate key stored offline.",
        ],
      },
    ],
    quickWins: [
      "Enable cloud backup (Google Drive / OneDrive) with versioning TODAY",
      "Buy an external hard drive and make a full offline backup this week",
      "Test restoring one file from your current backup",
    ],
  },
  {
    category: "Phishing Defense",
    icon: Fish,
    color: "#ffb547",
    glowColor: "rgba(255,181,71,0.15)",
    summary: "90% of ransomware attacks start with a phishing email. Training your team is your most cost-effective defense.",
    howToSecure: [
      {
        title: "Configure Email Security",
        steps: [
          "Enable DMARC, DKIM, and SPF records on your domain (prevents email spoofing).",
          "Use your email provider's advanced threat protection (Microsoft Defender, Google Workspace Security).",
          "Block executable attachments (.exe, .bat, .js, .vbs) at the email gateway.",
          "Enable link-click scanning to detect malicious URLs at time of click.",
        ],
      },
      {
        title: "Train Your Team",
        steps: [
          "Run monthly simulated phishing attacks (use KnowBe4, Proofpoint, or free tools like GoPhish).",
          "Teach staff to hover over links before clicking to see the real URL.",
          "Create a 'Report Phishing' button in email client for easy reporting.",
          "Celebrate employees who report suspicious emails — make it a positive culture.",
        ],
      },
      {
        title: "Verify Suspicious Requests",
        steps: [
          "Establish a 'call back to confirm' policy for any wire transfers or credential requests.",
          "Never send passwords via email — use a password manager.",
          "Be suspicious of any email creating urgency ('Act NOW or lose access!').",
          "Verify unexpected invoices or payment requests via a separate channel (phone call).",
        ],
      },
    ],
    quickWins: [
      "Send your team a phishing awareness notice this week",
      "Enable email link scanning in your email provider",
      "Create a one-click 'Report Phishing' button in your email client",
    ],
  },
  {
    category: "Patch Management",
    icon: Cpu,
    color: "#0075ff",
    glowColor: "rgba(0,117,255,0.15)",
    summary: "Unpatched software is an open door for ransomware. Most attacks exploit vulnerabilities that already have patches available.",
    howToSecure: [
      {
        title: "Automate Windows/macOS Updates",
        steps: [
          "Enable automatic updates on all computers (Settings → Windows Update → Automatic).",
          "For macOS: System Settings → General → Software Update → Automatic.",
          "Prioritize and test updates in a staging environment before rolling out to production.",
          "Use Microsoft WSUS or SCCM for centralized patch management in larger orgs.",
        ],
      },
      {
        title: "Patch Third-Party Software",
        steps: [
          "Install Patch My PC (free) or Ninite to automatically update common software.",
          "Maintain an inventory of all software installed across your organization.",
          "Subscribe to vendor security bulletins for your critical business applications.",
          "Remove software that is no longer receiving security updates (EOL software).",
        ],
      },
      {
        title: "Network Device Patching",
        steps: [
          "Log in to your router/firewall admin console and check for firmware updates.",
          "Subscribe to email alerts from your router manufacturer.",
          "Replace routers older than 5 years — older devices may not receive patches.",
          "Change default admin credentials on all network devices immediately.",
        ],
      },
    ],
    quickWins: [
      "Enable automatic updates on all computers and servers right now",
      "Uninstall software you haven't used in 6+ months",
      "Update your router firmware this week",
    ],
  },
  {
    category: "Network Security",
    icon: Network,
    color: "#7551ff",
    glowColor: "rgba(117,81,255,0.15)",
    summary: "Segment your network so ransomware can't spread freely. A compromised workstation shouldn't reach your entire infrastructure.",
    howToSecure: [
      {
        title: "Segment Your Network with VLANs",
        steps: [
          "Separate guest WiFi from your internal network (most modern routers support this).",
          "Isolate servers, printers, and IoT devices on separate network segments.",
          "Use a managed switch that supports VLAN configuration.",
          "Block unnecessary lateral movement between segments using firewall rules.",
        ],
      },
      {
        title: "Secure Remote Access",
        steps: [
          "Never expose RDP (Remote Desktop) directly to the internet — use a VPN first.",
          "Replace VPNs with Zero Trust Network Access (ZTNA) solutions for remote workers.",
          "Disable remote desktop on machines that don't require it.",
          "Use jump servers / bastion hosts for admin access to critical infrastructure.",
        ],
      },
      {
        title: "Monitor Network Traffic",
        steps: [
          "Deploy a next-generation firewall (Palo Alto, Fortinet, pfSense for SMBs).",
          "Enable DNS filtering (Cloudflare Gateway, Cisco Umbrella) to block malicious domains.",
          "Monitor for unusual east-west traffic (devices talking to other internal devices unexpectedly).",
          "Block outbound connections on ports not required for your business.",
        ],
      },
    ],
    quickWins: [
      "Enable guest WiFi isolation on your router RIGHT NOW",
      "Change default router admin password and update firmware",
      "Block RDP port 3389 on your firewall if not needed",
    ],
  },
  {
    category: "Detection & Response",
    icon: Search,
    color: "#ee5d50",
    glowColor: "rgba(238,93,80,0.15)",
    summary: "Catch ransomware before it encrypts your files. Speed of detection is the single biggest factor in limiting damage.",
    howToSecure: [
      {
        title: "Deploy Endpoint Detection & Response (EDR)",
        steps: [
          "Install an EDR solution on all endpoints (CrowdStrike, SentinelOne, Microsoft Defender for Endpoint).",
          "Enable behavioral detection rules specifically for ransomware patterns (mass file encryption).",
          "Configure automatic isolation of infected machines.",
          "For small businesses: Windows Defender with tamper protection enabled is a solid start.",
        ],
      },
      {
        title: "Enable Centralized Logging",
        steps: [
          "Set up a SIEM or log aggregation tool (Splunk, Elastic SIEM, or Microsoft Sentinel).",
          "Collect logs from: firewalls, servers, endpoints, email, and cloud services.",
          "Create alerts for: failed logins, privilege escalation, and unusual file access patterns.",
          "Retain logs for at least 90 days to support forensic investigations.",
        ],
      },
      {
        title: "Define Your Incident Response",
        steps: [
          "Document what to do in the first 30 minutes of detecting ransomware.",
          "Create a contact list: IT, management, legal, cyber insurance, law enforcement.",
          "Pre-negotiate with an incident response firm for rapid engagement.",
          "Practice your response plan at least quarterly.",
        ],
      },
    ],
    quickWins: [
      "Enable Microsoft Defender with tamper protection on all Windows machines",
      "Create a 'What to do if ransomware strikes' one-pager and share with team",
      "Write down the phone number of your IT contact/IR firm",
    ],
  },
  {
    category: "Incident Response",
    icon: Siren,
    color: "#ff6b6b",
    glowColor: "rgba(255,107,107,0.15)",
    summary: "When ransomware hits, every minute counts. A tested plan cuts recovery time from weeks to hours.",
    howToSecure: [
      {
        title: "Build Your Ransomware Playbook",
        steps: [
          "Step 1: Isolate — disconnect infected machines from the network immediately.",
          "Step 2: Identify — determine scope (which systems are affected?).",
          "Step 3: Notify — alert management, legal, and cyber insurance provider.",
          "Step 4: Recover — restore from clean backups (never pay ransom unless last resort).",
          "Step 5: Remediate — find the entry point and close it before reconnecting.",
          "Step 6: Learn — document what happened and update defenses.",
        ],
      },
      {
        title: "Practice with Tabletop Exercises",
        steps: [
          "Gather your team and walk through a hypothetical ransomware scenario.",
          "Ask: 'Ransomware is detected at 2 AM on a Friday — who do we call?'",
          "Identify gaps in your plan and fix them.",
          "Run the exercise at least once a quarter.",
        ],
      },
      {
        title: "Understand Your Cyber Insurance",
        steps: [
          "Review your policy: does it cover ransomware payments, business interruption, and IR costs?",
          "Know the exact steps required to make a claim.",
          "Get your insurer's emergency response number — don't look it up during an attack.",
          "Ensure your security controls meet the policy requirements.",
        ],
      },
    ],
    quickWins: [
      "Write a one-page 'ransomware emergency card' and print it out",
      "Get your cyber insurance policy number and emergency contact handy",
      "Schedule a 1-hour tabletop exercise with your team this month",
    ],
  },
];

function getScoreColor(score: number) {
  if (score >= 70) return { text: "text-[#01b574]", bg: "bg-[#01b574]/10", border: "border-[#01b574]/30", icon: CheckCircle, label: "Secure" };
  if (score >= 40) return { text: "text-[#ffb547]", bg: "bg-[#ffb547]/10", border: "border-[#ffb547]/30", icon: AlertTriangle, label: "Needs Work" };
  return { text: "text-[#ee5d50]", bg: "bg-[#ee5d50]/10", border: "border-[#ee5d50]/30", icon: XCircle, label: "Critical" };
}

export function SecurityGuide({ categoryScores, riskLevel }: SecurityGuideProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    // Auto-expand the worst category
    Object.entries(categoryScores).sort(([, a], [, b]) => a - b)[0]?.[0] ?? null
  );
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const sortedCategories = [...categoryGuide].sort((a, b) => {
    const scoreA = categoryScores[a.category] ?? 100;
    const scoreB = categoryScores[b.category] ?? 100;
    return scoreA - scoreB;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-white/10 bg-[#111c44] p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center shadow-lg shadow-[#4318ff]/30">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Your Security Action Plan</h2>
            <p className="text-xs text-[#a3aed0]">Personalized guidance based on your assessment. Focus on the Critical areas first.</p>
          </div>
        </div>
        {riskLevel === "high" && (
          <div className="mt-4 p-3 rounded-xl bg-[#ee5d50]/10 border border-[#ee5d50]/20 flex items-start gap-2">
            <XCircle className="h-4 w-4 text-[#ee5d50] mt-0.5 flex-shrink-0" />
            <p className="text-xs text-[#ee5d50]">
              <strong>High Risk Detected.</strong> Your organization has critical vulnerabilities that ransomware attackers actively exploit. Start with the Quick Wins in each section — they take less than 1 hour and dramatically improve your security posture.
            </p>
          </div>
        )}
        {riskLevel === "medium" && (
          <div className="mt-4 p-3 rounded-xl bg-[#ffb547]/10 border border-[#ffb547]/20 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-[#ffb547] mt-0.5 flex-shrink-0" />
            <p className="text-xs text-[#ffb547]">
              <strong>Medium Risk.</strong> Good foundation, but gaps exist. Focus on the &quot;Needs Work&quot; categories below — these are your highest-value improvements.
            </p>
          </div>
        )}
        {riskLevel === "low" && (
          <div className="mt-4 p-3 rounded-xl bg-[#01b574]/10 border border-[#01b574]/20 flex items-start gap-2">
            <CheckCircle className="h-4 w-4 text-[#01b574] mt-0.5 flex-shrink-0" />
            <p className="text-xs text-[#01b574]">
              <strong>Strong Defenses.</strong> Excellent posture. Focus below on maintaining and improving remaining areas to reach elite security status.
            </p>
          </div>
        )}
      </div>

      {/* Category cards */}
      {sortedCategories.map((guide) => {
        const score = categoryScores[guide.category] ?? 0;
        const scoreConfig = getScoreColor(score);
        const StatusIcon = scoreConfig.icon;
        const GuideIcon = guide.icon;
        const isExpanded = expandedCategory === guide.category;

        return (
          <div
            key={guide.category}
            className="rounded-2xl border overflow-hidden transition-all duration-300"
            style={{
              borderColor: isExpanded ? guide.color + "40" : "rgba(255,255,255,0.06)",
              background: isExpanded ? guide.glowColor : "#111c44",
            }}
          >
            {/* Category Header */}
            <button
              onClick={() => setExpandedCategory(isExpanded ? null : guide.category)}
              className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div
                className="h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: guide.glowColor, border: `1px solid ${guide.color}40` }}
              >
                <GuideIcon className="h-5 w-5" style={{ color: guide.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-sm font-bold text-white">{guide.category}</h3>
                  <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border", scoreConfig.bg, scoreConfig.border, scoreConfig.text)}>
                    <StatusIcon className="h-3 w-3" />
                    {scoreConfig.label}
                  </span>
                </div>
                <p className="text-xs text-[#a3aed0] mt-0.5 truncate">{guide.summary}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-right">
                  <div className={cn("text-xl font-extrabold", scoreConfig.text)}>{score}</div>
                  <div className="text-[10px] text-[#a3aed0]">/100</div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5 text-[#a3aed0]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#a3aed0]" />
                )}
              </div>
            </button>

            {/* Score bar */}
            <div className="px-5 pb-2">
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${score}%`,
                    background: score >= 70 ? "linear-gradient(90deg,#01b574,#3ee7ad)" : score >= 40 ? "linear-gradient(90deg,#ffb547,#ffda9f)" : "linear-gradient(90deg,#ee5d50,#ff8c7f)",
                  }}
                />
              </div>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
              <div className="px-5 pb-6 pt-4 border-t border-white/5 space-y-6">
                {/* Quick Wins */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-5 w-5 rounded-md bg-[#01b574]/20 flex items-center justify-center">
                      <CheckCircle className="h-3 w-3 text-[#01b574]" />
                    </div>
                    <span className="text-xs font-bold text-white uppercase tracking-wider">⚡ Quick Wins — Do These Today</span>
                  </div>
                  <div className="space-y-2">
                    {guide.quickWins.map((win, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-3 rounded-xl bg-[#01b574]/5 border border-[#01b574]/15">
                        <div className="h-5 w-5 rounded-full bg-[#01b574]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[9px] font-bold text-[#01b574]">{idx + 1}</span>
                        </div>
                        <p className="text-xs text-[#a3aed0] leading-relaxed">{win}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-step guides */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-5 w-5 rounded-md flex items-center justify-center" style={{ background: guide.glowColor }}>
                      <GuideIcon className="h-3 w-3" style={{ color: guide.color }} />
                    </div>
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Step-by-Step Security Guides</span>
                  </div>
                  <div className="space-y-3">
                    {guide.howToSecure.map((section, idx) => {
                      const isStepExpanded = expandedStep === idx && expandedCategory === guide.category;
                      return (
                        <div
                          key={idx}
                          className="rounded-xl overflow-hidden border border-white/5 bg-[#0b1437]/60"
                        >
                          <button
                            onClick={() => setExpandedStep(isStepExpanded ? null : idx)}
                            className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="h-7 w-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                                style={{ background: `${guide.color}30`, border: `1px solid ${guide.color}40` }}
                              >
                                {idx + 1}
                              </div>
                              <span className="text-sm font-semibold text-white">{section.title}</span>
                            </div>
                            {isStepExpanded ? (
                              <ChevronUp className="h-4 w-4 text-[#a3aed0] flex-shrink-0" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-[#a3aed0] flex-shrink-0" />
                            )}
                          </button>
                          {isStepExpanded && (
                            <div className="px-4 pb-4 pt-1 border-t border-white/5">
                              <ol className="space-y-2 mt-2">
                                {section.steps.map((step, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-3">
                                    <div
                                      className="h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5"
                                      style={{ background: `${guide.color}20`, color: guide.color }}
                                    >
                                      {sIdx + 1}
                                    </div>
                                    <p className="text-xs text-[#a3aed0] leading-relaxed">{step}</p>
                                  </li>
                                ))}
                              </ol>
                              {section.resource && (
                                <a
                                  href={section.resource}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0075ff] hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  Official Guide
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
