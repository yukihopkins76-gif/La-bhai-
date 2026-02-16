'use client';

import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChannelCard from './ChannelCard';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';

export default function ContentGrid({ channels, onSelectChannel, selectedIndex, setSelectedIndex }) {
  const gridRef = useRef(null);

  const handleEnter = (index) => {
    if (channels[index]) onSelectChannel(channels[index]);
  };

  const focusedIndex = useKeyboardNavigation(
    channels.length,
    handleEnter,
    null // escape handled globally
  );

  // Sync focused index with parent if needed
  useEffect(() => {
    setSelectedIndex?.(focusedIndex);
  }, [focusedIndex, setSelectedIndex]);

  return (
    <motion.div
      ref={gridRef}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <AnimatePresence>
        {channels.map((channel, idx) => (
          <ChannelCard
            key={channel.id || idx}
            channel={channel}
            isActive={idx === focusedIndex}
            onClick={() => onSelectChannel(channel)}
            variant={channel.type === 'movie' ? 'movie' : 'channel'}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}