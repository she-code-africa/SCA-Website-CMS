

"use client";

import * as React from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { TableShell } from "@/components/templates/table-shell";
import { TableFrame } from "@/components/templates/table-frame";

import { TablePagination } from "@/features/stem-a-girl/shared/table-pagination";

import { getCourses } from "@/features/stem-a-girl/courses/api";

import { getParticipants, exportParticipants } from "../api";

import {
  DEFAULT_PARTICIPANT_FILTERS,
  type ParticipantFilters,
} from "../report-types";

import {
  buildParticipantParams,
  downloadParticipantCsv,
} from "../report-utils";

import { ParticipantFilterBar } from "../components/participant-filter-bar";
import { ParticipantsTable } from "../components/participants-table";

import {
  MobileParticipantCard,
  MobileParticipantSkeletonCard,
} from "../components/mobile-participant-card";

const PAGE_SIZE = 10;

export default function ParticipantPage() {
  const [filters, setFilters] = React.useState<ParticipantFilters>(
    DEFAULT_PARTICIPANT_FILTERS,
  );

  const [page, setPage] = React.useState(1);

  // ─── Prepare backend filters ──────────────────────

  const filterParams = React.useMemo(
    () => buildParticipantParams(filters),
    [filters],
  );

  const invalidDateRange =
    filters.enrolled === "custom" &&
    !!filters.dateFrom &&
    !!filters.dateTo &&
    filters.dateFrom > filters.dateTo;

  const queryParams = React.useMemo(
    () => ({
      ...filterParams,
      page,
      limit: PAGE_SIZE,
    }),
    [filterParams, page],
  );

  // ─── Fetch participants ───────────────────────────

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["participants", queryParams],
    queryFn: () => getParticipants(queryParams),
    enabled: !invalidDateRange,
    staleTime: 30_000,
    retry: false,
  });

  // ─── Fetch real courses for the course filter ─────

  const coursesQuery = useQuery({
    queryKey: ["participant-course-options"],
    queryFn: getCourses,
    staleTime: 60_000,
  });

  const courseOptions = React.useMemo(
    () =>
      (coursesQuery.data ?? [])
        .filter((course) => !!course._id)
        .map((course) => ({
          value: course._id,
          label: course.title,
        })),
    [coursesQuery.data],
  );

  // ─── Backend pagination ───────────────────────────

  const participants = invalidDateRange ? [] : (data?.participants ?? []);

  const totalParticipants = invalidDateRange
    ? 0
    : (data?.pagination.total ?? 0);

  const totalPages = Math.max(1, data?.pagination.pages ?? 1);

  const currentPage = Math.min(page, totalPages);

  React.useEffect(() => {
    if (data && page > totalPages) {
      setPage(totalPages);
    }
  }, [data, page, totalPages]);

  // ─── Filters ──────────────────────────────────────

  const changeFilters = (next: ParticipantFilters) => {
    setFilters(next);
    setPage(1);
  };

  // ─── Export ───────────────────────────────────────

  const exportMut = useMutation({
    mutationFn: () => exportParticipants(filterParams),

    onSuccess: (blob) => {
      downloadParticipantCsv(blob);

      toast.success("Participants exported successfully");
    },

    onError: () => {
      toast.error("Could not export participants");
    },
  });

  const handleExport = () => {
    if (invalidDateRange || exportMut.isPending) {
      return;
    }

    exportMut.mutate();
  };

  return (
    <TableShell
      title="Participants"
      description="Manage and track registered learners across STEM programmes."
      right={
        <div className="text-sm text-muted-foreground">
          {isLoading ? "Loading…" : `${totalParticipants} participant(s)`}
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <ParticipantFilterBar
            value={filters}
            onChange={changeFilters}
            onReset={() => changeFilters(DEFAULT_PARTICIPANT_FILTERS)}
            onExport={handleExport}
            courseOptions={courseOptions}
            coursesLoading={coursesQuery.isLoading}
            isExporting={exportMut.isPending}
            exportDisabled={
              isLoading ||
              isFetching ||
              isError ||
              invalidDateRange ||
              totalParticipants === 0 ||
              exportMut.isPending
            }
          />
        </div>

        {invalidDateRange && (
          <p className="text-sm text-destructive">
            The start date cannot be after the end date.
          </p>
        )}

        <div className="flex justify-end">
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPrevious={() => setPage(Math.max(1, currentPage - 1))}
            onNext={() => setPage(Math.min(totalPages, currentPage + 1))}
            isLoading={isLoading || isFetching}
          />
        </div>

        {/* Mobile */}

        <div className="grid gap-3 md:hidden">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <MobileParticipantSkeletonCard key={i} />
            ))
          ) : isError ? (
            <div className="text-center text-red-500">
              Failed to load participants
            </div>
          ) : participants.length ? (
            participants.map((participant) => (
              <MobileParticipantCard
                key={participant.learnerId}
                participant={participant}
              />
            ))
          ) : (
            <div className="text-center text-muted-foreground">
              No participants found
            </div>
          )}
        </div>

        {/* Desktop */}

        <div className="hidden md:block">
          <TableFrame>
            <ParticipantsTable
              rows={participants}
              isLoading={isLoading}
              isError={isError}
            />
          </TableFrame>
        </div>
      </div>
    </TableShell>
  );
}
