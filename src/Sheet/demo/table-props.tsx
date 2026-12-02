import Sheet, { ColumnType } from '@byte.n/antd-ext/Sheet';
import { Tag, Typography } from 'antd';
import React, { useState } from 'react';

interface Order {
  id: string;
  name: string;
  amount: number;
  status: 'pending' | 'paid' | 'closed';
}

const STATUS_COLOR: Record<Order['status'], string> = {
  pending: 'gold',
  paid: 'green',
  closed: 'default',
};

function StatusCell({ value }: { value?: Order['status'] }) {
  return value ? <Tag color={STATUS_COLOR[value]}>{value}</Tag> : null;
}

/** 演示透传 antd Table 的 scroll、pagination、onRow、rowClassName 等属性。 */
const TablePropsDemo = () => {
  const [data, setData] = useState<Order[]>(
    Array.from({ length: 20 }, (_, index) => ({
      id: String(index + 1),
      name: `订单 ${index + 1}`,
      amount: (index + 1) * 100,
      status: (['pending', 'paid', 'closed'] as const)[index % 3],
    })),
  );
  const [activeId, setActiveId] = useState<string>();

  const columns: ColumnType<Order>[] = [
    {
      title: '名称',
      dataIndex: 'name',
      width: 180,
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '金额',
      dataIndex: 'amount',
      width: 120,
      render: ({ value, onChange }) => <Sheet.InputNumber value={value} onChange={onChange} />,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: ({ value }) => <StatusCell value={value} />,
    },
  ];

  return (
    <div>
      <Sheet<Order>
        rowKey="id"
        size="small"
        columns={columns}
        value={data}
        onChange={setData}
        createNewKey={() => Date.now().toString()}
        pagination={{ pageSize: 8 }}
        scroll={{ y: 240 }}
        rowClassName={(record) => (record.id === activeId ? 'ant-table-row-selected' : '')}
        onRow={(record) => ({
          style: { cursor: 'pointer' },
          onClick: () => setActiveId(record.id),
        })}
      />
      <Typography.Paragraph style={{ marginTop: 16 }}>当前选中行：{activeId ?? '无'}</Typography.Paragraph>
    </div>
  );
};

export default TablePropsDemo;
