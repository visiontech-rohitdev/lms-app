import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { PlayCircle } from 'lucide-react-native';

interface CourseProgress {
  id: string;
  title: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  image?: string;
}

interface ProgressCarouselProps {
  courses: CourseProgress[];
  onResume: (id: string) => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;

export const ProgressCarousel: React.FC<ProgressCarouselProps> = ({ courses, onResume }) => {
  return (
    <View className="mb-8">
      <View className="flex-row items-center justify-between mb-4 px-6">
        <Text className="text-xl font-bold text-slate-900">My Trainings</Text>
        <TouchableOpacity>
          <Text className="text-sm font-semibold text-indigo-600">See All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}
        snapToInterval={CARD_WIDTH + 16}
        decelerationRate="fast"
      >
        {courses.map((course) => (
          <View 
            key={course.id} 
            style={{ width: CARD_WIDTH }}
            className="bg-white rounded-2xl shadow-sm shadow-slate-200 border border-slate-100 overflow-hidden"
          >
            <View className="h-32 bg-slate-800 items-center justify-center">
              {/* Fallback pattern if no image */}
              <Text className="text-white/30 font-bold text-xl px-4 text-center">{course.title}</Text>
            </View>
            <View className="p-4">
              <Text className="font-bold text-slate-900 text-base mb-1" numberOfLines={1}>{course.title}</Text>
              <Text className="text-sm text-slate-500 mb-4">{course.completedModules}/{course.totalModules} Modules</Text>
              
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-sm font-semibold text-indigo-600">{course.progress}% Complete</Text>
              </View>
              <View className="h-2 bg-slate-100 rounded-full w-full overflow-hidden mb-4">
                <View 
                  className="h-full bg-indigo-500 rounded-full" 
                  style={{ width: `${course.progress}%` }} 
                />
              </View>
              
              <TouchableOpacity 
                className="flex-row items-center justify-center bg-indigo-50 py-2.5 rounded-lg"
                onPress={() => onResume(course.id)}
              >
                <PlayCircle size={18} color="#4f46e5" className="mr-2" />
                <Text className="text-indigo-600 font-semibold">Resume Learning</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
