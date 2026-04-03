'use client';

import { RecordFilters } from '@/types';
import { CATEGORIES, RECORD_TYPES } from '@/schemas/recordSchema';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface FilterBarProps {
  filters: RecordFilters;
  onChange: (filters: RecordFilters) => void;
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  function update(patch: Partial<RecordFilters>) {
    onChange({ ...filters, ...patch, page: 1 });
  }

  function reset() {
    onChange({ page: 1, limit: 20 });
  }

  const hasActiveFilters =
    filters.type || filters.category || filters.startDate || filters.endDate || filters.search;

  return (
    <div className="grid w-full gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(0,0.8fr))_auto]">
      <div className="md:col-span-2 xl:col-span-1">
        <Input
          placeholder="Search description..."
          value={filters.search ?? ''}
          onChange={(e) => update({ search: e.target.value })}
        />
      </div>

      <div>
        <Select
          value={filters.type ?? ''}
          onChange={(e) => update({ type: e.target.value as RecordFilters['type'] })}
        >
          <option value="">All types</option>
          {RECORD_TYPES.map((t) => (
            <option key={t} value={t} className="capitalize">
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Select
          value={filters.category ?? ''}
          onChange={(e) =>
            update({ category: e.target.value as RecordFilters['category'] })
          }
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c} className="capitalize">
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Input
          type="date"
          value={filters.startDate ?? ''}
          onChange={(e) => update({ startDate: e.target.value })}
          placeholder="From"
        />
      </div>

      <div>
        <Input
          type="date"
          value={filters.endDate ?? ''}
          onChange={(e) => update({ endDate: e.target.value })}
          placeholder="To"
        />
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={reset} className="justify-center">
          Clear filters
        </Button>
      )}
    </div>
  );
}
