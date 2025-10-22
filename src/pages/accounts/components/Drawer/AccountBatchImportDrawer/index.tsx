import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import { Button, Drawer, message, Spin, Upload } from 'antd';
import * as XLSX from 'xlsx';
import { syncPasswordList } from '@/services/account';
import type { ResponseData } from '@/types';
import type { AccountBatchImportDrawerRef } from './types';

const AccountBatchImportDrawer = forwardRef<AccountBatchImportDrawerRef, { onSuccess: () => void }>(
  (props, ref) => {
    const [visible, setVisible] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    const handleDownload = () => {
      setIsDownloading(true);
      setTimeout(() => {
        setIsDownloading(false);
      }, 2000);
    };

    // 检查xls是否包含必要字段名
    const checkXls = (file: File) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result;

          const workbook = XLSX.read(content, { type: 'buffer' });
          if (!workbook || !workbook.SheetNames.length) {
            reject('模板格式错误');
            return;
          }
          // 获取第一个工作表
          const worksheet = workbook.Sheets[workbook.SheetNames[0] as string];
          if (!worksheet) {
            reject('模板格式错误');
            return;
          }
          const xlsxData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

          const headers = xlsxData?.[1] as string[];
          const requiredFields = [
            '店铺名称',
            '账号分组名称',
            '平台分类',
            '账号',
            '密码',
            '手机号',
            '账号描述',
          ];

          const missingFields = requiredFields.filter((field) => !headers.includes(field));
          if (missingFields.length > 0) {
            reject(missingFields);
            return;
          }
          resolve(true);
        };
        reader.readAsArrayBuffer(file);
      });
    };

    // const { co_id = '' } = window.Droplet.app.getUser();
    const uploadProps = {
      name: 'file',
      accept: '.xlsx,.xls',
      customRequest: async (options: any) => {
        const { file, onSuccess, onError } = options;
        const formData = new FormData();
        formData.append('file', file);

        const isPass = await checkXls(file).catch((missingFields) => {
          const err = `格式错误，请下载最新模版。缺少字段：${missingFields?.join(',')}`;
          onError(err);
          message.error(err);
        });

        if (!isPass) {
          return;
        }

        try {
          const res: ResponseData = await syncPasswordList(formData);
          if (res.code === 0) {
            message.success(`${file.name} 上传成功`);
            setVisible(false);
            props.onSuccess();
          } else {
            message.error((res.result as string) || '上传失败');
            onError(res.result);
          }
        } catch (error) {
          onError(error);
          message.error(`${file.name} 上传失败`);
        }
      },
    };

    return (
      <Drawer
        title="批量导入账号"
        placement="right"
        onClose={() => setVisible(false)}
        open={visible}
        width={800}
        destroyOnHidden
      >
        <Spin spinning={isDownloading}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Upload {...uploadProps} maxCount={1}>
              <Button icon={<UploadOutlined />}>批量导入账号</Button>
            </Upload>

            <div style={{ color: '#666', fontSize: '14px' }}>
              <p>说明：</p>
              <ul style={{ lineHeight: 1.7 }}>
                <li>仅支持 .xlsx、.xls 格式的文件</li>
                <li>请先下载模板，按照模板格式填写数据</li>
                <li>单次最多可导入 1000 条数据</li>
                <li>
                  <a
                    href="https://juxieyun.oss-cn-hangzhou.aliyuncs.com/front-static/password_templates.xlsx"
                    onClick={handleDownload}
                  >
                    点击下载
                  </a>
                  导入模板
                  {/* 没有模板？
                  <a onClick={handleDownloadTemplate}>{isDownloading ? '下载中...' : '点击下载'}</a> */}
                </li>
              </ul>
            </div>
          </div>
        </Spin>
      </Drawer>
    );
  },
);

AccountBatchImportDrawer.displayName = 'AccountBatchImportDrawer';

export default AccountBatchImportDrawer;
