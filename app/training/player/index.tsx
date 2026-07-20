import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, PlayCircle, FileText, CheckCircle, Info, DownloadCloud } from 'lucide-react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { WebView } from 'react-native-webview';
import { useMarkTopicComplete } from '../../../src/hooks/useTraining';

const { width } = Dimensions.get('window');
const PLAYER_HEIGHT = width * (9 / 16); // 16:9 aspect ratio

export default function CoursePlayerScreen() {
  const router = useRouter();
  const { programId, chapterId, topicId, topicTitle, contentType, topicUrl } = useLocalSearchParams<{
    programId: string;
    chapterId: string;
    topicId: string;
    topicTitle: string;
    contentType: string;
    topicUrl?: string;
  }>();

  const [activeTab, setActiveTab] = useState<'overview' | 'resources'>('overview');

  const markCompleteMutation = useMarkTopicComplete(programId as string);

  const handleMarkComplete = () => {
    if (markCompleteMutation.isPending) return;
    
    markCompleteMutation.mutate(
      { chapterId: chapterId as string, topicId: topicId as string },
      {
        onSuccess: () => {
          Alert.alert('Success', 'Topic marked as complete!', [
            { text: 'OK', onPress: () => router.back() }
          ]);
        },
        onError: (error) => {
          Alert.alert('Error', 'Failed to mark topic as complete. Please try again.');
        }
      }
    );
  };

  const videoSource = topicUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  const player = useVideoPlayer(videoSource, player => {
    player.loop = false;
    player.pause();
  });

  const renderContentPlaceholder = () => {
    return (
      <View 
        className="bg-slate-900 items-center justify-center relative overflow-hidden"
        style={{ width: '100%', height: PLAYER_HEIGHT }}
      >
        {contentType === 'VIDEO' ? (
          <VideoView 
            style={{ width: '100%', height: '100%' }}
            player={player}
            allowsFullscreen
            allowsPictureInPicture
          />
        ) : (
          <WebView 
            style={{ flex: 1, width: '100%' }}
            source={{ uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(topicUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf')}` }}
            startInLoadingState
            renderLoading={() => (
              <View className="absolute inset-0 items-center justify-center bg-slate-900" style={{ width: '100%', height: PLAYER_HEIGHT }}>
                <ActivityIndicator size="large" color="#4f46e5" />
              </View>
            )}
          />
        )}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-slate-900 border-b border-slate-800">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 rounded-full active:bg-slate-800">
          <ArrowLeft size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text className="text-base font-bold text-white flex-1 ml-2" numberOfLines={1}>
          {topicTitle || 'Course Player'}
        </Text>
      </View>

      {/* Media Player Area */}
      {renderContentPlaceholder()}

      {/* Tabs */}
      <View className="flex-row border-b border-slate-200 bg-white">
        <TouchableOpacity 
          className={`flex-1 py-4 items-center border-b-2 ${activeTab === 'overview' ? 'border-indigo-600' : 'border-transparent'}`}
          onPress={() => setActiveTab('overview')}
        >
          <Text className={`font-semibold ${activeTab === 'overview' ? 'text-indigo-600' : 'text-slate-500'}`}>Overview</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-4 items-center border-b-2 ${activeTab === 'resources' ? 'border-indigo-600' : 'border-transparent'}`}
          onPress={() => setActiveTab('resources')}
        >
          <Text className={`font-semibold ${activeTab === 'resources' ? 'text-indigo-600' : 'text-slate-500'}`}>Resources</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 bg-white" contentContainerClassName="p-5 pb-24">
        {activeTab === 'overview' ? (
          <View>
            <Text className="text-xl font-bold text-slate-900 mb-2">{topicTitle || 'Topic Title'}</Text>
            <View className="flex-row items-center mb-6">
              <View className="bg-indigo-50 px-2.5 py-1 rounded-md mr-3">
                <Text className="text-indigo-600 text-xs font-bold uppercase tracking-wider">{contentType || 'CONTENT'}</Text>
              </View>
              <Text className="text-sm text-slate-500">Duration: 10 mins</Text>
            </View>

            <Text className="text-lg font-bold text-slate-800 mb-2">Description</Text>
            <Text className="text-slate-600 leading-6 mb-6">
              This is a placeholder description for the topic. In a real application, this would fetch the detailed description from the backend structure for the specific topic being viewed.
            </Text>

            <View className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex-row items-start">
              <Info size={20} color="#64748b" className="mr-3 mt-0.5" />
              <View className="flex-1">
                <Text className="text-slate-700 font-medium mb-1">Important Note</Text>
                <Text className="text-slate-500 text-sm leading-5">
                  Make sure to complete this module to unlock the next chapter. Your progress is automatically tracked.
                </Text>
              </View>
            </View>
          </View>
        ) : (
          <View>
            <Text className="text-lg font-bold text-slate-800 mb-4">Additional Resources</Text>
            
            <TouchableOpacity className="flex-row items-center p-4 border border-slate-200 rounded-xl mb-3 active:bg-slate-50">
              <View className="w-10 h-10 bg-indigo-50 rounded-lg items-center justify-center mr-3">
                <FileText size={20} color="#4f46e5" />
              </View>
              <View className="flex-1">
                <Text className="font-medium text-slate-800">Presentation_Slides.pdf</Text>
                <Text className="text-xs text-slate-500 mt-0.5">2.4 MB • PDF Document</Text>
              </View>
              <DownloadCloud size={20} color="#64748b" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center p-4 border border-slate-200 rounded-xl mb-3 active:bg-slate-50">
              <View className="w-10 h-10 bg-indigo-50 rounded-lg items-center justify-center mr-3">
                <FileText size={20} color="#4f46e5" />
              </View>
              <View className="flex-1">
                <Text className="font-medium text-slate-800">Cheat_Sheet.pdf</Text>
                <Text className="text-xs text-slate-500 mt-0.5">1.1 MB • PDF Document</Text>
              </View>
              <DownloadCloud size={20} color="#64748b" />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Bottom Action Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg shadow-black pb-8">
        <TouchableOpacity 
          className={`py-3.5 rounded-xl flex-row items-center justify-center ${markCompleteMutation.isPending ? 'bg-emerald-400' : 'bg-emerald-500 active:bg-emerald-600'}`}
          onPress={handleMarkComplete}
          disabled={markCompleteMutation.isPending}
        >
          {markCompleteMutation.isPending ? (
            <ActivityIndicator size="small" color="#ffffff" className="mr-2" />
          ) : (
            <CheckCircle size={20} color="#ffffff" className="mr-2" />
          )}
          <Text className="text-white font-bold text-base">
            {markCompleteMutation.isPending ? 'Marking...' : 'Mark as Complete'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


