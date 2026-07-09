import { ActivityIndicator, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-3xl font-bold text-white mb-6">VisionTech LMS</Text>
      <ActivityIndicator size="large" color="#ffffff" />
    </SafeAreaView>
  );
}
