import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Landing from './components/Landing';
import MessageSequence from './components/MessageSequence';
import FinalWish from './components/FinalWish';
import AudioPlayer from './components/AudioPlayer';

function App() {
  const [stage, setStage] = useState('landing'); // landing, sequence, final
  const [isPlaying, setIsPlaying] = useState(false);

  const startExperience = () => {
    setIsPlaying(true);
    setStage('sequence');
  };

  const finishSequence = () => {
    setStage('final');
  };

  return (
    <div className="bg-brand-dark min-h-screen text-brand-light overflow-hidden">
      <AudioPlayer isPlaying={isPlaying} />

      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <Landing key="landing" onStart={startExperience} />
        )}

        {stage === 'sequence' && (
          <MessageSequence key="sequence" onComplete={finishSequence} />
        )}

        {stage === 'final' && (
          <FinalWish key="final" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
