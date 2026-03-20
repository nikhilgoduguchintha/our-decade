import { createContext, useContext, useState, useCallback } from 'react';
import memoriesData from '../data/memories';

const MemoryContext = createContext(null);

export const EMOTION_COLORS = {
  love: '#d4847a',
  laughter: '#c9a96e',
  sad: '#7a8fa6',
  surprise: '#a67a9e',
  adventure: '#7a9e7a',
  milestone: '#9e9e7a',
};

export const EMOTION_EMOJI = {
  love: '❤️',
  laughter: '😂',
  sad: '😢',
  surprise: '😮',
  adventure: '🌿',
  milestone: '✨',
};

export function MemoryProvider({ children }) {
  const memories = memoriesData;
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredMemories = activeFilter === 'all'
    ? memories
    : memories.filter(m => m.emotion === activeFilter);

  const openLightbox = useCallback((id) => {
    const idx = memories.findIndex(m => m.id === id);
    if (idx >= 0) setLightboxIndex(idx);
  }, [memories]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex(i => (i - 1 + memories.length) % memories.length);
  }, [memories.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex(i => (i + 1) % memories.length);
  }, [memories.length]);

  return (
    <MemoryContext.Provider value={{
      memories, filteredMemories, activeFilter, setActiveFilter,
      lightboxIndex, openLightbox, closeLightbox, prevLightbox, nextLightbox,
    }}>
      {children}
    </MemoryContext.Provider>
  );
}

export const useMemory = () => useContext(MemoryContext);
