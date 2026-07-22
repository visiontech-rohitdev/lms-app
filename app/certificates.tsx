import React, { useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Award, Download, FileText, Calendar, Briefcase } from 'lucide-react-native';
import { useCertificates } from '../src/hooks/useDashboard';
import { downloadAndShareCertificate } from '../src/api/student';

export default function CertificatesScreen() {
  const router = useRouter();
  const { data: certificates, isLoading, isError, refetch } = useCertificates();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = async (id: string, certificateType: string, certId: string) => {
    setDownloadingId(id);
    const fileName = `/${certificateType.replace(/\s+/g, '_')}_${certId}.pdf`;
    const success = await downloadAndShareCertificate(id, fileName);
    setDownloadingId(null);
    if (!success) {
      Alert.alert('Error', 'Failed to download certificate. Please try again later.');
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'Skill Development': return <Award size={24} color="#4f46e5" />;
      case 'Internship': return <Briefcase size={24} color="#4f46e5" />;
      case 'Best Performer': return <Award size={24} color="#eab308" />;
      default: return <FileText size={24} color="#4f46e5" />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['top']}>
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center border-b border-slate-200">
        <TouchableOpacity 
          className="mr-4 p-2 -ml-2 rounded-full active:bg-slate-100"
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-slate-900">My Certificates</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6 pt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="mb-6">
          <Text className="text-sm text-slate-500 mb-2">
            View and download all your earned certificates across programs and internships.
          </Text>
        </View>

        {isLoading ? (
          <View className="py-12 items-center justify-center">
            <ActivityIndicator size="large" color="#4f46e5" />
            <Text className="text-slate-500 mt-4 text-sm font-medium">Loading certificates...</Text>
          </View>
        ) : isError ? (
          <View className="py-12 items-center justify-center bg-red-50 rounded-2xl border border-red-100 p-6">
            <FileText size={48} color="#ef4444" className="mb-4" />
            <Text className="text-red-800 text-lg font-bold mb-2">Oops!</Text>
            <Text className="text-red-600 text-center mb-6">Failed to load certificates.</Text>
            <TouchableOpacity 
              className="bg-red-600 px-6 py-2.5 rounded-lg"
              onPress={() => refetch()}
            >
              <Text className="text-white font-semibold">Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : certificates && certificates.length > 0 ? (
          <View className="space-y-4">
            {certificates.map((cert) => (
              <View key={cert._id} className="bg-white rounded-2xl p-5 shadow-sm shadow-slate-200 border border-slate-100 mb-4">
                <View className="flex-row justify-between items-start mb-4">
                  <View className="flex-row flex-1">
                    <View className="w-12 h-12 rounded-full bg-indigo-50 items-center justify-center mr-4">
                      {getIconForType(cert.certificateType)}
                    </View>
                    <View className="flex-1">
                      <Text className="text-lg font-bold text-slate-900 mb-1">{cert.certificateType}</Text>
                      <Text className="text-sm font-medium text-slate-600">{cert.metadata?.programTitle || cert.metadata?.companyName || 'VisionTech LMS'}</Text>
                    </View>
                  </View>
                </View>

                <View className="bg-slate-50 rounded-xl p-3 mb-4">
                  <View className="flex-row items-center mb-2">
                    <Award size={14} color="#64748b" className="mr-2" />
                    <Text className="text-xs text-slate-500 font-medium w-20">Cert ID:</Text>
                    <Text className="text-xs text-slate-900 font-bold flex-1" numberOfLines={1}>{cert.certificateId}</Text>
                  </View>
                  <View className="flex-row items-center">
                    <Calendar size={14} color="#64748b" className="mr-2" />
                    <Text className="text-xs text-slate-500 font-medium w-20">Issued On:</Text>
                    <Text className="text-xs text-slate-900 font-semibold flex-1">
                      {new Date(cert.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity 
                  className={`flex-row items-center justify-center py-3 rounded-xl ${downloadingId === cert._id ? 'bg-indigo-100' : 'bg-indigo-600'}`}
                  onPress={() => handleDownload(cert._id, cert.certificateType, cert.certificateId)}
                  disabled={downloadingId === cert._id}
                  activeOpacity={0.7}
                >
                  {downloadingId === cert._id ? (
                    <>
                      <ActivityIndicator size="small" color="#4f46e5" className="mr-2" />
                      <Text className="text-indigo-700 font-semibold text-sm">Processing...</Text>
                    </>
                  ) : (
                    <>
                      <Download size={18} color="#ffffff" className="mr-2" />
                      <Text className="text-white font-semibold text-sm">Download PDF</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ) : (
          <View className="py-16 items-center justify-center bg-white rounded-3xl border border-dashed border-slate-300 px-6">
            <View className="w-20 h-20 rounded-full bg-slate-50 items-center justify-center mb-4">
              <Award size={36} color="#94a3b8" />
            </View>
            <Text className="text-xl font-bold text-slate-900 mb-2">No Certificates Yet</Text>
            <Text className="text-slate-500 text-center text-sm leading-5">
              Complete your training programs and internships to earn certificates. They will appear here once issued.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
