/**
 * 下载工具函数
 */

/**
 * 使用 a 标签下载文件
 * @param url 文件下载链接
 * @param filename 下载文件名（可选）
 */
export const downloadFile = (url: string, filename?: string): void => {
  try {
    // 创建 a 标签元素
    const link = document.createElement('a');

    // 设置下载链接
    link.href = url;

    // 设置下载属性，触发下载而不是导航
    link.download = filename || '';

    // 设置样式为不可见
    link.style.display = 'none';

    // 添加到 DOM
    document.body.appendChild(link);

    // 触发点击下载
    link.click();

    // 清理：从 DOM 中移除
    document.body.removeChild(link);
  } catch (error) {
    console.error('下载文件失败:', error);
    throw new Error('文件下载失败，请重试');
  }
};

/**
 * 下载 Blob 数据为文件
 * @param blob Blob 数据
 * @param filename 文件名
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
  try {
    // 创建 Blob URL
    const url = URL.createObjectURL(blob);

    // 使用 downloadFile 函数下载
    downloadFile(url, filename);

    // 清理 Blob URL
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 100);
  } catch (error) {
    console.error('下载 Blob 文件失败:', error);
    throw new Error('文件下载失败，请重试');
  }
};

/**
 * 下载文本内容为文件
 * @param content 文本内容
 * @param filename 文件名
 * @param mimeType MIME 类型（默认为 text/plain）
 */
export const downloadText = (
  content: string,
  filename: string,
  mimeType: string = 'text/plain',
): void => {
  try {
    // 创建 Blob
    const blob = new Blob([content], { type: mimeType });

    // 下载 Blob
    downloadBlob(blob, filename);
  } catch (error) {
    console.error('下载文本文件失败:', error);
    throw new Error('文件下载失败，请重试');
  }
};

/**
 * 下载 JSON 数据为文件
 * @param data JSON 数据
 * @param filename 文件名
 */
export const downloadJSON = (data: any, filename: string): void => {
  try {
    // 转换为 JSON 字符串
    const jsonString = JSON.stringify(data, null, 2);

    // 下载为 JSON 文件
    downloadText(jsonString, filename, 'application/json');
  } catch (error) {
    console.error('下载 JSON 文件失败:', error);
    throw new Error('JSON 文件下载失败，请重试');
  }
};
