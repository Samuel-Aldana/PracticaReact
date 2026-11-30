import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import UnlockableFields from './UnlockableFields'

const initialForm = {
  title: '',
  category: '',
  difficulty: 'Media',
  releaseYear: '',
  mode: 'Un jugador',
  gameType: 'Juego con campaña',
  description: '',
  authorName: '',
  authorCompany: '',
  authorBio: '',
}

const inputClass =
  'mt-1 w-full rounded-lg border border-purple-900 bg-zinc-900 px-3 py-2 text-white'

const newUnlockable = () => ({
  id: crypto.randomUUID(),
  name: '',
  location: '',
  purpose: '',
  accessType: 'Gratis',
  steps: [{ id: crypto.randomUUID(), text: '' }],
  paymentOptions: [],
})

const unlockablesFromGame = (game) =>
  game?.unlockables?.length
    ? game.unlockables.map((item) => ({
        id: crypto.randomUUID(),
        name: item.name ?? '',
        location: item.location ?? '',
        purpose: item.purpose ?? '',
        accessType: item.accessType ?? 'Gratis',
        steps: (item.steps?.length ? item.steps : ['']).map((text) => ({
          id: crypto.randomUUID(),
          text,
        })),
        paymentOptions: (item.paymentOptions ?? []).map((option) => ({
          id: crypto.randomUUID(),
          type: option.isPremium ? 'real' : 'game',
          requirements: (option.requirements?.length
            ? option.requirements
            : [{ amount: '', currency: '' }]
          ).map((requirement) => ({
            id: crypto.randomUUID(),
            amount: String(requirement.amount),
            currency: requirement.currency,
          })),
        })),
      }))
    : [newUnlockable()]

const formFromGame = (game) => ({
  ...initialForm,
  title: game?.title ?? '',
  category: game?.category ?? '',
  difficulty: game?.difficulty ?? 'Media',
  releaseYear: game?.releaseYear == null ? '' : String(game.releaseYear),
  mode: game?.mode ?? 'Un jugador',
  gameType: game?.gameType ?? 'Juego con campaña',
  description: game?.description ?? '',
  authorName: game?.author?.name ?? '',
  authorCompany: game?.author?.company ?? '',
  authorBio: game?.author?.bio ?? '',
})

const accessTypeFor = (options) => {
  if (options.length === 0) return 'Gratis'
  const hasReal = options.some((option) => option.type === 'real')
  const hasGame = options.some((option) => option.type === 'game')
  if (hasReal && hasGame) return 'Gratis (moneda del juego) o de pago'
  return hasReal ? 'De pago' : 'Gratis (moneda del juego)'
}

const GameForm = ({ initialGame, onSave }) => {
  const navigate = useNavigate()
  const editing = Boolean(initialGame)
  const [form, setForm] = useState(() => formFromGame(initialGame))
  const [unlockables, setUnlockables] = useState(() =>
    unlockablesFromGame(initialGame),
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const updateUnlockable = (id, changes) => {
    setUnlockables((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              ...changes,
              accessType: changes.paymentOptions
                ? accessTypeFor(changes.paymentOptions)
                : item.accessType,
            }
          : item,
      ),
    )
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (
      unlockables.some((item) => item.steps.some((step) => !step.text.trim()))
    ) {
      setError('Cada paso debe tener una descripción.')
      return
    }

    const game = {
      ...(editing ? { id: initialGame.id } : {}),
      title: form.title.trim(),
      category: form.category.trim(),
      difficulty: form.difficulty,
      releaseYear: Number(form.releaseYear),
      mode: form.mode,
      gameType: form.gameType,
      description: form.description.trim(),
      unlockables: unlockables.map((item) => ({
        name: item.name.trim(),
        accessType: item.accessType,
        location: item.location.trim(),
        purpose: item.purpose.trim(),
        steps: item.steps.map((step) => step.text.trim()),
        paymentOptions: item.paymentOptions.map((option) => ({
          isPremium: option.type === 'real',
          requirements: option.requirements.map((requirement) => ({
            amount: Number(requirement.amount),
            currency: requirement.currency.trim(),
          })),
        })),
      })),
      favorite: initialGame?.favorite ?? false,
      createdAt: initialGame?.createdAt ?? new Date().toISOString(),
      author: {
        name: form.authorName.trim(),
        company: form.authorCompany.trim(),
        bio: form.authorBio.trim(),
      },
    }

    setSaving(true)
    try {
      const saved = await onSave(game)
      toast.success(
        editing ? 'Juego actualizado' : 'Juego guardado correctamente',
      )
      navigate(`/games/detalle/${saved.id}`)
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
        <h1 className="text-3xl font-bold text-white">
          {editing ? 'Editar juego' : 'Añadir juego'}
        </h1>
        <p className="mt-3 text-gray-400">
          {editing
            ? 'Cambia los datos y guarda el juego.'
            : 'Completa los datos para compartir un juego.'}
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
            <label
              htmlFor="description"
              className="mt-4 block text-sm text-gray-300"
            >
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

          {unlockables.map((item, index) => (
            <UnlockableFields
              key={item.id}
              unlockable={item}
              number={index + 1}
              canRemove={unlockables.length > 1}
              onChange={(changes) => updateUnlockable(item.id, changes)}
              onRemove={() =>
                setUnlockables((current) =>
                  current.filter((unlockable) => unlockable.id !== item.id),
                )
              }
            />
          ))}
          <button
            type="button"
            onClick={() =>
              setUnlockables((current) => [...current, newUnlockable()])
            }
            className="text-sm font-semibold text-purple-300 hover:text-purple-200"
          >
            + Añadir desbloqueable
          </button>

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
            <label
              htmlFor="authorBio"
              className="mt-4 block text-sm text-gray-300"
            >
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
              {saving
                ? 'Guardando...'
                : editing
                  ? 'Guardar cambios'
                  : 'Guardar juego'}
            </button>
            <Link
              to={editing ? `/games/detalle/${initialGame.id}` : '/games'}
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

export default GameForm
