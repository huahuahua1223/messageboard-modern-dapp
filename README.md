# 📝 MessageBoard Modern Dapp

一个现代化的链上留言板 Dapp，基于 **Viem**、**Wagmi** 和 **RainbowKit** 构建，展示了与以太坊智能合约交互的最佳实践。

## ✨ 特性

- 🔐 **钱包连接** - 使用 RainbowKit 提供美观的多钱包连接界面
- 🌐 **网络切换** - 自动检测网络并支持一键切换到 Sepolia 测试网
- ✍️ **发送留言** - 将留言永久存储在区块链上
- 📖 **查看留言** - 查看自己或任意地址的所有留言
- 📊 **实时状态追踪** - 完整的交易状态展示（等待确认 → 确认中 → 成功）
- 🎨 **现代化 UI** - 基于 TailwindCSS 的响应式设计
- 🔔 **通知系统** - 友好的 Toast 通知提示
- ⚡ **类型安全** - 完整的 TypeScript 支持

## 🛠 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite 7
- **区块链交互**: Viem 2.x + Wagmi 3.x
- **钱包连接**: RainbowKit 2.x
- **样式**: TailwindCSS 4.x
- **状态管理**: TanStack Query (React Query)

## 📋 前置要求

- Node.js >= 18
- pnpm >= 8 (推荐) 或 npm/yarn
- MetaMask 或其他 Web3 钱包
- Sepolia 测试网 ETH（用于支付 Gas 费）

### 获取测试 ETH

访问以下水龙头获取 Sepolia 测试网 ETH：
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
- [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/huahuahua1223/messageboard-modern-dapp.git
cd messageboard-modern-dapp
```

### 2. 安装依赖

```bash
pnpm install
# 或
npm install
```

### 3. 配置环境变量

创建 `.env` 文件（可参考 `.env.example`）：

```env
# WalletConnect Project ID (在 https://cloud.walletconnect.com/ 注册获取)
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here

# MessageBoard 合约地址 (Sepolia 测试网)
VITE_CONTRACT_ADDRESS=0xfD3fd6Dc8Ba106C6626B4c1504B4CA4Db986Dd14

# Sepolia RPC URL (可选，默认使用公共 RPC)
VITE_SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

### 4. 启动开发服务器

```bash
pnpm dev
# 或
npm run dev
```

应用将运行在 `http://localhost:5173`

## 📦 构建生产版本

```bash
pnpm build
# 或
npm run build
```

构建产物将生成在 `dist/` 目录。

## 🎯 功能说明

### 1. 连接钱包

点击右上角的 "Connect Wallet" 按钮，选择你的钱包（如 MetaMask）进行连接。

### 2. 切换网络

如果不在 Sepolia 测试网，应用会提示你切换网络，点击 "切换到 Sepolia" 按钮即可。

### 3. 发送留言

1. 在左侧的留言表单中输入内容（1-200 字符）
2. 点击 "发送留言" 按钮
3. 在钱包中确认交易
4. 等待交易确认（约 10-20 秒）
5. 成功后会显示 Etherscan 交易链接

### 4. 查看留言

- **查看自己的留言**：连接钱包后自动显示
- **查看他人留言**：在右侧输入框中输入以太坊地址，点击 "查询"
- **分页浏览**：如果留言超过 10 条，可使用底部的分页按钮

## 📂 项目结构

```
messageboard-modern-dapp/
├── src/
│   ├── components/          # React 组件
│   │   ├── ContractInfo.tsx      # 合约信息展示
│   │   ├── LoadingSpinner.tsx    # 加载动画
│   │   ├── MessageForm.tsx       # 留言表单
│   │   ├── MessageItem.tsx       # 单条留言
│   │   ├── MessageList.tsx       # 留言列表
│   │   ├── NetworkSwitcher.tsx   # 网络切换
│   │   └── Toast.tsx             # 通知组件
│   ├── config/              # 配置文件
│   │   └── wagmi.ts           # Wagmi 配置
│   │   └── contract.ts           # 合约 ABI 和地址
│   ├── hooks/               # 自定义 Hooks
│   │   ├── useMessageBoard.ts    # 合约交互 Hook
│   │   └── useToast.ts           # 通知 Hook
│   ├── types/               # TypeScript 类型定义
│   │   └── contract.ts
│   ├── utils/               # 工具函数
│   │   ├── constants.ts          # 常量定义
│   │   └── formatters.ts         # 格式化函数
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局样式
├── public/                  # 静态资源
├── .env                     # 环境变量（需自行创建）
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🔧 核心技术说明

### Wagmi Hooks

项目使用了以下 Wagmi Hooks：

- `useAccount` - 获取当前连接的钱包地址
- `useChainId` - 获取当前网络 ID
- `useSwitchChain` - 切换网络
- `useReadContract` - 读取合约数据（如留言数量）
- `useWriteContract` - 写入合约数据（发送留言）
- `useWaitForTransactionReceipt` - 等待交易确认
- `usePublicClient` - 获取公共客户端（用于批量读取）

### 合约交互

智能合约方法：

- `leaveMessage(string _msg)` - 发送留言
- `getMessage(address user, uint256 index)` - 读取指定留言
- `getMessageCount(address user)` - 获取留言总数

## 🎨 自定义配置

### 修改合约地址

编辑 `src/config/contract.ts`：

```typescript
export const MESSAGE_BOARD_ADDRESS: Address = '0xYourNewContractAddress';
```

或在 `.env` 文件中修改：

```env
VITE_CONTRACT_ADDRESS=0xYourNewContractAddress
```

### 调整样式

所有样式使用 TailwindCSS，可直接在组件中修改类名，或在 `src/index.css` 中添加自定义样式。

### 修改常量

编辑 `src/utils/constants.ts` 可修改：

- 留言长度限制
- 每页显示数量
- Toast 持续时间
- 等等

## 🐛 常见问题

### 1. 钱包连接失败

- 确保已安装 MetaMask 或其他 Web3 钱包
- 检查 `VITE_WALLETCONNECT_PROJECT_ID` 是否配置正确

### 2. 交易失败

- 确保账户有足够的 Sepolia ETH
- 检查是否在正确的网络（Sepolia）
- 查看钱包中的错误提示

### 3. 读取留言失败

- 确认合约地址是否正确
- 检查输入的查询地址是否有效
- 查看浏览器控制台的错误信息

### 4. 环境变量不生效

- 确保 `.env` 文件在项目根目录
- 重启开发服务器
- 环境变量必须以 `VITE_` 开头

## 🔗 相关链接

- **Viem 文档**: https://viem.sh
- **Wagmi 文档**: https://wagmi.sh
- **RainbowKit 文档**: https://www.rainbowkit.com
- **TailwindCSS 文档**: https://tailwindcss.com
- **Sepolia Etherscan**: https://sepolia.etherscan.io
- **合约地址**: [0xfD3fd6Dc8Ba106C6626B4c1504B4CA4Db986Dd14](https://sepolia.etherscan.io/address/0xfD3fd6Dc8Ba106C6626B4c1504B4CA4Db986Dd14)

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Web3 实习手册示例项目** | 由 [ETHPanda](https://ethpanda.org) 提供
