export interface Question {
  id: string;
  category: string;
  type: "scenario" | "behavior" | "configuration" | "decision";
  question: string;
  description?: string;
  options: {
    value: string;
    label: string;
    score: number;
    feedback?: string;
  }[];
}

export const assessmentQuestions: Question[] = [
  // Access Control & Zero Trust
  {
    id: "ac-1",
    category: "Access Control",
    type: "configuration",
    question: "How is user access managed across your organization?",
    description: "This evaluates your identity and access management maturity.",
    options: [
      { value: "no-policy", label: "No formal access control policy", score: 0, feedback: "Critical gap - implement RBAC immediately" },
      { value: "basic-rbac", label: "Basic role-based access control", score: 40, feedback: "Good foundation, consider zero-trust principles" },
      { value: "advanced-rbac", label: "Advanced RBAC with regular reviews", score: 70, feedback: "Strong controls, add continuous verification" },
      { value: "zero-trust", label: "Full zero-trust architecture implemented", score: 100, feedback: "Excellent - maintain continuous monitoring" },
    ],
  },
  {
    id: "ac-2",
    category: "Access Control",
    type: "behavior",
    question: "How frequently are user access privileges reviewed?",
    options: [
      { value: "never", label: "Never or rarely reviewed", score: 0 },
      { value: "annually", label: "Annual reviews", score: 40 },
      { value: "quarterly", label: "Quarterly reviews", score: 70 },
      { value: "continuous", label: "Continuous automated monitoring", score: 100 },
    ],
  },
  {
    id: "ac-3",
    category: "Access Control",
    type: "scenario",
    question: "An employee reports they can access sensitive data beyond their job scope. What happens?",
    options: [
      { value: "nothing", label: "No formal process exists", score: 0 },
      { value: "manual-fix", label: "IT manually adjusts permissions when reported", score: 40 },
      { value: "ticket-system", label: "Ticket created and reviewed within 24 hours", score: 70 },
      { value: "automated", label: "Automated alerts trigger immediate review", score: 100 },
    ],
  },

  // Backup & Recovery
  {
    id: "br-1",
    category: "Backup & Recovery",
    type: "configuration",
    question: "What backup strategy is currently implemented?",
    description: "Evaluates data protection and recovery capabilities.",
    options: [
      { value: "none", label: "No regular backups", score: 0, feedback: "Critical vulnerability - implement backups immediately" },
      { value: "basic", label: "Basic daily backups", score: 30, feedback: "Vulnerable to ransomware - add air-gapped copies" },
      { value: "3-2-1", label: "3-2-1 backup strategy", score: 70, feedback: "Good strategy, ensure immutability" },
      { value: "immutable", label: "Immutable backups with versioning", score: 100, feedback: "Excellent protection against ransomware" },
    ],
  },
  {
    id: "br-2",
    category: "Backup & Recovery",
    type: "behavior",
    question: "How often are backup restoration tests performed?",
    options: [
      { value: "never", label: "Never tested", score: 0 },
      { value: "annually", label: "Annual testing", score: 40 },
      { value: "quarterly", label: "Quarterly testing", score: 70 },
      { value: "monthly", label: "Monthly with automated verification", score: 100 },
    ],
  },
  {
    id: "br-3",
    category: "Backup & Recovery",
    type: "decision",
    question: "Your backups are encrypted by ransomware. What's your recovery time?",
    options: [
      { value: "unknown", label: "Unknown - no tested recovery plan", score: 0 },
      { value: "days", label: "Several days to weeks", score: 30 },
      { value: "24h", label: "Within 24 hours", score: 70 },
      { value: "4h", label: "Under 4 hours with air-gapped copies", score: 100 },
    ],
  },

  // Phishing & User Awareness
  {
    id: "ph-1",
    category: "Phishing Defense",
    type: "behavior",
    question: "How is phishing awareness training conducted?",
    options: [
      { value: "none", label: "No phishing training", score: 0 },
      { value: "annual", label: "Annual awareness training", score: 40 },
      { value: "quarterly-sim", label: "Quarterly training with simulations", score: 70 },
      { value: "continuous", label: "Continuous training with real-time alerts", score: 100 },
    ],
  },
  {
    id: "ph-2",
    category: "Phishing Defense",
    type: "scenario",
    question: "An employee clicks a suspicious link. What happens next?",
    options: [
      { value: "nothing", label: "Nothing - no monitoring in place", score: 0 },
      { value: "manual-report", label: "Relies on employee self-reporting", score: 30 },
      { value: "detected-slow", label: "SOC alerted within hours", score: 60 },
      { value: "instant", label: "Real-time detection with automatic isolation", score: 100 },
    ],
  },
  {
    id: "ph-3",
    category: "Phishing Defense",
    type: "configuration",
    question: "What email security controls are deployed?",
    options: [
      { value: "basic", label: "Basic spam filter only", score: 20 },
      { value: "gateway", label: "Email security gateway", score: 50 },
      { value: "advanced", label: "Advanced threat protection with sandboxing", score: 80 },
      { value: "full", label: "Full suite with AI-powered detection", score: 100 },
    ],
  },

  // Patch Management
  {
    id: "pm-1",
    category: "Patch Management",
    type: "configuration",
    question: "How are security patches applied to systems?",
    description: "Evaluates vulnerability management maturity.",
    options: [
      { value: "manual-adhoc", label: "Manual, ad-hoc patching", score: 10 },
      { value: "monthly", label: "Monthly patch cycle", score: 40 },
      { value: "weekly", label: "Weekly patches with testing", score: 70 },
      { value: "automated", label: "Automated patching with risk-based prioritization", score: 100 },
    ],
  },
  {
    id: "pm-2",
    category: "Patch Management",
    type: "decision",
    question: "A critical zero-day vulnerability is announced. How quickly can you respond?",
    options: [
      { value: "weeks", label: "Weeks - requires manual assessment", score: 10 },
      { value: "days", label: "Several days with expedited process", score: 40 },
      { value: "24h", label: "Within 24 hours for critical systems", score: 70 },
      { value: "hours", label: "Hours - automated detection and deployment", score: 100 },
    ],
  },

  // Network Segmentation
  {
    id: "ns-1",
    category: "Network Security",
    type: "configuration",
    question: "How is your network segmented?",
    options: [
      { value: "flat", label: "Flat network - no segmentation", score: 0 },
      { value: "basic", label: "Basic VLANs for departments", score: 40 },
      { value: "zones", label: "Security zones with firewall rules", score: 70 },
      { value: "micro", label: "Micro-segmentation with zero-trust", score: 100 },
    ],
  },
  {
    id: "ns-2",
    category: "Network Security",
    type: "scenario",
    question: "Ransomware encrypts one workstation. How far can it spread?",
    options: [
      { value: "everywhere", label: "Could spread to entire network", score: 0 },
      { value: "department", label: "Limited to department network", score: 40 },
      { value: "segment", label: "Contained to network segment", score: 70 },
      { value: "isolated", label: "Isolated - automatic containment triggered", score: 100 },
    ],
  },

  // Detection & Response
  {
    id: "dr-1",
    category: "Detection & Response",
    type: "configuration",
    question: "What endpoint detection capabilities are deployed?",
    options: [
      { value: "antivirus", label: "Traditional antivirus only", score: 20 },
      { value: "ngav", label: "Next-gen antivirus", score: 50 },
      { value: "edr", label: "EDR with behavioral analysis", score: 80 },
      { value: "xdr", label: "XDR with automated response", score: 100 },
    ],
  },
  {
    id: "dr-2",
    category: "Detection & Response",
    type: "behavior",
    question: "How is abnormal file encryption activity detected?",
    options: [
      { value: "not-monitored", label: "Not monitored", score: 0 },
      { value: "logs", label: "Log review after incidents", score: 30 },
      { value: "alerts", label: "Real-time alerts from EDR", score: 70 },
      { value: "auto-block", label: "Automated detection and blocking", score: 100 },
    ],
  },
  {
    id: "dr-3",
    category: "Detection & Response",
    type: "decision",
    question: "What is your mean time to detect (MTTD) for security incidents?",
    options: [
      { value: "unknown", label: "Unknown - no metrics tracked", score: 0 },
      { value: "days", label: "Days to weeks", score: 20 },
      { value: "hours", label: "Within hours", score: 60 },
      { value: "minutes", label: "Minutes with 24/7 SOC", score: 100 },
    ],
  },

  // Incident Response
  {
    id: "ir-1",
    category: "Incident Response",
    type: "configuration",
    question: "Is there a documented ransomware incident response plan?",
    options: [
      { value: "none", label: "No incident response plan", score: 0 },
      { value: "generic", label: "Generic IR plan exists", score: 40 },
      { value: "ransomware", label: "Ransomware-specific playbook", score: 70 },
      { value: "tested", label: "Tested playbook with regular drills", score: 100 },
    ],
  },
  {
    id: "ir-2",
    category: "Incident Response",
    type: "scenario",
    question: "It's 2 AM and ransomware is detected. Who responds?",
    options: [
      { value: "morning", label: "Wait until morning - no 24/7 coverage", score: 10 },
      { value: "oncall", label: "On-call IT staff", score: 40 },
      { value: "team", label: "Dedicated IR team with defined roles", score: 70 },
      { value: "soc", label: "24/7 SOC with automated playbooks", score: 100 },
    ],
  },
];

