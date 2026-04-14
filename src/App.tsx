import { useCallback, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AppShell } from "@/components/AppShell";
import { PageTransition } from "@/components/PageTransition";
import { CrowdProvider } from "@/context/CrowdContext";
import { DjDashboardPage } from "@/pages/DjDashboardPage";
import { GuestJoinPage } from "@/pages/GuestJoinPage";
import { LandingPage } from "@/pages/LandingPage";
import { SuccessPage } from "@/pages/SuccessPage";
import type { GuestProfile } from "@/types/guest";

type AppMode = "guest" | "dj";
type GuestStep = "landing" | "pick" | "success";

function AppRoutes() {
  const [mode, setMode] = useState<AppMode>("guest");
  const [guestStep, setGuestStep] = useState<GuestStep>("landing");
  const [selectedGuest, setSelectedGuest] = useState<GuestProfile | null>(null);

  const goDj = useCallback(() => {
    setMode("dj");
    setGuestStep("landing");
    setSelectedGuest(null);
  }, []);

  const goGuestLanding = useCallback(() => {
    setMode("guest");
    setGuestStep("landing");
    setSelectedGuest(null);
  }, []);

  const handleModeChange = useCallback((m: AppMode) => {
    setMode(m);
    setSelectedGuest(null);
    if (m === "guest") setGuestStep("landing");
  }, []);

  const screenKey =
    mode === "dj"
      ? "dj"
      : guestStep === "landing"
        ? "landing"
        : guestStep === "pick"
          ? selectedGuest
            ? `profile-${selectedGuest.id}`
            : "pick"
          : "success";

  return (
    <AppShell header={<AppHeader mode={mode} onModeChange={handleModeChange} />}>
      <PageTransition screenKey={screenKey}>
        {mode === "dj" ? (
          <DjDashboardPage onBack={goGuestLanding} />
        ) : guestStep === "landing" ? (
          <LandingPage
            onJoinGuest={() => setGuestStep("pick")}
            onOpenDj={goDj}
          />
        ) : guestStep === "pick" ? (
          <GuestJoinPage
            selected={selectedGuest}
            onSelect={setSelectedGuest}
            onExitToWelcome={() => {
              setGuestStep("landing");
              setSelectedGuest(null);
            }}
            onDeselect={() => setSelectedGuest(null)}
            onSent={() => setGuestStep("success")}
          />
        ) : (
          <SuccessPage onViewDj={goDj} onHome={goGuestLanding} />
        )}
      </PageTransition>
    </AppShell>
  );
}

export default function App() {
  return (
    <CrowdProvider>
      <AppRoutes />
    </CrowdProvider>
  );
}
