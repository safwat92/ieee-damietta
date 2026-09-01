"use client";

import React, { useMemo } from "react";
import {
  Trophy,
  Users,
  Flame,
  Layers,
  Clock,
  TrendingUp,
  Award,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StatsCards({ data = [] }) {
  const stats = useMemo(() => {
    const total = data.length;

    // Track counts
    const trackMap = {};
    let last24hCount = 0;
    const now = new Date().getTime();
    const oneDayAgo = now - 24 * 60 * 60 * 1000;

    data.forEach((item) => {
      const t = item.track || "Unassigned";
      trackMap[t] = (trackMap[t] || 0) + 1;

      if (item.created_at) {
        const itemTime = new Date(item.created_at).getTime();
        if (itemTime >= oneDayAgo) {
          last24hCount += 1;
        }
      }
    });

    let topTrack = "—";
    let topTrackCount = 0;
    Object.entries(trackMap).forEach(([track, count]) => {
      if (count > topTrackCount) {
        topTrack = track;
        topTrackCount = count;
      }
    });

    const uniqueTracks = Object.keys(trackMap).length;

    return {
      total,
      topTrack,
      topTrackCount,
      uniqueTracks,
      last24hCount,
    };
  }, [data]);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total Registrations */}
      <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Total Contestants
          </CardTitle>
          <div className="flex size-8 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
            <Users className="size-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight text-foreground">
            {stats.total}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            All registered competitors
          </p>
        </CardContent>
      </Card>

      {/* Top Competitive Track */}
      <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Top Track
          </CardTitle>
          <div className="flex size-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
            <Trophy className="size-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div
            className="truncate text-xl font-bold tracking-tight text-foreground"
            title={stats.topTrack}
          >
            {stats.topTrack}
          </div>
          <p className="mt-1 text-xs text-amber-600 dark:text-amber-400 font-medium">
            {stats.topTrackCount} participant
            {stats.topTrackCount !== 1 ? "s" : ""}
          </p>
        </CardContent>
      </Card>

      {/* Active Tracks Count */}
      <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Active Tracks
          </CardTitle>
          <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
            <Layers className="size-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight text-foreground">
            {stats.uniqueTracks}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Disciplines with entries
          </p>
        </CardContent>
      </Card>

      {/* Recent Activity in 24h */}
      <Card className="rounded-2xl border-border/70 bg-card/80 shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Last 24 Hours
          </CardTitle>
          <div className="flex size-8 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
            <Flame className="size-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold tracking-tight text-foreground">
            +{stats.last24hCount}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Recent signups</p>
        </CardContent>
      </Card>
    </div>
  );
}
