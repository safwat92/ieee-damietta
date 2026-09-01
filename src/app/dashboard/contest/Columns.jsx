"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import {
  ArrowUpDown,
  MoreHorizontal,
  Copy,
  Mail,
  Phone,
  Trash2,
  Cpu,
  Layers,
  Code2,
  Box,
  Zap,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";

const columnHelper = createColumnHelper();

function getInitials(name) {
  if (!name) return "C";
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
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch (err) {
    return dateStr;
  }
}

function getTrackBadgeStyle(trackName) {
  const lower = (trackName || "").toLowerCase();
  if (
    lower.includes("micro") ||
    lower.includes("embedded") ||
    lower.includes("electronic") ||
    lower.includes("automation")
  ) {
    return {
      className:
        "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
      icon: <Cpu className="size-3 mr-1" />,
    };
  }
  if (
    lower.includes("solid") ||
    lower.includes("ansys") ||
    lower.includes("design") ||
    lower.includes("mps")
  ) {
    return {
      className:
        "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
      icon: <Box className="size-3 mr-1" />,
    };
  }
  if (
    lower.includes("cp") ||
    lower.includes("programm") ||
    lower.includes("cs")
  ) {
    return {
      className:
        "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
      icon: <Code2 className="size-3 mr-1" />,
    };
  }
  return {
    className: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
    icon: <Layers className="size-3 mr-1" />,
  };
}

export const columns = [
  columnHelper.accessor("id", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-xs font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>ID</span>
          <ArrowUpDown className="ml-1.5 size-3" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const id = row.getValue("id");
      return (
        <span className="font-mono text-xs font-semibold text-muted-foreground">
          #{id}
        </span>
      );
    },
  }),

  columnHelper.accessor("name", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-xs font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>Participant</span>
          <ArrowUpDown className="ml-1.5 size-3" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const name = row.getValue("name") || "Unnamed Participant";
      const initials = getInitials(name);

      return (
        <div className="flex items-center gap-3">
          <Avatar className="size-8 border border-border/50 bg-primary/10 text-primary font-bold text-xs">
            <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-foreground truncate text-sm">
              {name}
            </span>
          </div>
        </div>
      );
    },
  }),

  columnHelper.accessor("email", {
    header: "Email Address",
    cell: ({ row }) => {
      const email = row.getValue("email") || "—";
      return (
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground group">
          <Mail className="size-3.5 shrink-0 text-sky-500/70" />
          <a
            href={`mailto:${email}`}
            className="truncate hover:text-foreground hover:underline transition-colors"
          >
            {email}
          </a>
        </div>
      );
    },
  }),

  columnHelper.accessor("phone", {
    header: "Phone Number",
    cell: ({ row }) => {
      const phone = row.getValue("phone") || "—";
      const cleanPhone = String(phone).replace(/\s+/g, "");

      return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="size-3.5 shrink-0 text-emerald-500/70" />
          <a
            href={`tel:${cleanPhone}`}
            className="font-mono text-xs hover:text-foreground hover:underline transition-colors"
          >
            {phone}
          </a>
        </div>
      );
    },
  }),

  columnHelper.accessor("track", {
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-xs font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>Track</span>
          <ArrowUpDown className="ml-1.5 size-3" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const track = row.getValue("track") || "General Track";
      const style = getTrackBadgeStyle(track);

      return (
        <Badge
          variant="outline"
          className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${style.className}`}
        >
          {style.icon}
          <span className="truncate max-w-[160px]">{track}</span>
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
          className="-ml-3 h-8 text-xs font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <span>Registration Time</span>
          <ArrowUpDown className="ml-1.5 size-3" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const createdAt = row.getValue("created_at");
      return (
        <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">
          {formatDate(createdAt)}
        </span>
      );
    },
  }),

  columnHelper.display({
    id: "actions",
    cell: ({ row, table }) => {
      const participant = row.original;
      const cleanPhone = String(participant.phone || "").replace(/[^0-9]/g, "");

      const handleCopy = (text, label) => {
        if (text) {
          navigator.clipboard.writeText(text);
          toast.success(`${label} copied to clipboard!`);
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
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Participant Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => handleCopy(participant.name, "Name")}
                className="cursor-pointer text-xs"
              >
                <Copy className="mr-2 size-3.5" /> Copy Full Name
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleCopy(participant.email, "Email")}
                className="cursor-pointer text-xs"
              >
                <Mail className="mr-2 size-3.5" /> Copy Email Address
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleCopy(participant.phone, "Phone")}
                className="cursor-pointer text-xs"
              >
                <Phone className="mr-2 size-3.5" /> Copy Phone Number
              </DropdownMenuItem>

              {cleanPhone && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer text-xs text-emerald-600 dark:text-emerald-400"
                  >
                    <a
                      href={`https://wa.me/${cleanPhone.startsWith("0") ? `2${cleanPhone}` : cleanPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 size-3.5" /> Chat on
                      WhatsApp
                    </a>
                  </DropdownMenuItem>
                </>
              )}

              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() =>
                  table.options.meta?.onDeleteRegistration?.(participant)
                }
                className="cursor-pointer text-xs text-destructive focus:text-destructive focus:bg-destructive/10"
              >
                <Trash2 className="mr-2 size-3.5 text-destructive" /> Delete
                Registration
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  }),
];
