"use client";

import React, { useEffect, useState, useCallback } from "react";
import { DataTable } from "./DataTable";
import { columns } from "./Columns";
import StatsCards from "./StatsCards";
import { supabase } from "@/app/utils/supabase/client";
import { AlertCircle, Trophy, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContestRegistrationsPage() {
  const [registrations, setRegistrations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRegistrations = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: supabaseError } = await supabase
        .from("contest-registeration")
        .select("*")
        .order("created_at", { ascending: false });

      if (supabaseError) {
        throw supabaseError;
      }

      setRegistrations(data || []);
    } catch (err) {
      console.error("Error fetching contest registrations:", err);
      setError(
        err.message ||
          "Failed to load registrations from the contest-registeration table.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  return (
    <div className="p-6 md:p-8 max-w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Contest Registrations
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Trophy className="size-3" />
              Live Competitors
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Review, filter, export, and manage contestants registered via the
            contest countdown page.
          </p>
        </div>
      </div>

      {/* Stats Summary */}
      {/* <StatsCards data={registrations} /> */}

      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3 text-sm">
          <AlertCircle className="size-5 shrink-0" />
          <div className="flex-1">
            <p className="font-semibold">Unable to load registrations</p>
            <p className="text-xs opacity-90">{error}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchRegistrations}
            className="text-xs"
          >
            Retry
          </Button>
        </div>
      )}

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={registrations}
        isLoading={isLoading}
        onRefresh={fetchRegistrations}
      />
    </div>
  );
}
