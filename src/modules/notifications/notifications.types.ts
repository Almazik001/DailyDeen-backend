export type NotificationDto = {
  id: string
  title: string
  message: string
  type: string
  quote: string | null
  showAsModal: boolean
  isRead: boolean
  readAt: Date | null
  createdAt: Date
  updatedAt: Date
}
