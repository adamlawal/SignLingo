import React from 'react';

interface ControlPanelProps {
  onShowLibrary: () => void;
  onTestSign: (sign: string) => void;
  isBusy: boolean;
}

const words = [
  { name: 'Hello', key: 'hello' },
  { name: 'Thank you', key: 'thank_you' },
  { name: 'Please', key: 'please' },
  { name: 'Yes', key: 'yes' },
  { name: 'No', key: 'no' },
  { name: 'Goodbye', key: 'goodbye' },
];

const characters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'];

const ControlPanel: React.FC<ControlPanelProps> = ({ onShowLibrary, onTestSign, isBusy }) => (
  <div className="space-y-8">
    <section>
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-bold">Try a word</h2>
        <button type="button" onClick={onShowLibrary} className="font-bold underline underline-offset-4">
          Search all signs
        </button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-x-2 gap-y-3">
        {words.map(({ name, key }) => (
          <button key={key} type="button" className="key px-2" disabled={isBusy} onClick={() => onTestSign(key)}>
            {name}
          </button>
        ))}
      </div>
    </section>

    <section>
      <h2 className="text-lg font-bold">Spell it out</h2>
      <div className="mt-3 grid grid-cols-6 gap-x-2 gap-y-3 sm:grid-cols-9">
        {characters.map((character) => (
          <button
            key={character}
            type="button"
            className="key text-lg"
            disabled={isBusy}
            aria-label={`Sign ${character}`}
            onClick={() => onTestSign(`fingerspell_${character.toLowerCase()}`)}
          >
            {character}
          </button>
        ))}
      </div>
    </section>
  </div>
);

export default ControlPanel;
