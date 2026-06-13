import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, X } from "lucide-react";

interface TourStep {
  id: string;
  targetId: string;
  title: string;
  description: string;
  position: "top" | "bottom" | "left" | "right";
}

const tourSteps: TourStep[] = [
  {
    id: "focus-timer",
    targetId: "nav-focus-timer",
    title: "Focus Timer",
    description: "Start your study sessions with our Pomodoro-style timer",
    position: "bottom",
  },
  {
    id: "dashboard",
    targetId: "nav-dashboard",
    title: "Dashboard",
    description: "View your progress, stats, and daily overview",
    position: "bottom",
  },
  {
    id: "leaderboard",
    targetId: "nav-leaderboard",
    title: "Leaderboard",
    description: "See how you rank compared to other students",
    position: "bottom",
  },
  {
    id: "notes",
    targetId: "nav-notes",
    title: "Notes Library",
    description: "Browse, create, and share study notes",
    position: "bottom",
  },
  {
    id: "achievements",
    targetId: "nav-achievements",
    title: "Achievements",
    description: "Track your accomplishments and earn badges",
    position: "bottom",
  },
  {
    id: "calendar",
    targetId: "nav-calendar",
    title: "Calendar",
    description: "Plan your study schedule and track streaks",
    position: "bottom",
  },
  {
    id: "shop",
    targetId: "nav-shop",
    title: "Shop",
    description: "Spend your XP on frames, themes, and badges",
    position: "bottom",
  },
  {
    id: "profile",
    targetId: "nav-profile",
    title: "Profile",
    description: "View and edit your profile and settings",
    position: "bottom",
  },
];

const TourOverlay = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);

  useEffect(() => {
    // Check if user has seen the tour
    const tourSeen = localStorage.getItem("estia_tour_seen");
    if (!tourSeen) {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    if (isVisible) {
      setHasCompleted(false);
    }
  }, [isVisible]);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    setIsVisible(false);
    setHasCompleted(true);
    localStorage.setItem("estia_tour_seen", "true");
  };

  const handleSkip = () => {
    setIsVisible(false);
    localStorage.setItem("estia_tour_seen", "true");
  };

  const handleClickOutside = () => {
    // Dismiss all arrows when clicking outside
    setIsVisible(false);
    localStorage.setItem("estia_tour_seen", "true");
  };

  if (!isVisible || hasCompleted) return null;

  const step = tourSteps[currentStep];
  const progress = ((currentStep + 1) / tourSteps.length) * 100;

  return (
    <>
      {/* Backdrop to capture clicks outside */}
      <div
        className="fixed inset-0 z-[9998] bg-black/20"
        onClick={handleClickOutside}
      />

      {/* Arrow pointing to target */}
      <div
        className="fixed z-[9999] animate-bounce"
        style={{
          top: "calc(4rem + 8px)",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          className="text-primary drop-shadow-lg"
        >
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Tour Card - Centered on screen */}
      <div
        className="fixed z-[9999] bg-card border border-border rounded-xl shadow-2xl p-6 max-w-sm animate-in fade-in zoom-in duration-300"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleSkip}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-muted rounded-full mb-4">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step Counter */}
        <p className="text-xs text-muted-foreground mb-2">
          Step {currentStep + 1} of {tourSteps.length}
        </p>

        {/* Title */}
        <h3 className="text-lg font-bold mb-2">{step.title}</h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4">
          {step.description}
        </p>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSkip}
            className="text-muted-foreground"
          >
            Skip
          </Button>

          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
              >
                Previous
              </Button>
            )}
            <Button size="sm" onClick={handleNext} className="gap-1">
              {currentStep === tourSteps.length - 1 ? "Finish" : "Next"}
              {currentStep !== tourSteps.length - 1 && (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TourOverlay;

