export type UserDto = {
  id: string
  firstName: string
  lastName: string
  username: string
  email: string
  contactNumber: string | null
  position: string | null
  avatarUrl: string | null
  createdAt: Date
  updatedAt: Date
}

export type UpdateCurrentUserInput = {
  firstName?: string
  lastName?: string
  email?: string
  contactNumber?: string | null
  position?: string | null
  avatarUrl?: string | null
}
