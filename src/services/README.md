# 设备列表 Mock 服务

## 概述

本项目实现了设备列表的 Mock 服务，用于在开发和测试环境中提供模拟数据。Mock 服务会生成总数为 3074 条的设备数据，支持分页查询。

## 功能特性

- ✅ 支持分页查询，总数据量 3074 条
- ✅ 生成真实的设备数据结构
- ✅ 模拟网络延迟（300-800ms）
- ✅ 支持开发/生产环境切换
- ✅ 完整的 TypeScript 类型支持

## 使用方法

### 1. 启用 Mock 模式

在 `.env.development` 文件中设置：

```bash
VITE_ENABLE_MOCK=true
```

或者在开发环境中会自动启用 Mock 模式。

### 2. 调用 API

```typescript
import { getDeviceList } from '@/services/device';

const params = {
  data: {
    search_info: {
      page_info: {
        page: 1,        // 页码（从1开始）
        page_size: 20,  // 每页大小
      },
    },
  },
};

const response = await getDeviceList(params);
```

### 3. 响应数据结构

```typescript
{
  code: 0,
  message: "获取设备列表成功",
  result: {
    list: [
      {
        co_id: 1001,
        device_id: "DEV000001",
        device_name: "Windows-设备-0001",
        display_name: "Windows 工作站 1",
        is_online: true,
        last_u_id: 2000,
        last_u_name: "张三",
        last_online_time: "2024-09-20T10:30:00.000Z"
      }
      // ... 更多设备数据
    ],
    page_info: {
      total: 3074,
      page: 1,
      page_size: 20
    }
  }
}
```

## Mock 数据特性

### 设备类型

- Windows、Mac、Linux、Android、iOS

### 用户名称

- 张三、李四、王五、赵六、钱七、孙八、周九、吴十

### 设备状态

- 80% 概率在线
- 20% 概率离线

### 时间生成

- 最后在线时间：最近30天内的随机时间

## 测试页面

访问 `/device/mock-test` 页面可以测试 Mock 功能：

- 查看统计信息
- 测试不同分页参数
- 验证数据结构

## 文件结构

```
src/
├── services/
│   ├── device.ts           # 设备 API 服务（支持 Mock）
│   ├── mockDevice.ts       # Mock 服务实现
│   └── __tests__/
│       └── mockDevice.test.ts  # Mock 服务测试
├── utils/
│   └── mockData.ts         # Mock 数据生成工具
└── pages/
    └── device/
        └── mock-test.tsx   # Mock 测试页面
```

## 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `VITE_ENABLE_MOCK` | 是否启用 Mock 模式 | 开发环境为 `true` |

## 注意事项

1. **生产环境**: 确保生产环境中 `VITE_ENABLE_MOCK` 设置为 `false`
2. **数据一致性**: Mock 数据在每次刷新后会重新生成
3. **性能**: Mock 服务包含模拟网络延迟，用于测试加载状态
4. **扩展性**: 可以根据需要修改 `generateMockDevice` 函数来调整数据结构

## 开发建议

- 在开发新功能时，优先使用 Mock 数据进行开发
- 完成功能开发后，切换到真实 API 进行集成测试
- 使用测试页面验证分页逻辑的正确性
