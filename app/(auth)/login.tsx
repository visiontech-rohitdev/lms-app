import React from 'react';
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppDispatch } from '../../src/store/hooks';
import { setCredentials } from '../../src/store/slices/authSlice';
import { login, loginWithMobile, loginWithGoogle } from '../../src/api/auth';
import { Input } from '../../src/components/ui/Input';
import { Button } from '../../src/components/ui/Button';
import { useMutation } from '@tanstack/react-query';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loginSchema = z.object({
  identifier: z.string().min(1, 'Please enter email or mobile number').refine(val => {
    const isEmail = z.string().email().safeParse(val).success;
    const isMobile = /^\d{10}$/.test(val);
    return isEmail || isMobile;
  }, 'Invalid email or 10-digit mobile number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormValues) => {
      const isMobile = /^\d{10}$/.test(data.identifier);
      if (isMobile) {
        return loginWithMobile({ mobile: data.identifier, password: data.password });
      }
      return login({ email: data.identifier, password: data.password });
    },
    onSuccess: (data) => {
      dispatch(setCredentials({ user: data.user, token: data.token }));
    },
    onError: (error: any) => {
      Alert.alert(
        'Login Failed',
        error?.response?.data?.message || 'Invalid credentials. Please try again.'
      );
    },
  });

  const googleLoginMutation = useMutation({
    mutationFn: async () => {
      // In a real app, this is where expo-auth-session or @react-native-google-signin/google-signin would be called
      // to obtain the idToken. Since client IDs are not provided, we simulate the flow.
      const simulatedToken = 'MOCK_GOOGLE_ID_TOKEN';
      return loginWithGoogle({ idToken: simulatedToken });
    },
    onSuccess: (data) => {
      dispatch(setCredentials({ user: data.user, token: data.token }));
    },
    onError: (error: any) => {
      Alert.alert(
        'Google Login Failed',
        error?.response?.data?.message || 'Failed to authenticate with Google.'
      );
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    loginMutation.mutate(data);
  };

  const handleGoogleSignIn = () => {
    googleLoginMutation.mutate();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerClassName="flex-grow items-center justify-center p-6">
          <View className="w-full max-w-sm">
            <View className="mb-8">
              <Text className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</Text>
              <Text className="text-slate-500 text-base">Sign in to your VisionTech LMS account to continue your learning journey.</Text>
            </View>
            
            <Controller
              control={control}
              name="identifier"
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <Input
                  label="Email or Mobile Number"
                  placeholder="student@visiontech.com or 9876543210"
                  autoCapitalize="none"
                  onChangeText={onChange}
                  value={value}
                  ref={ref}
                  error={errors.identifier?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <Input
                  label="Password"
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  ref={ref}
                  error={errors.password?.message}
                />
              )}
            />

            <TouchableOpacity 
              className="mb-8 self-end"
              onPress={() => {
                router.push('/(auth)/forgot-password');
              }}
            >
              <Text className="text-indigo-600 font-medium">Forgot Password?</Text>
            </TouchableOpacity>

            <Button
              title="Sign In"
              onPress={handleSubmit(onSubmit)}
              isLoading={loginMutation.isPending}
              className="w-full mb-4"
            />

            <View className="flex-row items-center my-4">
              <View className="flex-1 h-[1px] bg-slate-200" />
              <Text className="mx-4 text-slate-400 font-medium">OR</Text>
              <View className="flex-1 h-[1px] bg-slate-200" />
            </View>

            <Button
              title="Sign In with Google"
              variant="outline"
              onPress={handleGoogleSignIn}
              isLoading={googleLoginMutation.isPending}
              className="w-full"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
