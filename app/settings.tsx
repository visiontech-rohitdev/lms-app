import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, Moon, Shield, HelpCircle, FileText, LogOut, ChevronRight } from 'lucide-react-native';
import { useAppDispatch } from '../src/store/hooks';
import { logout } from '../src/store/slices/authSlice';
import { logoutApi } from '../src/api/auth';

export default function SettingsScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const handleLogout = async () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log Out", 
          style: "destructive",
          onPress: async () => {
            setIsLoggingOut(true);
            try {
              await logoutApi();
            } catch (error) {
              console.warn("API logout failed, logging out locally anyway", error);
            } finally {
              dispatch(logout());
              // Redux and navigation logic handled in layout based on auth state
            }
          }
        }
      ]
    );
  };

  const SettingRow = ({ icon: Icon, title, isSwitch = false, switchValue = false, onToggle = () => {}, onPress = () => {} }: any) => (
    <TouchableOpacity 
      className="flex-row items-center justify-between py-4 border-b border-slate-100"
      onPress={isSwitch ? () => onToggle(!switchValue) : onPress}
      disabled={isSwitch}
      activeOpacity={0.7}
    >
      <View className="flex-row items-center">
        <View className="w-10 h-10 rounded-full bg-slate-50 items-center justify-center mr-4">
          <Icon size={20} color="#64748b" />
        </View>
        <Text className="text-base font-medium text-slate-700">{title}</Text>
      </View>
      {isSwitch ? (
        <Switch 
          value={switchValue} 
          onValueChange={onToggle}
          trackColor={{ false: '#cbd5e1', true: '#818cf8' }}
          thumbColor={switchValue ? '#4f46e5' : '#f8fafc'}
        />
      ) : (
        <ChevronRight size={20} color="#cbd5e1" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 rounded-full active:bg-slate-100">
          <ArrowLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-slate-900 absolute left-0 right-0 text-center -z-10">Settings</Text>
        <View className="w-10" />
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        <Text className="text-lg font-bold text-slate-900 mb-4">Preferences</Text>
        <View className="bg-white rounded-3xl p-4 shadow-sm shadow-slate-200 mb-6">
          <SettingRow 
            icon={Bell} 
            title="Push Notifications" 
            isSwitch 
            switchValue={notificationsEnabled} 
            onToggle={setNotificationsEnabled} 
          />
          <SettingRow 
            icon={Moon} 
            title="Dark Mode" 
            isSwitch 
            switchValue={darkModeEnabled} 
            onToggle={setDarkModeEnabled} 
          />
          <SettingRow 
            icon={Shield} 
            title="Privacy & Security" 
          />
        </View>

        <Text className="text-lg font-bold text-slate-900 mb-4">Support & About</Text>
        <View className="bg-white rounded-3xl p-4 shadow-sm shadow-slate-200 mb-6">
          <SettingRow 
            icon={HelpCircle} 
            title="Help Center" 
          />
          <SettingRow 
            icon={FileText} 
            title="Terms & Conditions" 
          />
        </View>

        <TouchableOpacity 
          className="flex-row items-center justify-center py-4 bg-white rounded-xl shadow-sm shadow-slate-200 border border-red-100 mt-2 mb-10"
          onPress={handleLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? (
            <ActivityIndicator color="#ef4444" />
          ) : (
            <>
              <LogOut size={20} color="#ef4444" className="mr-2" />
              <Text className="text-red-500 text-base font-bold">Log Out</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
