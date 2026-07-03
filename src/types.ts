export interface SearchQuery {
  text: string
  tags: Set<string>
  valid: boolean
  empty: boolean
}

export interface Idea {
  id: number
  title: string
  tags: Set<string>
  description: string
  postedAt: Date
  postedBy: string | null
  lastModifiedAt: Date
  lastModifiedFrom: string | null
  postedByDeveloper: boolean
  searchingForOtherDevelopers: boolean
}
