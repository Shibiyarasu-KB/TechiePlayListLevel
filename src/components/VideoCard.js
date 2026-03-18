import React from 'react';
import { TODAY } from '../config';

export default function VideoCard({ video, index, onClick }) {
  const isToday = video.addedDate === TODAY;

  return (
    <div
      onClick={() => onClick(video.videoId)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 14px',
        borderRadius: 9,
        border: '0.5px solid rgba(74,127,255,0.1)',
        background: 'rgba(255,255,255,0.025)',
        marginBottom: 8,
        cursor: 'pointer',
        transition: 'background 0.18s, border-color 0.18s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(74,127,255,0.08)';
        e.currentTarget.style.borderColor = 'rgba(74,127,255,0.3)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
        e.currentTarget.style.borderColor = 'rgba(74,127,255,0.1)';
      }}
    >
      <span style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 10,
        color: 'rgba(74,127,255,0.4)',
        minWidth: 22,
      }}>
        {String(index).padStart(2, '0')}
      </span>

      {video.thumb ? (
        <img
          src={video.thumb}
          alt=""
          style={{ width: 62, height: 35, borderRadius: 5, objectFit: 'cover', flexShrink: 0, border: '0.5px solid rgba(74,127,255,0.1)' }}
        />
      ) : (
        <div style={{ width: 62, height: 35, borderRadius: 5, flexShrink: 0, background: 'rgba(74,127,255,0.07)', border: '0.5px solid rgba(74,127,255,0.1)' }} />
      )}

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{
            fontSize: 13,
            color: '#ccd8ff',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            fontFamily: "'Syne', sans-serif",
          }}>
            {video.title}
          </span>
          {isToday && (
            <span style={{
              background: 'rgba(74,127,255,0.15)',
              color: '#6a9fff',
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              borderRadius: 10,
              padding: '2px 7px',
              letterSpacing: '0.06em',
              flexShrink: 0,
            }}>
              TODAY
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 2 }}>
          <span style={{ fontSize: 11, color: 'rgba(180,200,255,0.35)', fontFamily: "'Syne', sans-serif" }}>{video.channel}</span>
          <span style={{ fontSize: 11, color: 'rgba(180,200,255,0.25)', fontFamily: "'Space Mono', monospace" }}>{video.addedDate}</span>
        </div>
      </div>

      <span style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 10,
        color: 'rgba(74,127,255,0.45)',
        flexShrink: 0,
      }}>↗</span>
    </div>
  );
}
