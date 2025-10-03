import { create } from 'zustand'
import { resumeService, type Resume } from '../services/resumeService'

interface ResumeState {
  resumes: Resume[]
  currentResume: Resume | null
  isUploading: boolean
  
  // Actions
  uploadResume: (file: File) => Promise<void>
  setCurrentResume: (resume: Resume) => void
  deleteResume: (id: string) => void
}

export const useResumeStore = create<ResumeState>((set) => ({
  resumes: [],
  currentResume: null,
  isUploading: false,
  
  uploadResume: async (file: File) => {
    set({ isUploading: true })
    try {
      const resume = await resumeService.uploadResume(file)
      set(state => ({
        resumes: [...state.resumes, resume],
        currentResume: resume,
        isUploading: false
      }))
    } catch (error) {
      set({ isUploading: false })
      throw error
    }
  },
  
  setCurrentResume: (resume: Resume) => {
    set({ currentResume: resume })
  },
  
  deleteResume: (id: string) => {
    set(state => ({
      resumes: state.resumes.filter(resume => resume.id !== id),
      currentResume: state.currentResume?.id === id ? null : state.currentResume
    }))
  }
}))

