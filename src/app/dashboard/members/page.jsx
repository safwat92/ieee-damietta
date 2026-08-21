"use client";

import React, { useEffect, useState, useCallback } from "react";
import { DataTable } from "./DataTable";
import { columns } from "./Columns";
import { supabase } from "@/app/utils/supabase/client";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MembersPage() {
  const [profiles, setProfiles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfiles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: supabaseError } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (supabaseError) {
        throw supabaseError;
      }

      setProfiles(data || []);
    } catch (err) {
      console.error("Error fetching profiles:", err);
      setError(err.message || "Failed to load members profiles from Supabase.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfiles();
  }, [fetchProfiles]);


  return (
    <div className="p-6 md:p-8 max-w-full space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Members Directory
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage, filter, and review registered IEEE community members.
          </p>
        </div>
      </div>


      {/* Error Alert */}
      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3 text-sm">
          <AlertCircle className="size-5 shrink-0" />
          <div className="flex-1">{error}</div>
          <Button variant="outline" size="sm" onClick={fetchProfiles} className="text-xs">
            Retry
          </Button>
        </div>
      )}

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={profiles}
        isLoading={isLoading}
        onRefresh={fetchProfiles}
      />
    </div>
  );
}

