import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react-native';
import { useExamEngine } from '../../src/hooks/useExamEngine';

export default function ExamScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const {
    exam,
    isLoading,
    isError,
    refetch,
    currentQuestionIndex,
    currentQuestion,
    answers,
    timeRemaining,
    formattedTime,
    isSubmitted,
    handleAnswer,
    handleNext,
    handlePrevious,
    handleSubmit,
    isFirstQuestion,
    isLastQuestion,
    isSubmitting,
    submitError,
  } = useExamEngine(id);

  const confirmSubmit = () => {
    Alert.alert(
      "Submit Exam",
      "Are you sure you want to submit your exam? You will not be able to change your answers.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Submit", style: "destructive", onPress: handleSubmit }
      ]
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center">
        <ActivityIndicator size="large" color="#4f46e5" />
        <Text className="mt-4 text-slate-500 font-medium">Preparing Exam Engine...</Text>
      </SafeAreaView>
    );
  }

  if (isError || !exam || !currentQuestion) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center px-6">
        <AlertCircle size={48} color="#ef4444" className="mb-4" />
        <Text className="text-xl font-bold text-slate-900 text-center mb-2">Failed to load Exam</Text>
        <TouchableOpacity 
          onPress={() => refetch()}
          className="bg-indigo-600 px-6 py-3 rounded-xl mt-4"
        >
          <Text className="text-white font-semibold">Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => router.back()}
          className="mt-4"
        >
          <Text className="text-slate-500 font-medium">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (isSubmitted) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 justify-center items-center px-6">
        <CheckCircle2 size={64} color="#10b981" className="mb-6" />
        <Text className="text-2xl font-bold text-slate-900 mb-2">Exam Submitted!</Text>
        <Text className="text-slate-500 text-center mb-8">
          Your answers have been saved. Results will be available shortly.
        </Text>
        <TouchableOpacity 
          onPress={() => router.back()}
          className="bg-indigo-600 px-8 py-3.5 rounded-xl w-full"
        >
          <Text className="text-white font-semibold text-center text-lg">Return to Dashboard</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isLowTime = timeRemaining !== null && timeRemaining < 300; // < 5 mins

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="px-5 py-4 bg-white border-b border-slate-200 flex-row justify-between items-center shadow-sm">
        <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
          <ChevronLeft size={24} color="#64748b" />
        </TouchableOpacity>

        <View className="flex-1 px-4">
          <Text className="text-base font-bold text-slate-900 text-center" numberOfLines={1}>
            {exam.title}
          </Text>
        </View>

        <View className={`flex-row items-center px-3 py-1.5 rounded-full ${isLowTime ? 'bg-red-100' : 'bg-indigo-50'}`}>
          <Clock size={16} color={isLowTime ? '#ef4444' : '#4f46e5'} className="mr-1.5" />
          <Text className={`font-bold ${isLowTime ? 'text-red-600' : 'text-indigo-600'}`}>
            {formattedTime}
          </Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View className="h-1 bg-slate-200 w-full">
        <View 
          className="h-full bg-indigo-600" 
          style={{ width: `${((currentQuestionIndex + 1) / exam.questions.length) * 100}%` }} 
        />
      </View>

      {/* Main Content */}
      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Question {currentQuestionIndex + 1} of {exam.questions.length}
          </Text>
          <Text className="text-xl font-bold text-slate-900 leading-8">
            {currentQuestion.text}
          </Text>
          <Text className="text-xs text-slate-400 mt-2">({currentQuestion.marks} marks)</Text>
        </View>

        <View className="space-y-3 pb-8">
          {currentQuestion.options.map((option) => {
            const isSelected = answers[currentQuestion.id] === option.id;
            return (
              <TouchableOpacity
                key={option.id}
                activeOpacity={0.7}
                onPress={() => handleAnswer(currentQuestion.id, option.id)}
                className={`p-4 rounded-xl border-2 mb-3 flex-row items-center ${
                  isSelected 
                    ? 'border-indigo-600 bg-indigo-50/50' 
                    : 'border-slate-200 bg-white'
                }`}
              >
                <View 
                  className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-3 ${
                    isSelected ? 'border-indigo-600' : 'border-slate-300'
                  }`}
                >
                  {isSelected && <View className="w-3 h-3 rounded-full bg-indigo-600" />}
                </View>
                <Text 
                  className={`flex-1 text-base ${
                    isSelected ? 'text-indigo-900 font-semibold' : 'text-slate-700'
                  }`}
                >
                  {option.text}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer Navigation */}
      <View className="p-5 bg-white border-t border-slate-200 flex-row justify-between items-center shadow-lg">
        <TouchableOpacity
          onPress={handlePrevious}
          disabled={isFirstQuestion}
          className={`flex-row items-center px-4 py-3 rounded-lg ${isFirstQuestion ? 'opacity-50' : ''}`}
        >
          <ChevronLeft size={20} color={isFirstQuestion ? '#94a3b8' : '#4f46e5'} />
          <Text className={`font-semibold ml-1 ${isFirstQuestion ? 'text-slate-400' : 'text-indigo-600'}`}>
            Previous
          </Text>
        </TouchableOpacity>

        {isLastQuestion ? (
          <TouchableOpacity
            onPress={confirmSubmit}
            disabled={isSubmitting}
            className={`flex-row items-center px-6 py-3 rounded-lg shadow-sm ${isSubmitting ? 'bg-indigo-400' : 'bg-indigo-600 shadow-indigo-200'}`}
          >
            <Text className="font-bold text-white mr-1">{isSubmitting ? 'Submitting...' : 'Submit'}</Text>
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#ffffff" className="ml-1" />
            ) : (
              <CheckCircle2 size={18} color="#ffffff" />
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={handleNext}
            className="flex-row items-center bg-indigo-50 px-6 py-3 rounded-lg"
          >
            <Text className="font-bold text-indigo-700 mr-1">Next</Text>
            <ChevronRight size={20} color="#4338ca" />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
