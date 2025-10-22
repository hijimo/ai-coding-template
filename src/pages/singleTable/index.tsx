import React, { useMemo, useState } from 'react';
import PageContainer from '@/components/PageContainer';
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
