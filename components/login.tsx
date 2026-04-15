"use client";

import { useState } from "react";
import { Shield, Lock, Mail, Eye, EyeOff, Loader2, ArrowRight, Users, ShieldCheck, AlertTriangle, XCircle, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface LoginProps {
  onLogin: (email: string, role: string) => void;
  onBack: () => void;
}

export function Login({ onLogin, onBack }: LoginProps) {
  const [activePortal, setActivePortal] = useState<"user" | "admin">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [isUserLoading, setIsUserLoading] = useState(false);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [userError, setUserError] = useState<string | null>(null);
  const [adminError, setAdminError] = useState<string | null>(null);

  const handleUserLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUserLoading(true);
    setUserError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        onLogin(email, data.user.role);
      } else {
        setUserError(data.message || "Login failed");
      }
    } catch (err) {
      setUserError("An unexpected error occurred. Please try again.");
    } finally {
      setIsUserLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdminLoading(true);
    setAdminError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      });

      const data = await res.json();

      if (res.ok) {
        if (data.user.role === "Administrator") {
          onLogin(adminEmail, data.user.role);
        } else {
          setAdminError("Unauthorized. Please use the User Access portal.");
        }
      } else {
        setAdminError(data.message || "Admin login failed");
      }
    } catch (err) {
      setAdminError("An unexpected error occurred. Please try again.");
    } finally {
      setIsAdminLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsUserLoading(true);
    setUserError(null);
    const demoEmail = "pranith.al22@bitsathy.ac.in";
    const demoPassword = "Pranith@2024";
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, password: demoPassword }),
      });
      
      const data = await res.json();

      if (res.ok) {
        onLogin(demoEmail, data.user.role);
      } else {
        setUserError("Demo login failed.");
      }
    } catch (err) {
      setUserError("An unexpected error occurred.");
    } finally {
      setIsUserLoading(false);
    }
  };

  const togglePortal = () => {
    setActivePortal(activePortal === "user" ? "admin" : "user");
    setUserError(null);
    setAdminError(null);
  };

  return (
    <div className="min-h-screen bg-[#0b1437] flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#4318ff]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#0075ff]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-xl relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
          <div 
            onClick={onBack}
            className="inline-flex items-center gap-2 cursor-pointer group mb-4"
          >
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center shadow-xl shadow-[#4318ff]/20 group-hover:scale-110 transition-transform duration-300">
              <Shield className="h-7 w-7 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
            Ransom<span className="text-[#0075ff]">Aware</span>
          </h1>
          <p className="text-[#a3aed0] text-sm font-medium tracking-wide flex items-center justify-center gap-2">
            <Lock className="h-3.5 w-3.5" /> SECURE AUTHENTICATION SYSTEM
          </p>
        </div>

        <div className="relative group">
          {/* THE SWITCHER ARROW BUTTON */}
          <button
            onClick={togglePortal}
            className="absolute -right-3 md:-right-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-gradient-to-br from-[#4318ff] to-[#0075ff] text-white flex items-center justify-center shadow-2xl shadow-[#4318ff]/30 border border-white/20 hover:scale-110 active:scale-95 transition-all duration-300 group-hover:animate-pulse"
            title={activePortal === "user" ? "Switch to Admin Access" : "Switch to User Access"}
          >
            <ArrowRight className={cn("h-6 w-6 transition-transform duration-500", activePortal === "admin" ? "rotate-180" : "rotate-0")} />
          </button>

          {/* MAIN CARD CONTAINER */}
          <div className="bg-[#111c44]/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[580px] flex flex-col">
            
            {/* USER PORTAL */}
            {activePortal === "user" && (
              <div className="animate-in fade-in slide-in-from-left-8 duration-500 flex flex-col flex-1">
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-1 w-12 bg-[#4318ff] rounded-full" />
                    <span className="text-[10px] font-extrabold text-[#4318ff] uppercase tracking-[0.2em]">Employee Portal</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-1">User Access</h2>
                  <p className="text-[#a3aed0] text-sm">Security Assessment & Defense Training</p>
                </div>

                <form onSubmit={handleUserLogin} className="space-y-6 flex-1">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[11px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1">Email ID</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a3aed0]" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="user@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-12 h-14 bg-[#0b1437]/50 border-white/5 text-white placeholder:text-[#a3aed0]/30 rounded-2xl focus:ring-2 focus:ring-[#4318ff]/50 focus:border-[#4318ff] transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-[11px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a3aed0]" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-12 pr-12 h-14 bg-[#0b1437]/50 border-white/5 text-white placeholder:text-[#a3aed0]/30 rounded-2xl focus:ring-2 focus:ring-[#4318ff]/50 focus:border-[#4318ff] transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a3aed0] hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {userError && (
                    <div className="p-4 rounded-xl bg-[#ee5d50]/10 border border-[#ee5d50]/20 text-[12px] text-[#ee5d50] flex items-start gap-2 animate-in fade-in duration-300">
                      <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{userError}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isUserLoading}
                    className="w-full h-14 bg-[#4318ff] hover:bg-[#3311db] text-white font-bold rounded-2xl shadow-xl shadow-[#4318ff]/30 transition-all active:scale-[0.98] group mt-4"
                  >
                    {isUserLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Get Started
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/5 flex flex-col gap-3">
                  <Button
                    type="button"
                    onClick={handleDemoLogin}
                    variant="ghost"
                    className="w-full h-12 text-[#a3aed0] hover:text-white hover:bg-white/5 font-semibold rounded-xl transition-all"
                  >
                    Quick Demo Access
                  </Button>
                  <p className="text-center text-[10px] text-[#a3aed0] uppercase tracking-widest font-bold">
                    New user? <span className="text-[#0075ff] cursor-pointer hover:underline">Auto-Registration Active</span>
                  </p>
                </div>
              </div>
            )}

            {/* ADMIN PORTAL */}
            {activePortal === "admin" && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex flex-col flex-1">
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-1 w-12 bg-[#0075ff] rounded-full" />
                    <span className="text-[10px] font-extrabold text-[#0075ff] uppercase tracking-[0.2em]">Restricted Access</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-1">Admin Login</h2>
                  <p className="text-[#a3aed0] text-sm">Security Operations & Analysis Hub</p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-6 flex-1">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email" className="text-[11px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1">Admin ID</Label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0075ff]" />
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="admin@bitsathy.ac.in"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        className="pl-12 h-14 bg-[#0b1437]/50 border-white/5 text-white placeholder:text-[#a3aed0]/30 rounded-2xl focus:ring-2 focus:ring-[#0075ff]/50 focus:border-[#0075ff] transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin-password" className="text-[11px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1">Secure Pin</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0075ff]" />
                      <Input
                        id="admin-password"
                        type={showAdminPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        className="pl-12 pr-12 h-14 bg-[#0b1437]/50 border-white/5 text-white placeholder:text-[#a3aed0]/30 rounded-2xl focus:ring-2 focus:ring-[#0075ff]/50 focus:border-[#0075ff] transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a3aed0] hover:text-white transition-colors"
                      >
                        {showAdminPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {adminError && (
                    <div className="p-4 rounded-xl bg-[#ee5d50]/10 border border-[#ee5d50]/20 text-[12px] text-[#ee5d50] flex items-start gap-2 animate-in fade-in duration-300">
                      <XCircle className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{adminError}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isAdminLoading}
                    className="w-full h-14 bg-white/5 hover:bg-[#0075ff] border border-white/10 hover:border-[#0075ff] text-white font-bold rounded-2xl shadow-xl transition-all active:scale-[0.98] group mt-4 flex items-center justify-center gap-2"
                  >
                    {isAdminLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        Verify Identity
                        <ShieldCheck className="h-4 w-4 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center">
                  <div className="flex items-center gap-2 text-[#a3aed0] text-[10px] uppercase font-bold tracking-wider bg-white/5 px-4 py-2 rounded-full border border-white/5">
                    <Activity className="h-3 w-3 text-[#0075ff]" />
                    Audit Logging Active
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-10 flex flex-col items-center gap-2 text-[#a3aed0]/40 text-[10px] font-bold uppercase tracking-widest">
           <div className="flex items-center gap-3">
            <span>Encrypted</span>
            <div className="h-1 w-1 rounded-full bg-white/10" />
            <span>Authorized Only</span>
            <div className="h-1 w-1 rounded-full bg-white/10" />
            <span>ISO 27001</span>
          </div>
        </div>
      </div>
    </div>
  );
}
