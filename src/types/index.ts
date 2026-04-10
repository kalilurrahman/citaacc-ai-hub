export interface Author {
  name: string
  batch: string
  dept: string
  bio: string
  avatar: string
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  author: Author
  category: string
  tags: string[]
  heroImage: string
  readTime: number
  publishedAt: string
  featured: boolean
  likes: number
  views: number
  pdfUrl: string | null
}

export interface Category {
  id: string
  name: string
  color: string
  bgLight: string
  bgDark: string
  icon: string
  count: number
}

export interface Alumni {
  id: string
  name: string
  batch: string
  dept: string
  role: string
  bio: string
  avatar: string
  linkedin: string
}

export interface Resource {
  id: string
  title?: string
  name?: string
  type?: string
  [key: string]: unknown
}

export interface Subscriber {
  id: string
  name: string
  email: string
  dept: string
  batch: string
  subscribedAt: string
}
