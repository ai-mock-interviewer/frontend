import { ENDPOINTS, buildUrl } from '../constants/api'

interface Feedback {
  id: string
  interviewId: string
  strengths: string[]
  weaknesses: string[]
  improvements: string[]
  overallScore: number
  createdAt: Date
}

class FeedbackService {

  async generateFeedback(interviewId: string): Promise<Feedback> {
    const response = await fetch(buildUrl(ENDPOINTS.FEEDBACK.GENERATE, { interviewId }), {
      method: 'POST'
    })

    if (!response.ok) {
      throw new Error('Feedback generation failed')
    }

    return response.json()
  }

  async fetchFeedbacks(): Promise<Feedback[]> {
    const response = await fetch(buildUrl(ENDPOINTS.FEEDBACK.LIST))

    if (!response.ok) {
      throw new Error('Failed to fetch feedbacks')
    }

    return response.json()
  }

  async getFeedback(id: string): Promise<Feedback> {
    const response = await fetch(buildUrl(ENDPOINTS.FEEDBACK.GET, { id }))

    if (!response.ok) {
      throw new Error('Failed to fetch feedback')
    }

    return response.json()
  }
}

export const feedbackService = new FeedbackService()
export type { Feedback }
