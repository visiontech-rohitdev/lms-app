import React from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { PlayCircle, CheckCircle } from 'lucide-react-native';
import { useMyEnrollments } from '../../src/hooks/useDashboard';
import { DashboardCourse } from '../../src/types';

export default function TrainingScreen() {
  const router = useRouter();
  const { data: courses, isLoading, error } = useMyEnrollments();

  const handleProgramPress = (programId: string) => {
    router.push(`/training/${programId}`);
  };

  const renderCourseItem = ({ item }: { item: DashboardCourse }) => {
    const progressPercent = item.totalModules > 0 ? (item.progress || 0) : 0;
    const isCompleted = progressPercent >= 100;

    return (
      <TouchableOpacity 
        className="bg-white rounded-xl p-4 mb-4 shadow-sm shadow-slate-200 border border-slate-100 flex-row items-center"
        onPress={() => handleProgramPress(item.id)}
        activeOpacity={0.7}
      >
        <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${isCompleted ? 'bg-emerald-100' : 'bg-indigo-100'}`}>
          {isCompleted ? (
            <CheckCircle size={24} color="#10b981" />
          ) : (
            <PlayCircle size={24} color="#4f46e5" />
          )}
        </View>
        <View className="flex-1">
          <Text className="text-base font-bold text-slate-900 mb-1" numberOfLines={2}>{item.title}</Text>
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-xs text-slate-500">{item.completedModules} / {item.totalModules} Modules</Text>
            <Text className="text-xs font-semibold text-indigo-600">{Math.round(progressPercent)}%</Text>
          </View>
          {/* Progress Bar */}
          <View className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <View 
              className={`h-full rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`} 
              style={{ width: `${progressPercent}%` }} 
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-6 pt-6 pb-4">
        <Text className="text-2xl font-bold text-slate-900">My Training</Text>
        <Text className="text-sm text-slate-500 mt-1">Select a program to continue learning</Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#4f46e5" />
        </View>
      ) : error ? (
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-rose-500 text-center">Failed to load training programs. Please try again.</Text>
        </View>
      ) : (
        <FlatList
          data={courses || []}
          keyExtractor={(item) => item.id}
          renderItem={renderCourseItem}
          contentContainerClassName="px-6 pb-20 pt-2"
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center p-10 bg-white rounded-2xl border border-slate-100 mt-4">
              <BookOpen size={48} color="#cbd5e1" />
              <Text className="text-slate-500 text-center mt-4 font-medium">You are not enrolled in any programs yet.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

// Ensure BookOpen is imported if used in ListEmptyComponent
import { BookOpen } from 'lucide-react-native';
