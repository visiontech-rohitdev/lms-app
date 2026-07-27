import React from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Briefcase, MapPin, DollarSign, Clock } from 'lucide-react-native';
import { useJobs } from '../../src/hooks/useJobs';
import { IJob } from '../../src/types/job';

export default function JobsScreen() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useJobs();

  const jobs = data?.data || [];

  const renderJobItem = ({ item }: { item: IJob }) => (
    <TouchableOpacity
      className="bg-white rounded-2xl p-5 mb-4 shadow-sm border border-slate-100"
      activeOpacity={0.7}
      onPress={() => router.push(`/job/${item._id}`)}
    >
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-1 mr-3">
          <Text className="text-lg font-bold text-slate-900 mb-1" numberOfLines={1}>
            {item.title}
          </Text>
          <Text className="text-slate-600 font-medium" numberOfLines={1}>
            {item.company}
          </Text>
        </View>
        <View className="bg-indigo-50 p-2 rounded-xl">
          <Briefcase size={20} color="#4F46E5" />
        </View>
      </View>

      <View className="flex-row flex-wrap mt-2">
        <View className="flex-row items-center mr-4 mb-2">
          <MapPin size={14} color="#64748B" />
          <Text className="text-slate-500 text-xs ml-1">{item.location}</Text>
        </View>
        {item.type && (
          <View className="flex-row items-center mr-4 mb-2">
            <Clock size={14} color="#64748B" />
            <Text className="text-slate-500 text-xs ml-1">{item.type}</Text>
          </View>
        )}
        {item.ctc && (
          <View className="flex-row items-center mb-2">
            <DollarSign size={14} color="#64748B" />
            <Text className="text-slate-500 text-xs ml-1">{item.ctc}</Text>
          </View>
        )}
      </View>

      <View className="flex-row flex-wrap mt-3 gap-2">
        {item.skills?.slice(0, 3).map((skill, index) => (
          <View key={index} className="bg-slate-100 px-3 py-1 rounded-full">
            <Text className="text-slate-600 text-xs font-medium">{skill}</Text>
          </View>
        ))}
        {(item.skills?.length || 0) > 3 && (
          <View className="bg-slate-100 px-3 py-1 rounded-full">
            <Text className="text-slate-600 text-xs font-medium">+{item.skills!.length - 3}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-5 pt-6 pb-2">
        <Text className="text-3xl font-extrabold text-slate-900">Job Portal</Text>
        <Text className="text-slate-500 mt-2">Find your next career opportunity</Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center p-5">
          <Text className="text-red-500 text-center mb-4">Failed to load jobs. Please try again.</Text>
          <TouchableOpacity
            className="bg-indigo-600 px-6 py-3 rounded-xl"
            onPress={() => refetch()}
          >
            <Text className="text-white font-semibold">Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item._id}
          renderItem={renderJobItem}
          contentContainerClassName="p-5 pb-20"
          showsVerticalScrollIndicator={false}
          refreshing={isLoading}
          onRefresh={refetch}
          ListEmptyComponent={
            <View className="items-center justify-center py-10">
              <Text className="text-slate-500 text-base text-center">No jobs available right now.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
