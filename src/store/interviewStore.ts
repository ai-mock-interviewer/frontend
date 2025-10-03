import { create } from 'zustand'

interface InterviewSession {
  id: string
  company: string
  role: string
  status: 'pending' | 'in-progress' | 'completed'
  questions: string[]
  currentQuestionIndex: number
  responses: string[]
  startTime: Date | null
  endTime: Date | null
}

interface InterviewState {
  currentSession: InterviewSession | null
  isConnected: boolean
  isRecording: boolean
  
  // Actions
  startInterview: (company: string, role: string) => void
  endInterview: () => void
  addResponse: (response: string) => void
  nextQuestion: () => void
  setConnectionStatus: (connected: boolean) => void
  setRecordingStatus: (recording: boolean) => void
}

export const useInterviewStore = create<InterviewState>((set, get) => ({
  currentSession: null,
  isConnected: false,
  isRecording: false,
  
  startInterview: (company: string, role: string) => {
    const session: InterviewSession = {
      id: Date.now().toString(),
      company,
      role,
      status: 'pending',
      questions: [],
      currentQuestionIndex: 0,
      responses: [],
      startTime: new Date(),
      endTime: null
    }
    set({ currentSession: session })
  },
  
  endInterview: () => {
    const session = get().currentSession
    if (session) {
      set({
        currentSession: {
          ...session,
          status: 'completed',
          endTime: new Date()
        }
      })
    }
  },
  
  addResponse: (response: string) => {
    const session = get().currentSession
    if (session) {
      set({
        currentSession: {
          ...session,
          responses: [...session.responses, response]
        }
      })
    }
  },
  
  nextQuestion: () => {
    const session = get().currentSession
    if (session) {
      set({
        currentSession: {
          ...session,
          currentQuestionIndex: session.currentQuestionIndex + 1
        }
      })
    }
  },
  
  setConnectionStatus: (connected: boolean) => {
    set({ isConnected: connected })
  },
  
  setRecordingStatus: (recording: boolean) => {
    set({ isRecording: recording })
  }
}))

