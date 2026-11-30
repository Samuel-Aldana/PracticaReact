import FieldError from './FieldError'
import Input from './Input'

const inputClass =
  'mt-1 w-full rounded-lg border border-purple-900 bg-zinc-900 px-3 py-2 text-white'

const UnlockableFields = ({
  unlockable,
  number,
  canRemove,
  errors,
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
          <Input
            id={`unlock-name-${unlockable.id}`}
            value={unlockable.name}
            onChange={(event) => onChange({ name: event.target.value })}
            aria-invalid={Boolean(errors[`unlock-name-${unlockable.id}`])}
            required
            className={inputClass}
          />
          <FieldError message={errors[`unlock-name-${unlockable.id}`]} />
        </label>
        <label
          htmlFor={`unlock-location-${unlockable.id}`}
          className="text-sm text-gray-300"
        >
          Dónde se consigue
          <Input
            id={`unlock-location-${unlockable.id}`}
            value={unlockable.location}
            onChange={(event) => onChange({ location: event.target.value })}
            aria-invalid={Boolean(errors[`unlock-location-${unlockable.id}`])}
            required
            className={inputClass}
          />
          <FieldError message={errors[`unlock-location-${unlockable.id}`]} />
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
          aria-invalid={Boolean(errors[`unlock-purpose-${unlockable.id}`])}
          required
          rows="3"
          className={inputClass}
        />
        <FieldError message={errors[`unlock-purpose-${unlockable.id}`]} />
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
              <Input
                id={`step-${step.id}`}
                value={step.text}
                onChange={(event) => changeStep(step.id, event.target.value)}
                aria-invalid={Boolean(errors[`step-${step.id}`])}
                required
                className={inputClass}
              />
              <FieldError message={errors[`step-${step.id}`]} />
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
                  requirements: [
                    { id: crypto.randomUUID(), amount: '', currency: '' },
                  ],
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
            <div className="mt-3">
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
            </div>
            <div className="mt-4 space-y-3">
              {option.requirements.map((requirement, requirementIndex) => (
                <div
                  key={requirement.id}
                  className="flex flex-wrap items-end gap-3"
                >
                  <label
                    htmlFor={`payment-amount-${requirement.id}`}
                    className="min-w-28 flex-1 text-sm text-gray-300"
                  >
                    Cantidad {requirementIndex + 1}
                    <Input
                      id={`payment-amount-${requirement.id}`}
                      type="number"
                      min="0.01"
                      step="any"
                      value={requirement.amount}
                      onChange={(event) =>
                        changePayment(option.id, {
                          requirements: option.requirements.map((item) =>
                            item.id === requirement.id
                              ? { ...item, amount: event.target.value }
                              : item,
                          ),
                        })
                      }
                      aria-invalid={Boolean(
                        errors[`payment-amount-${requirement.id}`],
                      )}
                      required
                      className={inputClass}
                    />
                    <FieldError
                      message={errors[`payment-amount-${requirement.id}`]}
                    />
                  </label>
                  <label
                    htmlFor={`payment-currency-${requirement.id}`}
                    className="min-w-28 flex-1 text-sm text-gray-300"
                  >
                    Moneda o recurso
                    <Input
                      id={`payment-currency-${requirement.id}`}
                      value={requirement.currency}
                      onChange={(event) =>
                        changePayment(option.id, {
                          requirements: option.requirements.map((item) =>
                            item.id === requirement.id
                              ? { ...item, currency: event.target.value }
                              : item,
                          ),
                        })
                      }
                      aria-invalid={Boolean(
                        errors[`payment-currency-${requirement.id}`],
                      )}
                      placeholder={option.type === 'game' ? 'Geo' : 'COP'}
                      required
                      className={inputClass}
                    />
                    <FieldError
                      message={errors[`payment-currency-${requirement.id}`]}
                    />
                  </label>
                  {option.requirements.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        changePayment(option.id, {
                          requirements: option.requirements.filter(
                            (item) => item.id !== requirement.id,
                          ),
                        })
                      }
                      className="pb-2 text-sm text-red-300 hover:text-red-200"
                    >
                      Quitar recurso
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  changePayment(option.id, {
                    requirements: [
                      ...option.requirements,
                      { id: crypto.randomUUID(), amount: '', currency: '' },
                    ],
                  })
                }
                className="text-sm text-purple-300 hover:text-purple-200"
              >
                + Añadir recurso
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default UnlockableFields
