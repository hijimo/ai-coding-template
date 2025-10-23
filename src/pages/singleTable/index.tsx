import React from 'react';
import { PageContainer } from '@ant-design/pro-components';
import HistoryTable from './components/HistoryTable';

const JobIndex: React.FC = () => {
  return (
    <PageContainer>
      <HistoryTable />
    </PageContainer>
  );
};

export default JobIndex;
