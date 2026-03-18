import { useState, useEffect } from 'react';
import { API_KEY, PLAYLIST_ID, TODAY } from '../config';

export function usePlaylist() {
  const [allVideos, setAllVideos] = useState([]);
  const [todayVideos, setTodayVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        let items = [], nextPage = '';
        do {
          const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${PLAYLIST_ID}${nextPage ? '&pageToken=' + nextPage : ''}&key=${API_KEY}`;
          const res = await fetch(url);
          const data = await res.json();
          if (data.error) throw new Error(data.error.message);
          items = items.concat(data.items);
          nextPage = data.nextPageToken || '';
        } while (nextPage);

        const parsed = items
          .map(it => ({
            title: it.snippet.title,
            channel: it.snippet.videoOwnerChannelTitle || '',
            videoId: it.snippet.resourceId.videoId,
            thumb: it.snippet.thumbnails?.medium?.url || it.snippet.thumbnails?.default?.url || '',
            addedDate: (it.snippet.publishedAt || '').slice(0, 10),
          }))
          .filter(v => v.title !== 'Deleted video' && v.title !== 'Private video');

        const todayOnly = parsed.filter(v => v.addedDate === TODAY);
        setAllVideos(parsed);
        setTodayVideos(todayOnly);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  return { allVideos, todayVideos, loading, error };
}
