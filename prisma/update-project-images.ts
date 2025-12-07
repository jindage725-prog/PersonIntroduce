const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log("正在根据您的要求替换项目封面图...")

  // 1. 门店智能运营 AI 系统 -> 高大尚电商运营图
  // Unsplash: Data Visualization, Analytics, High-tech Dashboard
  const storeAIImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"; 

  // 2. StudioGPT 智能电商助手 -> AI 科技感
  // Unsplash: Artificial Intelligence, Neural Network, Future
  const ecommerceAIImage = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2070&auto=format&fit=crop";

  // 3. 乖猪 APP -> 游戏/电竞/社交 (因无法直接获取官网图片，精选了一张符合电竞社交气质的图)
  // Unsplash: Esports, Gaming, Social
  const socialAppImage = "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop";

  // Update Store AI Project
  await prisma.project.updateMany({
    where: { name: { contains: "门店" } },
    data: { thumbnailUrl: storeAIImage }
  })
  console.log("✅ [门店智能运营] 图片已更新为：高端数据运营风格")

  // Update StudioGPT Project
  await prisma.project.updateMany({
    where: { name: { contains: "StudioGPT" } },
    data: { thumbnailUrl: ecommerceAIImage }
  })
  console.log("✅ [StudioGPT] 图片已更新为：AI 脑神经风格")

  // Update 乖猪 Project
  await prisma.project.updateMany({
    where: { name: { contains: "乖猪" } },
    data: { thumbnailUrl: socialAppImage }
  })
  console.log("✅ [乖猪 APP] 图片已更新为：电竞/游戏社交风格")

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
