import type { GuestProfile } from "@/types/guest";

/** All selectable guest personas — mock data only, no API. */
export const MOCK_GUESTS: GuestProfile[] = [
  {
    id: "emma",
    name: "Emma",
    avatar: "🎹",
    topArtists: ["The xx", "Bonobo", "Caribou", "Four Tet", "Tycho"],
    topTracks: ["Intro — The xx", " Kerala — Bonobo", "Odessa — Caribou"],
    genres: ["Indie", "Electronic", "Downtempo"],
    vibeTags: ["late-night", "introspective", "warm", "groovy"],
    metrics: {
      energy: 42,
      danceability: 55,
      familiarity: 62,
      discoveryOpenness: 78,
    },
  },
  {
    id: "lucas",
    name: "Lucas",
    avatar: "🪩",
    topArtists: ["Honey Dijon", "Black Coffee", "Folamour", "Peggy Gou", "Mochakk"],
    topTracks: ["La Danza — Mochakk", "It Makes You Forget — Folamour", "Starry Night — Peggy Gou"],
    genres: ["House", "Club", "Afro House"],
    vibeTags: ["energetic", "danceable", "peak-time", "uplifting"],
    metrics: {
      energy: 88,
      danceability: 92,
      familiarity: 58,
      discoveryOpenness: 44,
    },
  },
  {
    id: "sara",
    name: "Sara",
    avatar: "✨",
    topArtists: ["SZA", "Dua Lipa", "The Weeknd", "Victoria Monét", "Tems"],
    topTracks: ["Kill Bill — SZA", "Levitating — Dua Lipa", "Die For You — The Weeknd"],
    genres: ["Pop", "R&B", "Alt Pop"],
    vibeTags: ["singalong", "romantic", "groovy", "mainstream-friendly"],
    metrics: {
      energy: 64,
      danceability: 72,
      familiarity: 86,
      discoveryOpenness: 38,
    },
  },
  {
    id: "daniel",
    name: "Daniel",
    avatar: "🎤",
    topArtists: ["Kendrick Lamar", "JID", "Tyler, The Creator", "Little Simz", "Denzel Curry"],
    topTracks: ["HUMBLE. — Kendrick", "Surround Sound — JID", "See You Again — Tyler"],
    genres: ["Hip-Hop", "Rap", "Neo-Soul"],
    vibeTags: ["lyrical", "confident", "bass-heavy", "urban"],
    metrics: {
      energy: 76,
      danceability: 68,
      familiarity: 71,
      discoveryOpenness: 55,
    },
  },
  {
    id: "nina",
    name: "Nina",
    avatar: "🌙",
    topArtists: ["Róisín Murphy", "Yaeji", "Bicep", "Overmono", "Fred again.."],
    topTracks: ["Rumble — Skrillex & Fred again..", "Glue — Bicep", "Raingurl — Yaeji"],
    genres: ["Alt Dance", "UK Bass", "Electronica"],
    vibeTags: ["leftfield", "hypnotic", "danceable", "discovery"],
    metrics: {
      energy: 70,
      danceability: 80,
      familiarity: 48,
      discoveryOpenness: 88,
    },
  },
];

/** Pre-seeded “already in the room” guests so the DJ view feels alive on first load. */
export const SEED_SUBMITTED_IDS: string[] = ["lucas", "sara"];

export function getGuestById(id: string): GuestProfile | undefined {
  return MOCK_GUESTS.find((g) => g.id === id);
}
