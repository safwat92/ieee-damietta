"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowUpDown, MoreHorizontal, Copy, UserCheck, Mail, ShieldAlert, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

const columnHelper = createColumnHelper();

function getInitials(name) {
  if (!name) return "U";
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  try {
    const d = new Date(dateStr);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(d);
  } catch (err) {
    return dateStr;
  }
}

export const columns = [
  columnHelper.accessor("username", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 data-[state=open]:bg-accent"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>User</span>
          <ArrowUpDown className="ml-2 size-3.5" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const username = row.getValue("username") || "Unnamed User";
      const profileImg = row.original.profile || "/images/anonymous-profile.jpg";
      const initials = getInitials(username);
      const userId = row.original.id;

      return (
        <div className="flex items-center gap-3">
          <Avatar className="size-9 border border-border/50 bg-muted">
            <AvatarImage
              src={profileImg}
              alt={username}
              className="object-cover"
              onError={(e) => {
                e.currentTarget.src = "/images/anonymous-profile.jpg";
              }}
            />
            <AvatarFallback className="bg-muted p-0">
              <img
                src="/images/anonymous-profile.jpg"
                alt="anonymous profile"
                className="size-full object-cover rounded-full"
              />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-foreground truncate text-sm">
              {username}
            </span>
            {userId && (
              <span className="text-xs text-muted-foreground font-mono truncate max-w-[140px]">
                {userId}
              </span>
            )}
          </div>
        </div>
      );
    },
  }),
  columnHelper.accessor("role", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 data-[state=open]:bg-accent"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>Role</span>
          <ArrowUpDown className="ml-2 size-3.5" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const role = (row.getValue("role") || "user").toLowerCase();

      let badgeVariant = "outline";
      let icon = <UserCheck className="size-3 mr-1" />;
      let customStyles = "bg-slate-500/10 text-slate-400 border-slate-500/20";

      if (role === "admin" || role === "administrator") {
        badgeVariant = "default";
        icon = <ShieldAlert className="size-3 mr-1" />;
        customStyles = "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 font-medium";
      } else if (role === "leader" || role === "head") {
        icon = <ShieldCheck className="size-3 mr-1" />;
        customStyles = "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30 font-medium";
      } else {
        customStyles = "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20";
      }

      return (
        <Badge variant={badgeVariant} className={`px-2 py-0.5 capitalize text-xs rounded-full border ${customStyles}`}>
          {icon}
          {role}
        </Badge>
      );
    },
  }),
  columnHelper.accessor("created_at", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 data-[state=open]:bg-accent"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>Joined Date</span>
          <ArrowUpDown className="ml-2 size-3.5" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const createdAt = row.getValue("created_at");
      return (
        <span className="text-sm text-muted-foreground font-medium">
          {formatDate(createdAt)}
        </span>
      );
    },
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row, table }) => {
      const user = row.original;
      const isAdmin = (user.role || "").toLowerCase() === "admin";

      const handleCopyId = () => {
        if (user.id) {
          navigator.clipboard.writeText(user.id);
          toast.success("User ID copied to clipboard!");
        }
      };

      const handleCopyName = () => {
        if (user.username) {
          navigator.clipboard.writeText(user.username);
          toast.success("Username copied to clipboard!");
        }
      };

      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="size-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={handleCopyId} className="cursor-pointer">
                <Copy className="mr-2 size-4" /> Copy User ID
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleCopyName} className="cursor-pointer">
                <Copy className="mr-2 size-4" /> Copy Username
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {isAdmin ? (
                <DropdownMenuItem
                  onClick={() => table.options.meta?.onToggleAdmin?.(user)}
                  className="cursor-pointer text-amber-600 dark:text-amber-400 font-medium"
                >
                  <ShieldCheck className="mr-2 size-4" /> Remove Admin Role
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  onClick={() => table.options.meta?.onToggleAdmin?.(user)}
                  className="cursor-pointer font-medium"
                >
                  <ShieldAlert className="mr-2 size-4" /> Make Admin
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => table.options.meta?.onDeleteUser?.(user)}
                className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
              >
                <UserCheck className="mr-2 size-4 text-destructive" /> Remove Account
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  }),
];

