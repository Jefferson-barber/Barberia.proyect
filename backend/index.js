import express from 'express'
import cors from 'cors'
import clientesRouter from './routes/clientes.js'
import serviciosRouter from './routes/servicios.js'
import citasRouter from './routes/citas.js'

const app = express()
const PORT = process.env.PORT || 3001

// CORS_ORIGIN: lista separada por comas, ej. "http://localhost:5173,https://mi-app.vercel.app"
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? '*' }))
app.use(express.json())



app.use('/api/clientes', clientesRouter)
app.use('/api/servicios', serviciosRouter)
app.use('/api/citas', citasRouter)

app.get('/', (req, res) => {
  res.json({ message: 'Barbería API corriendo', version: '1.0.0' })
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
