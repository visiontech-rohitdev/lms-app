import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { BellRing, ChevronRight } from 'lucide-react-native';

interface Announcement {
  id: string;
  title: string;
  date: string;
  isNew: boolean;
}

interface AnnouncementsProps {
  items: Announcement[];
}

export const Announcements: React.FC<AnnouncementsProps> = ({ items }) => {
  return (
    <View className="mb-8 px-6">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-xl font-bold text-slate-900">Latest News</Text>
      </View>

      <View className="bg-white rounded-2xl shadow-sm shadow-slate-200 border border-slate-100 overflow-hidden">
        {items.map((item, index) => (
          <TouchableOpacity 
            key={item.id}
            className={`flex-row items-center p-4 ${index !== items.length - 1 ? 'border-b border-slate-100' : ''}`}
          >
            <View className={`h-10 w-10 rounded-full items-center justify-center mr-4 ${item.isNew ? 'bg-indigo-100' : 'bg-slate-100'}`}>
              <BellRing size={18} color={item.isNew ? '#4f46e5' : '#64748b'} />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center mb-1">
                {item.isNew && (
                  <View className="bg-rose-100 px-1.5 py-0.5 rounded mr-2">
                    <Text className="text-[10px] font-bold text-rose-600 uppercase">New</Text>
                  </View>
                )}
                <Text className="text-xs text-slate-500">{item.date}</Text>
              </View>
              <Text className="text-slate-900 font-semibold" numberOfLines={2}>{item.title}</Text>
            </View>
            <ChevronRight size={20} color="#cbd5e1" className="ml-2" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
