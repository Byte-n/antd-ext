import Sheet, { type ColumnType } from '@byte.n/antd-ext/Sheet';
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

/** 演示数据列 render 通过 record 读取整行上下文。 */
const ComplexCellDemo = () => {
  const [data, setData] = useState<Employee[]>([
    { id: '1', name: '需求 A', department: 'frontend', owner: '' },
    { id: '2', name: '需求 B', department: 'backend', owner: '' },
  ]);

  const columns: ColumnType<Employee>[] = [
    {
      title: '名称',
      dataIndex: 'name',
      editable: true,
      width: 180,
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '部门',
      dataIndex: 'department',
      editable: true,
      width: 140,
      render: ({ value, onChange }) => (
        <Sheet.Select<Department> value={value} onChange={onChange} options={DEPARTMENT_OPTIONS} />
      ),
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      editable: true,
      width: 200,
      render: ({ value, onChange, record }) => (
        <Sheet.Select<string>
          value={value}
          onChange={onChange}
          options={OWNER_OPTIONS[record.department].map((owner) => ({ label: owner, value: owner }))}
          placeholder="请选择负责人"
        />
      ),
    },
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
