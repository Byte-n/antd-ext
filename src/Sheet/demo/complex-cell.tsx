import Sheet, { type ColumnType, useSheetCell } from '@byte.n/antd-ext/Sheet';
import { Typography } from 'antd';
import React, { useState } from 'react';

type Department = 'frontend' | 'backend';

interface Employee {
  id: string;
  name: string;
  department: Department;
  owner: string;
}

const OWNER_OPTIONS: Record<Department, string[]> = {
  frontend: ['张三', '李四'],
  backend: ['王五', '赵六'],
};

const DEPARTMENT_OPTIONS = [
  { label: '前端', value: 'frontend' },
  { label: '后端', value: 'backend' },
];

/** 通过 useSheetCell 读取当前行，负责人选项随部门变化。 */
function OwnerCell({ value, onChange }: { value?: string; onChange?: (value?: string) => void }) {
  const { record } = useSheetCell<Employee>();
  const options = record ? OWNER_OPTIONS[record.department].map((owner) => ({ label: owner, value: owner })) : [];

  return (
    <Sheet.Select
      value={value}
      options={options}
      placeholder="请选择负责人"
      style={{ width: '100%' }}
      onChange={onChange}
    />
  );
}

/** 演示单元格组件通过 useSheetCell 获取整行上下文。 */
const ComplexCellDemo = () => {
  const [data, setData] = useState<Employee[]>([
    { id: '1', name: '需求 A', department: 'frontend', owner: '' },
    { id: '2', name: '需求 B', department: 'backend', owner: '' },
  ]);

  const columns: ColumnType<Employee>[] = [
    Sheet.col(Sheet.Input, {
      title: '名称',
      dataIndex: 'name',
      width: 180,
    }),
    Sheet.col(Sheet.Select, {
      title: '部门',
      dataIndex: 'department',
      width: 140,
      componentProps: { options: DEPARTMENT_OPTIONS },
    }),
    Sheet.col(OwnerCell, {
      title: '负责人',
      dataIndex: 'owner',
      width: 200,
    }),
  ];

  return (
    <div>
      <Sheet<Employee>
        rowKey="id"
        size="small"
        columns={columns}
        value={data}
        onChange={setData}
        createNewKey={() => Date.now().toString()}
        pagination={false}
      />
      <Typography.Paragraph style={{ marginTop: 16 }}>
        切换部门后，负责人单元格的候选项会随当前行更新。
      </Typography.Paragraph>
    </div>
  );
};

export default ComplexCellDemo;
