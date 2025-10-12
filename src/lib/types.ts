export interface Event {
  id: string
  title: string
  slug: string
  description: string
  date: string
  time: string
  location: string
  category: string
  image_url?: string
  max_participants?: number
}

export interface Registration {
  id: string
  event_id: string
  name: string
  email: string
  phone: string
  college: string
  year: string
  created_at: string
}

export interface RegistrationForm {
  name: string
  email: string
  phone: string
  college: string
  year: string
}
