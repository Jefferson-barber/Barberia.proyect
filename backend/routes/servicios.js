import { Router } from 'express'
import { db } from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  res.json(db.data.servicios)
})

router.get('/:id', (req, res) => {
  const servicio = db.data.servicios.find(s => s.id === req.params.id)
  if (!servicio) return res.status(404).json({ error: 'Servicio no encontrado' })
  res.json(servicio)
})



router.post('/', async (req, res) => {
  const { nombre, descripcion, precio, duracion } = req.body
  if (!nombre || precio == null) return res.status(400).json({ error: 'nombre y precio son requeridos' })
  if (!(Number(precio) >= 0)) return res.status(400).json({ error: 'El precio debe ser un número mayor o igual a 0' })

  const servicio = {
    id: crypto.randomUUID(),
    nombre,
    descripcion: descripcion ?? '',
    precio: Number(precio),
    duracion: Number(duracion) || 30,
    createdAt: new Date().toISOString()
  }

  db.data.servicios.push(servicio)
  await db.write()
  res.status(201).json(servicio)
})

router.put('/:id', async (req, res) => {
  const index = db.data.servicios.findIndex(s => s.id === req.params.id)
  if (index === -1) return res.status(404).json({ error: 'Servicio no encontrado' })

  const { nombre, descripcion, precio, duracion } = req.body
  if (precio !== undefined && !(Number(precio) >= 0)) {
    return res.status(400).json({ error: 'El precio debe ser un número mayor o igual a 0' })
  }
  if (duracion !== undefined && !(Number(duracion) > 0)) {
    return res.status(400).json({ error: 'La duración debe ser un número mayor a 0' })
  }

  // Solo se actualizan los campos enviados; los demás se conservan.
  db.data.servicios[index] = {
    ...db.data.servicios[index],
    ...(nombre !== undefined && { nombre }),
    ...(descripcion !== undefined && { descripcion }),
    ...(precio !== undefined && { precio: Number(precio) }),
    ...(duracion !== undefined && { duracion: Number(duracion) })
  }
  await db.write()
  res.json(db.data.servicios[index])
})

router.delete('/:id', async (req, res) => {
  const index = db.data.servicios.findIndex(s => s.id === req.params.id)
  if (index === -1) return res.status(404).json({ error: 'Servicio no encontrado' })

  db.data.servicios.splice(index, 1)
  await db.write()
  res.status(204).send()
})

export default router
