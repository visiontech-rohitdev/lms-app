import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, PlayCircle, FileText, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react-native';
import { useUnifiedStructure, useTrainingProgress, useMarkTopicComplete } from '../../src/hooks/useTraining';
import { UnifiedChapter, UnifiedTopic } from '../../src/types';

export default function UnifiedViewerScreen() {
  const { programId } = useLocalSearchParams<{ programId: string }>();
  const router = useRouter();

  const { data: structure, isLoading: isLoadingStructure, error: structureError } = useUnifiedStructure(programId as string);
  const { data: progressData, isLoading: isLoadingProgress } = useTrainingProgress(programId as string);
  const markCompleteMutation = useMarkTopicComplete(programId as string);

  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const handleTopicPress = (chapterId: string, topic: UnifiedTopic) => {
    router.push({
      pathname: '/training/player',
      params: {
        programId: programId as string,
        chapterId: chapterId,
        topicId: (topic._id || topic.id) as string,
        topicTitle: topic.title,
        contentType: topic.contentType,
        topicUrl: topic.url || ''
      }
    });
  };

  const renderTopicIcon = (type: string, isCompleted: boolean) => {
    if (isCompleted) return <CheckCircle size={20} color="#10b981" />;
    if (type === 'VIDEO') return <PlayCircle size={20} color="#64748b" />;
    return <FileText size={20} color="#64748b" />;
  };

  const renderChapter = (chapter: UnifiedChapter) => {
    const isExpanded = expandedChapters[chapter._id || chapter.id!];
    
    // Calculate chapter progress based on topics
    const totalTopics = chapter.topics?.length || 0;
    const completedTopics = chapter.topics?.filter(t => t.completed).length || 0;

    return (
      <View key={chapter._id || chapter.id} className="mb-4 bg-white rounded-xl shadow-sm shadow-slate-200 border border-slate-200 overflow-hidden">
        <TouchableOpacity 
          className="p-4 flex-row items-center justify-between bg-slate-50 border-b border-slate-200"
          onPress={() => toggleChapter(chapter._id || chapter.id!)}
          activeOpacity={0.7}
        >
          <View className="flex-1 pr-4">
            <Text className="text-base font-bold text-slate-900">{chapter.title}</Text>
            <Text className="text-xs text-slate-500 mt-1">{completedTopics} of {totalTopics} Topics Completed</Text>
          </View>
          {isExpanded ? <ChevronUp size={20} color="#64748b" /> : <ChevronDown size={20} color="#64748b" />}
        </TouchableOpacity>

        {isExpanded && (
          <View className="bg-white">
            {chapter.topics?.map((topic, index) => {
              const isLast = index === chapter.topics.length - 1;
              return (
                <TouchableOpacity
                  key={topic._id || topic.id}
                  className={`p-4 flex-row items-center ${!isLast ? 'border-b border-slate-100' : ''}`}
                  onPress={() => handleTopicPress(chapter._id || chapter.id!, topic)}
                  activeOpacity={0.6}
                >
                  <View className="mr-3">
                    {renderTopicIcon(topic.contentType, !!topic.completed)}
                  </View>
                  <View className="flex-1">
                    <Text className={`text-sm ${topic.completed ? 'text-slate-500 line-through' : 'text-slate-700 font-medium'}`}>
                      {topic.title}
                    </Text>
                    {topic.duration && (
                      <Text className="text-xs text-slate-400 mt-0.5">{topic.duration} mins</Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
            
            {(!chapter.topics || chapter.topics.length === 0) && (
              <View className="p-4 items-center">
                <Text className="text-sm text-slate-400">No topics available in this chapter.</Text>
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  const isLoading = isLoadingStructure || isLoadingProgress;

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center px-4 py-4 bg-white border-b border-slate-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 rounded-full active:bg-slate-100">
          <ArrowLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900 flex-1 ml-2" numberOfLines={1}>
          {structure?.title || 'Program Viewer'}
        </Text>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#4f46e5" />
        </View>
      ) : structureError ? (
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-rose-500 text-center">Failed to load program structure. Please try again.</Text>
        </View>
      ) : (
        <ScrollView className="flex-1" contentContainerClassName="p-4 pb-20" showsVerticalScrollIndicator={false}>
          {/* Progress Overview Card */}
          <View className="bg-indigo-600 rounded-2xl p-5 mb-6 shadow-md shadow-indigo-200">
            <Text className="text-indigo-100 font-medium mb-1">Overall Progress</Text>
            <View className="flex-row items-end justify-between mb-3">
              <Text className="text-white text-3xl font-bold">{Math.round(progressData?.overallProgress || 0)}%</Text>
              <Text className="text-indigo-200 text-sm mb-1">Keep it up!</Text>
            </View>
            <View className="h-2 w-full bg-indigo-900/30 rounded-full overflow-hidden">
              <View 
                className="h-full bg-emerald-400 rounded-full" 
                style={{ width: `${progressData?.overallProgress || 0}%` }} 
              />
            </View>
          </View>

          <Text className="text-lg font-bold text-slate-900 mb-4">Curriculum</Text>

          {structure?.chapters?.map(renderChapter)}

          {(!structure?.chapters || structure?.chapters.length === 0) && (
            <View className="items-center justify-center p-10 bg-white rounded-2xl border border-slate-200 mt-4">
              <FileText size={48} color="#cbd5e1" />
              <Text className="text-slate-500 text-center mt-4 font-medium">No curriculum content available yet.</Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
