import { RecordType } from '@/types';

interface BadgeProps {
  type: RecordType;
}

export function Badge({ type }: BadgeProps) {
  if (type === 'income') {
    return (
      <span className="inline-flex items-center rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-400 ring-1 ring-green-500/20">
        Income
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-red-500/10 px-2.5 py-0.5 text-xs font-medium text-red-400 ring-1 ring-red-500/20">
      Expense
    </span>
  );
}
