import { useState } from "react";

export function Toggle() {
  const [selected, setSelected] = useState("simple");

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
        ${selected === "scientific" ? "translate-x-full" : ""}
        `}
      />

      <button
        onClick={() => setSelected("simple")}
        className={`relative z-10 flex-1 font-bold transition-colors
          ${selected === "simple"
            ? "text-white"
            : "text-[#9E6A5D]"}
        `}
      >
        Simples
      </button>

      <button
        onClick={() => setSelected("scientific")}
        className={`relative z-10 flex-1 font-bold transition-colors
          ${selected === "scientific"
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