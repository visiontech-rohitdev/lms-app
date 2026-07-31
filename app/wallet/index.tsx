import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Coins, ArrowUpRight, ArrowDownLeft, Calendar } from 'lucide-react-native';
import { useVCoinWallet, useVCoinHistory } from '../../src/hooks/useGamification';

export default function WalletScreen() {
  const router = useRouter();
  const { data: wallet, isLoading: isWalletLoading } = useVCoinWallet();
  const { data: history, isLoading: isHistoryLoading } = useVCoinHistory();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      {/* Header */}
      <View className="bg-indigo-600 px-6 pt-4 pb-8 rounded-b-[40px] shadow-sm">
        <View className="flex-row items-center mb-6">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-10 h-10 bg-white/20 rounded-full items-center justify-center mr-4"
          >
            <ArrowLeft size={20} color="#ffffff" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-white">VCoin Wallet</Text>
        </View>

        <View className="items-center justify-center py-4">
          <View className="w-20 h-20 bg-white rounded-full items-center justify-center shadow-lg shadow-indigo-900/30 mb-4">
            <Coins size={40} color="#eab308" />
          </View>
          <Text className="text-sm font-medium text-indigo-100 mb-1">Available Balance</Text>
          {isWalletLoading ? (
            <ActivityIndicator size="small" color="#ffffff" className="mt-2" />
          ) : (
            <Text className="text-5xl font-extrabold text-white">
              {wallet?.balance || 0} <Text className="text-2xl font-bold text-indigo-200">VC</Text>
            </Text>
          )}
        </View>
      </View>

      {/* Transaction History */}
      <ScrollView className="flex-1 px-6 -mt-4 pt-8 bg-slate-50 rounded-t-[30px]" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-lg font-bold text-slate-900">Transaction History</Text>
        </View>

        {isHistoryLoading ? (
          <View className="py-12 items-center justify-center">
            <ActivityIndicator size="large" color="#4f46e5" />
            <Text className="text-slate-500 mt-4 font-medium">Loading history...</Text>
          </View>
        ) : history && history.length > 0 ? (
          <View className="pb-8">
            {history.map((tx) => (
              <View key={tx._id} className="bg-white rounded-2xl p-4 shadow-sm shadow-slate-200/50 mb-3 flex-row items-center justify-between border border-slate-100">
                <View className="flex-row items-center flex-1">
                  <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${tx.type === 'CREDIT' ? 'bg-emerald-50' : 'bg-red-50'}`}>
                    {tx.type === 'CREDIT' ? (
                      <ArrowDownLeft size={24} color="#10b981" />
                    ) : (
                      <ArrowUpRight size={24} color="#ef4444" />
                    )}
                  </View>
                  <View className="flex-1 mr-2">
                    <Text className="text-base font-bold text-slate-900 mb-1" numberOfLines={1}>
                      {tx.description}
                    </Text>
                    <View className="flex-row items-center">
                      <Calendar size={12} color="#94a3b8" />
                      <Text className="text-xs text-slate-500 ml-1">
                        {formatDate(tx.createdAt)}
                      </Text>
                    </View>
                  </View>
                </View>
                <View className="items-end">
                  <Text className={`text-base font-bold ${tx.type === 'CREDIT' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {tx.type === 'CREDIT' ? '+' : '-'}{tx.amount}
                  </Text>
                  <Text className="text-xs text-slate-400 font-medium mt-1">VC</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className="py-12 items-center justify-center">
            <View className="w-16 h-16 bg-slate-100 rounded-full items-center justify-center mb-4">
              <Coins size={32} color="#94a3b8" />
            </View>
            <Text className="text-slate-500 font-medium">No transactions yet.</Text>
            <Text className="text-slate-400 text-sm text-center mt-2 px-8">
              Complete lessons and exams to earn VCoins!
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
