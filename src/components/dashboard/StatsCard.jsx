'use client';

import { cn } from '@/utils/helpers';

const accentMap = {
  brand:   'text-surface-50 border-surface-800',
  success: 'text-success-500 border-surface-800',
  warning: 'text-warning-500 border-surface-800',
  danger:  'text-danger-500 border-surface-800',
};

export default function StatsCard({ icon: Icon, label, value, accent = 'brand' }) {
  return (
    <div
      className={cn(
        'rounded-xl border bg-surface-900 text-surface-50 shadow-sm p-6',
        accentMap[accent]
      )}
    >
      <div className="flex flex-row items-center justify-between space-y-0 pb-2">
        <h3 className="tracking-tight text-sm font-medium text-surface-400">{label}</h3>
        {Icon && <Icon className="h-4 w-4 text-surface-500" />}
      </div>
      <div className="text-2xl font-bold">{value ?? '—'}</div>
    </div>
  );
}
