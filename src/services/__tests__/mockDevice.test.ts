/**
 * Mock 设备服务测试
 */

import type { PageRequestParams } from '@/types/common';
import { mockGetDeviceList } from '../mockDevice';

describe('mockDevice', () => {
  it('应该返回正确格式的设备列表数据', async () => {
    const params: PageRequestParams = {
      data: {
        search_info: {
          page_info: {
            page: 1,
            page_size: 20,
          },
        },
      },
    };

    const response = await mockGetDeviceList(params);

    // 验证响应结构
    expect(response).toHaveProperty('code', 0);
    expect(response).toHaveProperty('message');
    expect(response).toHaveProperty('result');

    // 验证结果数据
    const { result } = response;
    expect(result).toHaveProperty('list');
    expect(result).toHaveProperty('page_info');

    // 验证设备列表
    expect(Array.isArray(result.list)).toBe(true);
    expect(result.list).toHaveLength(20);

    // 验证分页信息
    expect(result.page_info).toEqual({
      total: 3074,
      page: 1,
      page_size: 20,
    });

    // 验证设备数据结构
    const firstDevice = result.list[0];
    expect(firstDevice).toHaveProperty('co_id');
    expect(firstDevice).toHaveProperty('device_id');
    expect(firstDevice).toHaveProperty('device_name');
    expect(firstDevice).toHaveProperty('display_name');
    expect(firstDevice).toHaveProperty('is_online');
    expect(firstDevice).toHaveProperty('last_u_id');
    expect(firstDevice).toHaveProperty('last_u_name');
    expect(firstDevice).toHaveProperty('last_online_time');
  });

  it('应该根据分页参数返回正确数量的数据', async () => {
    const params: PageRequestParams = {
      data: {
        search_info: {
          page_info: {
            page: 2,
            page_size: 50,
          },
        },
      },
    };

    const response = await mockGetDeviceList(params);

    expect(response.result.list).toHaveLength(50);
    expect(response.result.page_info?.page).toBe(2);
    expect(response.result.page_info?.page_size).toBe(50);
  });

  it('应该在最后一页返回正确数量的数据', async () => {
    // 总数 3074，每页 100，最后一页应该有 74 条数据
    const params: PageRequestParams = {
      data: {
        search_info: {
          page_info: {
            page: 31, // (3074 / 100) = 30.74，所以第31页
            page_size: 100,
          },
        },
      },
    };

    const response = await mockGetDeviceList(params);

    expect(response.result.list).toHaveLength(74);
    expect(response.result.page_info?.total).toBe(3074);
  });

  it('应该生成唯一的设备ID', async () => {
    const params: PageRequestParams = {
      data: {
        search_info: {
          page_info: {
            page: 1,
            page_size: 100,
          },
        },
      },
    };

    const response = await mockGetDeviceList(params);
    const deviceIds = response.result.list.map((device) => device.device_id);
    const uniqueIds = new Set(deviceIds);

    expect(uniqueIds.size).toBe(deviceIds.length);
  });
});
