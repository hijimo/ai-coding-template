import { getFirstCNCharIndex } from './cn';

const ERROR_MESSAGE_MAP = [
  {
    keyword: 'greenlet',
    message:
      "您的系统缺少VC++运行库，<a target='_blank' href='https://jst-static.oss-cn-hangzhou.aliyuncs.com/droplet/client/resource/vc_redist.x64.exe'>点击安装</a>。",
  },
  {
    keyword: 'Target page, context or browser has been closed',
    message: '机器人浏览器被意外关闭，机器人流程被迫中断。请重新运行机器人。',
  },
  {
    keyword: "Failed to launch chromium because executable desn't exist",
    message:
      '机器人运行环境被恶意软件破坏。请尝试关闭电脑实时防护、杀毒软件、360、2345等软件重启电脑后，请进入 设置 --> 机器人环境 --> 立即修复 进行机器人环境修复',
  },
  {
    keyword: "Failed to launch chromium because executable doesn't exist",
    message:
      '机器人运行环境被恶意软件破坏。请尝试关闭电脑实时防护、杀毒软件、360、2345等软件重启电脑后，请进入 设置 --> 机器人环境 --> 立即修复 进行机器人环境修复',
  },
  {
    keyword: 'Execution context was destroyed, most likely because of a navigation',
    message: '页面被跳转到其他地方，机器人流程被迫中断。请重新运行机器人。多次尝试无果请联系实施',
  },
  {
    keyword: 'Execution context was destroyed',
    message: '机器人被外部关闭，请检查CPU、内存是否已满并退出卫士、管家、杀毒软件',
  },
  {
    keyword: 'ProxyError',
    message: '用户使用了网络代理、翻墙等软件。请关闭后重试',
  },
  {
    keyword: 'Check OpenCV installation',
    message: '机器人运行环境被破坏，请进入 设置 --> 机器人环境 --> 立即修复 进行机器人环境修复',
  },
  // {
  //   keyword: 'Target closed',
  //   message: '页面被关闭,请重试',
  // },
  // {
  //   keyword: 'TimeoutError',
  //   message: '请求超时,请重试',
  // },
  // {
  //   keyword: 'waiting until',
  //   message: '网络错误,请重试',
  // },
  // {
  //   keyword: "until 'networkidle'",
  //   message: '网络错误,请重试',
  // },
  {
    keyword: '3221225477',
    message:
      '机器人被冻结无法运行。请检查安装了杀毒、windows defunder、防火墙、管家软件阻止，如果已安装请卸载或者将聚协云加入白名单；否则请卸载重装机器人或重启电脑尝试运行',
  },
  {
    keyword: 'ERR_ABORTED',
    message: '网络被系统中止。请检查网络环境畅通后重新运行机器人。ERR_ABORTED',
  },
  // {
  //   keyword: 'failed to find frame for selector',
  //   message: '网络错误,请重试',
  // },
  // {
  //   keyword: '"exitCode":1',
  //   message: '该机器人代码文件损坏，请卸载该机器人并进入机器人市场重新安装',
  // },
  // {
  //   keyword: '"exitCode":2',
  //   message: '该机器人代码文件损坏，请卸载该机器人并进入机器人市场重新安装。重新选择参数并运行',
  // },
  {
    keyword: ['raw_robot.code', '"exitCode": 1', 'robot_args.code'],
    message: '该机器人文件损坏，请卸载该机器人并进入机器人市场重新安装',
  },
  {
    keyword: 'api_types.Error: spawn EPERM',
    message:
      '机器人被杀毒、windows defunder、防火墙、管家软件阻止，请卸载相关软件之类再试；卸载之后若还不行，请重新安装聚协云程序。',
  },
  {
    keyword: 'net::ERR_NAME_NOT_RESOLVED',
    message:
      'DNS解析失败请将dns更改为114.114.114.114，重启电脑后再次运行机器人。net::ERR_NAME_NOT_RESOLVED',
  },
  {
    keyword: 'net::ERR_CONNECTION_RESET',
    message:
      '网络连接失败，请检查网络环境畅通后（若有代理请关闭网络代理后）重新运行机器人。net::ERR_CONNECTION_RESET',
  },
  {
    keyword: 'ConnectionError: HTTPSConnectionPool',
    message:
      'HTTPS连接出错，请检查网络环境畅通后重新运行机器人。如若多次运行后依然报该错误，请检查是否开启了代理软件或者将dns更改为114.114.114.114，重启电脑后再次运行机器人。',
  },
  {
    keyword: 'Protocol error(Network.getResponseBody)',
    message:
      'HTTPS连接出错，请检查网络环境畅通后重新运行机器人。如若多次运行后依然报该错误，请检查是否开启了代理软件或者将dns更改为114.114.114.114，重启电脑后再次运行机器人。',
  },
  {
    keyword: 'waiting for event "download"',
    message: '等待下载超时，请尝试更换时间运行机器人或者检查平台后台是否出错无法下载文件',
  },
  {
    keyword: 'TimeoutError: Timeout 30000ms exceeded.',
    message:
      '等待元素超时，请确认电脑是否卡顿，网页是否能加载出来，登陆账号是否有对应的权限；若平台更新，请联系实施或客服人员反馈。',
  },
  {
    keyword: 'locator resolved to hidden',
    message: '元素被隐藏，无法点击请尝试重新运行机器人。hidden',
  },
  {
    keyword: 'waiting for navigation to',
    message: '打开网页超时，请检查网络环境畅通后重新运行机器人。',
  },
  {
    keyword: 'Execution context was destroyed, most likely because of a navigation',
    message: '网页被跳转到其他页面，当前页面信息已丢失',
  },
  {
    keyword: 'invalid syntax',
    message:
      '请卸载机器人重新安装后再运行,若多次卸载安装依然报错请联系实施人员反馈。invalid syntax',
  },
  /**
   * attempting click action
  waiting for element to be visible, enabled and stable
  element is visible, enabled and stable
  scrolling into view if needed
  done scrolling
  <div type="default" class="anq-spin anq-spin-spinning…>…</div> from <div>…</div> subtree intercepts pointer events
retrying click action, attempt 
   */
  {
    keyword: 'retrying click action, attempt',
    message:
      '元素被弹窗遮挡，无法点击。请重新运行机器人观察是否网络卡顿或者平台升级造成的元素无法点击。如果是平台升级请联系实施人员，由实施人员收集信息上报开发人员更新。',
  },
  {
    keyword: 'http error:500',
    message: '平台网站出现错误，请尝试稍后运行机器人',
  },
  {
    keyword: ['TimeoutError: Timeout', 'wait_for_url'],
    message: '平台网站超过30秒没有成功打开，请稍后尝试重新运行机器人。',
  },
  {
    keyword: 'Timeout 60000ms exceeded while waiting for event ""response""',
    message: '平台网站超过60秒没有成功打开，请稍后尝试重新运行机器人。',
  },
  {
    keyword: 'DLL load failed while importing index',
    message: '电脑硬盘空间不足，请清理硬盘空间后，重新运行机器人',
  },
  {
    keyword: 'No space left on device',
    message: '电脑硬盘空间不足，请清理硬盘空间后，重新运行机器人',
  },
  {
    keyword: 'UNAVAILABLE: No connection established',
    message: '网络连接失败，并且三次重试均失败。请尝试重新运行机器人',
  },
  {
    keyword: 'UNAVAILABLE: read ECONNRESET',
    message: '网络连接失败，请检查网络环境畅通后重新运行机器人。',
  },
  {
    keyword: 'EBUSY:resource busy or locked',
    message:
      '机器人资源被占用，请排查杀毒软件是否已加入白名单，电脑是否卡顿导致运行失败，重启电脑后，重新运行，如无法解决，请联系实施或客服人员反馈。',
  },
];

export const formatErrorMessage = (error: string) => {
  const filter_cn = (str: string | Array<string>, text: string) => {
    if (Array.isArray(str)) {
      let f = false;
      str.every((it) => {
        if (text?.includes(it)) {
          f = true;
          return false;
        }
        return true;
      });

      return f;
    }
    return text?.includes(str as string);
  };
  if (error?.length < 1000) {
    const cnIndex = getFirstCNCharIndex(error);

    if (cnIndex !== -1) {
      const cnStr = error.slice(cnIndex);
      const t = ERROR_MESSAGE_MAP.find((it) => filter_cn(it.keyword, cnStr));
      return `${t ? t.message : cnStr}`;
    }
  }

  const t = ERROR_MESSAGE_MAP.find((it) => filter_cn(it.keyword, error));

  return t ? t.message : error;
};
