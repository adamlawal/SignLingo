import React from 'react';
import { Mic, Play, Square } from 'lucide-react';

interface InputPanelProps {
  inputText: string;
  setInputText: (text: string) => void;
  isListening: boolean;
  isSupported: boolean;
  onRecord: () => void;
  onPlay: () => void;
  isPlaying: boolean;
}

const InputPanel: React.FC<InputPanelProps> = ({
  inputText,
  setInputText,
  isListening,
  isSupported,
  onRecord,
  onPlay,
  isPlaying,
}) => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      onPlay();
    }}
  >
    <label htmlFor="message" className="text-lg font-bold">
      What should it sign?
    </label>
    <textarea
      id="message"
      value={inputText}
      onChange={(e) => setInputText(e.target.value)}
      placeholder="Hello, thank you"
      rows={3}
      className="mt-2 w-full resize-none rounded-lg border-2 border-[var(--ink)] bg-white p-4 text-xl placeholder-[#6b7794] focus:outline-none focus:ring-4 focus:ring-[var(--sky)]"
    />
    <div className="mt-3 flex gap-3">
      <button
        type="submit"
        disabled={!inputText.trim() || isPlaying}
        className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--ink)] px-5 text-lg font-bold text-white hover:bg-[#26375f] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Play className="h-5 w-5" fill="currentColor" aria-hidden />
        {isPlaying ? 'Signing…' : 'Sign it'}
      </button>
      <button
        type="button"
        onClick={onRecord}
        disabled={!isSupported}
        aria-pressed={isListening}
        className={`flex min-h-14 items-center gap-2 rounded-lg border-2 border-[var(--ink)] px-5 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-60 ${
          isListening ? 'bg-[var(--coral)]' : 'hover:bg-[var(--sky)]'
        }`}
      >
        {isListening ? (
          <Square className="h-5 w-5" fill="currentColor" aria-hidden />
        ) : (
          <Mic className="h-5 w-5" aria-hidden />
        )}
        {isListening ? 'Stop' : 'Speak'}
      </button>
    </div>
    {!isSupported && <p className="mt-2 text-[var(--quiet)]">Voice input needs Chrome, Edge or Safari.</p>}
  </form>
);

export default InputPanel;
