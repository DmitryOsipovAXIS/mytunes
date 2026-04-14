import type { GuestProfile } from "@/types/guest";

export type RankedItem = { name: string; count: number };

export type CrowdAnalytics = {
  guestCount: number;
  topArtists: RankedItem[];
  topGenres: RankedItem[];
  dominantVibeTags: RankedItem[];
  avgEnergy: number;
  avgDanceability: number;
  avgFamiliarity: number;
  avgDiscoveryOpenness: number;
  crowdSummary: string;
  setDirection: string;
  suggestedTracks: string[];
};

function countFrequency(items: string[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const item of items) {
    const key = item.trim();
    if (!key) continue;
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return map;
}

function toRanked(map: Map<string, number>, limit: number): RankedItem[] {
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit);
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.round(values.reduce((s, v) => s + v, 0) / values.length);
}

/**
 * Deterministic aggregation of submitted guest profiles for the DJ dashboard.
 */
export function aggregateCrowd(guests: GuestProfile[]): CrowdAnalytics {
  if (guests.length === 0) {
    return {
      guestCount: 0,
      topArtists: [],
      topGenres: [],
      dominantVibeTags: [],
      avgEnergy: 0,
      avgDanceability: 0,
      avgFamiliarity: 0,
      avgDiscoveryOpenness: 0,
      crowdSummary: "No one has joined yet. Share the link and watch the room fill in.",
      setDirection: "Start with a versatile warm-up while guests tap in.",
      suggestedTracks: [],
    };
  }

  const artistMap = new Map<string, number>();
  const genreMap = new Map<string, number>();
  const vibeMap = new Map<string, number>();

  for (const g of guests) {
    for (const a of g.topArtists) {
      const n = a.trim();
      if (n) artistMap.set(n, (artistMap.get(n) ?? 0) + 1);
    }
    for (const genre of g.genres) {
      const n = genre.trim();
      if (n) genreMap.set(n, (genreMap.get(n) ?? 0) + 1);
    }
    for (const tag of g.vibeTags) {
      const n = tag.trim().toLowerCase();
      if (n) vibeMap.set(n, (vibeMap.get(n) ?? 0) + 1);
    }
  }

  const topGenres = toRanked(genreMap, 6);
  const topArtists = toRanked(artistMap, 8);
  const dominantVibeTags = toRanked(vibeMap, 8);

  const avgEnergy = average(guests.map((g) => g.metrics.energy));
  const avgDanceability = average(guests.map((g) => g.metrics.danceability));
  const avgFamiliarity = average(guests.map((g) => g.metrics.familiarity));
  const avgDiscoveryOpenness = average(guests.map((g) => g.metrics.discoveryOpenness));

  const leadGenre = topGenres[0]?.name ?? "mixed";
  const topVibe = dominantVibeTags[0]?.name ?? "balanced";

  const crowdSummary =
    guests.length === 1
      ? `One guest in the room leans ${leadGenre.toLowerCase()} with a ${topVibe} edge — build the set around their signal and let the crowd layer on.`
      : `${guests.length} guests are shaping the room: strongest pull toward ${leadGenre.toLowerCase()}, with a ${topVibe} undertone across the group.`;

  let setDirection: string;
  if (avgDanceability >= 78 && avgEnergy >= 70) {
    setDirection = "Lean into high-motion grooves and peak-time energy — the floor wants to move.";
  } else if (avgDiscoveryOpenness >= 72) {
    setDirection = "Blend a few leftfield picks with recognizable anchors — curiosity is high, trust is earned in layers.";
  } else if (avgFamiliarity >= 75) {
    setDirection = "Prioritize singalong moments and big melodic hooks — familiarity wins tonight.";
  } else if (avgEnergy <= 50) {
    setDirection = "Keep dynamics warm and spacious; build tension slowly before any big drops.";
  } else {
    setDirection = "Ride the middle: alternate crowd-pleasers with one bold curveball each segment.";
  }

  const trackMap = countFrequency(guests.flatMap((g) => g.topTracks));
  const suggestedTracks = [...trackMap.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 6)
    .map((t) => t.name);

  return {
    guestCount: guests.length,
    topArtists,
    topGenres,
    dominantVibeTags,
    avgEnergy,
    avgDanceability,
    avgFamiliarity,
    avgDiscoveryOpenness,
    crowdSummary,
    setDirection,
    suggestedTracks,
  };
}
