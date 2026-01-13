import { sepolia } from 'wagmi/chains';

// 链配置
export const SUPPORTED_CHAIN = sepolia;
export const CHAIN_ID = sepolia.id;

// Etherscan 配置
export const ETHERSCAN_URL = 'https://sepolia.etherscan.io';

// 留言限制
export const MESSAGE_MIN_LENGTH = 1;
export const MESSAGE_MAX_LENGTH = 200;

// 分页配置
export const MESSAGES_PER_PAGE = 10;

// Toast 配置
export const TOAST_DURATION = 5000; // 5秒
export const TOAST_SUCCESS_DURATION = 3000; // 3秒

// 轮询间隔
export const REFETCH_INTERVAL = 10000; // 10秒

