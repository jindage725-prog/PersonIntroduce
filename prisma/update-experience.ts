const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log("正在优化更新 '乖猪 APP' 的工作经历描述...")

  // 1. 查找 '乖猪 APP' 相关的经历记录
  // 注意：这里假设公司名称包含 "任性" 或者 职位包含 "Java" 且描述里有 "乖猪"
  // 为了准确，我们先尝试通过模糊搜索找到这条记录
  const experience = await prisma.experience.findFirst({
    where: {
      OR: [
        { description: { contains: "乖猪" } },
        { company: { contains: "任性" } }
      ]
    }
  })

  if (!experience) {
    console.error("❌ 未找到 '乖猪 APP' 相关的经历记录，请确认数据是否存在。")
    return
  }

  // 2. 优化后的描述内容
  const optimizedDescription = `
### 🚀 核心角色：服务端架构护航者

作为后端核心开发，我主导了 **乖猪 APP**（一款年轻人的语音社交应用）的服务端架构演进。我的工作不仅仅是写代码，更是为业务的高速增长保驾护航。

### 💡 关键挑战与解决方案

- **应对流量洪峰 (高并发)**
  - **挑战**：每逢节日大促，瞬间流量激增，传统架构面临崩溃风险。
  - **行动**：引入 **RabbitMQ** 构建削峰填谷机制，对非核心链路进行异步化处理。
  - **结果**：系统在 10 倍于平时的流量冲击下依然稳如泰山，用户体验零卡顿。

- **微服务架构重构 (高可用)**
  - **挑战**：早期单体架构下，活动模块的频繁发版经常导致主 APP 不稳定。
  - **行动**：基于 **Spring Cloud** 主导了活动模块的**微服务拆分**，实现了业务解耦。
  - **结果**：运营活动上线效率提升 200%，且彻底隔离了对主核心业务的影响，实现了“想发就发”。

- **数据驱动运营 (智能化)**
  - **挑战**：运营决策缺乏数据支撑，活动效果难以量化。
  - **行动**：搭建了一套自动化数据报表系统，实时聚合用户行为数据。
  - **结果**：让运营团队从“瞎猜”转变为“看屏”，通过数据洞察精准优化了 30% 的低效活动。
  `

  // 3. 更新数据库
  await prisma.experience.update({
    where: { id: experience.id },
    data: {
      description: optimizedDescription
    }
  })

  console.log("✅ '乖猪 APP' 工作经历描述已成功优化更新！")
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
