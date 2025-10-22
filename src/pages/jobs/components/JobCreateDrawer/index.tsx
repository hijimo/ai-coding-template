// @ts-nocheck
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { PlusOutlined } from '@ant-design/icons';
import type { ActionType } from '@ant-design/pro-components';
import {
  Button,
  Checkbox,
  Col,
  Drawer,
  Form,
  Input,
  InputNumber,
  message,
  Popconfirm,
  Radio,
  Row,
  Select,
  Space,
  Switch,
  type DrawerProps,
} from 'antd';
import { produce } from 'immer';
import { values as _values } from 'lodash-es';
import CommonTable from '@/components/CommonTable';
import OptionMenu from '@/components/CommonTable/OptionMenu';
import {
  AccountTreeSelect,
  type AccountTreeSelectRef,
} from '@/components/DataSelect/AccountTreeSelect';
import { DeviceSelect } from '@/components/DataSelect/DeviceSelect';
import { useJobSave } from '@/hooks/services/job';
import { useGetRpaDetail } from '@/hooks/services/rpa';
import ParamsModal, { type ParamsModalRef } from '@/pages/jobs/components/ParamsModal';
import {
  formatFormDataToPostData,
  formatJobToJobFormData,
} from '@/pages/jobs/components/utils/index';
import { addTaskColumns as tableColumns } from '@/configurify/columns/jobsColumns';
import {
  DayOptions,
  SchedulePeriodEnum,
  SchedulePeriodOptions,
  TaskRunMode,
  TaskRunModeDesc2,
  WeeklyOptions,
} from '@/enums';
import { getTipsText } from '@/utils/schedule';
import type { RPAListResponseData } from '@/types/rpa';
import type { Job, JobFormData, OptionType } from '@/types';
import RPASelectDrawer from '../RPASelectDrawer';
import styles from './index.module.css';

type OpenOption = {
  triggerType: TaskRunMode;
};
export type JobCreateDrawerRef = {
  open: (data?: Job, opts?: OpenOption) => void;
  close: () => void;
  onSuccess?: () => void;
};

const getNoArgsRpaList = (
  rpaListRPAList: RPAListResponseData[],
  argsMap: Record<string, unknown>,
) => {
  return rpaListRPAList.filter((it) => !argsMap[it._id]);
};

