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
    Sheet.col(Sheet.Input, {
      title: '产品名称',
      dataIndex: 'name',
      width: 200,
    }),
    Sheet.col(Sheet.InputNumber<number>, {
      title: '价格',
      dataIndex: 'price',
      width: 150,
    }),
    {
      type: 'operator',
      key: 'operator',
      title: '操作',
      width: 120,
      render: (record, index, { insertRow, deleteRow }) => {
        const rest: Partial<Product> = { ...record };
        delete rest.id;
        return (
          <Space size={4}>
            <Button type="text" size="small" icon={<PlusOutlined />} onClick={() => insertRow(index)} title="插入" />
            <Button
              type="text"
              size="small"
              icon={<CopyOutlined />}
              onClick={() => insertRow(index, rest)}
              title="复制"
            />
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => deleteRow(index)}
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
