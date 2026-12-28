import 'dotenv/config'
import express from 'express'
import { db } from './db/index.js' 
import { preferences } from './db/schema.js'

const app = express()
const port = 3000

app.use(express.json())


app.get('/api/preferences', async (req, res) => {
  try {
    const result = await db.select().from(preferences).limit(1)
    return res.json(result[0] || null)
  } catch (error) {
    console.error('Erro ao buscar preferências:', error)
    return res.status(500).json({ error: 'Erro interno ao buscar preferências' })
  }
})

app.post('/api/preferences', async (req, res) => {
  try {
    const { stacks, level, minScore, remoteOnly } = req.body

    if (!stacks || !level) {
      return res.status(400).json({ error: 'Os campos stacks e level são obrigatórios.' })
    }

    const [saved] = await db
      .insert(preferences)
      .values({
        id: 1,
        stacks,
        level,
        minScore: minScore ?? 7,
        remoteOnly: remoteOnly ?? true,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: preferences.id,
        set: {
          stacks,
          level,
          minScore: minScore ?? 7,
          remoteOnly: remoteOnly ?? true,
          updatedAt: new Date(),
        },
      })
      .returning()

    return res.status(200).json({
      message: 'Preferências salvas com sucesso!',
      data: saved,
    })
  } catch (error) {
    console.error('Erro ao salvar preferências:', error)
    return res.status(500).json({ error: 'Erro interno ao salvar no banco' })
  }
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})