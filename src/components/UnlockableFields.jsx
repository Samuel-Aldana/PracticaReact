const inputClass =
  'mt-1 w-full rounded-lg border border-purple-900 bg-zinc-900 px-3 py-2 text-white'

const UnlockableFields = ({
  unlockable,
  number,
  canRemove,
  onChange,
  onRemove,
}) => {
  const changeStep = (stepId, text) => {
    onChange({
      steps: unlockable.steps.map((step) =>
        step.id === stepId ? { ...step, text } : step,
      ),
    })
  }

  const changePayment = (paymentId, changes) => {
    onChange({
      paymentOptions: unlockable.paymentOptions.map((option) =>
        option.id === paymentId ? { ...option, ...changes } : option,
      ),
    })
  }

  return (
    <section className="rounded-xl border border-purple-900 bg-zinc-900 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-white">Desbloqueable {number}</h2>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-sm text-red-300 hover:text-red-200"
          >
            Quitar desbloqueable
          </button>
        )}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label
          htmlFor={`unlock-name-${unlockable.id}`}
          className="text-sm text-gray-300"
        >
          Nombre
          <input
            id={`unlock-name-${unlockable.id}`}
            value={unlockable.name}
            onChange={(event) => onChange({ name: event.target.value })}
            required
            className={inputClass}
          />
        </label>
        <label
          htmlFor={`unlock-location-${unlockable.id}`}
          className="text-sm text-gray-300"
        >
          Dónde se consigue
          <input
            id={`unlock-location-${unlockable.id}`}
            value={unlockable.location}
            onChange={(event) => onChange({ location: event.target.value })}
            required
            className={inputClass}
          />
        </label>
      </div>
      <label
        htmlFor={`unlock-purpose-${unlockable.id}`}
        className="mt-4 block text-sm text-gray-300"
      >
        Para qué sirve
        <textarea
          id={`unlock-purpose-${unlockable.id}`}
          value={unlockable.purpose}
          onChange={(event) => onChange({ purpose: event.target.value })}
          required
          rows="3"
          className={inputClass}
        />
      </label>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-white">Pasos para conseguirlo</h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              steps: [
                ...unlockable.steps,
                { id: crypto.randomUUID(), text: '' },
              ],
            })
          }
          className="text-sm text-purple-300 hover:text-purple-200"
        >
          + Añadir paso
        </button>
      </div>
      <div className="mt-3 space-y-3">
        {unlockable.steps.map((step, index) => (
          <div key={step.id} className="flex items-end gap-3">
            <label
              htmlFor={`step-${step.id}`}
              className="min-w-0 flex-1 text-sm text-gray-300"
            >
              Paso {index + 1}
              <input
                id={`step-${step.id}`}
                value={step.text}
                onChange={(event) => changeStep(step.id, event.target.value)}
                required
                className={inputClass}
              />
            </label>
            {unlockable.steps.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChange({
                    steps: unlockable.steps.filter(
                      (item) => item.id !== step.id,
                    ),
                  })
                }
                className="pb-2 text-sm text-red-300 hover:text-red-200"
              >
                Quitar
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-white">Opciones de pago</h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              paymentOptions: [
                ...unlockable.paymentOptions,
                {
                  id: crypto.randomUUID(),
                  type: 'game',
                  amount: '',
                  currency: '',
                },
              ],
            })
          }
          className="text-sm text-purple-300 hover:text-purple-200"
        >
          + Añadir pago
        </button>
      </div>
      {unlockable.paymentOptions.length === 0 && (
        <p className="mt-2 text-sm text-gray-400">
          Sin pagos: se guardará como gratis.
        </p>
      )}
      <div className="mt-3 space-y-4">
        {unlockable.paymentOptions.map((option, index) => (
          <div
            key={option.id}
            className="rounded-lg border border-purple-950 p-4"
          >
            <div className="flex justify-between gap-3">
              <p className="text-sm font-semibold text-white">
                Pago {index + 1}
              </p>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    paymentOptions: unlockable.paymentOptions.filter(
                      (item) => item.id !== option.id,
                    ),
                  })
                }
                className="text-sm text-red-300 hover:text-red-200"
              >
                Quitar
              </button>
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <label
                htmlFor={`payment-type-${option.id}`}
                className="text-sm text-gray-300"
              >
                Tipo
                <select
                  id={`payment-type-${option.id}`}
                  value={option.type}
                  onChange={(event) =>
                    changePayment(option.id, { type: event.target.value })
                  }
                  className={inputClass}
                >
                  <option value="game">Moneda del juego</option>
                  <option value="real">Dinero real</option>
                </select>
              </label>
              <label
                htmlFor={`payment-amount-${option.id}`}
                className="text-sm text-gray-300"
              >
                Cantidad
                <input
                  id={`payment-amount-${option.id}`}
                  type="number"
                  min="0.01"
                  step="any"
                  value={option.amount}
                  onChange={(event) =>
                    changePayment(option.id, { amount: event.target.value })
                  }
                  required
                  className={inputClass}
                />
              </label>
              <label
                htmlFor={`payment-currency-${option.id}`}
                className="text-sm text-gray-300"
              >
                Moneda
                <input
                  id={`payment-currency-${option.id}`}
                  value={option.currency}
                  onChange={(event) =>
                    changePayment(option.id, { currency: event.target.value })
                  }
                  placeholder={option.type === 'game' ? 'Geo' : 'COP'}
                  required
                  className={inputClass}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default UnlockableFields
