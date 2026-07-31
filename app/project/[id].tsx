import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, SafeAreaView, TextInput, Linking, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar, CheckCircle2, AlertCircle, Link as LinkIcon, FileText, Send, Award } from 'lucide-react-native';
import { useProjects, useSubmitProject } from '../../src/hooks/useProjects';

const submissionSchema = z.object({
  submissionUrl: z.string().url('Please enter a valid URL'),
  studentComment: z.string().optional(),
});

type SubmissionFormData = z.infer<typeof submissionSchema>;

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading } = useProjects();
  const submitMutation = useSubmitProject();
  const [submitting, setSubmitting] = useState(false);

  const project = useMemo(() => {
    return data?.data?.find((p) => p._id === id);
  }, [data, id]);

  const { control, handleSubmit, formState: { errors } } = useForm<SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      submissionUrl: '',
      studentComment: '',
    }
  });

  const onSubmit = async (formData: SubmissionFormData) => {
    if (!project) return;
    try {
      setSubmitting(true);
      await submitMutation.mutateAsync({
        id: project._id,
        submissionUrl: formData.submissionUrl,
        studentComment: formData.studentComment,
      });
      Alert.alert('Success', 'Project submitted successfully');
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || error.message || 'Failed to submit project');
    } finally {
      setSubmitting(false);
    }
  };

  const openInstructions = () => {
    if (project?.instructionUrl) {
      Linking.openURL(project.instructionUrl);
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (!project) {
    return (
      <View className="flex-1 items-center justify-center p-5 bg-white">
        <Text className="text-slate-500 text-base">Project not found.</Text>
      </View>
    );
  }

  const isSubmitted = !!project.submission;
  const statusColor = isSubmitted ? '#10B981' : '#F59E0B';
  const StatusIcon = isSubmitted ? CheckCircle2 : AlertCircle;

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView className="flex-1 p-5" showsVerticalScrollIndicator={false}>
          <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded-md">
                {project.type} PROJECT
              </Text>
              <View className="flex-row items-center bg-slate-50 px-2 py-1 rounded-md">
                <StatusIcon size={14} color={statusColor} />
                <Text style={{ color: statusColor }} className="text-xs ml-1 font-semibold">
                  {isSubmitted ? 'Submitted' : 'Pending'}
                </Text>
              </View>
            </View>

            <Text className="text-2xl font-extrabold text-slate-900 mb-3">
              {project.title}
            </Text>

            <Text className="text-slate-600 leading-6 mb-4">
              {project.description}
            </Text>

            <View className="bg-slate-50 p-4 rounded-xl flex-row items-center justify-between mb-4">
              <View className="flex-row items-center">
                <Award size={18} color="#64748B" />
                <Text className="text-slate-700 ml-2 font-medium">Passing Score</Text>
              </View>
              <Text className="font-bold text-slate-900">{project.passingScore}%</Text>
            </View>

            {project.deadline && (
              <View className="flex-row items-center mb-4">
                <Calendar size={16} color="#EF4444" />
                <Text className="text-red-500 font-medium ml-2">
                  Due: {new Date(project.deadline).toLocaleString()}
                </Text>
              </View>
            )}

            <TouchableOpacity 
              className="flex-row items-center justify-center bg-indigo-50 py-3 rounded-xl"
              onPress={openInstructions}
            >
              <FileText size={18} color="#4F46E5" />
              <Text className="text-indigo-600 font-semibold ml-2">View Instructions</Text>
            </TouchableOpacity>
          </View>

          {isSubmitted ? (
            <View className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 mb-8">
              <View className="flex-row items-center justify-center mb-4">
                <CheckCircle2 size={32} color="#10B981" />
              </View>
              <Text className="text-center font-bold text-emerald-800 text-lg mb-1">
                Project Submitted
              </Text>
              <Text className="text-center text-emerald-600 mb-4">
                Your submission is currently under review.
              </Text>
              
              <View className="bg-white/60 p-4 rounded-xl">
                <Text className="text-xs text-emerald-600 uppercase font-bold mb-1">Submission URL</Text>
                <TouchableOpacity 
                  className="flex-row items-center"
                  onPress={() => project.submission?.submissionUrl && Linking.openURL(project.submission.submissionUrl)}
                >
                  <LinkIcon size={14} color="#10B981" />
                  <Text className="text-emerald-700 font-medium ml-2" numberOfLines={1}>
                    {project.submission.submissionUrl}
                  </Text>
                </TouchableOpacity>

                {project.submission?.studentComment && (
                  <>
                    <Text className="text-xs text-emerald-600 uppercase font-bold mb-1 mt-3">Your Comment</Text>
                    <Text className="text-emerald-700">{project.submission.studentComment}</Text>
                  </>
                )}
                
                <Text className="text-xs text-emerald-600 uppercase font-bold mb-1 mt-3">Status</Text>
                <Text className="text-emerald-700 capitalize">{project.submission.status}</Text>

                {project.submission.marks !== undefined && (
                  <>
                    <Text className="text-xs text-emerald-600 uppercase font-bold mb-1 mt-3">Marks</Text>
                    <Text className="text-emerald-700 font-bold text-lg">{project.submission.marks}</Text>
                  </>
                )}
              </View>
            </View>
          ) : project.isLocked ? (
            <View className="bg-slate-100 p-5 rounded-2xl items-center justify-center mb-8">
              <AlertCircle size={32} color="#94A3B8" className="mb-3" />
              <Text className="font-bold text-slate-700 text-lg text-center">Project Locked</Text>
              <Text className="text-slate-500 text-center mt-1">This project is currently locked and cannot be submitted.</Text>
            </View>
          ) : (
            <View className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-8">
              <Text className="text-lg font-bold text-slate-900 mb-4">Submit Project</Text>

              <View className="mb-4">
                <Text className="text-sm font-medium text-slate-700 mb-2">Project Link (GitHub/Drive)</Text>
                <Controller
                  control={control}
                  name="submissionUrl"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className={`bg-slate-50 border ${errors.submissionUrl ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-3 text-slate-900`}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="https://github.com/..."
                      placeholderTextColor="#94A3B8"
                      autoCapitalize="none"
                      keyboardType="url"
                    />
                  )}
                />
                {errors.submissionUrl && (
                  <Text className="text-red-500 text-xs mt-1">{errors.submissionUrl.message}</Text>
                )}
              </View>

              <View className="mb-6">
                <Text className="text-sm font-medium text-slate-700 mb-2">Comments (Optional)</Text>
                <Controller
                  control={control}
                  name="studentComment"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Any notes for the reviewer..."
                      placeholderTextColor="#94A3B8"
                      multiline
                      numberOfLines={4}
                      textAlignVertical="top"
                    />
                  )}
                />
              </View>

              <TouchableOpacity
                className={`flex-row items-center justify-center py-4 rounded-xl ${submitting ? 'bg-indigo-400' : 'bg-indigo-600'}`}
                onPress={handleSubmit(onSubmit)}
                disabled={submitting}
                activeOpacity={0.7}
              >
                {submitting ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <>
                    <Send size={18} color="#ffffff" />
                    <Text className="text-white font-bold text-base ml-2">Submit Project</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
