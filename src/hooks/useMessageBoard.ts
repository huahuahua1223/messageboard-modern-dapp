import { useState, useEffect, useCallback } from 'react';
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt, usePublicClient, useWatchContractEvent } from 'wagmi';
import type { Address } from 'viem';
import { MESSAGE_BOARD_ADDRESS, MESSAGE_BOARD_ABI } from '../config/contract';
import type { Message } from '../types/contract';

/**
 * 留言板合约交互 Hook
 */
export function useMessageBoard() {
  const { address } = useAccount();
  const publicClient = usePublicClient();
  const [targetAddress, setTargetAddress] = useState<Address | undefined>(address);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // 读取留言数量
  const { 
    data: messageCount, 
    refetch: refetchCount,
    isLoading: isCountLoading,
  } = useReadContract({
    address: MESSAGE_BOARD_ADDRESS,
    abi: MESSAGE_BOARD_ABI,
    functionName: 'getMessageCount',
    args: targetAddress ? [targetAddress] : undefined,
    query: {
      enabled: !!targetAddress,
    },
  });

  // 写入留言
  const { 
    writeContract, 
    data: hash, 
    isPending: isWritePending,
    error: writeError,
    reset: resetWrite,
  } = useWriteContract();

  // 等待交易确认
  const { 
    isLoading: isConfirming, 
    isSuccess: isConfirmed,
    error: confirmError,
  } = useWaitForTransactionReceipt({ 
    hash,
  });

  /**
   * 发送留言
   */
  const leaveMessage = useCallback((message: string) => {
    if (!message || message.trim().length === 0) {
      throw new Error('留言内容不能为空');
    }
    
    writeContract({
      address: MESSAGE_BOARD_ADDRESS,
      abi: MESSAGE_BOARD_ABI,
      functionName: 'leaveMessage',
      args: [message],
    });
  }, [writeContract]);

  /**
   * 读取单条留言
   */
  const getMessage = useCallback(async (user: Address, index: number): Promise<string> => {
    if (!publicClient) {
      throw new Error('Public client not available');
    }

    try {
      const message = await publicClient.readContract({
        address: MESSAGE_BOARD_ADDRESS,
        abi: MESSAGE_BOARD_ABI,
        functionName: 'getMessage',
        args: [user, BigInt(index)],
      });
      return message as string;
    } catch (error) {
      console.error('读取留言失败:', error);
      throw error;
    }
  }, [publicClient]);

  /**
   * 批量读取留言
   */
  const loadMessages = useCallback(async (user: Address, count: number) => {
    if (!publicClient || count === 0) {
      setMessages([]);
      return;
    }

    setIsLoadingMessages(true);
    try {
      const messagePromises = Array.from({ length: count }, (_, i) =>
        getMessage(user, i)
      );
      
      const messageContents = await Promise.all(messagePromises);
      
      const loadedMessages: Message[] = messageContents.map((content, index) => ({
        content,
        sender: user,
        timestamp: Date.now() / 1000, // 注意：合约没有存储时间戳，这里用当前时间模拟
        index,
      }));

      setMessages(loadedMessages.reverse()); // 最新的在前面
    } catch (error) {
      console.error('加载留言失败:', error);
      setMessages([]);
    } finally {
      setIsLoadingMessages(false);
    }
  }, [publicClient, getMessage]);

  /**
   * 当目标地址或留言数量变化时重新加载留言
   */
  useEffect(() => {
    if (targetAddress && messageCount !== undefined) {
      loadMessages(targetAddress, Number(messageCount));
    } else {
      setMessages([]);
    }
  }, [targetAddress, messageCount, loadMessages]);

  /**
   * 当当前连接地址变化时，更新目标地址
   */
  useEffect(() => {
    if (address && !targetAddress) {
      setTargetAddress(address);
    }
  }, [address, targetAddress]);

  /**
   * 当交易确认后，刷新留言数量
   */
  useEffect(() => {
    if (isConfirmed) {
      refetchCount();
    }
  }, [isConfirmed, refetchCount]);

  /**
   * 监听 NewMessage 事件，实时更新留言列表
   */
  useWatchContractEvent({
    address: MESSAGE_BOARD_ADDRESS,
    abi: MESSAGE_BOARD_ABI,
    eventName: 'NewMessage',
    onLogs(logs) {
      console.log('收到新留言事件:', logs);
      // 只在有目标地址时才刷新（静默刷新，不显示通知）
      if (targetAddress) {
        refetchCount();
      }
    },
  });

  return {
    // 数据
    messageCount: messageCount ? Number(messageCount) : 0,
    messages,
    targetAddress,
    
    // 加载状态
    isLoadingMessages,
    isCountLoading,
    
    // 交易状态
    isWritePending,
    isConfirming,
    isConfirmed,
    hash,
    
    // 错误
    writeError,
    confirmError,
    
    // 方法
    leaveMessage,
    getMessage,
    setTargetAddress,
    refetchCount,
    resetWrite,
  };
}

