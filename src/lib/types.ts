export interface Event {
  id: string
  title: string
  slug: string
  description: string
  date: string
  time: string
  location: string
  category: string
  registration_link: string
  image_url?: string
  max_participants?: number
}