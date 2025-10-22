/**
 * Mock 设备服务简单测试
 */

import { generateMockDevice, generateMockDeviceList } from '../../utils/mockData';

describe('mockData', () => {
  it('应该生成正确的设备数据结构', () => {
    const device = generateMockDevice(0);

    expect(device).toHaveProperty('co_id');
    expect(device).toHaveProperty('device_id');
    expect(device).toHaveProperty('device_name');
    expect(device).toHaveProperty('display_name');
    expect(device).toHaveProperty('is_online');
    expect(device).toHaveProperty('last_u_id');
    expect(device).toHaveProperty('last_u_name');
    expect(device).toHaveProperty('last_online_time');

    expect(typeof device.co_id).toBe('number');
    expect(typeof device.device_id).toBe('string');
    expect(typeof device.device_name).toBe('string');
    expect(typeof device.display_name).toBe('string');
    expect(typeof device.is_online).toBe('boolean');
    expect(typeof device.last_u_id).toBe('number');
    expect(typeof device.last_u_name).toBe('string');
    expect(typeof device.last_online_time).toBe('string');
  });

  it('应该生成唯一的设备ID', () => {
    const device1 = generateMockDevice(0);
    const device2 = generateMockDevice(1);

    expect(device1.device_id).not.toBe(device2.device_id);
    expect(device1.device_id).toBe('DEV000001');
    expect(device2.device_id).toBe('DEV000002');
  });

  it('应该根据分页参数生成正确数量的设备', () => {
    const devices = generateMockDeviceList(1, 20, 3074);
    expect(devices).toHaveLength(20);

    const devices2 = generateMockDeviceList(2, 50, 3074);
    expect(devices2).toHaveLength(50);
  });

  it('应该在最后一页返回正确数量的数据', () => {
    // 总数 3074，每页 100，最后一页应该有 74 条数据
    const devices = generateMockDeviceList(31, 100, 3074);
    expect(devices).toHaveLength(74);
  });

  it('应该生成不同的设备数据', () => {
    const devices = generateMockDeviceList(1, 10, 3074);
    const deviceIds = devices.map((d) => d.device_id);
    const uniqueIds = new Set(deviceIds);

    expect(uniqueIds.size).toBe(deviceIds.length);
  });
});