const JobCreateDrawer = forwardRef<JobCreateDrawerRef, DrawerProps & { onSuccess?: () => void }>(
  (props: DrawerProps & { onSuccess?: () => void }, ref) => {
    const accountSelectRef = useRef<AccountTreeSelectRef>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [rpaSelectOpen, setRpaSelectOpen] = useState(false);
    const [selectedRPAs, setSelectedRPAs] = useState<RPAListResponseData[]>([]);
    const [form] = Form.useForm();
    const actionRef = useRef<ActionType>(null);

    const rpaArgsValueRef = useRef<Record<string, unknown>>({});
    const paramsModalRef = useRef<ParamsModalRef>(null);

    const { mutateAsync, isPending: isPostJobLoading } = useJobSave();

    const { mutateAsync: fetchRpaDetail } = useGetRpaDetail();

    const cancel = () => {
      setIsOpen(false);
      form.resetFields();
      rpaArgsValueRef.current = {};
      setSelectedRPAs([]);
    };

    useImperativeHandle(ref, () => ({
      open: (data?: Job, opts?: OpenOption) => {
        const { triggerType = TaskRunMode.Scheduled } = opts || {};
        if (data) {
          setTimeout(() => {
            form.setFieldsValue(
              formatJobToJobFormData({
                ...data,
              }),
            );
          }, 300);

          setSelectedRPAs([
            {
              _id: data.robotId,
              name_cn: data.robotName || '--',
            },
          ]);
          rpaArgsValueRef.current = {
            [data.robotId]: JSON.parse(data.args || ''),
          };
        } else {
          setTimeout(() => {
            form.setFieldsValue({
              triggerType,
            });
          }, 300);
        }
        setIsOpen(true);
      },
      close: () => {
        cancel();
      },
    }));

    // const isEdit = !!form.getFieldValue('id');
    const isEdit = false;

    const handleSubmit = (values: JobFormData) => {
      if (!selectedRPAs || !selectedRPAs.length) {
        message.error('请先添加机器人');
        return;
      }
      const noArgsList = getNoArgsRpaList(selectedRPAs, rpaArgsValueRef.current);
      if (noArgsList.length > 0) {
        message.error(`${noArgsList[0]?.name_cn} 没有配置参数。`);
        return;
      }

      const robotId = (selectedRPAs[0] as RPAListResponseData)._id;
      const args = rpaArgsValueRef.current[robotId];

      const newArgs = formatFormDataToPostData(values);

      mutateAsync({
        data: {
          ...newArgs,
          robotId,
          args: JSON.stringify(args),
        },
      }).then(() => {
        cancel();
        props.onSuccess?.();
      });
    };
    const initialValues = {
      _period: SchedulePeriodEnum.Day,
      _hours: 15,
      _minutes: 30,
      enabled: true,
    };
    // 处理RPA选择确认
    const handleRPASelectConfirm = (rpas: RPAListResponseData[]) => {
      setSelectedRPAs(rpas);
      setRpaSelectOpen(false);
    };

    /**
     * 参数配置完毕
     */
    const handleArgsConfig = (values: unknown, rpaId?: string) => {
      rpaArgsValueRef.current = {
        ...rpaArgsValueRef.current,
        [rpaId as string]: values,
      };
      actionRef.current?.reload();
    };

    const handleAccountTreeSelect = () => {
      rpaArgsValueRef.current = {};
      actionRef.current?.reload();
    };
    // 处理行编辑（配置参数）
    const handleConfig = useCallback(
      (record: RPAListResponseData) => {
        const ids = form.getFieldValue('accountIds');
        if (!ids || !ids.length) {
          message.info('请选择账运行账号');
          return;
        }
        fetchRpaDetail(record._id).then((res) => {
          if (res.result) {
            const accountIds = accountSelectRef.current?.getAccountIdListByIds(
              form.getFieldValue('accountIds'),
            );

            let formInitialValues: Record<string, unknown>;

            const format = (a?: string[]) => a?.map((i: string) => ({ account_id: i }));

            if (rpaArgsValueRef.current[record._id]) {
              formInitialValues = rpaArgsValueRef.current[record._id] as Record<string, unknown>;
              if ('account' in formInitialValues) {
                formInitialValues.account = format(accountIds);
              }
            } else {
              formInitialValues = { account: format(accountIds) };
            }

            paramsModalRef.current?.open({
              jsonData: res.result?.flow?.definition?.properties?.input,
              opts: {
                hint: res.result.hint,
                rpaId: record._id,
                initialValues: formInitialValues,
              },
            });
          }
        });
      },
      [fetchRpaDetail, form],
    );

    const handleRemove = useCallback((r) => {
      // 从选中的RPA列表中移除指定的RPA
      setSelectedRPAs((prev) => prev.filter((rpa) => rpa._id !== r._id));

      // 从参数配置中移除对应的RPA参数
      if (rpaArgsValueRef.current[r._id]) {
        delete rpaArgsValueRef.current[r._id];
      }

      // 刷新表格显示
      actionRef.current?.reload();
    }, []);

    const columns = useMemo(() => {
      return _values(
        produce(tableColumns, (draft) => {
          draft.option!.render = (_, jobRecord) => {
            const typedRecord = jobRecord as RPAListResponseData;
            return (
              <OptionMenu>
                <a key="params" onClick={() => handleConfig(typedRecord)}>
                  {rpaArgsValueRef.current?.[typedRecord._id] ? '已配置' : '配置参数'}
                </a>
                <Popconfirm
                  title="您确定要删除该机器人吗?"
                  onConfirm={() => {
                    handleRemove?.(jobRecord);
                  }}
                >
                  <a>删除</a>
                </Popconfirm>
              </OptionMenu>
            );
          };
        }),
      );
    }, [handleConfig, handleRemove]);
    return (
      <Drawer
        title={isEdit ? '任务编辑' : '创建任务'}
        open={isOpen}
        onClose={() => cancel()}
        width={800}
        className={styles.drawer || ''}
        {...props}
        destroyOnHidden
      >
        <Form
          form={form}
          initialValues={initialValues}
          layout="horizontal"
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 16 }}
          requiredMark
          preserve={false}
          onFinish={handleSubmit}
          onFinishFailed={(errorInfo) => {
            message.error(errorInfo.errorFields?.[0]?.errors?.[0]);
          }}
        >
          {/* <Descriptions title="运行配置" className={styles.title || ''} /> */}
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
          <Form.Item name="sendNow" hidden>
            <Switch />
          </Form.Item>

          <Form.Item
            label="任务名称"
            name="remark"
            rules={[{ required: true, message: '请输入任务名称' }]}
          >
            <Input placeholder="请输入任务名称" />
          </Form.Item>

          {/* 用于存放 账号 id 数组 */}
          <Form.Item
            label="运行账号"
            name="accountIds"
            rules={[{ required: true, message: '请选择运行账号' }]}
          >
            <AccountTreeSelect
              ref={accountSelectRef}
              onChange={handleAccountTreeSelect}
              valueKey="id"
              placeholder="请选择运行账号"
              multiple
            />
          </Form.Item>

          <Form.Item
            label="运行设备"
            name="deviceId"
            rules={[{ required: true, message: '请选择运行设备' }]}
          >
            <DeviceSelect placeholder="请选择运行设备" />
          </Form.Item>
          <Form.Item label="是否启用" name="enabled">
            <Switch unCheckedChildren="禁用" checkedChildren="启用" />
          </Form.Item>
          <Form.Item
            name="triggerType"
            label="触发方式"
            rules={[
              {
                required: true,
                type: 'number',
                message: '触发方式',
              },
            ]}
          >
            <Radio.Group>
              {Object.values(TaskRunModeDesc2).map((item) => (
                <Radio value={item.value} key={item.value}>
                  {item.label}
                </Radio>
              ))}
            </Radio.Group>
          </Form.Item>

          <Form.Item noStyle dependencies={['triggerType']}>
            {({ getFieldValue: getFieldValue1 }) => {
              if (getFieldValue1('triggerType') === TaskRunMode.Scheduled) {
                return (
                  <>
                    <Form.Item
                      name="_period"
                      label="频率"
                      rules={[
                        {
                          required: true,
                          type: 'number',
                          message: '请选择频率',
                        },
                      ]}
                    >
                      <Radio.Group>
                        {SchedulePeriodOptions.map((item) => (
                          <Radio value={item.value} key={item.value}>
                            {item.label}
                          </Radio>
                        ))}
                      </Radio.Group>
                    </Form.Item>
                    <Form.Item wrapperCol={{ span: 16, offset: 6 }}>
                      <div style={{ border: '1px solid #b8daff', borderRadius: 8, padding: 8 }}>
                        <Form.Item noStyle dependencies={['_period']}>
                          {({ getFieldValue, setFieldValue }) => {
                            if (getFieldValue('_period') === SchedulePeriodEnum.Month) {
                              return (
                                <>
                                  <Form.Item
                                    name="_days"
                                    label="日"
                                    rules={[
                                      {
                                        required: true,
                                        type: 'array',
                                        message: '请选择日',
                                      },
                                    ]}
                                  >
                                    <Select
                                      mode="multiple"
                                      placeholder="请选择日"
                                      options={DayOptions}
                                      onChange={(v, options?: OptionType | OptionType[]) => {
                                        const dayLabels = (options as OptionType[])?.map(
                                          (item) => item.label,
                                        );
                                        setFieldValue('_dayLabels', dayLabels);
                                      }}
                                    />
                                  </Form.Item>
                                  <Form.Item hidden name="_dayLabels">
                                    <Input placeholder="这是一个隐藏起来的表单域" />
                                  </Form.Item>
                                </>
                              );
                            }
                            if (getFieldValue('_period') === SchedulePeriodEnum.Week) {
                              return (
                                <Form.Item
                                  name="_weekly"
                                  rules={[
                                    {
                                      required: true,
                                      type: 'array',
                                      message: '请选择周',
                                    },
                                  ]}
                                >
                                  <Checkbox.Group options={WeeklyOptions} />
                                </Form.Item>
                              );
                            }
                            return null;
                          }}
                        </Form.Item>

                        <Form.Item noStyle dependencies={['_period']}>
                          {({ getFieldValue }) => {
                            if (getFieldValue('_period') === SchedulePeriodEnum.Minute) {
                              return (
                                <Row gutter={16}>
                                  <Col span={12}>
                                    <Form.Item
                                      name="_minutes"
                                      label="分钟"
                                      rules={[
                                        {
                                          required: true,
                                          type: 'number',
                                          message: '请输入分钟',
                                        },
                                      ]}
                                    >
                                      <InputNumber
                                        max={59}
                                        min={3}
                                        style={{ width: '100%' }}
                                        placeholder="请输入分钟"
                                      />
                                    </Form.Item>
                                  </Col>
                                </Row>
                              );
                            }

                            if (getFieldValue('_period') !== SchedulePeriodEnum.Minute) {
                              const isHours = getFieldValue('_period') === SchedulePeriodEnum.Hour;
                              return (
                                <Row gutter={16}>
                                  <Col span={12}>
                                    <Form.Item
                                      name="_hours"
                                      label="小时"
                                      rules={[
                                        {
                                          required: true,
                                          type: 'number',
                                          message: '请输入小时',
                                        },
                                      ]}
                                    >
                                      <InputNumber
                                        max={23}
                                        min={isHours ? 1 : 0}
                                        style={{ width: '100%' }}
                                        placeholder="请输入小时"
                                      />
                                    </Form.Item>
                                  </Col>
                                  <Col span={12}>
                                    <Form.Item
                                      name="_minutes"
                                      label="分钟"
                                      rules={[
                                        {
                                          required: true,
                                          type: 'number',
                                          message: '请输入分钟',
                                        },
                                      ]}
                                    >
                                      <InputNumber
                                        max={59}
                                        min={0}
                                        style={{ width: '100%' }}
                                        placeholder="请输入分钟"
                                      />
                                    </Form.Item>
                                  </Col>
                                </Row>
                              );
                            }
                            return null;
                          }}
                        </Form.Item>
                        <Form.Item
                          noStyle
                          dependencies={['_period', '_minutes', '_hours', '_weekly', '_days']}
                        >
                          {({ getFieldValue: getFieldValue2 }) => {
                            return (
                              <div>
                                {getTipsText({
                                  period: getFieldValue2('_period'),
                                  minutes: getFieldValue2('_minutes'),
                                  hours: getFieldValue2('_hours'),
                                  weekly: getFieldValue2('_weekly'),
                                  days: getFieldValue2('_dayLabels'),
                                })}
                              </div>
                            );
                          }}
                        </Form.Item>
                      </div>
                    </Form.Item>
                  </>
                );
              }
              return null;
            }}
          </Form.Item>

          {/* <Descriptions title="机器人配置" className={styles.title || ''} /> */}

          <CommonTable
            rowKey="_id"
            className={styles.table || ''}
            style={{ margin: '0 43px' }}
            search={false}
            dataSource={selectedRPAs}
            actionRef={actionRef}
            toolBarRender={() => [
              <Button
                key="add"
                type="link"
                size="small"
                onClick={() => setRpaSelectOpen(true)}
                icon={<PlusOutlined />}
              >
                添加机器人
              </Button>,
            ]}
            columns={columns}
          />
          <Form.Item
            wrapperCol={{ offset: 0, span: 24 }}
            style={{ margin: '0 60px' }}
            dependencies={['triggerType']}
          >
            {({ getFieldValue }) => {
              if (getFieldValue('triggerType') === TaskRunMode.Manual) {
                return (
                  <div className="w-full mt-15 flex gap-4">
                    <Button
                      size="large"
                      className="flex-1"
                      onClick={() => {
                        form.setFieldsValue({
                          sendNow: true,
                        });
                        form.submit();
                      }}
                      loading={isPostJobLoading}
                    >
                      提交并运行
                    </Button>
                    <Button
                      size="large"
                      type="primary"
                      className="flex-none w-[240px]"
                      loading={isPostJobLoading}
                      onClick={() => {
                        form.setFieldsValue({
                          sendNow: false,
                        });
                        form.submit();
                      }}
                    >
                      提交
                    </Button>
                  </div>
                );
              }

              return (
                <Button
                  size="large"
                  type="primary"
                  htmlType="submit"
                  className="mt-15 w-full"
                  loading={isPostJobLoading}
                >
                  提交
                </Button>
              );
            }}
          </Form.Item>
        </Form>

        {/* RPA选择抽屉 */}
        <RPASelectDrawer
          open={rpaSelectOpen}
          maxLength={1}
          defaultSelectedIds={selectedRPAs.map((rpa) => rpa._id)}
          onSelectConfirm={handleRPASelectConfirm}
          onClose={() => setRpaSelectOpen(false)}
        />
        <ParamsModal ref={paramsModalRef} mode="save" onOk={handleArgsConfig} />
      </Drawer>
    );
  },
);

export default JobCreateDrawer;
