import { CopyOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import Sheet, { type ColumnType } from '@byte.n/antd-ext/Sheet';
import { Button, Space } from 'antd';
import React, { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}

const CustomOperatorColDemo = () => {
  const [data, setData] = useState<Product[]>([
    { id: '1', name: '笔记本电脑', price: 5999 },
    { id: '2', name: '机械键盘', price: 599 },
  ]);

  const columns: ColumnType<Product>[] = [
    {
      title: '产品名称',
      dataIndex: 'name',
      editable: true,
      width: 200,
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '价格',
      dataIndex: 'price',
      editable: true,
      width: 150,
      render: ({ value, onChange }) => <Sheet.InputNumber<number> value={value} onChange={onChange} />,
    },
    {
      type: 'operator',
      key: 'operator',
      title: '操作',
      width: 120,
      render: ({ record, rowIndex, actions: { insertRow, deleteRow } }) => {
        const rest: Partial<Product> = { ...record };
        delete rest.id;
        return (
          <Space size={4}>
            <Button type="text" size="small" icon={<PlusOutlined />} onClick={() => insertRow(rowIndex)} title="插入" />
            <Button
              type="text"
              size="small"
              icon={<CopyOutlined />}
              onClick={() => insertRow(rowIndex, rest)}
              title="复制"
            />
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => deleteRow(rowIndex)}
              title="删除"
            />
          </Space>
        );
      },
    },
  ];

  return (
    <Sheet<Product>
      rowKey="id"
      columns={columns}
      value={data}
      onChange={setData}
      createNewKey={() => Date.now().toString()}
    />
  );
};

export default CustomOperatorColDemo;
