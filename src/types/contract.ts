import type { Address } from 'viem';

/**
 * 留言数据结构
 */
export interface Message {
  content: string;
  sender: Address;
  timestamp: number;
  index: number;
}

/**
 * Toast 通知类型
 */
export type ToastType = 'success' | 'error' | 'info' | 'warning';

/**
 * Toast 通知数据
 */
export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

/**
 * 交易状态
 */
export type TransactionStatus = 'idle' | 'pending' | 'confirming' | 'success' | 'error';

/**
 * 留言表单数据
 */
export interface MessageFormData {
  content: string;
}

/**
 * 合约读取错误
 */
export interface ContractError {
  message: string;
  code?: string | number;
}

