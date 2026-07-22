import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getExamDetails, submitExam } from '../api/examEngine';

export const useExamEngine = (examId: string) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Fetch exam data
  const { data: exam, isLoading, isError, refetch } = useQuery({
    queryKey: ['examDetails', examId],
    queryFn: () => getExamDetails(examId),
    staleTime: 0, // Always fetch fresh
  });

  const submitMutation = useMutation({
    mutationFn: (payload: { examId: string; answers: Record<string, string>; timeSpent: number }) => 
      submitExam(payload),
    onSuccess: () => {
      setIsSubmitted(true);
    },
    onError: (error) => {
      console.error('Failed to submit exam:', error);
    } 
  });

  // Initialize timer when exam data loads
  useEffect(() => {
    if (exam && timeRemaining === null && !isSubmitted) {
      setTimeRemaining(exam.duration * 60);
    }
  }, [exam, timeRemaining, isSubmitted]);

  // Timer countdown logic
  useEffect(() => {
    if (timeRemaining === null || isSubmitted) return;

    if (timeRemaining <= 0) {
      handleSubmit();
      return;
    }

    const timerInterval = setInterval(() => {
      setTimeRemaining(prev => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [timeRemaining, isSubmitted]);

  const handleAnswer = useCallback((questionId: string, optionId: string) => {
    if (isSubmitted) return;
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  }, [isSubmitted]);

  const handleNext = useCallback(() => {
    if (exam && currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [exam, currentQuestionIndex]);

  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  const handleSubmit = useCallback(() => {
    if (submitMutation.isPending || isSubmitted) return;

    const timeSpent = exam ? (exam.duration * 60) - (timeRemaining ?? 0) : 0;

    submitMutation.mutate({
      examId,
      answers,
      timeSpent
    });
  }, [examId, answers, submitMutation, isSubmitted, exam, timeRemaining]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return {
    exam,
    isLoading,
    isError,
    refetch,
    currentQuestionIndex,
    currentQuestion: exam?.questions[currentQuestionIndex],
    answers,
    timeRemaining,
    formattedTime: timeRemaining !== null ? formatTime(timeRemaining) : '--:--',
    isSubmitted,
    isSubmitting: submitMutation.isPending,
    submitError: submitMutation.isError,
    handleAnswer,
    handleNext,
    handlePrevious,
    handleSubmit,
    isFirstQuestion: currentQuestionIndex === 0,
    isLastQuestion: exam ? currentQuestionIndex === exam.questions.length - 1 : false,
  };
};
