import { forwardRef, useImperativeHandle, useState } from 'react';
import { Button, Form, Modal, Space } from 'antd';
import DynamicForm from '@/components/DynamicForm';
import type { ParamsModalOpenParams, ParamsModalProps, ParamsModalRef } from './interface';
import { deserializeFormValues, serializeFormValues } from './utils';

/**
 * 参数配置弹窗组件
 * 用于显示和编辑动态表单参数
 */
const ParamsModal = forwardRef<ParamsModalRef, ParamsModalProps>(
  ({ mode, onOk, ...props }, ref) => {
    const [visible, setVisible] = useState(false);
    const [openParams, setOpenParams] = useState<ParamsModalOpenParams>({});
    const [form] = Form.useForm();

    useImperativeHandle(ref, () => ({
      open: (params: ParamsModalOpenParams) => {
        // 如果有初始值，进行反序列化处理

        setOpenParams(params);
        setVisible(true);
        // 重置表单
        form.resetFields();
        if (params.opts?.initialValues) {
          const deserializedValues = deserializeFormValues(
            params.opts.initialValues,
            params.jsonData,
          );
          form.setFieldsValue(deserializedValues);
        }
      },
    }));

    /**
     * 处理确认操作
     */
    const handleOk = async () => {
      try {
        const values = await form.validateFields();

        // 序列化表单值，处理账号字段转换
        const serializedValues = serializeFormValues(values, openParams.jsonData);

        onOk?.(serializedValues, openParams.opts?.rpaId);

        setVisible(false);
      } catch (error) {
        console.error('表单验证失败:', error);
      }
    };

    /**
     * 处理取消操作
     */
    const handleCancel = () => {
      setVisible(false);
    };

    // 根据模式确定按钮文本
    const okButtonText = mode === 'save' ? '确认' : '运行';

    return (
      <Modal
        title="参数配置"
        open={visible}
        onCancel={handleCancel}
        width={600}
        destroyOnHidden
        footer={
          <Space>
            <Button onClick={handleCancel}>取消</Button>
            <Button type="primary" onClick={handleOk}>
              {okButtonText}
            </Button>
          </Space>
        }
        {...props}
      >
        {visible && (
          <DynamicForm
            preserve
            form={form}
            layout="vertical"
            jsonData={openParams.jsonData}
            initialValues={openParams.opts?.initialValues}
            hint={openParams.opts?.hint}
          />
        )}
      </Modal>
    );
  },
);

ParamsModal.displayName = 'ParamsModal';

export default ParamsModal;
