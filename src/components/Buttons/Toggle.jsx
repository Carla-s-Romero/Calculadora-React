export function Toggle({ value, onChange }) {
  return (
    <div className="relative flex w-60 h-10 rounded-full bg-[#FBECEC]">
      <div
        className={`
        absolute
        left-[2px]
        top-[2px]
        h-[calc(100%-4px)]
        w-[calc(50%-2px)]
        rounded-full
        bg-[#EC7B93]
        shadow-[2px_0px_0_#8F3C47]
        transition-transform duration-300 ease-in-out
        ${value === "scientific" ? "translate-x-full" : ""}
        `}
      />

      <button
        onClick={() => onChange("simple")}
        className={`relative z-10 flex-1 font-bold transition-colors
          ${value === "simple"
            ? "text-white"
            : "text-[#9E6A5D]"}
        `}
      >
        Simples
      </button>

      <button
        onClick={() => onChange("scientific")}
        className={`relative z-10 flex-1 font-bold transition-colors
          ${value === "scientific"
            ? "text-white"
            : "text-[#9E6A5D]"}
        `}
      >
        Científica
      </button>
    </div>
  );
}

 export default Toggle;