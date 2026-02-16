// Fetch channels from iptv-org API
export async function fetchChannels(category = 'all') {
  try {
    // Get channels
    const channelsRes = await fetch('https://iptv-org.github.io/api/channels.json');
    const channels = await channelsRes.json();

    // Get streams
    const streamsRes = await fetch('https://iptv-org.github.io/api/streams.json');
    const streams = await streamsRes.json();

    // Combine: for each channel, find its stream URL
    const channelsWithStreams = channels.map(channel => {
      const stream = streams.find(s => s.channel === channel.id);
      return {
        ...channel,
        streamUrl: stream?.url || null,
        // Determine type: if channel.categories includes 'movie' -> movie, else live
        type: channel.categories?.some(cat => ['movies', 'series'].includes(cat)) ? 'movie' : 'channel',
      };
    }).filter(ch => ch.streamUrl); // only include channels with valid streams

    // Filter by category if needed
    if (category !== 'all') {
      return channelsWithStreams.filter(ch => 
        ch.categories?.includes(category) || 
        (category === 'movies' && ch.type === 'movie')
      );
    }
    return channelsWithStreams;
  } catch (error) {
    console.error('Failed to fetch channels:', error);
    return [];
  }
}

// Alternatively, you can fetch directly from categorized M3U playlists:
// export async function fetchM3UPlaylist(category) {
//   const url = `https://iptv-org.github.io/iptv/categories/${category}.m3u`;
//   const res = await fetch(url);
//   const text = await res.text();
//   // Parse M3U and extract tvg-logo, name, stream URL...
// }