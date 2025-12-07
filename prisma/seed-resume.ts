const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  // 1. 个人资料 (Profile) - 个性化版
  const profile = await prisma.profile.upsert({
    where: { id: 'default-profile' },
    update: {},
    create: {
      id: 'default-profile',
      name: "孙金", 
      email: "sun15139152600@163.com", 
      slogan: "Java 开发者 / AI 探索者 / 长期主义者",
      // 个性化文案：更像一个极客的自述
      about: `
### 👋 Hello, World!

我是一名热衷于**造轮子**的后端开发者。

虽然我的本职工作是写 Java (Spring Boot/Cloud)，但我从不把自己局限在单一的技术栈里。无论是用 **Python** 训练一个 YOLO 模型来识别门店客流，还是用 **Vue** 撸一个后台管理系统，我都乐在其中。

**我的技术哲学：**
- **不盲从**：适合业务的才是最好的架构。
- **爱折腾**：与其重复造 CRUD，不如试试能不能用 AI 自动化。
- **极简主义**：代码如诗，简洁至上。

工作之余，我喜欢研究 **AIGC** 的最新玩法，或者在 GitHub 上寻找有趣的开源项目。

如果你也对**高并发架构**或**AI 应用落地**感兴趣，欢迎随时找我喝杯咖啡 ☕️。
      `,
      avatarUrl: "https://github.com/shadcn.png", 
      githubUrl: "", 
      linkedinUrl: "",
    },
  })

  // 2. 工作经历 (Experience) - 保持专业
  console.log("正在清除旧数据...")
  await prisma.experience.deleteMany({}) 
  
  console.log("正在写入工作经历...")
  await prisma.experience.createMany({
    data: [
      {
        company: "杭州任性科技有限公司",
        position: "Java 开发工程师",
        startDate: new Date("2021-11-01"),
        endDate: null, // 至今
        description: `
### 🚀 我的角色
作为核心后端开发，我主要负责 **乖猪 APP** 的服务端架构。这就好比是在开一架高速飞行的飞机，既要保证飞得快（高并发），又要保证飞得稳（高可用）。

### 💡 搞定过的大麻烦
- **活动流量洪峰**：每逢节日搞活动，流量就像洪水一样涌来。我引入了 RabbitMQ 做削峰填谷，让系统在流量尖峰下依然丝滑。
- **复杂的微服务**：为了让活动上线不影响主业务，我主导了活动模块的微服务拆分。现在运营想怎么搞活动就怎么搞，再也不用担心把主 App 搞挂了。
- **数据看不清**：运营以前只能瞎猜活动效果。我给他们搭了一套自动化报表，现在哪个活动火、哪个功能凉，看一眼数据大屏就知道了。
        `,
      },
    ],
  })

  // 3. 项目经历 (Projects) - 突出极客精神
  console.log("正在写入项目经历...")
  await prisma.project.deleteMany({}) 
  
  await prisma.project.create({
    data: {
      name: "门店智能运营 AI 系统",
      description: "这不是一个普通的监控系统，而是一个会“思考”的店长助理。我用 Python + YOLO11 给了摄像头一双慧眼，让它能看懂谁进店了、谁买了东西。",
      techTags: JSON.stringify(["Python", "YOLO11", "DeepSORT", "计算机视觉", "Spring Boot"]), 
      weight: 100, 
    }
  })

  await prisma.project.create({
    data: {
      name: "StudioGPT 智能电商助手",
      description: "电商人的摸鱼神器。通过对接 ChatGPT 和抖音 API，实现了文案自动写、视频自动剪、内容自动发。把繁琐的运营工作交给 AI，让人回归创意。",
      techTags: JSON.stringify(["AIGC", "ChatGPT", "自动化", "Vue2", "Spring Boot"]),
      weight: 95,
    }
  })

  await prisma.project.create({
    data: {
      name: "乖猪 APP (高并发实战)",
      description: "一个年轻人的社交游乐场。为了支撑 IM 聊天、语聊房游戏和积分商城的高并发交互，我搬出了 Spring Cloud 全家桶和各种中间件。",
      techTags: JSON.stringify(["Spring Cloud", "RabbitMQ", "Elasticsearch", "Docker", "Netty"]),
      weight: 90,
    }
  })

  console.log("✅ 孙金的个性化简历数据导入完成！")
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
