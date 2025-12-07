const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log("正在强制更新个人资料 (优化版)...")

  await prisma.profile.deleteMany({})

  await prisma.profile.create({
    data: {
      id: 'default-profile',
      name: "孙金",
      email: "sun15139152600@163.com",
      slogan: "用代码构建商业价值 | 追求极致的长期主义者",
      about: `
### 👋 嘿，我是孙金。

不仅仅是一名 **Java 开发者**，我更愿意称自己为**问题的解决者**。

我习惯于在 **Spring Boot/Cloud** 的严谨架构中寻找秩序之美，也热衷于用 **Python + AI** 为传统业务注入智能的灵魂。对我而言，全栈不仅是前后端通吃，更是具备从需求分析到系统落地的闭环能力。

### 🧩 我的代码哲学
- **做减法**：复杂的系统往往脆弱，我追求用最简单的架构解决最核心的问题。
- **反脆弱**：系统设计之初就考虑到崩溃的可能，通过降级、熔断让架构更具韧性。
- **造工具**：如果一件事情需要重复三次，我会写一个脚本或工具来自动化它。

### ⚡️ 最近在折腾
- 正在研究 **DeepSeek** 等大模型在垂直领域的微调与落地。
- 尝试用 **Rust** 重写一些高性能组件。

如果您正在寻找一位既懂**高并发架构**，又能玩转**AI 应用**的合作伙伴，那我们应该聊聊 🤝。
      `,
      avatarUrl: "https://github.com/shadcn.png", 
      githubUrl: "https://github.com/yourusername",
      linkedinUrl: "",
      twitterUrl: "",
    },
  })

  console.log("✅ 个人资料已优化更新！")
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
