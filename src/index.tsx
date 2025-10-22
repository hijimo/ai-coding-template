import React from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { createRoot } from 'react-dom/client';
import 'dayjs/locale/zh-cn';
import App from './App';
import './global.css';

dayjs.extend(relativeTime);
dayjs.locale('zh-cn');
// import { startMocking } from './mocks/browser';

const container = document.getElementById('root') as HTMLElement;
const root = createRoot(container);

// 启动 Mock 服务（仅在开发环境且启用 Mock 时）
// startMocking();

// // if (window.location.href.includes('localhost') && window.location.port !== '8000') {
// localStorage.setItem(
//   'token',
//   'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJKc3QiLCJhdWQiOiJKeHkiLCJzdWIiOiJKd3QiLCJpYXQiOjE3NTc1NzQxNzcsImV4cCI6MTc1ODE3ODk3NywiY29faWQiOjEwMDAwMDAxMDcsImNvX25hbWUiOiLog5znrpfot6jlooPllK7liY3mvJTnpLoiLCJ1X2lkIjoyMjYzMCwidV9uYW1lIjoi6Iqx56-xIiwicGVybWlzc2lvbiI6WzEwMDAwMDA1XSwidGltZW91dCI6MTc1ODE3ODk3NywiZV9jb2lkIjoxMTIyMDQ3NCwiZV91aWQiOiIxMzI4ODgyMiJ9.o5BAEIFxw2FFaQ8fNa7ZvQMZlIftLrrgtJ9H5fmnHWk',
// );
// // }

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
