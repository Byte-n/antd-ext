import Sheet, { ColumnType, SheetRef } from '@byte.n/antd-ext/Sheet';
import { Button, message, Space } from 'antd';
import React, { useRef, useState } from 'react';

interface Employee {
  id: string;
  name: string;
  age: number;
  email: string;
  salary: number;
}

const ValidationDemo = () => {
  const sheetRef = useRef<SheetRef<Employee>>(null);
  const [data, setData] = useState<Employee[]>([
    { id: '1', name: '张三', age: 28, email: 'zhangsan@example.com', salary: 8000 },
    { id: '2', name: '', age: 0, email: 'invalid-email', salary: -100 },
  ]);

  const columns: ColumnType<Employee>[] = [
    {
      title: '姓名',
      dataIndex: 'name',
      editable: true,
      width: 120,
      rule: {
        required: true,
        min: 2,
        max: 20,
        message: '姓名为必填项，长度2-20个字符',
      },
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '年龄',
      dataIndex: 'age',
      editable: true,
      width: 100,
      rule: {
        required: true,
        type: 'number',
        min: 18,
        max: 65,
        message: '年龄必须在18-65之间',
      },
      render: ({ value, onChange }) => (
        <Sheet.InputNumber<number> value={value} onChange={onChange} min={18} max={65} />
      ),
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      editable: true,
      width: 200,
      rule: {
        required: true,
        type: 'email',
        message: '请输入正确的邮箱格式',
      },
      render: ({ value, onChange }) => <Sheet.Input value={value} onChange={onChange} />,
    },
    {
      title: '薪资',
      dataIndex: 'salary',
      editable: true,
      width: 120,
      rule: {
        required: true,
        type: 'number',
        min: 0,
        message: '薪资必须大于0',
      },
      render: ({ value, onChange }) => (
        <Sheet.InputNumber<number>
          value={value}
          onChange={onChange}
          min={0}
          precision={2}
          formatter={(input) => `¥ ${input}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          parser={(input) => input?.replace(/¥\s?|(,*)/g, '') as any}
        />
      ),
    },
  ];

  const handleValidate = async () => {
    try {
      const validData = await sheetRef.current?.validate();
      message.success('验证通过！');
      console.log('验证通过的数据:', validData);
    } catch (error) {
      message.error('验证失败，请检查错误信息');
      console.error('验证错误:', error);
    }
  };

  return (
    <div>
      <Sheet<Employee>
        ref={sheetRef}
        rowKey="id"
        columns={columns}
        value={data}
        onChange={setData}
        createNewKey={() => Date.now().toString()}
        validateTooltip={{
          color: 'red',
          placement: 'topLeft',
        }}
      />
      <Space style={{ marginTop: 16 }}>
        <Button type="primary" onClick={handleValidate}>
          验证所有数据
        </Button>
        <Button onClick={() => sheetRef.current?.insertRow(0)}>在第一行前插入</Button>
        <Button onClick={() => sheetRef.current?.deleteRow(0)} danger>
          删除第一行
        </Button>
      </Space>
    </div>
  );
};

export default ValidationDemo;
