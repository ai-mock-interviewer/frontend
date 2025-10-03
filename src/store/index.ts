import { useAuthStore } from './authStore'
import { useInterviewStore } from './interviewStore'
import { useResumeStore } from './resumeStore'
import { useFeedbackStore } from './feedbackStore'

export { useAuthStore } from './authStore'
export { useInterviewStore } from './interviewStore'
export { useResumeStore } from './resumeStore'
export { useFeedbackStore } from './feedbackStore'

// Optional: Combined store for complex state interactions
export const useAppStore = () => ({
  auth: useAuthStore(),
  interview: useInterviewStore(),
  resume: useResumeStore(),
  feedback: useFeedbackStore()
})

