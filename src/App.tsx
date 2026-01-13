import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useToast } from "./hooks/useToast";
import { ToastContainer } from "./components/Toast";
import NetworkSwitcher from "./components/NetworkSwitcher";
import MessageForm from "./components/MessageForm";
import MessageList from "./components/MessageList";
import ContractInfo from "./components/ContractInfo";

export default function App() {
  const { toasts, removeToast, success, error } = useToast();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {/* Toast 通知容器 */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-indigo-600">
              📝 链上留言板
            </h1>
            <div className="flex items-center gap-4">
              <NetworkSwitcher />
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 左侧：留言表单和合约信息 */}
          <div className="space-y-6 lg:col-span-1">
            <MessageForm
              onSuccess={() => {
                // 留言发送成功，不显示 toast，因为已经有交易状态提示
              }}
              onError={(msg) => error(msg)}
            />
            <ContractInfo />
          </div>

          {/* 右侧：留言列表 */}
          <div className="lg:col-span-2">
            <MessageList />
          </div>
        </div>
      </main>

      {/* 底部信息 */}
      <footer className="mt-12 border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-gray-600">
          <p>
            构建于{' '}
            <a
              href="https://viem.sh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              Viem
            </a>{' '}
            和{' '}
            <a
              href="https://wagmi.sh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              Wagmi
            </a>
          </p>
          <p className="mt-2 text-sm">
            Web3 实习手册示例项目 |{' '}
            <a
              href="https://ethpanda.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              ETHPanda
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
