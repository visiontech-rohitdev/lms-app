import React from 'react';
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Input } from '../../src/components/ui/Input';
import { Button } from '../../src/components/ui/Button';
import { useMutation } from '@tanstack/react-query';
import { resetPassword } from '../../src/api/auth';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft } from 'lucide-react-native';

const resetPasswordSchema = z.object({
  otp: z.string().min(4, 'OTP must be at least 4 characters'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const email = params.email as string || '';

  const { control, handleSubmit, formState: { errors } } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      otp: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      Alert.alert(
        'Password Reset Successful',
        data.message || 'Your password has been changed. Please sign in with your new password.',
        [
          {
            text: 'Sign In',
            onPress: () => {
              router.replace('/(auth)/login');
            }
          }
        ]
      );
    },
    onError: (error: any) => {
      Alert.alert(
        'Reset Failed',
        error?.response?.data?.message || 'Failed to reset password. Please try again.'
      );
    },
  });

  const onSubmit = (data: ResetPasswordFormValues) => {
    if (!email) {
      Alert.alert('Error', 'Email address is missing. Please restart the forgot password process.');
      return;
    }
    resetPasswordMutation.mutate({
      email,
      otp: data.otp,
      newPassword: data.newPassword,
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerClassName="flex-grow p-6">
          <TouchableOpacity 
            className="mb-8 w-10 h-10 items-center justify-center bg-slate-100 rounded-full"
            onPress={() => router.back()}
          >
            <ArrowLeft size={20} color="#0f172a" />
          </TouchableOpacity>

          <View className="w-full max-w-sm self-center">
            <View className="mb-8">
              <Text className="text-3xl font-bold text-slate-900 mb-2">Reset Password</Text>
              <Text className="text-slate-500 text-base">
                Enter the OTP sent to <Text className="font-semibold text-slate-700">{email}</Text> and create a new password.
              </Text>
            </View>
            
            <Controller
              control={control}
              name="otp"
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <Input
                  label="One-Time Password (OTP)"
                  placeholder="Enter OTP"
                  autoCapitalize="none"
                  keyboardType="number-pad"
                  onChangeText={onChange}
                  value={value}
                  ref={ref}
                  error={errors.otp?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="newPassword"
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <Input
                  label="New Password"
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  ref={ref}
                  error={errors.newPassword?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <Input
                  label="Confirm New Password"
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  ref={ref}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            <Button
              title="Reset Password"
              onPress={handleSubmit(onSubmit)}
              isLoading={resetPasswordMutation.isPending}
              className="w-full mt-4"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
