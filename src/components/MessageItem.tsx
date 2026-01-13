import type { Message } from '../types/contract';
import { formatAddress, formatTimestamp, getEtherscanAddressUrl } from '../utils/formatters';

interface MessageItemProps {
  message: Message;
  isOwnMessage: boolean;
}

/**
 * 单条留言组件
 */
export default function MessageItem({ message, isOwnMessage }: MessageItemProps) {
  return (
    <div
      className={`rounded-lg border p-4 transition-all hover:shadow-md ${
        isOwnMessage
          ? 'bg-indigo-50 border-indigo-200'
          : 'bg-white border-gray-200'
      }`}
    >
      {/* 留言头部 */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* 发送者标识 */}
          <div
            className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${
              isOwnMessage
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-300 text-gray-700'
            }`}
          >
            {isOwnMessage ? '我' : '👤'}
          </div>
          
          {/* 发送者地址 */}
          <a
            href={getEtherscanAddressUrl(message.sender)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600 hover:underline"
            title={message.sender}
          >
            {formatAddress(message.sender)}
          </a>
        </div>

        {/* 时间戳 */}
        <span className="text-xs text-gray-500">
          {formatTimestamp(message.timestamp)}
        </span>
      </div>

      {/* 留言内容 */}
      <div className="pl-10">
        <p className="text-sm text-gray-800 whitespace-pre-wrap wrap-break-word">
          {message.content}
        </p>
      </div>

      {/* 留言索引（调试用） */}
      {import.meta.env.DEV && (
        <div className="mt-2 pl-10 text-xs text-gray-400">
          #{message.index}
        </div>
      )}
    </div>
  );
}

