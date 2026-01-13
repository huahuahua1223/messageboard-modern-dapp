import { useState, useEffect } from 'react';
import { useAccount, useChainId } from 'wagmi';
import { useMessageBoard } from '../hooks/useMessageBoard';
import { MESSAGE_MIN_LENGTH, MESSAGE_MAX_LENGTH, SUPPORTED_CHAIN } from '../utils/constants';
import { getEtherscanTxUrl, formatError } from '../utils/formatters';
import LoadingSpinner from './LoadingSpinner';

interface MessageFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

/**
 * 留言表单组件
 */
export default function MessageForm({ onSuccess, onError }: MessageFormProps) {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const [message, setMessage] = useState('');
  const [localError, setLocalError] = useState('');
  
  const {
    leaveMessage,
    isWritePending,
    isConfirming,
    isConfirmed,
    hash,
    writeError,
    resetWrite,
  } = useMessageBoard();

  // 检查是否在正确的网络
  const isCorrectNetwork = chainId === SUPPORTED_CHAIN.id;

  // 字符数量
  const charCount = message.length;
  const isValidLength = charCount >= MESSAGE_MIN_LENGTH && charCount <= MESSAGE_MAX_LENGTH;

  // 处理提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    // 验证
    if (!isValidLength) {
      setLocalError(`留言长度必须在 ${MESSAGE_MIN_LENGTH} - ${MESSAGE_MAX_LENGTH} 个字符之间`);
      return;
    }

    if (!message.trim()) {
      setLocalError('留言内容不能为空');
      return;
    }

    try {
      leaveMessage(message.trim());
    } catch (error) {
      const errorMsg = formatError(error);
      setLocalError(errorMsg);
      onError?.(errorMsg);
    }
  };

  // 监听交易确认成功
  useEffect(() => {
    if (isConfirmed) {
      setMessage('');
      setLocalError('');
      onSuccess?.();
      // 3秒后重置状态
      setTimeout(() => {
        resetWrite();
      }, 3000);
    }
  }, [isConfirmed, onSuccess, resetWrite]);

  // 监听写入错误
  useEffect(() => {
    if (writeError) {
      const errorMsg = formatError(writeError);
      setLocalError(errorMsg);
      onError?.(errorMsg);
    }
  }, [writeError, onError]);

  // 获取提交按钮文本和状态
  const getButtonState = () => {
    if (!isConnected) {
      return { text: '请先连接钱包', disabled: true };
    }
    if (!isCorrectNetwork) {
      return { text: '请切换到 Sepolia 网络', disabled: true };
    }
    if (isWritePending) {
      return { text: '等待钱包确认...', disabled: true };
    }
    if (isConfirming) {
      return { text: '交易确认中...', disabled: true };
    }
    if (isConfirmed) {
      return { text: '✓ 发送成功！', disabled: true };
    }
    if (!isValidLength) {
      return { text: '发送留言', disabled: true };
    }
    return { text: '发送留言', disabled: false };
  };

  const buttonState = getButtonState();

  return (
    <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-100">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">✍️ 发送留言</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 留言输入框 */}
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700">
            留言内容
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="写下你的留言..."
            rows={4}
            maxLength={MESSAGE_MAX_LENGTH}
            disabled={!isConnected || !isCorrectNetwork || isWritePending || isConfirming}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:bg-gray-50 disabled:text-gray-500 transition-colors resize-none"
          />
          
          {/* 字符计数 */}
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className={charCount > MESSAGE_MAX_LENGTH ? 'text-red-500' : 'text-gray-500'}>
              {charCount} / {MESSAGE_MAX_LENGTH} 字符
            </span>
            {!isValidLength && charCount > 0 && (
              <span className="text-red-500">
                {charCount < MESSAGE_MIN_LENGTH
                  ? `至少需要 ${MESSAGE_MIN_LENGTH} 个字符`
                  : `超出最大长度 ${MESSAGE_MAX_LENGTH} 字符`}
              </span>
            )}
          </div>
        </div>

        {/* 错误提示 */}
        {localError && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {localError}
          </div>
        )}

        {/* 交易状态 */}
        {(isWritePending || isConfirming || isConfirmed) && (
          <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 space-y-2">
            {isWritePending && (
              <div className="flex items-center gap-2 text-sm text-blue-700">
                <LoadingSpinner size="sm" />
                <span>等待钱包确认...</span>
              </div>
            )}
            {isConfirming && (
              <div className="flex items-center gap-2 text-sm text-blue-700">
                <LoadingSpinner size="sm" />
                <span>交易确认中，请稍候...</span>
              </div>
            )}
            {isConfirmed && hash && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <span className="text-lg">✓</span>
                  <span className="font-medium">留言发送成功！</span>
                </div>
                <a
                  href={getEtherscanTxUrl(hash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  <span>在 Etherscan 查看交易</span>
                  <span>↗</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={buttonState.disabled}
          className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {buttonState.text}
        </button>

        {/* 提示信息 */}
        {!isConnected && (
          <p className="text-center text-xs text-gray-500">
            连接钱包后即可发送留言
          </p>
        )}
      </form>
    </div>
  );
}

