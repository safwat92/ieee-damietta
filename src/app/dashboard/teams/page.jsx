"use client";

import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "@/app/utils/supabase/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Crown, Users, RefreshCw, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function MemberDetails({ data, isLeader = false }) {
  if (!data) {
    return <span className="text-muted-foreground text-xs italic">—</span>;
  }

  const name = data.name;
  const email = data.email;
  const track = data.track;
  const phone = data.phone;

  return (
    <div className="flex flex-col gap-0.5 py-1">
      <div className="flex items-center gap-1.5 font-medium text-sm text-foreground">
        {isLeader && <Crown className="size-3.5 text-amber-500 shrink-0" />}
        <span>{name || email || "Unknown"}</span>
      </div>

      {name && email && (
        <span className="text-xs text-muted-foreground font-mono">{email}</span>
      )}

      <div className="flex items-center gap-2 mt-0.5">
        {track && (
          <span className="inline-block rounded bg-sky-500/10 dark:bg-sky-400/10 px-1.5 py-0.5 text-[11px] font-semibold text-sky-600 dark:text-sky-400">
            {track}
          </span>
        )}
        {phone && (
          <span className="text-[11px] text-muted-foreground">{phone}</span>
        )}
      </div>
    </div>
  );
}

export default function DashboardTeamsPage() {
  const [teams, setTeams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTeams = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      // 1. Try relational query via Supabase PostgREST foreign key
      const { data: relData, error: relError } = await supabase
        .from("contest-teams")
        .select(`
          *,
          leader_info:contest-registeration!leader(*),
          member1_info:contest-registeration!member1(*),
          member2_info:contest-registeration!member2(*)
        `)
        .order("created_at", { ascending: false });

      if (!relError && relData) {
        const formatted = relData.map((t) => ({
          id: t.id,
          createdAt: t.created_at,
          leader: t.leader_info || (t.leader ? { email: t.leader } : null),
          member1: t.member1_info || (t.member1 ? { email: t.member1 } : null),
          member2: t.member2_info || (t.member2 ? { email: t.member2 } : null),
        }));
        setTeams(formatted);
        return;
      }

      // 2. Fallback: Fetch both tables and join by email or id
      const [teamsRes, regRes] = await Promise.all([
        supabase
          .from("contest-teams")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase.from("contest-registeration").select("*"),
      ]);

      if (teamsRes.error) {
        throw teamsRes.error;
      }

      const registrations = regRes.data || [];
      const regMap = new Map();

      registrations.forEach((r) => {
        if (r.email) regMap.set(r.email.trim().toLowerCase(), r);
        if (r.id) regMap.set(String(r.id), r);
      });

      const getMemberData = (val) => {
        if (!val) return null;
        const key = typeof val === "string" ? val.trim().toLowerCase() : String(val);
        return regMap.get(key) || { email: val };
      };

      const combined = (teamsRes.data || []).map((t) => ({
        id: t.id,
        createdAt: t.created_at,
        leader: getMemberData(t.leader),
        member1: getMemberData(t.member1),
        member2: getMemberData(t.member2),
      }));

      setTeams(combined);
    } catch (err) {
      console.error("Error fetching contest teams:", err);
      setError(err.message || "Failed to load teams from database.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeams();
  }, [fetchTeams]);

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-full">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Contest Teams
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Users className="size-3" />
              {teams.length} Teams
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Registered contest teams with member details from contest registrations.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={fetchTeams}
          disabled={isLoading}
          className="w-fit"
        >
          <RefreshCw className={`size-3.5 mr-1.5 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{error}</span>
          </div>
          <Button variant="outline" size="sm" onClick={fetchTeams}>
            Try Again
          </Button>
        </div>
      )}

      {/* Simple Table */}
      <div className="rounded-xl border bg-card shadow-xs overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">#</TableHead>
              <TableHead>Leader</TableHead>
              <TableHead>Member 1</TableHead>
              <TableHead>Member 2</TableHead>
              <TableHead className="w-36 text-right">Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="size-4 animate-spin text-muted-foreground" />
                    <span>Loading teams...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : teams.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                  No teams registered yet.
                </TableCell>
              </TableRow>
            ) : (
              teams.map((team, index) => (
                <TableRow key={team.id || index}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {index + 1}
                  </TableCell>
                  <TableCell>
                    <MemberDetails data={team.leader} isLeader={true} />
                  </TableCell>
                  <TableCell>
                    <MemberDetails data={team.member1} />
                  </TableCell>
                  <TableCell>
                    <MemberDetails data={team.member2} />
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground whitespace-nowrap">
                    {team.createdAt
                      ? new Date(team.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "—"}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
