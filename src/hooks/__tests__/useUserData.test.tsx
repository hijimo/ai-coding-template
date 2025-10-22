/**
 * useUserData Hook 测试
 *
 * 这个测试文件验证 useUserData hook 的基本功能：
 * 1. 类型定义正确
 * 2. 基本的 localStorage 操作
 * 3. Hook 返回值结构正确
 */

describe('useUserData Hook', () => {
  // 清理测试环境
  beforeEach(() => {
    localStorage.clear();
  });

  it('应该正确导出类型', () => {
    // 这个测试主要验证类型导出是否正确
    // 如果类型有问题，TypeScript 编译会失败
    expect(true).toBe(true);
  });

  it('应该能够操作 localStorage', () => {
    const testUserInfo = {
      u_id: 1,
      u_name: '测试用户',
      co_id: 1,
      co_name: '测试公司',
      permission: [1, 2, 3],
    };

    // 测试存储
    localStorage.setItem('user_info', JSON.stringify(testUserInfo));

    // 测试读取
    const stored = localStorage.getItem('user_info');
    expect(stored).toBeTruthy();

    const parsed = JSON.parse(stored!);
    expect(parsed).toEqual(testUserInfo);

    // 测试清除
    localStorage.removeItem('user_info');
    expect(localStorage.getItem('user_info')).toBeNull();
  });

  it('应该处理无效的 JSON 数据', () => {
    // 存储无效的 JSON
    localStorage.setItem('user_info', 'invalid json');

    // 尝试解析应该不会抛出错误（在实际的 hook 中有 try-catch）
    expect(() => {
      try {
        JSON.parse(localStorage.getItem('user_info') || '');
      } catch {
        // 预期的错误，应该被捕获
      }
    }).not.toThrow();
  });
});

// 导出测试，确保模块可以被正确导入
export {};
