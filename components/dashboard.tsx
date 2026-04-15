"use client";

import { useState } from "react";
import {
  Shield,
  ArrowLeft,
  RefreshCw,
  Download,
  AlertTriangle,
  CheckCircle,
  XCircle,
  LayoutDashboard,
  FileText,
  BookOpen,
  Target,
  TrendingUp,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreGauge } from "@/components/dashboard/score-gauge";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { ThreatTimeline } from "@/components/dashboard/threat-timeline";
import { VulnerabilityHeatmap } from "@/components/dashboard/vulnerability-heatmap";
import { Recommendations } from "@/components/dashboard/recommendations";
import { SecurityGuide } from "@/components/dashboard/security-guide";
import { cn } from "@/lib/utils";

interface DashboardProps {
  results: {
    overallScore: number;
    riskLevel: "low" | "medium" | "high";
    categoryScores: Record<string, number>;
    answers: Record<string, string>;
  };
  onBack: () => void;
  onRetake: () => void;
}

type ActiveTab = "overview" | "security-guide" | "recommendations";

export function Dashboard({ results, onBack, onRetake }: DashboardProps) {
  const { overallScore, riskLevel, categoryScores } = results;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", tab: "overview" as ActiveTab },
    { icon: BookOpen, label: "Security Guide", tab: "security-guide" as ActiveTab },
    { icon: Target, label: "Recommendations", tab: "recommendations" as ActiveTab },
  ];

  const getRiskConfig = (level: "low" | "medium" | "high") => {
    const configs = {
      low: {
        label: "Low Risk",
        color: "text-[#01b574]",
        bgColor: "bg-[#01b574]/10",
        borderColor: "border-[#01b574]/30",
        gradientFrom: "from-[#01b574]",
        gradientTo: "to-[#3ee7ad]",
        icon: CheckCircle,
        description: "Your organization has strong ransomware defenses in place.",
      },
      medium: {
        label: "Medium Risk",
        color: "text-[#ffb547]",
        bgColor: "bg-[#ffb547]/10",
        borderColor: "border-[#ffb547]/30",
        gradientFrom: "from-[#ffb547]",
        gradientTo: "to-[#ffda9f]",
        icon: AlertTriangle,
        description: "Some vulnerabilities exist that should be addressed.",
      },
      high: {
        label: "High Risk",
        color: "text-[#ee5d50]",
        bgColor: "bg-[#ee5d50]/10",
        borderColor: "border-[#ee5d50]/30",
        gradientFrom: "from-[#ee5d50]",
        gradientTo: "to-[#ff8c7f]",
        icon: XCircle,
        description: "Critical vulnerabilities require immediate attention.",
      },
    };
    return configs[level];
  };

  const riskConfig = getRiskConfig(riskLevel);
  const RiskIcon = riskConfig.icon;

  const topStats = [
    {
      label: "Overall Score",
      value: `${overallScore}`,
      suffix: "/100",
      change: overallScore >= 70 ? "+Strong" : overallScore >= 40 ? "Moderate" : "Weak",
      trend: overallScore >= 50 ? "up" : "down",
      color: "from-[#4318ff] to-[#0075ff]",
      icon: Shield,
    },
    {
      label: "Risk Level",
      value: riskConfig.label,
      suffix: "",
      change: riskLevel === "low" ? "Well Protected" : riskLevel === "medium" ? "Needs Work" : "Urgent",
      trend: riskLevel === "low" ? "up" : "down",
      color: `${riskConfig.gradientFrom} ${riskConfig.gradientTo}`,
      icon: RiskIcon,
    },
    {
      label: "Strong Areas",
      value: `${Object.values(categoryScores).filter((s) => s >= 70).length}`,
      suffix: ` of ${Object.keys(categoryScores).length}`,
      change: "Categories secure",
      trend: "up" as const,
      color: "from-[#01b574] to-[#3ee7ad]",
      icon: CheckCircle,
    },
    {
      label: "Critical Areas",
      value: `${Object.values(categoryScores).filter((s) => s < 40).length}`,
      suffix: " found",
      change: "Need immediate action",
      trend: "down" as const,
      color: "from-[#ee5d50] to-[#ff8c7f]",
      icon: AlertTriangle,
    },
  ];

  const handleExportReport = () => {
    const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const riskLabel = riskConfig.label;

    const lines: string[] = [
      "================================================================",
      "         RANSOMAWARE - SECURITY ASSESSMENT REPORT",
      "================================================================",
      `  Generated: ${date}`,
      `  Overall Score: ${overallScore}/100`,
      `  Risk Level: ${riskLabel}`,
      "================================================================",
      "",
      "EXECUTIVE SUMMARY",
      "-----------------",
      riskConfig.description,
      "",
      "CATEGORY SCORES",
      "---------------",
      ...Object.entries(categoryScores)
        .sort(([, a], [, b]) => a - b)
        .map(([cat, score]) => {
          const status = score >= 70 ? "✅ SECURE" : score >= 40 ? "⚠️  NEEDS WORK" : "❌ CRITICAL";
          return `  ${cat.padEnd(30)} ${String(score).padStart(3)}%  ${status}`;
        }),
      "",
      "KEY ACTIONS",
      "-----------",
      ...Object.entries(categoryScores)
        .filter(([, score]) => score < 70)
        .sort(([, a], [, b]) => a - b)
        .map(([cat], idx) => `  ${idx + 1}. Improve ${cat} — See Security Guide for step-by-step instructions.`),
      "",
      "================================================================",
      "  This report was generated by RansomAware Assessment Platform",
      "  For detailed remediation steps, log in to your dashboard.",
      "================================================================",
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RansomAware-Report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0b1437] flex">
      {/* Sidebar - hidden on mobile, visible on md+ */}
      <aside
        className={cn(
          "hidden md:flex relative flex-col h-screen sticky top-0 border-r border-white/5 bg-[#0b1437] transition-all duration-300 z-40",
          sidebarCollapsed ? "w-[72px]" : "w-[220px]"
        )}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute -right-3 top-20 h-6 w-6 rounded-full bg-[#1b254b] border border-white/10 flex items-center justify-center text-[#a3aed0] hover:text-white z-50 transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </button>

        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
          <div className="h-9 w-9 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center shadow-lg shadow-[#4318ff]/30">
            <Shield className="h-5 w-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-sm font-bold text-white whitespace-nowrap">
              Ransom<span className="text-[#0075ff]">Aware</span>
            </span>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {!sidebarCollapsed && (
            <p className="text-[10px] font-semibold text-[#a3aed0]/50 uppercase tracking-widest px-3 mb-3">
              Main Menu
            </p>
          )}
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.tab)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl w-full cursor-pointer transition-all duration-200 text-left",
                activeTab === item.tab
                  ? "bg-[#4318ff]/20 border border-[#4318ff]/30 text-white shadow-lg shadow-[#4318ff]/10"
                  : "text-[#a3aed0] hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="px-3 py-4 border-t border-white/5 space-y-2">
          <button
            onClick={onBack}
            className={cn(
              "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-[#a3aed0] hover:bg-white/5 hover:text-white transition-colors",
            )}
          >
            <ArrowLeft className="h-5 w-5 flex-shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-medium">Back to Home</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top navbar */}
        <header className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-white/5 bg-[#0b1437]/80 backdrop-blur-xl sticky top-0 z-30">
          <div>
            <p className="text-xs text-[#a3aed0]">
              Pages /{" "}
              {activeTab === "overview"
                ? "Dashboard"
                : activeTab === "security-guide"
                ? "Security Guide"
                : "Recommendations"}
            </p>
            <h2 className="text-base font-bold text-white">Assessment Results</h2>
          </div>

          {/* Mobile tab switcher */}
          <div className="flex md:hidden gap-1 mr-2">
            {navItems.map((item) => (
              <button
                key={item.tab}
                onClick={() => setActiveTab(item.tab)}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  activeTab === item.tab ? "bg-[#4318ff] text-white" : "text-[#a3aed0] hover:bg-white/5"
                )}
              >
                <item.icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={onRetake}
              className="border-white/10 text-[#a3aed0] hover:text-white bg-white/5 hover:bg-white/10 text-sm rounded-xl hidden sm:flex"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Retake
            </Button>
            <Button
              size="sm"
              onClick={handleExportReport}
              className="bg-gradient-to-r from-[#4318ff] to-[#0075ff] text-white border-0 hover:opacity-90 shadow-lg shadow-[#4318ff]/30 rounded-xl text-sm"
            >
              <Download className="h-4 w-4 mr-0 md:mr-2" />
              <span className="hidden md:inline">Export Report</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 md:px-6 py-6 overflow-y-auto">
          {/* Page title */}
          <div className="mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-white mb-1">
              {activeTab === "overview"
                ? "Ransomware Readiness Assessment"
                : activeTab === "security-guide"
                ? "How to Secure Your Organization"
                : "Recommended Actions"}
            </h1>
            <p className="text-sm text-[#a3aed0]">
              Based on {Object.keys(results.answers).length} responses · Generated{" "}
              {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>

          {/* ---- TAB: OVERVIEW ---- */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              {/* Top Stats Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                {topStats.map((stat, i) => (
                  <div key={i} className="relative p-4 md:p-5 rounded-2xl border border-white/6 bg-[#111c44] overflow-hidden group hover:border-white/12 transition-all duration-300">
                    <div className={`absolute top-0 right-0 h-16 w-16 rounded-bl-3xl bg-gradient-to-br ${stat.color} opacity-20`} />
                    <div className={`h-9 w-9 md:h-10 md:w-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                      <stat.icon className="h-4 w-4 md:h-5 md:w-5 text-white" />
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl md:text-2xl font-extrabold text-white">{stat.value}</span>
                      <span className="text-xs md:text-sm text-[#a3aed0]">{stat.suffix}</span>
                    </div>
                    <p className="text-xs text-[#a3aed0] mt-1">{stat.label}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-[#01b574]" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-[#ee5d50]" />
                      )}
                      <span className={cn("text-xs font-medium", stat.trend === "up" ? "text-[#01b574]" : "text-[#ee5d50]")}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Score Card + Risk Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Score Card */}
                <div className="lg:col-span-2 rounded-2xl border border-white/6 bg-[#111c44] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-white">Overall Readiness Score</h3>
                      <p className="text-xs text-[#a3aed0]">Based on {Object.keys(results.answers).length} responses</p>
                    </div>
                    <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm font-semibold", riskConfig.bgColor, riskConfig.borderColor, riskConfig.color)}>
                      <RiskIcon className="h-4 w-4" />
                      {riskConfig.label}
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <ScoreGauge score={overallScore} />
                    <div className="flex-1">
                      <p className="text-sm text-[#a3aed0] mb-5">{riskConfig.description}</p>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: "Strong Areas", value: Object.values(categoryScores).filter((s) => s >= 70).length, color: "text-[#01b574]", bg: "bg-[#01b574]/10" },
                          { label: "Needs Work", value: Object.values(categoryScores).filter((s) => s >= 40 && s < 70).length, color: "text-[#ffb547]", bg: "bg-[#ffb547]/10" },
                          { label: "Critical", value: Object.values(categoryScores).filter((s) => s < 40).length, color: "text-[#ee5d50]", bg: "bg-[#ee5d50]/10" },
                        ].map((item) => (
                          <div key={item.label} className={cn("p-3 rounded-xl text-center", item.bg)}>
                            <div className={cn("text-2xl font-bold", item.color)}>{item.value}</div>
                            <div className="text-xs text-[#a3aed0] mt-1">{item.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Risk Summary */}
                <div className="rounded-2xl border border-white/6 bg-[#111c44] p-6">
                  <h3 className="text-base font-bold text-white mb-1">Risk Summary</h3>
                  <p className="text-xs text-[#a3aed0] mb-5">Weakest security categories</p>
                  <div className="space-y-4">
                    {Object.entries(categoryScores)
                      .sort(([, a], [, b]) => a - b)
                      .slice(0, 5)
                      .map(([category, score]) => (
                        <div key={category}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs text-[#a3aed0] truncate mr-2">{category}</span>
                            <span
                              className={cn(
                                "text-xs font-bold",
                                score >= 70 ? "text-[#01b574]" : score >= 40 ? "text-[#ffb547]" : "text-[#ee5d50]"
                              )}
                            >
                              {score}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-[#1b254b] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-1000"
                              style={{
                                width: `${score}%`,
                                background:
                                  score >= 70
                                    ? "linear-gradient(90deg, #01b574, #3ee7ad)"
                                    : score >= 40
                                    ? "linear-gradient(90deg, #ffb547, #ffda9f)"
                                    : "linear-gradient(90deg, #ee5d50, #ff8c7f)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <ThreatTimeline />
                <CategoryChart categoryScores={categoryScores} />
              </div>

              {/* Heatmap + Recommendations */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <VulnerabilityHeatmap categoryScores={categoryScores} />
                <Recommendations riskLevel={riskLevel} categoryScores={categoryScores} />
              </div>

              {/* CTA to Security Guide */}
              <div className="rounded-2xl border border-[#4318ff]/30 bg-[#4318ff]/10 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center shadow-lg flex-shrink-0">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Ready to improve your score?</h3>
                    <p className="text-sm text-[#a3aed0]">View your personalized step-by-step security guide and learn exactly how to secure each area.</p>
                  </div>
                </div>
                <Button
                  onClick={() => setActiveTab("security-guide")}
                  className="bg-[#4318ff] hover:bg-[#3311db] text-white font-bold rounded-xl px-6 whitespace-nowrap shadow-lg shadow-[#4318ff]/30"
                >
                  View Security Guide
                </Button>
              </div>
            </div>
          )}

          {/* ---- TAB: SECURITY GUIDE ---- */}
          {activeTab === "security-guide" && (
            <SecurityGuide categoryScores={categoryScores} riskLevel={riskLevel} />
          )}

          {/* ---- TAB: RECOMMENDATIONS ---- */}
          {activeTab === "recommendations" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/6 bg-[#111c44] p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#ffb547] to-[#ff9500] flex items-center justify-center shadow-lg">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Prioritized Action Items</h3>
                    <p className="text-xs text-[#a3aed0]">Technical recommendations ordered by priority and impact</p>
                  </div>
                </div>
              </div>
              <Recommendations riskLevel={riskLevel} categoryScores={categoryScores} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
