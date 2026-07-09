import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center p-6">
      <Text className="text-2xl font-bold text-slate-900 mb-2">My Profile</Text>
      <Text className="text-slate-500 text-center">
        Profile details will be shown here.
      </Text>
    </SafeAreaView>
  );
}
