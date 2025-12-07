const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  const email = '1071422270@qq.com'
  const password = 'sunjin.151' // 简单明文密码，因为 auth.ts 里目前是明文比较
  const name = 'Admin User'

  const user = await prisma.user.upsert({
    where: { email: email },
    update: {},
    create: {
      email,
      name,
      password,
    },
  })

  console.log(`Created user with email: ${user.email} and password: ${password}`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
