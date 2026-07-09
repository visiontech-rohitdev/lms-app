import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Video, Clock, Calendar } from 'lucide-react-native';

interface LiveClassCardProps {
  title: string;
  instructor: string;
  time: string;
  date: string;
  onJoin: () => void;
}

export const LiveClassCard: React.FC<LiveClassCardProps> = ({ title, instructor, time, date, onJoin }) => {
  return (
    <View className="mb-8">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-xl font-bold text-slate-900">Today's Class</Text>
        <TouchableOpacity>
          <Text className="text-sm font-semibold text-indigo-600">View All</Text>
        </TouchableOpacity>
      </View>
      
      <View className="bg-white p-5 rounded-2xl shadow-sm shadow-slate-200 border border-slate-100">
        <View className="flex-row items-start justify-between mb-4">
          <View className="flex-1">
            <View className="bg-rose-100 self-start px-2 py-1 rounded mb-2 flex-row items-center">
              <View className="h-1.5 w-1.5 bg-rose-500 rounded-full mr-1.5" />
              <Text className="text-xs font-bold text-rose-600 uppercase tracking-wider">Live</Text>
            </View>
            <Text className="text-lg font-bold text-slate-900 mb-1" numberOfLines={2}>{title}</Text>
            <Text className="text-sm text-slate-500 font-medium">by {instructor}</Text>
          </View>
          <View className="bg-indigo-50 p-3 rounded-xl ml-4">
            <Video size={24} color="#4f46e5" />
          </View>
        </View>

        <View className="flex-row items-center mb-4 space-x-4">
          <View className="flex-row items-center">
            <Clock size={16} color="#64748b" className="mr-1.5" />
            <Text className="text-sm text-slate-600 font-medium">{time}</Text>
          </View>
          <View className="flex-row items-center">
            <Calendar size={16} color="#64748b" className="mr-1.5" />
            <Text className="text-sm text-slate-600 font-medium">{date}</Text>
          </View>
        </View>

        <TouchableOpacity 
          className="bg-indigo-600 py-3 rounded-xl items-center justify-center flex-row"
          onPress={onJoin}
        >
          <Text className="text-white font-semibold text-base">Join Session</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
