import './App.css'
import { useState } from 'react'
import { Calculator } from './components'
import { Toggle } from "./components/Buttons/Toggle.jsx";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

function App() {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-gray-100 min-h-screen flex">
      <div className="flex-1 p-8">
        <header className="flex flex-row justify-between items-center my-8 px-30">
          <div className="flex flex-col">
            <h1 className="text-4xl font-bold text-yellow-950 mb-2">Calculadora</h1>
            <p className="text-gray-600">Seja bem-vindo! essa aplicação permite realizar cálculos simples e avançados.</p>
          </div>

          <div>
            <Toggle />
          </div>
        </header>

        <main>
          <Calculator />
        </main>
      </div>

      <aside className={`bg-[#FEF8EB] shadow-lg transition-all duration-300 ${open ? 'w-100' : 'w-0'} overflow-hidden`}>
        <div className="p-6">
            <div className="flex">
                <button onClick={() => setOpen(!open)} className="flex items-center pr-2 gap-2cursor-pointer hover:opacity-70 transition">
                  {open ? <PanelLeftClose size={24} /> : <PanelLeftOpen size={24} />}
                </button>
                
                <h2 className="text-2xl font-bold mb-1">Como posso Ajudar?</h2>
            </div>

          <p className="text-gray-600 mb-4">Aqui você pode encontrar algumas opções para facilitar seu uso.</p>

          <button className="btn-solicitar text-left w-full bg-yellow-950 font-semibold py-2 px-4 rounded-lg mb-2">
            Solicitar melhorias
            <span className="btn-solicitar block text-sm font-normal mt-1">
              Envie sugestões de novas funcionalidades ou melhorias em recursos existentes
              para tornar a experiência mais eficiente, intuitiva e completa.
            </span>
          </button>


          <button className="text-left w-full bg-[#FBEAAF] border-1 font-semibold py-2 px-4 rounded-lg mb-2">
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
