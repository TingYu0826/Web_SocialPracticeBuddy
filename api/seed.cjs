const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('開始初始化資料...')

  // 創建一個範例挑戰
  const challenge = await prisma.challenge.create({
    data: {
      title: '開啟對話',
      description: '在公共場所（如咖啡廳或公園）與陌生人進行短對話。保持輕鬆友好，不必拘泥結果。',
      difficulty: 'EASY',
      isActive: true
    }
  })

  console.log('✅ 已創建範例挑戰:', challenge)

  // 創建今天的每日挑戰
  const today = new Date()
  today.setHours(0, 0, 0, 0) // 設置為今天的開始時間

  const dailyChallenge = await prisma.dailyChallenge.create({
    data: {
      dateKey: today,
      challengeId: challenge.id
    }
  })

  console.log('✅ 已創建今日每日挑戰:', dailyChallenge)
  console.log('🎉 資料初始化完成')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })