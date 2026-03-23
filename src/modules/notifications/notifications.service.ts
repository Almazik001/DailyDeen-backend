import type { Notification } from '@prisma/client'
import { db } from '../../config/db.js'
import { AppError } from '../../shared/app-error.js'
import type { NotificationDto } from './notifications.types.js'

const BIRTHDAY_TOMORROW = 'birthday-tomorrow'
const BIRTHDAY_TODAY = 'birthday-today'
const BIRTHDAY_QUOTES = [
  'Count your age by friends, not years.',
  'Every year of life is another chance to begin again.',
  'May your day be filled with light, peace, and joy.',
  'Celebrate yourself today. You have earned this moment.',
  'Let today remind you how much love your life carries.',
]

function hashString(value: string) {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0
  }

  return hash
}

function getBirthdayQuote(notification: Notification) {
  if (notification.type !== BIRTHDAY_TODAY) {
    return null
  }

  const seed = notification.dedupeKey ?? notification.id
  return BIRTHDAY_QUOTES[hashString(seed) % BIRTHDAY_QUOTES.length]
}

function toNotificationDto(notification: Notification): NotificationDto {
  return {
    id: notification.id,
    title: notification.title,
    message: notification.message,
    type: notification.type,
    quote: getBirthdayQuote(notification),
    showAsModal: notification.type === BIRTHDAY_TODAY,
    isRead: notification.readAt !== null,
    readAt: notification.readAt,
    createdAt: notification.createdAt,
    updatedAt: notification.updatedAt,
  }
}

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function addLocalDays(date: Date, days: number) {
  const nextDate = new Date(date)
  nextDate.setDate(nextDate.getDate() + days)
  return nextDate
}

function isSameLocalMonthDay(left: Date, right: Date) {
  return left.getMonth() === right.getMonth() && left.getDate() === right.getDate()
}

function formatDateKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

async function createNotificationIfMissing(input: {
  userId: string
  title: string
  message: string
  type: string
  date: Date
}) {
  const dedupeKey = `${input.type}:${input.userId}:${formatDateKey(input.date)}`

  await db.notification.upsert({
    where: { dedupeKey },
    update: {},
    create: {
      userId: input.userId,
      title: input.title,
      message: input.message,
      type: input.type,
      dedupeKey,
    },
  })
}

export async function ensureBirthdayNotificationsForUser(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      firstName: true,
      birthDate: true,
    },
  })

  if (!user?.birthDate) {
    return
  }

  const today = startOfLocalDay(new Date())
  const tomorrow = addLocalDays(today, 1)

  const operations: Promise<unknown>[] = []

  if (isSameLocalMonthDay(user.birthDate, tomorrow)) {
    operations.push(
      createNotificationIfMissing({
        userId: user.id,
        title: 'Birthday Tomorrow',
        message: `${user.firstName}, your birthday is tomorrow. Happy early birthday!`,
        type: BIRTHDAY_TOMORROW,
        date: tomorrow,
      }),
    )
  }

  if (isSameLocalMonthDay(user.birthDate, today)) {
    operations.push(
      createNotificationIfMissing({
        userId: user.id,
        title: 'Happy Birthday',
        message: `Happy birthday, ${user.firstName}! Wishing you an amazing day.`,
        type: BIRTHDAY_TODAY,
        date: today,
      }),
    )
  }

  await Promise.all(operations)
}

export async function processBirthdayNotifications() {
  const users = await db.user.findMany({
    where: {
      birthDate: {
        not: null,
      },
    },
    select: {
      id: true,
    },
  })

  await Promise.all(
    users.map((user) => ensureBirthdayNotificationsForUser(user.id)),
  )

  return users.length
}

export async function listNotifications(userId: string) {
  await ensureBirthdayNotificationsForUser(userId)

  const [notifications, unreadCount] = await Promise.all([
    db.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    }),
    db.notification.count({
      where: {
        userId,
        readAt: null,
      },
    }),
  ])

  return {
    notifications: notifications.map(toNotificationDto),
    unreadCount,
  }
}

async function getNotificationRecord(userId: string, notificationId: string) {
  const notification = await db.notification.findFirst({
    where: {
      id: notificationId,
      userId,
    },
  })

  if (!notification) {
    throw new AppError(404, 'Notification not found')
  }

  return notification
}

export async function markNotificationAsRead(
  userId: string,
  notificationId: string,
) {
  await getNotificationRecord(userId, notificationId)

  const notification = await db.notification.update({
    where: { id: notificationId },
    data: {
      readAt: new Date(),
    },
  })

  return toNotificationDto(notification)
}

export async function markAllNotificationsAsRead(userId: string) {
  const result = await db.notification.updateMany({
    where: {
      userId,
      readAt: null,
    },
    data: {
      readAt: new Date(),
    },
  })

  return result.count
}
