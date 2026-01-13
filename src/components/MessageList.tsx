import { useState } from 'react';
import { useAccount } from 'wagmi';
import type { Address } from 'viem';
import { useMessageBoard } from '../hooks/useMessageBoard';
import { isValidAddress } from '../utils/formatters';
import MessageItem from './MessageItem';
import LoadingSpinner from './LoadingSpinner';
import { MESSAGES_PER_PAGE } from '../utils/constants';

/**
 * 留言列表组件
 */
export default function MessageList() {
  const { address: connectedAddress } = useAccount();
  const [queryAddress, setQueryAddress] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const {
    messages,
    messageCount,
    targetAddress,
    isLoadingMessages,
    isCountLoading,
    setTargetAddress,
  } = useMessageBoard();

  // 处理地址查询
  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!queryAddress.trim()) {
      // 如果输入为空，查询当前连接的地址
      if (connectedAddress) {
        setTargetAddress(connectedAddress);
        setCurrentPage(1);
      }
      return;
    }

    if (!isValidAddress(queryAddress)) {
      alert('请输入有效的以太坊地址');
      return;
    }

    setTargetAddress(queryAddress as Address);
    setCurrentPage(1);
  };

  // 查询我的留言
  const handleQueryMyMessages = () => {
    if (connectedAddress) {
      setTargetAddress(connectedAddress);
      setQueryAddress('');
      setCurrentPage(1);
    }
  };

  // 分页逻辑
  const totalPages = Math.ceil(messages.length / MESSAGES_PER_PAGE);
  const startIndex = (currentPage - 1) * MESSAGES_PER_PAGE;
  const endIndex = startIndex + MESSAGES_PER_PAGE;
  const paginatedMessages = messages.slice(startIndex, endIndex);

  const isViewingOwnMessages = connectedAddress && targetAddress === connectedAddress;

  return (
    <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-100">
      {/* 标题和查询表单 */}
      <div className="mb-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">💬 留言列表</h3>
        
        {/* 地址查询表单 */}
        <form onSubmit={handleQuerySubmit} className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={queryAddress}
              onChange={(e) => setQueryAddress(e.target.value)}
              placeholder="输入地址查询留言（留空查询当前地址）"
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-colors"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap"
            >
              查询
            </button>
          </div>
          
          {/* 快速查询按钮 */}
          {connectedAddress && !isViewingOwnMessages && (
            <button
              type="button"
              onClick={handleQueryMyMessages}
              className="w-full rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
            >
              查看我的留言
            </button>
          )}
        </form>
      </div>

      {/* 留言统计 */}
      {targetAddress && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
          <div className="text-sm text-gray-600">
            {isViewingOwnMessages ? (
              <span>
                你共有 <span className="font-semibold text-indigo-600">{messageCount}</span> 条留言
              </span>
            ) : (
              <span>
                该地址共有 <span className="font-semibold text-indigo-600">{messageCount}</span> 条留言
              </span>
            )}
          </div>
          
          {isCountLoading && <LoadingSpinner size="sm" />}
        </div>
      )}

      {/* 留言列表 */}
      {isLoadingMessages ? (
        <div className="py-12">
          <LoadingSpinner size="lg" className="text-indigo-600" />
          <p className="mt-4 text-center text-sm text-gray-500">加载留言中...</p>
        </div>
      ) : messages.length === 0 ? (
        <div className="py-12 text-center">
          <div className="text-4xl mb-4">📭</div>
          <p className="text-gray-500">
            {targetAddress ? '还没有留言' : '连接钱包后查看留言'}
          </p>
          {!connectedAddress && (
            <p className="mt-2 text-sm text-gray-400">
              或输入地址查询其他人的留言
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {paginatedMessages.map((message) => (
            <MessageItem
              key={`${message.sender}-${message.index}`}
              message={message}
              isOwnMessage={connectedAddress === message.sender}
            />
          ))}
        </div>
      )}

      {/* 分页控制 */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            上一页
          </button>
          
          <span className="px-4 text-sm text-gray-600">
            {currentPage} / {totalPages}
          </span>
          
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            下一页
          </button>
        </div>
      )}
    </div>
  );
}

