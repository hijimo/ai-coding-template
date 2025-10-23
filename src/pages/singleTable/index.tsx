import React from 'react';
import { PageContainer } from '@ant-design/pro-components';
import HistoryTable from './components/HistoryTable';

const JobIndex: React.FC = () => {
  return (
    <PageContainer
      breadcrumb={{
        items: [
          { title: '首页', href: '/' },
          { title: '任务列表', href: '/jobs' },
        ],
      }}
    >
      <HistoryTable />
    </PageContainer>
  );
};

export default JobIndex;
