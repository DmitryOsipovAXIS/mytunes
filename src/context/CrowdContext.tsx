import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getGuestById, SEED_SUBMITTED_IDS } from "@/data/mockGuests";
import type { GuestProfile } from "@/types/guest";
import { aggregateCrowd, type CrowdAnalytics } from "@/utils/aggregateCrowd";

type CrowdContextValue = {
  submittedGuests: GuestProfile[];
  analytics: CrowdAnalytics;
  lastSubmitted: GuestProfile | null;
  submitGuest: (guest: GuestProfile) => void;
  resetDemo: () => void;
};

const CrowdContext = createContext<CrowdContextValue | null>(null);

function seedGuests(): GuestProfile[] {
  return SEED_SUBMITTED_IDS.map((id) => getGuestById(id)).filter(
    (g): g is GuestProfile => Boolean(g),
  );
}

export function CrowdProvider({ children }: { children: ReactNode }) {
  const [submittedGuests, setSubmittedGuests] = useState<GuestProfile[]>(seedGuests);
  const [lastSubmitted, setLastSubmitted] = useState<GuestProfile | null>(null);

  const analytics = useMemo(
    () => aggregateCrowd(submittedGuests),
    [submittedGuests],
  );

  const submitGuest = useCallback((guest: GuestProfile) => {
    setSubmittedGuests((prev) => {
      if (prev.some((g) => g.id === guest.id)) return prev;
      return [...prev, guest];
    });
    setLastSubmitted(guest);
  }, []);

  const resetDemo = useCallback(() => {
    setSubmittedGuests(seedGuests());
    setLastSubmitted(null);
  }, []);

  const value = useMemo(
    () => ({
      submittedGuests,
      analytics,
      lastSubmitted,
      submitGuest,
      resetDemo,
    }),
    [submittedGuests, analytics, lastSubmitted, submitGuest, resetDemo],
  );

  return <CrowdContext.Provider value={value}>{children}</CrowdContext.Provider>;
}

export function useCrowd(): CrowdContextValue {
  const ctx = useContext(CrowdContext);
  if (!ctx) throw new Error("useCrowd must be used within CrowdProvider");
  return ctx;
}
