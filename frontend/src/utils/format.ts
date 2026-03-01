/**
 * Utility Functions - Format
 * 数据格式化相关工具函数
 */

/**
 * 格式化时间（秒转分:秒）
 */
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * 格式化得分
 */
export function formatScore(score: number): string {
  return Math.round(score).toString();
}

/**
 * 高亮显示单词
 */
export function highlightWord(text: string, word: string): string {
  const regex = new RegExp(`(${word})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

/**
 * 获取单词首字母
 */
export function getWordInitial(word: string): string {
  return word.charAt(0).toUpperCase();
}

/**
 * 驼峰转大小写
 */
export function camelCaseToTitleCase(text: string): string {
  return text
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * 截断文本
 */
export function truncateText(text: string, maxLength: number, suffix = '...'): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * 将时间戳转换为相对时间文本
 */
export function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 30) return `${days}天前`;

  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN');
}
