const FieldError = ({ message }) =>
  message ? (
    <span className="mt-1 block text-xs text-red-300">{message}</span>
  ) : null

export default FieldError
