'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ContentGrid from './components/ContentGrid';
import VideoModal from './components/VideoModal';
import { useChannels } from '@/hooks/useChannels';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Home');
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { channels, loading } = useChannels(activeCategory);

  const handleSelectChannel = (channel) => {
    setSelectedStream(channel.streamUrl);
  };

  const handleCloseModal = () => {
    setSelectedStream(null);
  };

  return (
    <div className="min-h-screen">
      <Sidebar activeItem={activeCategory} setActiveItem={setActiveCategory} />
      
      <main className="ml-20">
        {/* Category Header */}
        <div className="sticky top-0 bg-black bg-opacity-90 backdrop-blur-sm p-4 border-b border-gray-800 z-10">
          <h1 className="text-2xl font-bold text-neon-blue">{activeCategory}</h1>
        </div>

        {/* Loading / Content */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-neon-blue"></div>
          </div>
        ) : (
          <ContentGrid
            channels={channels}
            onSelectChannel={handleSelectChannel}
            selectedIndex={selectedIndex}
            setSelectedIndex={setSelectedIndex}
          />
        )}
      </main>

      {/* Video Modal */}
      <VideoModal streamUrl={selectedStream} onClose={handleCloseModal} />
    </div>
  );
}