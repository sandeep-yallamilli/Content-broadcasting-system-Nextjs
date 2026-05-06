'use client';

import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import { formatDate, truncate, getScheduleStatus } from '@/utils/helpers';

export default function ContentTable({ data = [], onRowClick, showTeacher = false, actions }) {
  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (val) => (
        <span className="font-medium text-white">{truncate(val, 40)}</span>
      ),
    },
    {
      key: 'subject',
      label: 'Subject',
      render: (val) => <span className="text-surface-300">{val}</span>,
    },
    ...(showTeacher
      ? [
          {
            key: 'teacherName',
            label: 'Teacher',
            render: (val) => <span className="text-surface-300">{val || '—'}</span>,
          },
        ]
      : []),
    {
      key: 'status',
      label: 'Status',
      render: (val, row) => {
        const schedule = getScheduleStatus(row);
        return (
          <div className="flex flex-col gap-1">
            <Badge status={val} />
            {schedule && <Badge status={schedule} variant="info" dot={false} className="text-[10px] py-0 px-1.5 h-auto w-fit" />}
          </div>
        );
      },
    },
    {
      key: 'startTime',
      label: 'Start',
      render: (val) => <span className="text-xs text-surface-400">{formatDate(val)}</span>,
    },
    {
      key: 'endTime',
      label: 'End',
      render: (val) => <span className="text-xs text-surface-400">{formatDate(val)}</span>,
    },
    ...(actions
      ? [
          {
            key: '_actions',
            label: 'Actions',
            render: (_, row) => actions(row),
          },
        ]
      : []),
  ];

  return (
    <Table
      columns={columns}
      data={data}
      onRowClick={onRowClick}
      emptyMessage="No content found"
    />
  );
}
