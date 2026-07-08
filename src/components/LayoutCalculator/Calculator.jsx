import { useState, useCallback } from 'react'
import { Button } from '../Buttons/NumberButton.jsx'
import { getButtonLayout } from './calculatorLayouts.js'
import { useClickSound } from '../../hooks/useClickSound.js'

import operatorPaw from '../../assets/operatorPaw.png'
import equalPaw from '../../assets/equalPaw.png'
import cleanPaw from '../../assets/clearOne.png'
import pawGreen from '../../assets/PawCat/pawGreen.png'
import pawDiferrent from '../../assets/DifferentPaw.png'
import pawGray from '../../assets/PawCat/pawGray.png'
import pawBage from '../../assets/PawCat/PawBage.png'
import PawPink from '../../assets/PawCat/PawPink.png'
import PawCyan from '../../assets/PawCat/PawCyan.png'
import PawLightBlue from '../../assets/PawCat/PawLightBlue.png'
import PawBrown from '../../assets/PawCat/PawBrown.png'

export function Calculator({ mode = 'simple' }) {
  const [activeTab, setActiveTab] = useState('principal');
  const layout = getButtonLayout(mode, activeTab);
  const isKeyboard = mode === 'scientific' && activeTab === 'ABC';

  const { playClick, playCombo } = useClickSound();

  const gridClass = mode === 'scientific'
    ? 'grid grid-cols-6 sm:grid-cols-7 my-4 gap-3 px-4 sm:px-8'
    : 'grid grid-cols-4 sm:grid-cols-5 my-4 gap-3 px-4 sm:px-8';

  const getBackgroundImage = (type) => {
    if (type === 'operator') return operatorPaw;
    if (type === 'equals') return equalPaw;
    if (type === 'operatorClean') return cleanPaw;
    if (type === 'trigonometry') return pawGreen;
    if (type === 'operatorDifferent') return pawDiferrent;
    if (type === 'algebra') return pawGray;
    if (type === 'financial') return pawBage;
    if (type === 'SpecialFunctions') return PawCyan;
    if (type === 'Constants') return PawLightBlue;
    if (type === 'memory') return PawBrown;
    return PawPink;
  };

  const [streak, setStreak] = useState(0);
  const [isWaving, setIsWaving] = useState(false);
  const [waveKey, setWaveKey] = useState(0);

  const triggerPawWave = useCallback(() => {
    setIsWaving(true);
    setWaveKey(k => k + 1);
    setTimeout(() => setIsWaving(false), 600);
  }, []);

  const handleKeyPress = useCallback((btn) => {
    if (btn.type === 'operatorClean' || btn.text === 'AC') {
      playClick(1);
      return;
    }

    setStreak(prev => {
      const next = prev + 1;
      if (next > 0 && next % 10 === 0) {
        triggerPawWave();
        playCombo();
      } else {
        const pitchBoost = 1 + Math.min(next * 0.015, 0.3);
        playClick(pitchBoost);
      }
      return next;
    });

    console.log(`${btn.text} clicado`);
  }, [triggerPawWave, playClick, playCombo]);

  const IconPrincipal = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#FDE68A" />
      <path d="M7 13h10M7 9h6" stroke="#7C2D12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const IconFinance = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" fill="#C7F9CC" />
      <path d="M12 7v10M9 10h6a2 2 0 010 4H9" stroke="#166534" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const tabs = [
    { key: 'principal', label: 'Principal', Icon: IconPrincipal },
    { key: 'ABC', label: 'ABC', Icon: IconFinance },
    { key: 'Func', label: 'Func', Icon: IconFinance },
  ];

  const getWaveStyle = (index) => (
    isWaving
      ? { animation: `pawPulse 0.5s ease-in-out ${index * 0.03}s` }
      : {}
  );

  return (
    <div>
      <style>{`
        @keyframes pawPulse {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
      `}</style>

      <div className="flex px-4 sm:px-8">
        <input
          type="text"
          className="w-full h-20 sm:h-24 text-2xl sm:text-3xl border-4 border-rose-200 text-right rounded-lg px-4 py-2 mb-4"
          placeholder="0"
          readOnly
        />
      </div>

      {streak && mode === 'scientific' && (
        <div className="flex gap-3 px-4 sm:px-8 mb-2">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex flex-col items-center p-1 rounded ${activeTab === t.key ? 'ring-2 ring-rose-300' : ''}`}
            >
              <t.Icon className="w-9 h-9" />
              <span className="text-xs mt-1">{t.label}</span>
            </button>
          ))}
        </div>
      )}

      {isKeyboard ? (
        <div key={waveKey}>
          {layout.rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex gap-1.5"
              style={{ marginLeft: `${row.offset}px` }}
            >
              {row.keys.map((btn, btnIndex) => (
                <Button
                  key={`${rowIndex}-${btnIndex}`}
                  type={btn.type}
                  backgroundImage={getBackgroundImage(btn.type)}
                  cover
                  className={`
                    ${btn.wide ? 'w-16 sm:w-20' : 'w-11 sm:w-14'}
                    h-11 sm:h-14 text-lg sm:text-xl
                    shadow-sm active:scale-95 active:shadow-none
                    transition-transform duration-100
                  `}
                  style={getWaveStyle(rowIndex * 7 + btnIndex)}
                  onClick={() => handleKeyPress(btn)}
                >
                  {btn.text}
                </Button>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className={gridClass} key={waveKey}>
          {layout.map((row, rowIndex) => (
            row.map((btn, btnIndex) => (
              <Button
                key={`${rowIndex}-${btnIndex}`}
                type={btn.type}
                backgroundImage={getBackgroundImage(btn.type)}
                cover
                style={getWaveStyle(rowIndex * row.length + btnIndex)}
                onClick={() => handleKeyPress(btn)}
              >
                {btn.text}
              </Button>
            ))
          ))}
        </div>
      )}
    </div>
  );
}