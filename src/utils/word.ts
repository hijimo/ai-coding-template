/**
 * 将文本中间部分用省略号替换
 * @param text 原始文本
 * @param maxLength 最大长度
 * @returns 处理后的文本
 */
export const truncateMiddle = (text: string, maxLength = 20): string => {
  if (!text || text.length <= maxLength) {
    return text;
  }

  const start = Math.ceil((maxLength - 3) / 2);
  const end = Math.floor((maxLength - 3) / 2);

  return `${text.slice(0, start)}...${text.slice(-end)}`;
};
