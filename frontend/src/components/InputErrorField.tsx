const InputErrorField = ({ message }: { message: string }) => {
  return (
    <div
      className={`grid transition-all duration-200 ${
        message ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <p
        role="alert"
        className="overflow-hidden text-xs font-bold text-red-600"
      >
        {message}
      </p>
    </div>
  )
}

export default InputErrorField
