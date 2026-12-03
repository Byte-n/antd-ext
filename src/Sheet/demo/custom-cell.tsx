import Sheet, { type ColumnType } from '@byte.n/antd-ext/Sheet';
import React, { useState } from 'react';

interface Task {
  id: string;
  name: string;
  completed: boolean;
  category: string;
}

const CustomCellDemo = () => {
  const [data, setData] = useState<Task[]>([
    { id: '1', name: '完成需求文档', completed: false, category: 'development' },
    { id: '2', name: '代码审查', completed: true, category: 'review' },
  ]);

  const columns: ColumnType<Task>[] = [
    {
      title: '任务名称',
      dataIndex: 'name',
      editable: true,
      width: 200,
      rule: { required: true, message: '请输入任务名称' },
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '已完成',
      dataIndex: 'completed',
      editable: true,
      width: 80,
      align: 'center',
      render: ({ value, onChange }) => <Sheet.CheckBox value={value} onChange={onChange} />,
    },
    {
      title: '类别',
      dataIndex: 'category',
      editable: true,
      width: 150,
      render: ({ value, onChange }) => (
        <Sheet.Select<string>
          value={value}
          onChange={onChange}
          options={[
            { label: '开发', value: 'development' },
            { label: '审查', value: 'review' },
            { label: '测试', value: 'testing' },
            { label: '部署', value: 'deployment' },
          ]}
        />
      ),
    },
  ];

  return (
    <Sheet<Task>
      rowKey="id"
      columns={columns}
      value={data}
      onChange={setData}
      createNewKey={() => Date.now().toString()}
    />
  );
};

export default CustomCellDemo;
