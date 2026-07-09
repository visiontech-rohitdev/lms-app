import React from 'react';
import { View, Text } from 'react-native';
import { Coins, Trophy } from 'lucide-react-native';

interface StatsOverviewProps {
  vCoinBalance: number;
  rank: number;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ vCoinBalance, rank }) => {
  return (
    <View className="flex-row space-x-4 mb-8">
      {/* VCoin Card */}
      <View className="flex-1 bg-white p-4 rounded-2xl shadow-sm shadow-slate-200 border border-slate-100">
        <View className="flex-row items-center mb-2">
          <View className="bg-amber-100 p-2 rounded-lg mr-3">
            <Coins size={20} color="#d97706" />
          </View>
          <Text className="text-sm text-slate-500 font-medium">VCoin Balance</Text>
        </View>
        <Text className="text-2xl font-bold text-slate-900">{vCoinBalance.toLocaleString()}</Text>
      </View>

      {/* Leaderboard Card */}
      <View className="flex-1 bg-indigo-600 p-4 rounded-2xl shadow-sm shadow-indigo-300">
        <View className="flex-row items-center mb-2">
          <View className="bg-white/20 p-2 rounded-lg mr-3">
            <Trophy size={20} color="#ffffff" />
          </View>
          <Text className="text-sm text-indigo-100 font-medium">Leaderboard</Text>
        </View>
        <Text className="text-2xl font-bold text-white">#{rank}</Text>
      </View>
    </View>
  );
};
