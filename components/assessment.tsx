"use client";

import { useState } from "react";
import { Shield, ArrowLeft, ArrowRight, CheckCircle, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { assessmentQuestions, categories, calculateResults } from "@/lib/assessment-data";
import { cn } from "@/lib/utils";

interface AssessmentProps {
  onComplete: (results: {
    overallScore: number;
    riskLevel: "low" | "medium" | "high";
    categoryScores: Record<string, number>;
    answers: Record<string, string>;
  }) => void;
  onBack: () => void;
}

export function Assessment({ onComplete, onBack }: AssessmentProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const currentQuestion = assessmentQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessmentQuestions.length) * 100;

  const handleNext = () => {
    if (selectedAnswer) {
      const newAnswers = { ...answers, [currentQuestion.id]: selectedAnswer };
      setAnswers(newAnswers);

      if (currentQuestionIndex < assessmentQuestions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(answers[assessmentQuestions[currentQuestionIndex + 1]?.id] || null);
      } else {
        // Assessment complete
        const results = calculateResults(newAnswers);
        onComplete(results);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIndex);
      setSelectedAnswer(answers[assessmentQuestions[prevIndex]?.id] || null);
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      scenario: "Scenario-Based",
      behavior: "Behavior-Based",
      configuration: "Configuration-Based",
      decision: "Decision-Based",
    };
    return labels[type] || type;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      scenario: "bg-[#7551ff]/20 text-[#7551ff] border-[#7551ff]/30",
      behavior: "bg-[#4318ff]/20 text-[#4318ff] border-[#4318ff]/30",
      configuration: "bg-[#0075ff]/20 text-[#0075ff] border-[#0075ff]/30",
      decision: "bg-[#ffb547]/20 text-[#ffb547] border-[#ffb547]/30",
    };
    return colors[type] || "bg-[#1b254b] text-[#a3aed0] border-white/10";
  };

  return (
    <div className="min-h-screen bg-[#0b1437] text-white">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#0b1437]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-[#a3aed0] hover:text-white transition-colors group"
              >
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                <span className="text-sm font-medium">Exit Assessment</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#4318ff] to-[#0075ff] flex items-center justify-center shadow-lg shadow-[#4318ff]/20">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-bold text-white">
                Ransom<span className="text-[#0075ff]">Aware</span>
              </span>
            </div>
            <div className="text-sm font-medium text-[#a3aed0]">
              <span className="text-white">{currentQuestionIndex + 1}</span>
              <span className="mx-1">/</span>
              <span>{assessmentQuestions.length}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Progress & Categories */}
      <div className="border-b border-white/5 bg-[#111c44]/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-6 mb-6">
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-[#a3aed0] uppercase tracking-wider">Overall Progress</span>
                <span className="text-xs font-bold text-white">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-[#1b254b] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#4318ff] to-[#0075ff] transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => {
              const categoryQuestions = assessmentQuestions.filter((q) => q.category === category);
              const answeredCount = categoryQuestions.filter((q) => answers[q.id]).length;
              const isComplete = answeredCount === categoryQuestions.length;
              const isCurrent = currentQuestion.category === category;

              return (
                <div
                  key={category}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all duration-300",
                    isCurrent
                      ? "border-[#4318ff] bg-[#4318ff]/10 text-white shadow-lg shadow-[#4318ff]/10"
                      : isComplete
                        ? "border-[#01b574]/30 bg-[#01b574]/10 text-[#01b574]"
                        : "border-white/5 bg-[#1b254b] text-[#a3aed0] opacity-60 hover:opacity-100"
                  )}
                >
                  {isComplete ? (
                    <CheckCircle className="h-3.5 w-3.5" />
                  ) : (
                    <div className={cn("h-1.5 w-1.5 rounded-full", isCurrent ? "bg-[#4318ff]" : "bg-[#a3aed0]/30")} />
                  )}
                  <span>{category}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Question Area */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="animate-slide-in-up">
            {/* Type Badge */}
            <div className="mb-6">
              <span className={cn(
                "inline-flex items-center px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border",
                getTypeColor(currentQuestion.type)
              )}>
                {getTypeLabel(currentQuestion.type)}
              </span>
            </div>

            {/* Question Text */}
            <h2 className="text-3xl font-extrabold text-white mb-4 leading-tight">
              {currentQuestion.question}
            </h2>
            {currentQuestion.description && (
              <p className="text-[#a3aed0] mb-10 text-lg leading-relaxed">{currentQuestion.description}</p>
            )}

            {/* Options */}
            <RadioGroup
              value={selectedAnswer || ""}
              onValueChange={setSelectedAnswer}
              className="space-y-4"
            >
              {currentQuestion.options.map((option) => (
                <div key={option.value}>
                  <Label
                    htmlFor={option.value}
                    className={cn(
                      "group flex items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-300",
                      selectedAnswer === option.value
                        ? "border-[#4318ff] bg-[#4318ff]/10 ring-1 ring-[#4318ff]/20"
                        : "border-white/5 bg-[#111c44] hover:border-white/10 hover:bg-[#1b254b]"
                    )}
                  >
                    <div className={cn(
                      "h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                      selectedAnswer === option.value
                        ? "border-[#4318ff] bg-[#4318ff]"
                        : "border-white/10"
                    )}>
                      {selectedAnswer === option.value && (
                        <div className="h-2 w-2 rounded-full bg-white shadow-sm" />
                      )}
                    </div>
                    <RadioGroupItem
                      value={option.value}
                      id={option.value}
                      className="sr-only"
                    />
                    <div className="flex-1">
                      <span className={cn(
                        "text-base font-semibold transition-colors duration-300",
                        selectedAnswer === option.value ? "text-white" : "text-[#a3aed0] group-hover:text-white"
                      )}>
                        {option.label}
                      </span>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-16 pt-10 border-t border-white/5">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="h-12 px-8 rounded-2xl border-white/10 bg-[#1b254b] text-[#a3aed0] hover:bg-[#111c44] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={!selectedAnswer}
                className="h-12 px-10 rounded-2xl bg-gradient-to-r from-[#4318ff] to-[#0075ff] text-white font-bold shadow-lg shadow-[#4318ff]/30 hover:opacity-90 disabled:opacity-50 disabled:pointer-events-none transition-all"
              >
                {currentQuestionIndex === assessmentQuestions.length - 1
                  ? "Complete Assessment"
                  : "Next Question"}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
            
            <div className="mt-10 flex items-center justify-center gap-2 text-[#a3aed0]/50">
              <HelpCircle className="h-4 w-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Confidential Secure Assessment</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
