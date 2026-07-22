import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, Award, ChevronRight, FileText } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useExams } from '../../src/hooks/useExam';
import { Exam, ExamStatus } from '../../src/types/exam';

const FILTER_TABS: { label: string; value: string }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Upcoming', value: 'pending' },
  { label: 'Completed', value: 'completed' },
];

export default function ExamsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>('all');
  const { data, isLoading, isError, refetch, isFetching } = useExams(activeTab);

  const getStatusColor = (status: ExamStatus) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700';
      case 'pending': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-slate-100 text-slate-700';
      case 'missed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: ExamStatus) => {
    switch (status) {
      case 'active': return 'Available Now';
      case 'pending': return 'Upcoming';
      case 'completed': return 'Completed';
      case 'missed': return 'Missed';
      default: return status;
    }
  };

  const renderExamCard = ({ item }: { item: Exam }) => (
    <TouchableOpacity 
      className="bg-white p-4 rounded-xl mb-4 border border-slate-200 shadow-sm shadow-slate-100"
      activeOpacity={0.7}
      onPress={() => {
        if (item.status === 'active') {
          router.push(`/exam/${item.id}`);
        }
      }}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className={`px-2.5 py-1 rounded-full ${getStatusColor(item.status).split(' ')[0]}`}>
          <Text className={`text-xs font-medium ${getStatusColor(item.status).split(' ')[1]}`}>
            {getStatusLabel(item.status)}
          </Text>
        </View>
        <Text className="text-xs text-slate-500 font-medium">
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
      
      <Text className="text-lg font-bold text-slate-900 mb-2">{item.title}</Text>
      
      {item.description && (
        <Text className="text-sm text-slate-500 mb-4 leading-5" numberOfLines={2}>
          {item.description}
        </Text>
      )}

      <View className="flex-row items-center border-t border-slate-100 pt-3 mt-1">
        <View className="flex-row items-center mr-4">
          <Clock size={16} color="#64748b" className="mr-1.5" />
          <Text className="text-xs font-medium text-slate-600">{item.duration} mins</Text>
        </View>
        <View className="flex-row items-center">
          <Award size={16} color="#64748b" className="mr-1.5" />
          <Text className="text-xs font-medium text-slate-600">{item.totalMarks} marks</Text>
        </View>
        <View className="flex-1 items-end">
          <ChevronRight size={20} color="#94a3b8" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50 edges={['top']}">
      <View className="px-5 pt-4 pb-2 bg-white border-b border-slate-200">
        <Text className="text-2xl font-bold text-slate-900 mb-4">Examinations</Text>
        
        {/* Filter Tabs */}
        <View className="flex-row">
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={FILTER_TABS}
            keyExtractor={(item) => item.value}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => setActiveTab(item.value)}
                className={`mr-3 px-4 py-2 rounded-full border ${
                  activeTab === item.value 
                    ? 'bg-indigo-600 border-indigo-600' 
                    : 'bg-white border-slate-200'
                }`}
              >
                <Text 
                  className={`font-semibold text-sm ${
                    activeTab === item.value ? 'text-white' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>

      <View className="flex-1 px-5 pt-4">
        {isLoading ? (
          <View className="flex-1 justify-center items-center">
            <ActivityIndicator size="large" color="#4f46e5" />
            <Text className="mt-4 text-slate-500 font-medium">Loading exams...</Text>
          </View>
        ) : isError ? (
          <View className="flex-1 justify-center items-center">
            <FileText size={48} color="#cbd5e1" className="mb-4" />
            <Text className="text-lg font-bold text-slate-700 mb-2">Failed to load exams</Text>
            <TouchableOpacity 
              onPress={() => refetch()}
              className="bg-indigo-100 px-6 py-2.5 rounded-lg mt-2"
            >
              <Text className="text-indigo-700 font-semibold">Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : data?.exams.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <FileText size={48} color="#cbd5e1" className="mb-4" />
            <Text className="text-lg font-bold text-slate-700 mb-2">No Exams Found</Text>
            <Text className="text-slate-500 text-center px-4">
              There are no {activeTab !== 'all' ? activeTab : ''} exams available at the moment.
            </Text>
          </View>
        ) : (
          <FlatList
            data={data?.exams}
            keyExtractor={(item) => item.id}
            renderItem={renderExamCard}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            refreshControl={
              <RefreshControl 
                refreshing={isFetching && !isLoading} 
                onRefresh={refetch} 
                colors={['#4f46e5']} 
                tintColor="#4f46e5"
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
