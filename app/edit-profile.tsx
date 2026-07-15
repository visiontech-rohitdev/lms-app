import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Plus, X, Trash2 } from 'lucide-react-native';
import { useStudentInformation, useUpdateProfile } from '../src/hooks/useDashboard';

const editProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().optional(),
  address: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  education: z.array(
    z.object({
      degree: z.string().min(1, "Degree is required"),
      institution: z.string().min(1, "Institution is required"),
      year: z.string().min(1, "Year is required"),
    })
  ).optional(),
  skills: z.array(z.string()).optional(),
});

type EditProfileForm = z.infer<typeof editProfileSchema>;

export default function EditProfileScreen() {
  const router = useRouter();
  const { data: studentInfo } = useStudentInformation();
  const updateProfileMutation = useUpdateProfile();
  const [skillInput, setSkillInput] = useState('');

  const { control, handleSubmit, formState: { errors }, watch, setValue } = useForm<EditProfileForm>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      name: studentInfo?.name || '',
      phone: studentInfo?.phone || '',
      address: studentInfo?.address || '',
      gender: studentInfo?.gender || 'MALE',
      education: studentInfo?.education || [],
      skills: studentInfo?.skills || [],
    }
  });

  const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({
    control,
    name: 'education'
  });

  const skills = watch('skills') || [];

  const handleAddSkill = () => {
    if (skillInput.trim().length > 0 && !skills.includes(skillInput.trim())) {
      setValue('skills', [...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setValue('skills', skills.filter(skill => skill !== skillToRemove));
  };

  const onSubmit = (data: EditProfileForm) => {
    updateProfileMutation.mutate(data, {
      onSuccess: () => {
        Alert.alert(
          "Success", 
          "Profile updated successfully!",
          [
            { 
              text: "OK", 
              onPress: () => router.push('/(tabs)/profile' as any) 
            }
          ]
        );
      },
      onError: (error: any) => {
        Alert.alert("Error", error?.response?.data?.message || "Failed to update profile");
      }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 rounded-full active:bg-slate-100">
          <ArrowLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-slate-900">Edit Profile</Text>
        <TouchableOpacity 
          onPress={handleSubmit(onSubmit)} 
          disabled={updateProfileMutation.isPending}
        >
          {updateProfileMutation.isPending ? (
            <ActivityIndicator size="small" color="#4f46e5" />
          ) : (
            <Text className="text-indigo-600 font-bold text-base">Save</Text>
          )}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-6 pt-6 pb-20" showsVerticalScrollIndicator={false}>
          
          {/* Basics Section */}
          <View className="mb-8">
            <Text className="text-lg font-bold text-slate-900 mb-4">Basics</Text>
            
            {/* Name */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-slate-700 mb-1">Full Name</Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className={`bg-white border rounded-lg px-4 py-3 text-slate-900 ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Enter your full name"
                  />
                )}
              />
              {errors.name && <Text className="text-red-500 text-xs mt-1">{errors.name.message}</Text>}
            </View>

            {/* Phone */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-slate-700 mb-1">Phone Number</Text>
              <Controller
                control={control}
                name="phone"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className="bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Enter your phone number"
                    keyboardType="phone-pad"
                  />
                )}
              />
            </View>

            {/* Address */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-slate-700 mb-1">Address</Text>
              <Controller
                control={control}
                name="address"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    className="bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Enter your address"
                    multiline
                  />
                )}
              />
            </View>

            {/* Gender */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-slate-700 mb-2">Gender</Text>
              <Controller
                control={control}
                name="gender"
                render={({ field: { onChange, value } }) => (
                  <View className="flex-row">
                    {['MALE', 'FEMALE', 'OTHER'].map((g) => (
                      <TouchableOpacity
                        key={g}
                        onPress={() => onChange(g)}
                        className={`px-4 py-2 rounded-full mr-2 border ${value === g ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-200'}`}
                      >
                        <Text className={`font-medium ${value === g ? 'text-white' : 'text-slate-600'}`}>
                          {g.charAt(0) + g.slice(1).toLowerCase()}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              />
            </View>
          </View>

          {/* Education Section */}
          <View className="mb-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-slate-900">Education</Text>
              <TouchableOpacity 
                onPress={() => appendEducation({ degree: '', institution: '', year: '' })}
                className="flex-row items-center bg-indigo-50 px-3 py-1.5 rounded-full"
              >
                <Plus size={16} color="#4f46e5" />
                <Text className="text-indigo-600 text-sm font-medium ml-1">Add</Text>
              </TouchableOpacity>
            </View>

            {educationFields.map((item, index) => (
              <View key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 mb-4 relative">
                <TouchableOpacity 
                  onPress={() => removeEducation(index)}
                  className="absolute top-4 right-4 z-10 p-2"
                >
                  <Trash2 size={18} color="#ef4444" />
                </TouchableOpacity>

                <Controller
                  control={control}
                  name={`education.${index}.degree`}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className="border-b border-slate-200 py-2 mb-3 text-slate-900 pr-10"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Degree (e.g. BSc Computer Science)"
                    />
                  )}
                />
                {errors.education?.[index]?.degree && <Text className="text-red-500 text-xs mb-2 -mt-2">{errors.education[index]?.degree?.message}</Text>}

                <Controller
                  control={control}
                  name={`education.${index}.institution`}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className="border-b border-slate-200 py-2 mb-3 text-slate-900"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Institution Name"
                    />
                  )}
                />
                {errors.education?.[index]?.institution && <Text className="text-red-500 text-xs mb-2 -mt-2">{errors.education[index]?.institution?.message}</Text>}

                <Controller
                  control={control}
                  name={`education.${index}.year`}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className="border-b border-slate-200 py-2 text-slate-900"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Year (e.g. 2024)"
                      keyboardType="numeric"
                    />
                  )}
                />
                {errors.education?.[index]?.year && <Text className="text-red-500 text-xs mt-1">{errors.education[index]?.year?.message}</Text>}
              </View>
            ))}
            
            {educationFields.length === 0 && (
              <Text className="text-slate-500 text-center py-4 bg-white rounded-xl border border-slate-200 border-dashed">
                No education added yet.
              </Text>
            )}
          </View>

          {/* Skills Section */}
          <View className="mb-12">
            <Text className="text-lg font-bold text-slate-900 mb-4">Skills</Text>
            
            <View className="flex-row items-center mb-4">
              <TextInput
                className="flex-1 bg-white border border-slate-200 rounded-l-lg px-4 py-3 text-slate-900"
                value={skillInput}
                onChangeText={setSkillInput}
                placeholder="Add a skill (e.g. React Native)"
                onSubmitEditing={handleAddSkill}
              />
              <TouchableOpacity 
                onPress={handleAddSkill}
                className="bg-indigo-600 px-4 py-3 rounded-r-lg justify-center border border-indigo-600"
              >
                <Text className="text-white font-bold">Add</Text>
              </TouchableOpacity>
            </View>

            <View className="flex-row flex-wrap">
              {skills.map((skill, index) => (
                <View key={index} className="bg-indigo-50 border border-indigo-100 rounded-full pl-3 pr-1 py-1 mr-2 mb-2 flex-row items-center">
                  <Text className="text-indigo-700 text-sm font-medium mr-1">{skill}</Text>
                  <TouchableOpacity onPress={() => handleRemoveSkill(skill)} className="p-1 rounded-full bg-indigo-100">
                    <X size={14} color="#4f46e5" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
            
            {skills.length === 0 && (
              <Text className="text-slate-500 text-center py-4">
                No skills added yet.
              </Text>
            )}
          </View>
          
          <View className="h-20" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
