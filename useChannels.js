import { useState, useEffect } from 'react';
import { fetchChannels } from '@/utils/api';

export function useChannels(activeCategory) {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Map UI categories to iptv-org category names
    const categoryMap = {
      'Live TV': 'news', // example
      'Movies': 'movies',
      'Cartoons': 'kids',
      'Music': 'music',
      'Home': 'all', // show all
      'Settings': 'all',
    };
    const apiCategory = categoryMap[activeCategory] || 'all';

    fetchChannels(apiCategory).then(data => {
      setChannels(data.slice(0, 20)); // limit for performance
      setLoading(false);
    });
  }, [activeCategory]);

  return { channels, loading };
}