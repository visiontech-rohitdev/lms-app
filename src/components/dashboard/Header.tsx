import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Bell } from 'lucide-react-native';

interface HeaderProps {
  userName: string;
  avatarLetter: string;
}

export const Header: React.FC<HeaderProps> = ({ userName, avatarLetter }) => {
  return (
    <View className="flex-row items-center justify-between mb-6">
      <View className="flex-row items-center">
        <View className="h-12 w-12 bg-indigo-100 rounded-full items-center justify-center mr-4 shadow-sm shadow-indigo-200">
          <Text className="text-xl text-indigo-700 font-bold">{avatarLetter}</Text>
        </View>
        <View>
          <Text className="text-sm text-slate-500 font-medium">Welcome back,</Text>
          <Text className="text-xl font-bold text-slate-900">{userName}</Text>
        </View>
      </View>
      <TouchableOpacity className="h-10 w-10 bg-white rounded-full items-center justify-center shadow-sm shadow-slate-200 border border-slate-100">
        <Bell size={20} color="#64748b" />
        {/* Notification Badge */}
        <View className="absolute top-2 right-2 h-2.5 w-2.5 bg-rose-500 rounded-full border-2 border-white" />
      </TouchableOpacity>
    </View>
  );
};
