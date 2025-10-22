import type { UploadProps } from 'antd';

export type AccountBatchImportDrawerRef = {
  open: () => void;
  close: () => void;
};

export type AccountTemplateColumn = {
  title: string;
  example: string;
};

export type UploadConfig = {
  name: string;
  accept: string;
  action: string;
} & UploadProps;
