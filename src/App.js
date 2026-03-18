import React, { useState, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import StarField from './components/StarField';
import OrbitCanvas from './components/OrbitCanvas';
import VideoCard from './components/VideoCard';
import { usePlaylist } from './hooks/usePlaylist';

const SectionLabel = ({ children, count }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 10,
    fontFamily: "'Space Mono', monospace",
    fontSize: 10, letterSpacing: '0.2em',
    color: 'rgba(74,127,255,0.5)',
    textTransform: 'uppercase',
    marginBottom: '0.9rem',
  }}>
    {children}{count !== undefined && <span style={{ color: 'rgba(74,127,255,0.35)' }}>({count})</span>}
    <div style={{ flex: 1, height: 0.5, background: 'rgba(74,127,255,0.12)' }} />
  </div>
);

export default function App() {
  const { allVideos, todayVideos, loading, error } = usePlaylist();
  const [allOpen, setAllOpen] = useState(false);

  const openVideo = useCallback((videoId) => {
    window.open('https://www.youtube.com/watch?v=' + videoId, '_blank');
  }, []);

  const toggleAll = useCallback(() => {
    setAllOpen(v => !v);
    if (!allOpen) {
      setTimeout(() => {
        document.getElementById('all-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [allOpen]);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
  });

  return (
    <div style={{ minHeight: '100vh', background: '#060912', position: 'relative' }}>
      <StarField />

      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 860, margin: '0 auto',
        padding: '0 1.2rem 4rem',
      }}>
        {/* Header */}
        <div style={{
          padding: '1.4rem 0 0.4rem',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem',
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11, letterSpacing: '0.22em',
            color: '#4a7fff', textTransform: 'uppercase',
          }}>
            Growth Orbit Tracker
          </span>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10, color: 'rgba(74,127,255,0.55)',
            border: '0.5px solid rgba(74,127,255,0.2)',
            borderRadius: 20, padding: '4px 12px', letterSpacing: '0.1em',
          }}>
            {today}
          </span>
        </div>

        {/* Orbit */}
        {loading ? (
          <div style={{
            textAlign: 'center', padding: '6rem 1rem',
            fontFamily: "'Space Mono', monospace",
            fontSize: 12, color: 'rgba(74,127,255,0.4)',
            letterSpacing: '0.12em',
          }}>
            FETCHING ORBIT DATA...
          </div>
        ) : error ? (
          <div style={{
            textAlign: 'center', padding: '4rem 1rem',
            fontFamily: "'Space Mono', monospace",
            fontSize: 11, color: '#ff6b6b', letterSpacing: '0.06em',
          }}>
            Error: {error}
          </div>
        ) : (
          <>
            <OrbitCanvas
              todayVideos={todayVideos}
              allVideos={allVideos}
              onNodeClick={openVideo}
              onCenterClick={toggleAll}
            />

            {/* Today section */}
            <div style={{ marginTop: '0.5rem' }}>
              <SectionLabel count={todayVideos.length}>Today's videos</SectionLabel>
              {todayVideos.length === 0 ? (
                <p style={{
                  fontSize: 12, color: 'rgba(180,200,255,0.25)',
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: '0.06em', padding: '0.5rem 0 1rem',
                }}>
                  No videos added today yet
                </p>
              ) : (
                todayVideos.map((v, i) => (
                  <VideoCard key={v.videoId} video={v} index={i + 1} onClick={openVideo} />
                ))
              )}
            </div>

            {/* All videos section */}
            <div id="all-section" style={{ marginTop: '1.4rem' }}>
              <div
                onClick={toggleAll}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10, letterSpacing: '0.2em',
                  color: 'rgba(74,127,255,0.5)',
                  textTransform: 'uppercase',
                  marginBottom: allOpen ? '0.9rem' : 0,
                  cursor: 'pointer', userSelect: 'none',
                }}
              >
                All playlist videos ({allVideos.length})
                <div style={{ flex: 1, height: 0.5, background: 'rgba(74,127,255,0.12)' }} />
                <span style={{ fontSize: 14, color: 'rgba(74,127,255,0.4)', transition: 'transform 0.2s', display: 'inline-block', transform: allOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
              </div>

              {allOpen && allVideos.map((v, i) => (
                <VideoCard key={v.videoId} video={v} index={i + 1} onClick={openVideo} />
              ))}
            </div>
          </>
        )}
      </div>
      <Analytics />
    </div>
  );
}
