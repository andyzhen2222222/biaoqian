import express from 'express'
import cors from 'cors'
import { aiLabelRouter } from './routes/ai-label.js'

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(cors())
app.use(express.json({ limit: '10mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'nezha-ai-label-api', time: new Date().toISOString() })
})

app.use('/api/ai-label', aiLabelRouter)

app.listen(PORT, () => {
  console.log(`[哪吒AI 后端] http://localhost:${PORT}`)
  console.log(`[健康检查] http://localhost:${PORT}/api/health`)
})
