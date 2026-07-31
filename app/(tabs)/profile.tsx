import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Mail, Phone, MapPin, User as UserIcon, Calendar, Edit3, Shield, BookOpen, Star, Settings, Award, ChevronRight } from 'lucide-react-native';
import { useAppSelector } from '../../src/store/hooks';
import { useStudentInformation } from '../../src/hooks/useDashboard';
import { ProfileInfoItem } from '../../src/components/profile/ProfileInfoItem';

export default function ProfileScreen() {
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const { data: studentInfo, isLoading } = useStudentInformation();

  // Force re-render to clear any stuck React Query states
  console.log("ProfileScreen rendering, isLoading:", isLoading);


  const getInitials = (name?: string, email?: string) => {
    if (name) return name.charAt(0).toUpperCase();
    if (email) return email.charAt(0).toUpperCase();
    return 'U';
  };

  const joinDate = user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A';
  const roleName = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase() : 'Student';

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      <View className="bg-indigo-600 px-6 pt-6 pb-12 rounded-b-[40px]">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-2xl font-bold text-white">My Profile</Text>
          <View className="flex-row items-center">
            <TouchableOpacity 
              className="p-2 rounded-full bg-white/20 mr-3"
              onPress={() => router.push('/settings' as any)}
            >
              <Settings size={20} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity 
              className="p-2 rounded-full bg-white/20"
              onPress={() => router.push('/edit-profile' as any)}
            >
              <Edit3 size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="items-center mt-4">
          <View className="w-24 h-24 rounded-full bg-white items-center justify-center shadow-lg shadow-indigo-900/20">
            <Text className="text-4xl font-bold text-indigo-600">
              {getInitials(studentInfo?.name, user?.email)}
            </Text>
          </View>
          <Text className="text-xl font-bold text-white mt-4">
            {studentInfo?.name || user?.email?.split('@')[0] || 'User'}
          </Text>
          <View className="bg-white/20 px-3 py-1 rounded-full mt-2">
            <Text className="text-white text-xs font-medium">{roleName}</Text>
          </View>
        </View>
      </View>

      <ScrollView 
        className="flex-1 px-6 -mt-6"
        showsVerticalScrollIndicator={false}
      >
        <View className="bg-white rounded-3xl p-6 shadow-sm shadow-slate-200 mb-6">
          <Text className="text-lg font-bold text-slate-900 mb-2">Personal Details</Text>
          
          {isLoading ? (
            <View className="py-8 items-center justify-center">
              <ActivityIndicator size="large" color="#4f46e5" />
              <Text className="text-slate-500 mt-2 text-sm">Loading profile details...</Text>
            </View>
          ) : (
            <View>
              <ProfileInfoItem icon={Mail} label="Email Address" value={user?.email || 'N/A'} />
              <ProfileInfoItem icon={Phone} label="Phone Number" value={studentInfo?.phone || 'Not provided'} />
              <ProfileInfoItem icon={MapPin} label="Address" value={studentInfo?.address || 'Not provided'} />
              <ProfileInfoItem icon={UserIcon} label="Gender" value={studentInfo?.gender ? studentInfo.gender.charAt(0) + studentInfo.gender.slice(1).toLowerCase() : 'Not provided'} />

              {studentInfo?.education && studentInfo.education.length > 0 && (
                <>
                  <View className="mt-6 mb-2">
                    <Text className="text-lg font-bold text-slate-900">Education</Text>
                  </View>
                  {studentInfo.education.map((edu, index) => (
                    <ProfileInfoItem 
                      key={index} 
                      icon={BookOpen} 
                      label={edu.degree} 
                      value={`${edu.institution} (${edu.year})`} 
                    />
                  ))}
                </>
              )}

              {studentInfo?.skills && studentInfo.skills.length > 0 && (
                <>
                  <View className="mt-6 mb-2">
                    <Text className="text-lg font-bold text-slate-900">Skills</Text>
                  </View>
                  <View className="flex-row flex-wrap mt-2">
                    {studentInfo.skills.map((skill, index) => (
                      <View key={index} className="bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 mr-2 mb-2 flex-row items-center">
                        <Star size={12} color="#4f46e5" className="mr-1" />
                        <Text className="text-indigo-700 text-sm font-medium">{skill}</Text>
                      </View>
                    ))}
                  </View>
                </>
              )}

              <View className="mt-6 mb-2">
                <Text className="text-lg font-bold text-slate-900">Account Info</Text>
              </View>
              <ProfileInfoItem icon={Shield} label="Account Type" value={roleName} />
              <ProfileInfoItem icon={Calendar} label="Member Since" value={joinDate} />
            </View>
          )}
        </View>

        <TouchableOpacity 
          className="bg-white rounded-3xl p-6 shadow-sm shadow-slate-200 mb-4 flex-row items-center justify-between"
          onPress={() => router.push('/wallet' as any)}
          activeOpacity={0.7}
        >
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-full bg-amber-50 items-center justify-center mr-4">
              <Award size={20} color="#eab308" />
            </View>
            <View>
              <Text className="text-base font-bold text-slate-900">VCoin Wallet</Text>
              <Text className="text-xs text-slate-500">View your earned VCoins and history</Text>
            </View>
          </View>
          <ChevronRight size={20} color="#cbd5e1" />
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-white rounded-3xl p-6 shadow-sm shadow-slate-200 mb-6 flex-row items-center justify-between"
          onPress={() => router.push('/certificates' as any)}
          activeOpacity={0.7}
        >
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-full bg-indigo-50 items-center justify-center mr-4">
              <Award size={20} color="#4f46e5" />
            </View>
            <View>
              <Text className="text-base font-bold text-slate-900">My Certificates</Text>
              <Text className="text-xs text-slate-500">View and download your earned certificates</Text>
            </View>
          </View>
          <ChevronRight size={20} color="#cbd5e1" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
