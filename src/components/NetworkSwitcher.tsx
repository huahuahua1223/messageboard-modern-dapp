import { useAccount, useChainId, useSwitchChain } from 'wagmi';
import { SUPPORTED_CHAIN } from '../utils/constants';

/**
 * 网络切换组件
 */
export default function NetworkSwitcher() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain, isPending } = useSwitchChain();

  // 如果未连接钱包，不显示
  if (!isConnected) {
    return null;
  }

  // 检查是否在正确的网络
  const isCorrectNetwork = chainId === SUPPORTED_CHAIN.id;

  // 如果在正确的网络，显示当前网络名称
  if (isCorrectNetwork) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm">
        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        <span className="font-medium text-green-700">{SUPPORTED_CHAIN.name}</span>
      </div>
    );
  }

  // 如果不在正确的网络，显示切换按钮
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 rounded-lg bg-yellow-50 px-3 py-2 text-sm">
        <div className="h-2 w-2 rounded-full bg-yellow-500" />
        <span className="font-medium text-yellow-700">错误的网络</span>
      </div>
      <button
        onClick={() => switchChain({ chainId: SUPPORTED_CHAIN.id })}
        disabled={isPending}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? '切换中...' : `切换到 ${SUPPORTED_CHAIN.name}`}
      </button>
    </div>
  );
}

