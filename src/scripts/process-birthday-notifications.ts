import 'dotenv/config'
import { db } from '../config/db.js'
import { processBirthdayNotifications } from '../modules/notifications/notifications.service.js'

async function main() {
  const processedUsers = await processBirthdayNotifications()
  console.log(`Processed birthday notifications for ${processedUsers} users`)
}

main()
  .finally(async () => {
    await db.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    process.exitCode = 1
  })
