import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, SafeAreaView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, MapPin, DollarSign, Clock, Building, Calendar, CheckCircle } from 'lucide-react-native';
import { useJobDetail, useApplyJob } from '../../src/hooks/useJobs';

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useJobDetail(id as string);
  const applyMutation = useApplyJob();
  const [applied, setApplied] = useState(false);

  const job = data?.data;

  const handleApply = async () => {
    if (!job) return;
    
    try {
      await applyMutation.mutateAsync(job._id);
      setApplied(true);
      Alert.alert('Success', 'You have successfully applied for this job!');
    } catch (error) {
      Alert.alert('Error', 'Failed to apply. You might have already applied to this job.');
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center">
        <ActivityIndicator size="large" color="#4F46E5" />
      </SafeAreaView>
    );
  }

  if (isError || !job) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center p-5">
        <Text className="text-red-500 text-center mb-4">Failed to load job details.</Text>
        <TouchableOpacity
          className="bg-indigo-600 px-6 py-3 rounded-xl"
          onPress={() => refetch()}
        >
          <Text className="text-white font-semibold">Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-5 py-4 border-b border-slate-200 bg-white flex-row items-center">
        <TouchableOpacity
          className="mr-4 p-2 -ml-2 rounded-full active:bg-slate-100"
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900 flex-1" numberOfLines={1}>
          Job Details
        </Text>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="pb-32" showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View className="bg-white p-5 border-b border-slate-100 mb-2">
          <View className="bg-indigo-50 w-16 h-16 rounded-2xl items-center justify-center mb-4">
            <Building size={32} color="#4F46E5" />
          </View>
          <Text className="text-2xl font-bold text-slate-900 mb-2">{job.title}</Text>
          <Text className="text-lg text-slate-600 font-medium mb-4">{job.company}</Text>

          <View className="flex-row flex-wrap gap-y-3">
            <View className="flex-row items-center w-1/2">
              <MapPin size={16} color="#64748B" />
              <Text className="text-slate-600 ml-2">{job.location}</Text>
            </View>
            {job.type && (
              <View className="flex-row items-center w-1/2">
                <Clock size={16} color="#64748B" />
                <Text className="text-slate-600 ml-2">{job.type}</Text>
              </View>
            )}
            {job.ctc && (
              <View className="flex-row items-center w-1/2">
                <DollarSign size={16} color="#64748B" />
                <Text className="text-slate-600 ml-2">{job.ctc}</Text>
              </View>
            )}
            {job.experience && (
              <View className="flex-row items-center w-1/2">
                <Briefcase size={16} color="#64748B" />
                <Text className="text-slate-600 ml-2">{job.experience}</Text>
              </View>
            )}
            {job.deadline && (
              <View className="flex-row items-center w-1/2 mt-1">
                <Calendar size={16} color="#64748B" />
                <Text className="text-slate-600 ml-2">
                  Apply by: {new Date(job.deadline).toLocaleDateString()}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Description Section */}
        <View className="bg-white p-5 border-b border-slate-100 mb-2">
          <Text className="text-lg font-bold text-slate-900 mb-3">Job Description</Text>
          <Text className="text-slate-600 leading-6 text-base">
            {job.description || "No description provided."}
          </Text>
        </View>

        {/* Eligibility Section */}
        {job.eligibility && (
          <View className="bg-white p-5 border-b border-slate-100 mb-2">
            <Text className="text-lg font-bold text-slate-900 mb-3">Eligibility Criteria</Text>
            <Text className="text-slate-600 leading-6 text-base">{job.eligibility}</Text>
          </View>
        )}

        {/* Skills Section */}
        {job.skills && job.skills.length > 0 && (
          <View className="bg-white p-5 border-b border-slate-100 mb-2">
            <Text className="text-lg font-bold text-slate-900 mb-3">Required Skills</Text>
            <View className="flex-row flex-wrap gap-2">
              {job.skills.map((skill, index) => (
                <View key={index} className="bg-slate-100 px-4 py-2 rounded-full">
                  <Text className="text-slate-700 font-medium">{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Apply Action */}
      <View className="absolute bottom-0 w-full bg-white p-5 border-t border-slate-200">
        <TouchableOpacity
          className={`py-4 rounded-xl items-center justify-center flex-row shadow-sm ${
            applied ? 'bg-green-500' : 'bg-indigo-600'
          }`}
          onPress={handleApply}
          disabled={applyMutation.isPending || applied}
          activeOpacity={0.8}
        >
          {applyMutation.isPending ? (
            <ActivityIndicator color="#ffffff" />
          ) : applied ? (
            <>
              <CheckCircle size={20} color="#ffffff" className="mr-2" />
              <Text className="text-white text-lg font-bold">Applied Successfully</Text>
            </>
          ) : (
            <Text className="text-white text-lg font-bold">Apply Now</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
