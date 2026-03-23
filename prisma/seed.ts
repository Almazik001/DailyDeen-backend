import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function upsertByName(
  model: {
    upsert: (args: {
      where: { name: string }
      update: { name: string }
      create: { name: string }
    }) => Promise<unknown>
  },
  names: string[],
) {
  await Promise.all(
    names.map((name) =>
      model.upsert({
        where: { name },
        update: { name },
        create: { name },
      }),
    ),
  )
}

async function main() {
  await upsertByName(prisma.category, ['To-Do', 'My Tasks', 'Vital Tasks'])
  await upsertByName(prisma.status, ['Completed', 'In Progress', 'Not Started'])
  await upsertByName(prisma.priority, ['Extreme', 'Moderate', 'Low'])
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
