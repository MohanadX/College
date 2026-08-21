"use client";

import { Check } from "lucide-react";
import { useCompareList } from "@/hooks/useCompareList";

type CompareCheckboxProps = {
  collegeId: string;
  collegeName: string;
};

export function CompareCheckbox({
  collegeId,
  collegeName,
}: CompareCheckboxProps) {
  const { selectedIds, toggleCollege, maxSelectedIds } = useCompareList();
  const isSelected = selectedIds.includes(collegeId);
  const isDisabled = !isSelected && selectedIds.length >= maxSelectedIds;

  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-base)_90%,transparent)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent-primary)] focus-within:ring-2 focus-within:ring-[var(--border-focus)]">
      <span className="relative grid h-4 w-4 place-items-center rounded border border-[var(--border-default)] bg-[var(--bg-base)]">
        <input
          type="checkbox"
          checked={isSelected}
          disabled={isDisabled}
          onChange={() => toggleCollege(collegeId)}
          aria-label={`Compare ${collegeName}`}
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
        <Check
          aria-hidden="true"
          className="h-3 w-3 text-[var(--accent-primary)] opacity-0 peer-checked:opacity-100"
        />
      </span>
      Compare
    </label>
  );
}
