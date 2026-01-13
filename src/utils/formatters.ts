import type { Address } from 'viem';
import { ETHERSCAN_URL } from './constants';

/**
 * 格式化地址 - 显示前6位和后4位
 * @param address 完整地址
 * @returns 格式化后的地址，例如: 0x1234...5678
 */
export function formatAddress(address: Address | string | undefined): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * 格式化时间戳为可读格式
 * @param timestamp Unix 时间戳（秒）
 * @returns 格式化后的时间字符串
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  // 小于1分钟
  if (diffInSeconds < 60) {
    return '刚刚';
  }

  // 小于1小时
  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}分钟前`;
  }

  // 小于1天
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}小时前`;
  }

  // 小于7天
  if (diffInSeconds < 604800) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}天前`;
  }

  // 超过7天，显示具体日期
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * 生成 Etherscan 交易链接
 * @param txHash 交易哈希
 * @returns Etherscan 链接
 */
export function getEtherscanTxUrl(txHash: string): string {
  return `${ETHERSCAN_URL}/tx/${txHash}`;
}

/**
 * 生成 Etherscan 地址链接
 * @param address 地址
 * @returns Etherscan 链接
 */
export function getEtherscanAddressUrl(address: Address | string): string {
  return `${ETHERSCAN_URL}/address/${address}`;
}

/**
 * 验证是否为有效的以太坊地址
 * @param address 地址字符串
 * @returns 是否有效
 */
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * 格式化错误消息
 * @param error 错误对象
 * @returns 用户友好的错误消息
 */
export function formatError(error: unknown): string {
  if (typeof error === 'string') return error;
  
  if (error && typeof error === 'object') {
    const err = error as { message?: string; shortMessage?: string; reason?: string };
    
    // 用户拒绝交易
    if (err.message?.includes('User rejected') || err.message?.includes('user rejected')) {
      return '您已取消交易';
    }
    
    // Gas 不足
    if (err.message?.includes('insufficient funds')) {
      return 'Gas 费用不足，请确保账户有足够的 ETH';
    }
    
    // 网络错误
    if (err.message?.includes('network')) {
      return '网络错误，请检查您的网络连接';
    }
    
    // 返回错误消息
    return err.shortMessage || err.message || err.reason || '未知错误';
  }
  
  return '操作失败，请重试';
}

/**
 * 复制文本到剪贴板
 * @param text 要复制的文本
 * @returns Promise<boolean> 是否成功
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('复制失败:', error);
    return false;
  }
}

