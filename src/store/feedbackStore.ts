import { create } from 'zustand'
import { feedbackService, type Feedback } from '../services/feedbackService'

interface FeedbackState {
  feedbacks: Feedback[]
  currentFeedback: Feedback | null
  isGenerating: boolean
  
  // Actions
  generateFeedback: (interviewId: string) => Promise<void>
  fetchFeedbacks: () => Promise<void>
  setCurrentFeedback: (feedback: Feedback) => void
}

export const useFeedbackStore = create<FeedbackState>((set) => ({
  feedbacks: [],
  currentFeedback: null,
  isGenerating: false,
  
  generateFeedback: async (interviewId: string) => {
    set({ isGenerating: true })
    try {
      const feedback = await feedbackService.generateFeedback(interviewId)
      set(state => ({
        feedbacks: [...state.feedbacks, feedback],
        currentFeedback: feedback,
        isGenerating: false
      }))
    } catch (error) {
      set({ isGenerating: false })
      throw error
    }
  },
  
  fetchFeedbacks: async () => {
    try {
      const feedbacks = await feedbackService.fetchFeedbacks()
      set({ feedbacks })
    } catch (error) {
      console.error('Failed to fetch feedbacks:', error)
    }
  },
  
  setCurrentFeedback: (feedback: Feedback) => {
    set({ currentFeedback: feedback })
  }
}))

