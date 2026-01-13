import { useState, useCallback } from 'react';
import type { Toast, ToastType } from '../types/contract';
import { TOAST_DURATION } from '../utils/constants';

/**
 * Toast 通知 Hook
 */
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  /**
   * 显示 Toast 通知
   */
  const showToast = useCallback((message: string, type: ToastType = 'info', duration?: number) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const toast: Toast = {
      id,
      message,
      type,
      duration: duration || TOAST_DURATION,
    };

    setToasts((prev) => [...prev, toast]);

    // 自动移除
    setTimeout(() => {
      removeToast(id);
    }, toast.duration);
  }, []);

  /**
   * 移除 Toast
   */
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  /**
   * 显示成功消息
   */
  const success = useCallback((message: string) => {
    showToast(message, 'success');
  }, [showToast]);

  /**
   * 显示错误消息
   */
  const error = useCallback((message: string) => {
    showToast(message, 'error');
  }, [showToast]);

  /**
   * 显示信息消息
   */
  const info = useCallback((message: string) => {
    showToast(message, 'info');
  }, [showToast]);

  /**
   * 显示警告消息
   */
  const warning = useCallback((message: string) => {
    showToast(message, 'warning');
  }, [showToast]);

  return {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    info,
    warning,
  };
}

