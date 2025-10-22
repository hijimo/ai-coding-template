import React from 'react';
import {
  ErrorComponent,
  ThemedLayoutV2,
  ThemedSiderV2,
  ThemedTitleV2,
  useNotificationProvider,
} from '@refinedev/antd';
import { Authenticated, Refine } from '@refinedev/core';
import type { TitleProps } from '@refinedev/core';
import { DevtoolsPanel, DevtoolsProvider } from '@refinedev/devtools';
import { RefineKbar, RefineKbarProvider } from '@refinedev/kbar';
import '@refinedev/antd/dist/reset.css';
import { LaptopOutlined, RobotOutlined, SafetyOutlined } from '@ant-design/icons';
import routerBindings, {
  DocumentTitleHandler,
  NavigateToResource,
  UnsavedChangesNotifier,
} from '@refinedev/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
/* eslint-disable-next-line import/no-extraneous-dependencies */
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { App as AntdApp } from 'antd';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import Header from '@/components/header';
import { MockToggleWithState } from '@/components/MockToggle';
import { authProvider } from './authProvider';
import { ColorModeContextProvider } from './contexts/color-mode';
import AccountManagement from './pages/accounts';
import DeviceIndex from './pages/device';
import JobIndex from './pages/jobs';
import './tailwind.css';

// 创建QueryClient实例
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 1000, // 5分钟内不重新获取
      // gcTime: 10 * 60 * 1000, // 10分钟后清除缓存
      // retry: 1,
      // retryDelay: 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false, // 避免组件挂载时重复请求
      refetchOnReconnect: false,
    },
    mutations: {
      retry: false,
    },
  },
});

const i18nProvider = {
  translate: (key: string) => {
    const translations: Record<string, string> = {
      'buttons.logout': '退出登录',
    };
    return translations[key] ?? key;
  },
  changeLocale: () => Promise.resolve(),
  getLocale: () => 'zh',
};

const App: React.FC = () => {
  const renderTitle: React.FC<TitleProps> = ({ collapsed }: { collapsed: boolean }) => (
    <ThemedTitleV2
      collapsed={collapsed}
      text="聚协云"
      icon={<img src="/logo.png" alt="logo" style={{ width: 24 }} />}
    />
  );
  const renderSider: React.FC<{
    Title?: React.FC<TitleProps>;
    render?: (props: {
      items: JSX.Element[];
      logout: React.ReactNode;
      dashboard: React.ReactNode;
      collapsed: boolean;
    }) => React.ReactNode;
    meta?: Record<string, unknown>;
  }> = (props) => (
    <ThemedSiderV2
      {...props}
      render={({ items }) =>
        // 直接渲染不带 logout 的菜单项
        items
      }
      fixed
    />
  );
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <QueryClientProvider client={queryClient}>
          <ColorModeContextProvider>
            <AntdApp>
              <DevtoolsProvider>
                <Refine
                  i18nProvider={i18nProvider}
                  // dataProvider={dataProvider('https://api.fake-rest.refine.dev')}
                  notificationProvider={useNotificationProvider}
                  routerProvider={routerBindings}
                  authProvider={authProvider}
                  resources={[
                    {
                      name: 'accounts',
                      list: '/accounts',
                      meta: {
                        icon: <SafetyOutlined />,
                        label: '账号管理',
                        canDelete: true,
                      },
                    },
                    {
                      name: 'jobs',
                      list: '/jobs',
                      meta: {
                        icon: <RobotOutlined />,
                        label: '任务管理',
                        canDelete: true,
                      },
                    },
                    {
                      name: 'devices',
                      list: '/devices',
                      meta: {
                        icon: <LaptopOutlined />,
                        label: '设备管理',
                        canDelete: true,
                      },
                    },
                  ]}
                  options={{
                    syncWithLocation: true,
                    warnWhenUnsavedChanges: true,
                    useNewQueryKeys: true,
                    projectId: 'wU93ql-LtpwLV-3gf2VI',
                  }}
                >
                  <Routes>
                    <Route
                      element={
                        <Authenticated
                          key="authenticated-inner"
                          // fallback={<CatchAllNavigate to="/login" />}
                          redirectOnFail
                        >
                          <ThemedLayoutV2 Header={Header} Title={renderTitle} Sider={renderSider}>
                            <Outlet />
                          </ThemedLayoutV2>
                        </Authenticated>
                      }
                    >
                      <Route index element={<NavigateToResource resource="jobs" />} />
                      <Route path="/accounts">
                        <Route index element={<AccountManagement />} />
                      </Route>
                      <Route path="/jobs">
                        <Route index element={<JobIndex />} />
                      </Route>
                      <Route path="/devices">
                        <Route index element={<DeviceIndex />} />
                      </Route>

                      <Route path="*" element={<ErrorComponent />} />
                    </Route>
                  </Routes>

                  <RefineKbar />
                  <UnsavedChangesNotifier />
                  <DocumentTitleHandler
                    handler={({ autoGeneratedTitle }) => {
                      // 如果 autoGeneratedTitle 有默认的 " | Refine"，就把它删除
                      if (!autoGeneratedTitle) return '聚协云'; // fallback
                      const withoutRefine = autoGeneratedTitle.replace(/\s*\|\s*Refine\s*$/i, '');
                      // 如果想要自定义后缀，例如加公司名，改成下面这一行：
                      // return `${withoutRefine} | 我公司`;
                      return `${withoutRefine || ''} | 聚协云`; // 仅保留页面名，不带 "| Refine"
                    }}
                  />
                </Refine>
                <DevtoolsPanel />
                <ReactQueryDevtools initialIsOpen={false} />
                <MockToggleWithState />
              </DevtoolsProvider>
            </AntdApp>
          </ColorModeContextProvider>
        </QueryClientProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
};

export default App;
