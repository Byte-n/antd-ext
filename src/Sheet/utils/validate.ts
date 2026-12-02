import Schema, { ValidateError } from '@rc-component/async-validator';
import { Rule } from '@rc-component/async-validator/es';
import { AsyncValidationError } from '@rc-component/async-validator/es/util';
import type { AnyObject } from 'antd/es/_util/type';
import type { ColumnType, DataColumnType } from '../types';

export interface ValidateDataParams<RecordType extends AnyObject = AnyObject> {
  newValue: RecordType[];
  columns: ColumnType<RecordType>[];
  setCellStatus: (status: Record<number, Record<number, string>>) => void;
}

export async function validateData<RecordType extends AnyObject = AnyObject>(
  params: ValidateDataParams<RecordType>,
): Promise<AsyncValidationError | undefined> {
  const { newValue, columns, setCellStatus } = params;
  const newErrorStatus = {} as Record<number, Record<number, string>>;

  const descriptor: Record<string, { rule: Rule; idx: number }> = {};

  columns.forEach((column, colIndex) => {
    const col = column as DataColumnType<any, any>;
    if (!col.rule) {
      return;
    }
    descriptor[col.dataIndex as string] = { rule: col.rule, idx: colIndex };
  });

  if (Object.keys(descriptor).length === 0) {
    setCellStatus(newErrorStatus);
    return;
  }

  const errors: ValidateInfo[] = [];
  const ruleKeys = Object.keys(descriptor);
  const hasValue = (v: unknown) => v !== undefined && v !== null && v !== '';

  for (let rowIndex = 0; rowIndex < newValue.length; rowIndex++) {
    const row = newValue[rowIndex];
    // 整行没有任何已填写的数据（如刚插入、还没有输入内容的空行）时不参与校验。
    // 一旦该行填写了任意一个规则列，就按规则列完整校验：
    // 未填写的必填字段同样会报错，而不是只校验已填写的那一列。
    const touched = ruleKeys.some((k) => hasValue(row[k]));
    if (!touched) {
      continue;
    }
    for (const [k, v] of Object.entries(descriptor)) {
      try {
        await new Schema({ [k]: v.rule }).validate(row, { suppressWarning: true, suppressValidatorError: true });
      } catch (error: any) {
        console.warn('sheet validate error:', rowIndex, { ...error });
        if (error instanceof AsyncValidationError) {
          error.errors.forEach((err: ValidateError) => {
            if (!newErrorStatus[v.idx]) {
              newErrorStatus[v.idx] = {};
            }
            newErrorStatus[v.idx][rowIndex] = err.message!;
            errors.push({
              row: rowIndex,
              column: err.field!,
              message: err.message!,
              fieldValue: err.fieldValue,
            });
          });
          continue;
        }
        throw error;
      }
    }
  }
  setCellStatus(newErrorStatus);
  if (errors.length) {
    throw new SheetValidateError('ValidateError', errors);
  }
}

export interface ValidateInfo {
  row: number;
  column: string;
  message: string;
  fieldValue: string;
}

export class SheetValidateError extends Error {
  errors: ValidateInfo[];

  constructor(message: string, errors: ValidateInfo[]) {
    super(message);
    this.errors = errors;
  }
}
