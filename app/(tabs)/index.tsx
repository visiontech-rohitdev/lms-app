import React from 'react';
import { View, ScrollView, ActivityIndicator, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../../src/store/hooks';
import { Header } from '../../src/components/dashboard/Header';
import { StatsOverview } from '../../src/components/dashboard/StatsOverview';
import { LiveClassCard } from '../../src/components/dashboard/LiveClassCard';
import { ProgressCarousel } from '../../src/components/dashboard/ProgressCarousel';
import { Announcements } from '../../src/components/dashboard/Announcements';
import { useMyEnrollments, useStudentInformation } from '../../src/hooks/useDashboard';

// removed mockCourses as we fetch from API
const mockAnnouncements = [
  {
    id: '1',
    title: 'New React Native course has been added to your curriculum.',
    date: 'Today, 09:00 AM',
    isNew: true,
  },
  {
    id: '2',
    title: 'System maintenance scheduled for this weekend.',
    date: 'Yesterday, 14:30 PM',
    isNew: false,
  },
];

export default function DashboardScreen() {
  const { user } = useAppSelector((state) => state.auth);
  const { data: courses, isLoading: isCoursesLoading } = useMyEnrollments();
  const { data: studentInfo } = useStudentInformation();

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        <View className="px-6 pt-6">
          <Header 
            userName={studentInfo?.name || user?.email?.split('@')[0] || 'Student'} 
            avatarLetter={studentInfo?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'S'} 
          />
          
          <StatsOverview vCoinBalance={1250} rank={14} />
          
          <LiveClassCard 
            title="State Management in React Native using Redux Toolkit"
            instructor="John Doe"
            time="10:00 AM - 11:30 AM"
            date="Today"
            onJoin={() => console.log('Joining class...')}
          />
        </View>

        {isCoursesLoading ? (
          <View className="py-8 items-center justify-center">
            <ActivityIndicator size="large" color="#4f46e5" />
            <Text className="text-gray-500 mt-2 text-sm">Loading your courses...</Text>
          </View>
        ) : (
          <ProgressCarousel 
            courses={courses || []} 
            onResume={(id) => console.log('Resuming course', id)} 
          />
        )}

        <Announcements items={mockAnnouncements} />

      </ScrollView>
    </SafeAreaView>
  );
}
