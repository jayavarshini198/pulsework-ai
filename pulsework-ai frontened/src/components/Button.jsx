
function Button({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg
        bg-gradient-to-r
        from-gold
        to-sage
        px-6 py-3
        font-semibold
        text-olive
        shadow-md
        transition-all duration-300
        hover:-translate-y-0.5
        hover:shadow-lg
        hover:brightness-105
        active:translate-y-0
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
