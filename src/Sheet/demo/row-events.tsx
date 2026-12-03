import Sheet, { ColumnType } from '@byte.n/antd-ext/Sheet';
import { message } from 'antd';
import React, { useRef, useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
}

// 模拟单行保存接口
const updateRow = (record: Product) =>
  new Promise<void>((resolve) => {
    console.log('调用接口更新行:', record);
    setTimeout(resolve, 300);
  });

const RowEventsDemo = () => {
  const [data, setData] = useState<Product[]>([
    { id: '1', name: '笔记本电脑', price: 5999 },
    { id: '2', name: '机械键盘', price: 599 },
  ]);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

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
  ];

  // 同一行连续输入时按行防抖，停止输入 500ms 后只提交这一行
  const saveRow = (record: Product) => {
    clearTimeout(timers.current[record.id]);
    timers.current[record.id] = setTimeout(async () => {
      await updateRow(record);
      message.success(`已保存「${record.name}」`);
    }, 500);
  };

  return (
    <Sheet<Product>
      rowKey="id"
      columns={columns}
      value={data}
      onChange={setData}
      createNewKey={() => `new-${Date.now()}`}
      onRowChange={saveRow}
      onRowInsert={(record) => message.info(`新增行：${record.name || '未命名'}`)}
      onRowDelete={(record) => message.warning(`删除行：${record.name || '未命名'}`)}
    />
  );
};

export default RowEventsDemo;
