import Sheet, { ColumnType } from '@byte.n/antd-ext/Sheet';
import React, { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

const OperatorDemo = () => {
  const [data, setData] = useState<User[]>([
    { id: '1', name: '王芳', email: 'wang@example.com' },
    { id: '2', name: '赵敏', email: 'zhao@example.com' },
  ]);

  const columns: ColumnType<User>[] = [
    { type: 'operator', key: 'operator', title: '操作', width: 100 },
    {
      title: '姓名',
      dataIndex: 'name',
      editable: true,
      width: 150,
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      editable: true,
      width: 200,
      rule: { type: 'email', message: '请输入正确的邮箱格式' },
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
  ];

  return (
    <Sheet<User>
      rowKey="id"
      columns={columns}
      value={data}
      onChange={setData}
      createNewKey={() => Date.now().toString()}
    />
  );
};

export default OperatorDemo;
