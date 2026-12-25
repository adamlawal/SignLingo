import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import Avatar from './components/Avatar';
import InputPanel from './components/InputPanel';
import ControlPanel from './components/ControlPanel';
import SignLibrary from './components/SignLibrary';
import { useSpeechToText } from './hooks/useSpeechToText';
import { useSignLanguage } from './hooks/useSignLanguage';

function App() {
  const [inputText, setInputText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSign, setCurrentSign] = useState('');
  const [showLibrary, setShowLibrary] = useState(false);
  const [avatarAnimation, setAvatarAnimation] = useState('idle');

  const { 
    transcript, 
    isListening, 
    startListening, 
    stopListening,
    isSupported 
  } = useSpeechToText();

  const {
    currentGloss,
    playSignSequence,
    isProcessing,
  } = useSignLanguage();

  useEffect(() => {
    if (transcript) {
      setInputText(transcript);
    }
  }, [transcript]);

  const handleRecord = () => (isListening ? stopListening() : startListening());

  const handlePlaySigns = () => {
    if (inputText.trim()) {
      setIsPlaying(true);
      playSignSequence(inputText, setAvatarAnimation).then(() => {
        setAvatarAnimation('idle');
      }).finally(() => setIsPlaying(false));
    }
  };

  const handleTestSign = (sign: string) => {
    setCurrentSign(sign);
    setAvatarAnimation(sign);
    setTimeout(() => {
      setAvatarAnimation('idle');
      setCurrentSign('');
    }, 2000);
  };

  const status = currentSign.replace('fingerspell_', '').replace('_', ' ');

  return (
    <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:py-10">
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">Say it with signs.</h1>
        <p className="max-w-sm text-lg text-[var(--quiet)]">
          Type or speak, and SignLingo signs it back. Words it does not know are spelled out letter by letter.
        </p>
      </header>

      <main className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section
          aria-label="Avatar"
          className="sticky top-3 z-10 h-72 self-start overflow-hidden rounded-2xl bg-[var(--coral)] sm:h-[26rem] lg:top-8 lg:h-[calc(100vh-14rem)] lg:min-h-[34rem]"
        >
          <Canvas shadows>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.6} />
            <directionalLight 
              position={[5, 5, 5]} 
              intensity={0.8} 
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <Avatar animation={avatarAnimation} />
            <OrbitControls 
              enablePan={false} 
              maxDistance={10} 
              minDistance={3}
              maxPolarAngle={Math.PI / 2}
            />
            <hemisphereLight args={["#ffffff", "#8fa3bf", 1.2]} />
          </Canvas>
          <p aria-live="polite" className="pointer-events-none absolute bottom-5 left-6 right-6 text-3xl font-extrabold capitalize sm:text-5xl">
            {isPlaying ? currentGloss.toLowerCase() : status}
          </p>
        </section>

        <div className="space-y-9">
          <InputPanel
            inputText={inputText}
            setInputText={setInputText}
            isListening={isListening}
            isSupported={isSupported}
            onRecord={handleRecord}
            onPlay={handlePlaySigns}
            isPlaying={isPlaying}
          />
          <ControlPanel
            onShowLibrary={() => setShowLibrary(true)}
            onTestSign={handleTestSign}
            isBusy={isProcessing || isPlaying}
          />
          <p className="text-sm text-[var(--quiet)]">
            The signs are simplified animations for learning. For anything important, please use a qualified interpreter.
          </p>
        </div>
      </main>

      {showLibrary && <SignLibrary onClose={() => setShowLibrary(false)} onTestSign={handleTestSign} />}
    </div>
  );
}

export default App;
