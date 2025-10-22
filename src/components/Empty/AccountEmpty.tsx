import React from 'react';
import SmileOutlined from '@ant-design/icons/SmileOutlined';

const PasswordEmpty = () => (
  <div style={{ textAlign: 'center' }}>
    <SmileOutlined style={{ fontSize: 20 }} />
    <p>
      暂无账号信息，<a href="/accounts">去添加</a>
    </p>
  </div>
);
export default PasswordEmpty;
