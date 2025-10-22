/**
 * 获取字符串中第一个中文字符的索引
 * @param str 字符串
 * @returns 第一个中文字符的索引
 */
export const getFirstCNCharIndex = (str: string) => {
  if (!str) return -1;

  const match = str.match(/[\u4e00-\u9fa5]/); // 不使用 'g'
  if (match) {
    const index = match.index;
    return index;
  }

  return -1;
};
