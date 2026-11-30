import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { createGame } from '../services/gamesApi'

const initialForm = {
  title: '',
  category: '',
  difficulty: 'Media',
  releaseYear: '',
  mode: 'Un jugador',
  gameType: 'Juego con campaña',
  description: '',
  unlockName: '',
  unlockLocation: '',
  unlockPurpose: '',
  unlockSteps: '',
  authorName: '',
  authorCompany: '',
  authorBio: '',
}

const inputClass =
  'mt-1 w-full rounded-lg border border-purple-900 bg-zinc-900 px-3 py-2 text-white'

const AddGame = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const steps = form.unlockSteps
      .split('\n')
      .map((step) => step.trim())
      .filter(Boolean)
    if (steps.length === 0) {
      setError('Escribe al menos un paso para el desbloqueable.')
      return
    }

    const game = {
      title: form.title.trim(),
      category: form.category.trim(),
      difficulty: form.difficulty,
      releaseYear: Number(form.releaseYear),
      mode: form.mode,
      gameType: form.gameType,
      description: form.description.trim(),
      unlockables: [
        {
          name: form.unlockName.trim(),
          accessType: 'Gratis',
          location: form.unlockLocation.trim(),
          paymentOptions: [],
          purpose: form.unlockPurpose.trim(),
          steps,
        },
      ],
      favorite: false,
      createdAt: new Date().toISOString(),
      author: {
        name: form.authorName.trim(),
        company: form.authorCompany.trim(),
        bio: form.authorBio.trim(),
      },
    }

    setSaving(true)
    try {
      const created = await createGame(game)
      toast.success('Juego guardado correctamente')
      navigate(`/games/detalle/${created.id}`)
    } catch {
      setError(
        'No pudimos guardar el juego. Comprueba que el servidor esté encendido.',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#0b0b0f]">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-3xl font-bold text-white">Añadir juego</h1>
        <p className="mt-3 text-gray-400">
          Completa los datos para compartir un juego.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          <section className="rounded-xl border border-purple-900 bg-zinc-900 p-6">
            <h2 className="mb-5 text-xl font-bold text-white">
              Datos del juego
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label htmlFor="title" className="text-sm text-gray-300">
                Título
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
              <label htmlFor="category" className="text-sm text-gray-300">
                Categoría
                <input
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
              <label htmlFor="difficulty" className="text-sm text-gray-300">
                Dificultad
                <select
                  id="difficulty"
                  name="difficulty"
                  value={form.difficulty}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Baja</option>
                  <option>Media</option>
                  <option>Alta</option>
                </select>
              </label>
              <label htmlFor="releaseYear" className="text-sm text-gray-300">
                Año de lanzamiento
                <input
                  id="releaseYear"
                  type="number"
                  min="1950"
                  max="2100"
                  name="releaseYear"
                  value={form.releaseYear}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
              <label htmlFor="mode" className="text-sm text-gray-300">
                Modo
                <select
                  id="mode"
                  name="mode"
                  value={form.mode}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Un jugador</option>
                  <option>Multijugador</option>
                  <option>Ambos</option>
                </select>
              </label>
              <label htmlFor="gameType" className="text-sm text-gray-300">
                Tipo de juego
                <select
                  id="gameType"
                  name="gameType"
                  value={form.gameType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Juego con campaña</option>
                  <option>Juego con campaña y modo en línea</option>
                  <option>Juego sandbox</option>
                  <option>Juego por servicio</option>
                </select>
              </label>
            </div>
            <label htmlFor="description" className="mt-4 block text-sm text-gray-300">
              Descripción
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className={inputClass}
              />
            </label>
          </section>

          <section className="rounded-xl border border-purple-900 bg-zinc-900 p-6">
            <h2 className="text-xl font-bold text-white">
              Primer desbloqueable
            </h2>
            <p className="mt-2 mb-5 text-sm text-gray-400">
              En este paso se registra un desbloqueable gratis.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label htmlFor="unlockName" className="text-sm text-gray-300">
                Nombre
                <input
                  id="unlockName"
                  name="unlockName"
                  value={form.unlockName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
              <label htmlFor="unlockLocation" className="text-sm text-gray-300">
                Dónde se consigue
                <input
                  id="unlockLocation"
                  name="unlockLocation"
                  value={form.unlockLocation}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
            </div>
            <label htmlFor="unlockPurpose" className="mt-4 block text-sm text-gray-300">
              Para qué sirve
              <textarea
                id="unlockPurpose"
                name="unlockPurpose"
                value={form.unlockPurpose}
                onChange={handleChange}
                required
                rows="3"
                className={inputClass}
              />
            </label>
            <label htmlFor="unlockSteps" className="mt-4 block text-sm text-gray-300">
              Pasos para conseguirlo, uno por línea
              <textarea
                id="unlockSteps"
                name="unlockSteps"
                value={form.unlockSteps}
                onChange={handleChange}
                required
                rows="4"
                className={inputClass}
              />
            </label>
          </section>

          <section className="rounded-xl border border-purple-900 bg-zinc-900 p-6">
            <h2 className="mb-5 text-xl font-bold text-white">Autor</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label htmlFor="authorName" className="text-sm text-gray-300">
                Nombre
                <input
                  id="authorName"
                  name="authorName"
                  value={form.authorName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
              <label htmlFor="authorCompany" className="text-sm text-gray-300">
                Empresa
                <input
                  id="authorCompany"
                  name="authorCompany"
                  value={form.authorCompany}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </label>
            </div>
            <label htmlFor="authorBio" className="mt-4 block text-sm text-gray-300">
              Biografía
              <textarea
                id="authorBio"
                name="authorBio"
                value={form.authorBio}
                onChange={handleChange}
                required
                rows="3"
                className={inputClass}
              />
            </label>
          </section>

          {error && (
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-600 disabled:opacity-50"
            >
              {saving ? 'Guardando...' : 'Guardar juego'}
            </button>
            <Link
              to="/games"
              className="text-sm text-gray-300 hover:text-white"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </main>
  )
}

export default AddGame
