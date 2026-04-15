"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { Assessment } from "@/components/assessment";
import { Dashboard } from "@/components/dashboard";
import { Login } from "@/components/login";
import { AcademicContent } from "@/components/academic-content";
import { AdminDashboard } from "@/components/admin-dashboard";

export default function Home() {
  const [currentView, setCurrentView] = useState<"landing" | "login" | "assessment" | "dashboard" | "admin">("landing");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [assessmentResults, setAssessmentResults] = useState<{
    overallScore: number;
    riskLevel: "low" | "medium" | "high";
    categoryScores: Record<string, number>;
    answers: Record<string, string>;
  } | null>(null);

  // Persistence: Load from localStorage on mount
  useEffect(() => {
    const savedSession = localStorage.getItem("ransomaware_session");
    if (savedSession) {
      const { email, isLoggedIn: savedIsLoggedIn } = JSON.parse(savedSession);
      setIsLoggedIn(savedIsLoggedIn);
      setUserEmail(email);
    }

    const savedResults = localStorage.getItem("ransomaware_results");
    if (savedResults) {
      setAssessmentResults(JSON.parse(savedResults));
    }
  }, []);

  // Persistence: Save to localStorage on changes
  useEffect(() => {
    localStorage.setItem("ransomaware_session", JSON.stringify({ email: userEmail, isLoggedIn }));
  }, [userEmail, isLoggedIn]);

  useEffect(() => {
    if (assessmentResults) {
      localStorage.setItem("ransomaware_results", JSON.stringify(assessmentResults));
    } else {
      localStorage.removeItem("ransomaware_results");
    }
  }, [assessmentResults]);

  const dummyResults = {
    overallScore: 78,
    riskLevel: "low" as const,
    categoryScores: {
      "Access Control": 85,
      "Backup & Recovery": 90,
      "Phishing Defense": 65,
      "Patch Management": 70,
      "Network Security": 80,
      "Detection & Response": 75,
      "Incident Response": 82,
    },
    answers: {},
  };

  // Track WHY the user is logging in so we redirect correctly after
  const [loginIntent, setLoginIntent] = useState<"assessment" | "demo" | null>(null);

  const handleStartAssessment = () => {
    if (isLoggedIn) {
      setCurrentView("assessment");
    } else {
      // Not logged in → go to login first, then assessment
      setLoginIntent("assessment");
      setCurrentView("login");
    }
  };

  const handleViewDemo = () => {
    if (isLoggedIn) {
      setAssessmentResults(dummyResults);
      setCurrentView("dashboard");
    } else {
      // Not logged in → go to login first, then demo dashboard
      setLoginIntent("demo");
      setCurrentView("login");
    }
  };

  const handleLogin = (email: string, role: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);

    if (role === "Administrator") {
      setCurrentView("admin");
      setLoginIntent(null);
      return;
    }

    // Redirect based on what the user was trying to do before login
    if (loginIntent === "assessment") {
      setCurrentView("assessment");
    } else if (loginIntent === "demo") {
      setAssessmentResults(dummyResults);
      setCurrentView("dashboard");
    } else {
      setCurrentView("landing");
    }
    setLoginIntent(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail(null);
    setLoginIntent(null);
    setCurrentView("landing");
    setAssessmentResults(null);
  };

  const handleAssessmentComplete = async (results: {
    overallScore: number;
    riskLevel: "low" | "medium" | "high";
    categoryScores: Record<string, number>;
    answers: Record<string, string>;
  }) => {
    setAssessmentResults(results);

    // Save results to backend
    try {
      await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          ...results,
        }),
      });
    } catch (error) {
      console.error("Failed to save assessment to database", error);
    }

    setCurrentView("dashboard");
  };

  const handleBackToLanding = () => {
    setCurrentView("landing");
    setAssessmentResults(null);
  };

  if (currentView === "login") {
    return <Login onLogin={handleLogin} onBack={handleBackToLanding} />;
  }

  if (currentView === "assessment") {
    return <Assessment onComplete={handleAssessmentComplete} onBack={handleBackToLanding} />;
  }

  if (currentView === "dashboard" && assessmentResults) {
    return <Dashboard results={assessmentResults} onBack={handleBackToLanding} onRetake={handleStartAssessment} />;
  }

  if (currentView === "admin") {
    return <AdminDashboard onBack={handleBackToLanding} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onStartAssessment={handleStartAssessment} 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout}
        onAdminClick={() => setCurrentView("admin")}
        userEmail={userEmail}
      />
      <main>
        <HeroSection 
          onStartAssessment={handleStartAssessment} 
          onViewDemo={handleViewDemo} 
          isLoggedIn={isLoggedIn}
        />
        <FeaturesSection />
        <HowItWorksSection onStartAssessment={handleStartAssessment} />
        <AcademicContent />
      </main>
      <footer className="border-t border-white/5 py-10 bg-[#0b1437]">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center">
              <span className="text-white text-xs font-bold">R</span>
            </div>
            <span className="font-bold text-white text-sm">Ransom<span className="text-[#0075ff]">Aware</span></span>
          </div>
          <p className="text-xs text-[#a3aed0]">&copy; 2026 RansomAware. Ransomware Defense Assessment Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
