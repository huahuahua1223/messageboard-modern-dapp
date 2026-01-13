import { useState } from 'react';
import { MESSAGE_BOARD_ADDRESS } from '../config/contract';
import { formatAddress, getEtherscanAddressUrl, copyToClipboard } from '../utils/formatters';

/**
 * 合约信息展示组件
 */
export default function ContractInfo() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(MESSAGE_BOARD_ADDRESS);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-100">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">📜 合约信息</h3>
      
      <div className="space-y-3">
        {/* 合约地址 */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-600">合约地址</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-lg bg-gray-50 px-3 py-2 text-sm font-mono text-gray-800">
              {formatAddress(MESSAGE_BOARD_ADDRESS)}
            </code>
            <button
              onClick={handleCopy}
              className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
              title="复制地址"
            >
              {copied ? '✓ 已复制' : '📋 复制'}
            </button>
          </div>
        </div>

        {/* 完整地址（可折叠） */}
        <details className="text-xs">
          <summary className="cursor-pointer text-gray-500 hover:text-gray-700">
            查看完整地址
          </summary>
          <code className="mt-2 block rounded-lg bg-gray-50 p-2 font-mono text-gray-800 break-all">
            {MESSAGE_BOARD_ADDRESS}
          </code>
        </details>

        {/* Etherscan 链接 */}
        <a
          href={getEtherscanAddressUrl(MESSAGE_BOARD_ADDRESS)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
        >
          <span>在 Etherscan 查看</span>
          <span>↗</span>
        </a>

        {/* 网络信息 */}
        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            网络：<span className="font-medium text-gray-700">Sepolia 测试网</span>
          </p>
        </div>
      </div>
    </div>
  );
}

