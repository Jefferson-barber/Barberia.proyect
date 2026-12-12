import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import api, { mensajeError } from '../api/client'
import Modal from '../components/Modal'
import ErrorAlert from '../components/ErrorAlert'
import PageHeader from '../components/PageHeader'
import Loading from '../components/Loading'

const emptyForm = { cliente_id: '', servicio_id: '', fecha: '', hora: '' }

// Fecha de hoy en hora local (toISOString usa UTC y puede dar el día siguiente).
function hoy() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

const ESTADO_BADGE = {
  pendiente: 'bg-yellow-100 text-yellow-700',
  cancelada: 'bg-red-100 text-red-600',
  completada: 'bg-green-100 text-green-700',
}

export default function Citas() {
  const { state, dispatch } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [fecha, setFecha] = useState(hoy())

  useEffect(() => {
    dispatch({ type: 'SET_LOADING', payload: true })
    Promise.all([
      api.get('/citas'),
      api.get('/clientes'),
      api.get('/servicios'),
    ])
      .then(([citas, clientes, servicios]) => {
        dispatch({ type: 'SET_CITAS', payload: citas.data })
        dispatch({ type: 'SET_CLIENTES', payload: clientes.data })
        dispatch({ type: 'SET_SERVICIOS', payload: servicios.data })
      })
      .catch(() => dispatch({ type: 'SET_ERROR', payload: 'Error al cargar datos' }))
  }, [])

  function openNew() {
    setForm({ ...emptyForm, fecha: fecha || hoy() })
    setFormError('')
    setShowModal(true)
  }

  function closeModal() {
    setShowModal(false)
    setForm(emptyForm)
    setFormError('')
  }

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (form.fecha < hoy()) {
      setFormError('No se pueden agendar citas en fechas pasadas.')
      return
    }
    const ocupado = state.citas.some(
      c => c.estado === 'pendiente' && c.fecha === form.fecha && c.hora === form.hora
    )
    if (ocupado) {
      setFormError('Horario no disponible: ya hay una cita pendiente a esa hora.')
      return
    }
    setSaving(true)
    const payload = {
      cliente_id: form.cliente_id,
      servicio_id: form.servicio_id,
      fecha: form.fecha,
      hora: form.hora,
      estado: 'pendiente',
    }
    try {
      const { data } = await api.post('/citas', payload)
      dispatch({ type: 'ADD_CITA', payload: data })
      closeModal()
    } catch (err) {
      setFormError(mensajeError(err, 'Error al crear la cita'))
    } finally {
      setSaving(false)
    }
  }

  async function handleCancel(id) {
    if (!confirm('¿Cancelar esta cita?')) return
    try {
      const { data } = await api.put(`/citas/${id}`, { estado: 'cancelada' })
      dispatch({ type: 'UPDATE_CITA', payload: data })
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Error al cancelar la cita' })
    }
  }

  async function handleComplete(id) {
    if (!confirm('¿Marcar esta cita como completada?')) return
    try {
      const { data } = await api.put(`/citas/${id}`, { estado: 'completada' })
      dispatch({ type: 'UPDATE_CITA', payload: data })
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Error al completar la cita' })
    }
  }

  function getClienteName(id) {
    return state.clientes.find(c => c.id === id)?.nombre ?? `Cliente #${id}`
  }

  function getServicioName(id) {
    return state.servicios.find(s => s.id === id)?.nombre ?? `Servicio #${id}`
  }

  const visibles = state.citas
    .filter(c => !fecha || c.fecha === fecha)
    .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))
  const pendientes = visibles.filter(c => c.estado === 'pendiente')
  const resto = visibles.filter(c => c.estado !== 'pendiente')

  return (
    <div>
    <PageHeader
      title="Agenda de citas"
      subtitle="Reserva tu turno y consulta las citas del día. El sistema evita que dos citas se crucen a la misma hora."
      image="/img/corte-1.jpg"
    />
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="filtro-fecha" className="text-sm font-medium text-stone-700">Ver citas del</label>
          <input
            id="filtro-fecha"
            type="date"
            value={fecha}
            onChange={e => setFecha(e.target.value)}
            className="border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
          <button
            onClick={() => setFecha(hoy())}
            className="text-sm px-3 py-2 rounded-lg border border-stone-300 hover:bg-stone-100"
          >
            Hoy
          </button>
          <button
            onClick={() => setFecha('')}
            className={`text-sm px-3 py-2 rounded-lg border ${fecha ? 'border-stone-300 hover:bg-stone-100' : 'border-brand-500 bg-brand-50 text-brand-700'}`}
          >
            Todas
          </button>
        </div>
        <button
          onClick={openNew}
          className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          + Nueva cita
        </button>
      </div>

      <ErrorAlert />

      {state.loading ? (
        <Loading texto="Cargando citas..." />
      ) : visibles.length === 0 ? (
        <div className="text-center py-20 text-stone-400">
          <p className="text-5xl mb-4">📅</p>
          <p>{fecha ? 'No hay citas para esta fecha.' : 'No hay citas registradas aún.'}</p>
        </div>
      ) : (
        <>
          {pendientes.length > 0 && (
            <Section
              title="Pendientes"
              citas={pendientes}
              onCancel={handleCancel}
              onComplete={handleComplete}
              getClienteName={getClienteName}
              getServicioName={getServicioName}
            />
          )}
          {resto.length > 0 && (
            <Section
              title="Historial"
              citas={resto}
              onCancel={null}
              onComplete={null}
              getClienteName={getClienteName}
              getServicioName={getServicioName}
            />
          )}
        </>
      )}

      {showModal && (
        <Modal title="Nueva cita" onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <p className="bg-red-50 border border-red-300 text-red-700 rounded-lg px-3 py-2 text-sm">{formError}</p>
            )}
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Cliente</label>
              <select
                name="cliente_id"
                value={form.cliente_id}
                onChange={handleChange}
                required
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              >
                <option value="">Seleccionar cliente...</option>
                {state.clientes.map(c => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Servicio</label>
              <select
                name="servicio_id"
                value={form.servicio_id}
                onChange={handleChange}
                required
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
              >
                <option value="">Seleccionar servicio...</option>
                {state.servicios.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.nombre} — ${Number(s.precio).toLocaleString('es-CO')} ({s.duracion} min)
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Fecha</label>
                <input
                  type="date"
                  name="fecha"
                  min={hoy()}
                  value={form.fecha}
                  onChange={handleChange}
                  required
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Hora</label>
                <input
                  type="time"
                  name="hora"
                  value={form.hora}
                  onChange={handleChange}
                  required
                  className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={closeModal} className="text-sm px-4 py-2 rounded-lg border border-stone-300 hover:bg-stone-50">
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="text-sm px-5 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white font-semibold disabled:opacity-60"
              >
                {saving ? 'Guardando...' : 'Agendar'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
    </div>
  )
}

function Section({ title, citas, onCancel, onComplete, getClienteName, getServicioName }) {
  return (
    <div className="mb-8">
      <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-3">{title}</h2>
      <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-stone-100 text-stone-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Cliente</th>
              <th className="px-4 py-3 text-left">Servicio</th>
              <th className="px-4 py-3 text-left">Fecha</th>
              <th className="px-4 py-3 text-left">Hora</th>
              <th className="px-4 py-3 text-left">Estado</th>
              {(onCancel || onComplete) && <th className="px-4 py-3 text-right">Acciones</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {citas.map(c => (
              <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                <td className="px-4 py-3 font-medium text-stone-800">{getClienteName(c.cliente_id)}</td>
                <td className="px-4 py-3 text-stone-600">{getServicioName(c.servicio_id)}</td>
                <td className="px-4 py-3 text-stone-600">{c.fecha}</td>
                <td className="px-4 py-3 text-stone-600">{c.hora}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ESTADO_BADGE[c.estado] ?? 'bg-stone-100 text-stone-600'}`}>
                    {c.estado}
                  </span>
                </td>
                {(onCancel || onComplete) && (
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      {onComplete && (
                        <button
                          onClick={() => onComplete(c.id)}
                          className="text-xs px-3 py-1 rounded-md border border-green-300 text-green-700 hover:bg-green-50 transition-colors"
                        >
                          ✓ Completada
                        </button>
                      )}
                      {onCancel && (
                        <button
                          onClick={() => onCancel(c.id)}
                          className="text-xs px-3 py-1 rounded-md border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
