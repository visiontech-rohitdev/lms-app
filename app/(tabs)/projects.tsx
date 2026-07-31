import React from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Folder, Calendar, CheckCircle2, AlertCircle } from 'lucide-react-native';
import { useProjects } from '../../src/hooks/useProjects';
import { StudentProject } from '../../src/types/project';

export default function ProjectsScreen() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useProjects();

  const projects = data?.data || [];

  const renderProjectItem = ({ item }: { item: StudentProject }) => {
    const isSubmitted = !!item.submission;
    const statusColor = isSubmitted ? '#10B981' : '#F59E0B'; // emerald-500 or amber-500
    const StatusIcon = isSubmitted ? CheckCircle2 : AlertCircle;

    return (
      <TouchableOpacity
        className="bg-white rounded-2xl p-5 mb-4 shadow-sm border border-slate-100"
        activeOpacity={0.7}
        onPress={() => router.push(`/project/${item._id}`)}
      >
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 mr-3">
            <Text className="text-lg font-bold text-slate-900 mb-1" numberOfLines={1}>
              {item.title}
            </Text>
            <Text className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-2">
              {item.type} PROJECT
            </Text>
          </View>
          <View className="bg-indigo-50 p-2 rounded-xl">
            <Folder size={20} color="#4F46E5" />
          </View>
        </View>

        <View className="flex-row flex-wrap mt-2 items-center justify-between">
          {item.deadline && (
            <View className="flex-row items-center">
              <Calendar size={14} color="#64748B" />
              <Text className="text-slate-500 text-xs ml-1">
                Due: {new Date(item.deadline).toLocaleDateString()}
              </Text>
            </View>
          )}

          <View className="flex-row items-center">
            <StatusIcon size={14} color={statusColor} />
            <Text style={{ color: statusColor }} className="text-xs ml-1 font-semibold">
              {isSubmitted ? 'Submitted' : 'Pending'}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-5 pt-6 pb-2">
        <Text className="text-3xl font-extrabold text-slate-900">Projects</Text>
        <Text className="text-slate-500 mt-2">Manage and submit your course projects</Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center p-5">
          <Text className="text-red-500 text-center mb-4">Failed to load projects. Please try again.</Text>
          <TouchableOpacity
            className="bg-indigo-600 px-6 py-3 rounded-xl"
            onPress={() => refetch()}
          >
            <Text className="text-white font-semibold">Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={projects}
          keyExtractor={(item) => item._id}
          renderItem={renderProjectItem}
          contentContainerClassName="p-5 pb-20"
          showsVerticalScrollIndicator={false}
          refreshing={isLoading}
          onRefresh={refetch}
          ListEmptyComponent={
            <View className="items-center justify-center py-10">
              <Text className="text-slate-500 text-base text-center">No projects assigned right now.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
