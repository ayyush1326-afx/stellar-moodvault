import React from 'react';
import { useMoodStore, type Mood } from '../stores/moodStore';
import { motion } from 'framer-motion';

const moods: { emoji: string; label: Mood; color: string }[] = [
  { emoji: '😊', label: 'happy', color: 'bg-mood-happy' },
  { emoji: '😢', label: 'sad', color: 'bg-mood-sad' },
  { emoji: '😡', label: 'angry', color: 'bg-mood-angry' },
  { emoji: '😴', label: 'sleepy', color: 'bg-mood-sleepy' },
  { emoji: '🎉', label: 'party', color: 'bg-mood-party' },
];

const MoodSelector: React.FC = () => {
  const { mood: selectedMood, setMood } = useMoodStore();

  return (
    <div className="flex flex-wrap justify-center gap-4 py-8">
      {moods.map((m) => (
        <motion.button
          key={m.label}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMood(m.label)}
          className={`flex flex-col items-center justify-center w-24 h-24 rounded-2xl transition-all border-2 shadow-lg ${
            selectedMood === m.label
              ? `${m.color} border-white ring-4 ring-white/20 shadow-xl`
              : 'bg-gray-800/40 border-gray-700 hover:border-gray-500'
          }`}
        >
          <span className="text-4xl mb-1">{m.emoji}</span>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-200">
            {m.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
};

export default MoodSelector;
