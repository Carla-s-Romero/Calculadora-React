import { Button } from './Buttons/NumberButton.jsx'
import pawCatImage from '../assets/pawCat.png'
import operatorPaw from '../assets/operatorPaw.png'
import equalPaw from '../assets/equalPaw.png'
import cleanPaw from '../assets/clearOne.png'

export function Calculator() {
  const buttonLayout = [
    [{ text: 'CE', type: 'operatorDifferent' }, { text: 'C', type: 'operatorDifferent' }, { text: '/', type: 'operatorDifferent' }, { text: '( )', type: 'operatorDifferent' }, { text: '', type: 'operatorClean' }],
    [{ text: '6', type: 'number' }, { text: '7', type: 'number' }, { text: '8', type: 'number' }, { text: '9', type: 'number' }, { text: '*', type: 'operator' }],
    [{ text: '3', type: 'number' }, { text: '4', type: 'number' }, { text: '5', type: 'number' }, { text: '6', type: 'number' }, { text: '-', type: 'operator' }],
    [{ text: '0', type: 'number' }, { text: '1', type: 'number' }, { text: '.', type: 'number' }, { text: '=', type: 'equals' }, { text: '+', type: 'operator' }]
  
  ];

  const getBackgroundImage = (type) => {
    if (type === 'operator') return operatorPaw;
    if (type === 'equals') return equalPaw;
    if (type === 'operatorClean') return cleanPaw;
    return pawCatImage;
  };


  return (
    <div>
      <div className="flex px-4 sm:px-8">
        <input
          type="text"
          className="w-full h-20 sm:h-24 text-2xl sm:text-3xl border-4 border-rose-200 text-right rounded-lg px-4 py-2 mb-4"
          placeholder="0"
          readOnly
        />
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 my-4 gap-3 px-4 sm:px-8">
        {buttonLayout.map((row, rowIndex) => (
          row.map((btn, btnIndex) => (
            <Button
              key={`${rowIndex}-${btnIndex}`}
              type={btn.type}
              backgroundImage={getBackgroundImage(btn.type)}
              cover
              onClick={() => console.log(`${btn.text} clicado`)}
            >
              {btn.text}
            </Button>
          ))
        ))}
      </div>
    </div>
  );
}
