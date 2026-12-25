import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface SignLibraryProps {
  onClose: () => void;
  onTestSign: (sign: string) => void;
}

const signs = [
  { name: 'Hello', key: 'hello', category: 'Words' },
  { name: 'Goodbye', key: 'goodbye', category: 'Words' },
  { name: 'Thank you', key: 'thank_you', category: 'Words' },
  { name: 'Please', key: 'please', category: 'Words' },
  { name: 'Yes', key: 'yes', category: 'Words' },
  { name: 'No', key: 'no', category: 'Words' },
  ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((letter) => ({
    name: letter,
    key: `fingerspell_${letter.toLowerCase()}`,
    category: 'Letters',
  })),
  ...[...'0123456789'].map((digit) => ({ name: digit, key: `fingerspell_${digit}`, category: 'Numbers' })),
];

const categories = ['Words', 'Letters', 'Numbers'];

const SignLibrary: React.FC<SignLibraryProps> = ({ onClose, onTestSign }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState('');
  const term = search.trim().toLowerCase();
  const matches = signs.filter(({ name }) => name.toLowerCase().includes(term));

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-labelledby="library-title"
      className="w-[min(44rem,calc(100vw-2rem))] rounded-xl border-2 border-[var(--ink)] p-0 text-[var(--ink)] backdrop:bg-[#14213d]/70"
    >
      <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <h2 id="library-title" className="text-3xl font-extrabold">
            All signs
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-[var(--sky)]">
            <X className="h-7 w-7" aria-hidden />
          </button>
        </div>
        <label htmlFor="sign-search" className="sr-only">
          Search signs
        </label>
        <input
          id="sign-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a word, letter or number"
          className="mt-5 w-full rounded-lg border-2 border-[var(--ink)] px-4 py-3 text-lg placeholder-[#6b7794]"
        />
        {categories.map((category) => {
          const group = matches.filter((sign) => sign.category === category);
          if (group.length === 0) return null;
          return (
            <section key={category} className="mt-7">
              <h3 className="font-bold">{category}</h3>
              <div className={`mt-3 grid gap-x-2 gap-y-3 ${category === 'Words' ? 'grid-cols-3' : 'grid-cols-6 sm:grid-cols-9'}`}>
                {group.map(({ name, key }) => (
                  <button
                    key={key}
                    type="button"
                    className="key px-2"
                    onClick={() => {
                      onTestSign(key);
                      onClose();
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </section>
          );
        })}
        {matches.length === 0 && (
          <p className="mt-8 text-lg">
            No sign for “{search}” yet. Type it in the main box and it will be spelled letter by letter.
          </p>
        )}
      </div>
    </dialog>
  );
};

export default SignLibrary;
