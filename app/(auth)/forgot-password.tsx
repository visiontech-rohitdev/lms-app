import React from 'react';
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Input } from '../../src/components/ui/Input';
import { Button } from '../../src/components/ui/Button';
import { useMutation } from '@tanstack/react-query';
import { sendOtp } from '../../src/api/auth';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft } from 'lucide-react-native';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordScreen() {
  const router = useRouter();

  const { control, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const sendOtpMutation = useMutation({
    mutationFn: sendOtp,
    onSuccess: (data, variables) => {
      Alert.alert(
        'OTP Sent',
        data.message || 'Please check your email for the OTP.',
        [
          {
            text: 'OK',
            onPress: () => {
              router.push({
                pathname: '/(auth)/reset-password',
                params: { email: variables.email }
              });
            }
          }
        ]
      );
    },
    onError: (error: any) => {
      Alert.alert(
        'Request Failed',
        error?.response?.data?.message || 'Failed to send OTP. Please try again.'
      );
    },
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    sendOtpMutation.mutate(data);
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
              <Text className="text-3xl font-bold text-slate-900 mb-2">Forgot Password</Text>
              <Text className="text-slate-500 text-base">
                Enter your email address and we'll send you an OTP to reset your password.
              </Text>
            </View>
            
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <Input
                  label="Email Address"
                  placeholder="student@visiontech.com"
                  autoCapitalize="none"
                  onChangeText={onChange}
                  value={value}
                  ref={ref}
                  error={errors.email?.message}
                />
              )}
            />

            <Button
              title="Send OTP"
              onPress={handleSubmit(onSubmit)}
              isLoading={sendOtpMutation.isPending}
              className="w-full mt-4"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
