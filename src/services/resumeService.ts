import { ENDPOINTS, buildUrl } from '../constants/api'

interface Resume {
  id: string
  filename: string
  url: string
  uploadDate: Date
  parsedContent: any // Resume parsing result
}

class ResumeService {

  async uploadResume(file: File): Promise<Resume> {
    const formData = new FormData()
    formData.append('resume', file)
    
    const response = await fetch(buildUrl(ENDPOINTS.RESUME.UPLOAD), {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error('Resume upload failed')
    }

    return response.json()
  }

  async deleteResume(id: string): Promise<void> {
    const response = await fetch(buildUrl(ENDPOINTS.RESUME.DELETE, { id }), {
      method: 'DELETE'
    })

    if (!response.ok) {
      throw new Error('Resume deletion failed')
    }
  }

  async getResumes(): Promise<Resume[]> {
    const response = await fetch(buildUrl(ENDPOINTS.RESUME.LIST))

    if (!response.ok) {
      throw new Error('Failed to fetch resumes')
    }

    return response.json()
  }
}

export const resumeService = new ResumeService()
export type { Resume }
