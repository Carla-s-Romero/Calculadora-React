import './App.css'
import { useState } from 'react'
import { Calculator } from './components/LayoutCalculator/Calculator.jsx'
import { Toggle } from "./components/Buttons/Toggle.jsx";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

function App() {
  const [open, setOpen] = useState(true);
  const [mode, setMode] = useState('simple');

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col md:flex-row relative">
      <div className="flex-1 p-6 md:px-20">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 my-8 px-4 md:px-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-yellow-950">Calculadora</h1>
            <p className="text-gray-600 max-w-xl">Seja bem-vindo! essa aplicação permite realizar cálculos simples e avançados.</p>
          </div>

          <div className="flex items-center gap- w-full md:w-auto justify-between md:justify-end">
            <Toggle value={mode} onChange={setMode} />
            {!open && (
              <button
                onClick={() => setOpen(true)}
                className="flex items-center gap-2 cursor-pointer rounded-full bg-yellow-950 p-3 shadow-lg hover:opacity-90 transition text-white"
                aria-label="Abrir menu"
              >
                <PanelLeftOpen color="#FBBF24" size={24} />
              </button>
            )}
          </div>
        </header>

        <main>
          <Calculator mode={mode} />
        </main>
      </div>

      <aside className={`top-0 right-0 h-200 bg-[#FEF8EB] shadow-lg transition-all duration-300 overflow-hidden ${open ? 'w-full sm:w-80 md:w-96' : 'w-0'} z-40`}>
        <div className="p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Como posso Ajudar?</h2>
                {open && (
                  <button onClick={() => setOpen(false)} className="flex items-center pr-2 gap-2 cursor-pointer hover:opacity-70 transition">
                    <PanelLeftClose size={24} />
                  </button>
                )}
            </div>

          <p className="text-gray-600 mb-4">Aqui você pode encontrar algumas opções para facilitar seu uso.</p>

          <button className="btn-solicitar text-left w-full bg-yellow-950 font-semibold py-2 px-4 rounded-lg mb-2">
            Solicitar melhorias
            <span className="btn-solicitar block text-sm font-normal mt-1">
              Envie sugestões de novas funcionalidades ou melhorias em recursos existentes
              para tornar a experiência mais eficiente, intuitiva e completa.
            </span>
          </button>


          <button className="text-left w-full bg-[#FBEAAF] border border-gray-300 font-semibold py-2 px-4 rounded-lg mb-2">
            Solicitar melhorias
            <span className="block text-sm font-normal mt-1">
              Envie sugestões de novas funcionalidades ou melhorias em recursos existentes
              para tornar a experiência mais eficiente, intuitiva e completa.
            </span>
          </button>
        </div>
      </aside>
    </div>
  )
}

export default App
