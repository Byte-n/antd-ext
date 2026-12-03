import Sheet, { type ColumnType } from '@byte.n/antd-ext/Sheet';
import { Radio, Space } from 'antd';
import React, { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const SizeAlignDemo = () => {
  const [size, setSize] = useState<'small' | 'middle' | 'large'>('middle');
  const [data, setData] = useState<Product[]>([
    { id: '1', name: '商品A', price: 99.99, stock: 100 },
    { id: '2', name: '商品B', price: 199.99, stock: 50 },
  ]);

  const columns: ColumnType<Product>[] = [
    {
      title: '商品名称',
      dataIndex: 'name',
      editable: true,
      width: 200,
      align: 'start',
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '价格',
      dataIndex: 'price',
      editable: true,
      width: 150,
      align: 'end',
      render: ({ value, onChange }) => (
        <Sheet.InputNumber<number>
          value={value}
          onChange={onChange}
          precision={2}
          formatter={(input) => `¥ ${input}`}
          parser={(input) => input?.replace(/¥\s?/g, '') as any}
        />
      ),
    },
    {
      title: '库存',
      dataIndex: 'stock',
      editable: true,
      width: 120,
      align: 'center',
      render: ({ value, onChange }) => <Sheet.InputNumber<number> value={value} onChange={onChange} min={0} />,
    },
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <span>表格尺寸：</span>
        <Radio.Group value={size} onChange={(e) => setSize(e.target.value)}>
          <Radio.Button value="small">Small</Radio.Button>
          <Radio.Button value="middle">Middle</Radio.Button>
          <Radio.Button value="large">Large</Radio.Button>
        </Radio.Group>
      </Space>
      <Sheet<Product>
        rowKey="id"
        columns={columns}
        value={data}
        onChange={setData}
        createNewKey={() => Date.now().toString()}
        size={size}
      />
    </div>
  );
};

export default SizeAlignDemo;