export const categories = [
  "Access Control",
  "Backup & Recovery",
  "Phishing Defense",
  "Patch Management",
  "Network Security",
  "Detection & Response",
  "Incident Response",
];

export function calculateResults(answers: Record<string, string>) {
  const categoryScores: Record<string, { total: number; count: number }> = {};
  let totalScore = 0;
  let totalQuestions = 0;

  for (const question of assessmentQuestions) {
    const answer = answers[question.id];
    if (answer) {
      const option = question.options.find((o) => o.value === answer);
      if (option) {
        if (!categoryScores[question.category]) {
          categoryScores[question.category] = { total: 0, count: 0 };
        }
        categoryScores[question.category].total += option.score;
        categoryScores[question.category].count += 1;
        totalScore += option.score;
        totalQuestions += 1;
      }
    }
  }

  const finalCategoryScores: Record<string, number> = {};
  for (const [category, data] of Object.entries(categoryScores)) {
    finalCategoryScores[category] = Math.round(data.total / data.count);
  }

  const overallScore = totalQuestions > 0 ? Math.round(totalScore / totalQuestions) : 0;
  
  let riskLevel: "low" | "medium" | "high";
  if (overallScore >= 70) {
    riskLevel = "low";
  } else if (overallScore >= 40) {
    riskLevel = "medium";
  } else {
    riskLevel = "high";
  }

  return {
    overallScore,
    riskLevel,
    categoryScores: finalCategoryScores,
    answers,
  };
}
