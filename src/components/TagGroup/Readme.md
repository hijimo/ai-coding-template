使用 antd 的  CheckBox / Radio 重新封装样式的tags 选择器


##

注意，TagGroup 组件不支持非受控模式。！！！！！！！！！！！！

``` tsx
import { PageContainer } from '@ant-design/pro-components';
import {  Form } from 'antd';
import TagGroup from '@/components/TagGroup';
import React from 'react';


const options = [
    { label: '全部账号', value: -1 },
    { label: '电商前台', value: 1 },
    { label: '电商后台', value: 2 },
    { label: '支付平台', value: 3 },
]
const HomeIndex: React.FC = () => {
    const [form] = Form.useForm()
    return (
        <PageContainer>
            <Form form={form}>
                <Form.Item name='test1'>
                    <TagGroup options={options} cmp='Radio' />
                </Form.Item>
                <Form.Item name='test2'>
                    <TagGroup options={options} cmp='Checkbox' />
                </Form.Item>


            </Form>
        </PageContainer>
    );
};

export default HomeIndex;

```


API请参考

#### checkbox

https://ant.design/components/checkbox-cn

#### radio
https://ant.design/components/radio-cn