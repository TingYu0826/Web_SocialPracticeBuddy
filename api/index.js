// api/index.js  (ESM)
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: 'http://localhost:5187', credentials: true }))
app.use(express.json())

// ✅ 補這條：GET /api/daily
app.get('/api/daily', (_req, res) => {
    res.json({
        title: '開啟對話',
        level: '初階',
        description: '在公共場所（如咖啡廳或公園）與陌生人進行短對話。保持輕鬆友好，不必拘泥結果。',
        coverUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop'
    })
})

app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`))
