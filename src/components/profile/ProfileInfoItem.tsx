import React from 'react';
import { View, Text } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface ProfileInfoItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export const ProfileInfoItem: React.FC<ProfileInfoItemProps> = ({ icon: Icon, label, value }) => {
  return (
    <View className="flex-row items-center justify-between py-4 border-b border-slate-100">
      <View className="flex-row items-center">
        <View className="w-10 h-10 rounded-full bg-slate-50 items-center justify-center mr-3">
          <Icon size={20} color="#64748b" />
        </View>
        <Text className="text-base font-medium text-slate-700">{label}</Text>
      </View>
      <Text className="text-base text-slate-900 font-semibold">{value || 'Not provided'}</Text>
    </View>
  );
};
