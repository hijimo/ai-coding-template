import React, { useMemo, useState } from 'react';
import PageContainer from '@/components/PageContainer';
import JobsTable from '@/pages/jobs/components/JobsTable';
import HistoryTable from './components/HistoryTable';

const tabList = [
  {
    key: 'jobs',
    tab: '任务',
  },
  {
    key: 'history',
    tab: '执行记录',
  },
];

type TabKey = 'jobs' | 'history';
const JobIndex: React.FC = () => {
  const [tabActiveKey, setTabActiveKey] = useState<TabKey>('jobs');

  const handleTabChange = (key: string) => {
    setTabActiveKey(key as TabKey);
  };

  const renderContent = useMemo(() => {
    if (tabActiveKey === 'history') {
      return <HistoryTable />;
    }
    return <JobsTable />;
  }, [tabActiveKey]);

  return (
    <PageContainer
      breadcrumb={{
        items: [
          { title: '首页', href: '/' },
          { title: '任务列表', href: '/jobs' },
        ],
      }}
      tabList={tabList}
      tabActiveKey={tabActiveKey}
      onTabChange={handleTabChange}
    >
      {renderContent}
    </PageContainer>
  );
};

export default JobIndex;
