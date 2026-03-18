import React, { useRef, useEffect, useCallback } from 'react';

const W = 680, H = 680, CX = 340, CY = 340, RR = 110, OR = 180;

export default function OrbitCanvas({ todayVideos, allVideos, onNodeClick, onCenterClick }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const nodePositions = useRef([]);

  // --- Power of 2 Levelling Logic ---
  // Levels up at 2, 4, 8, 16, 32...
  const total = allVideos.length;
  // Calculate Level (Level 1 = 2 videos, Level 2 = 4 videos...)
  const currentLevel = total >= 2 ? Math.floor(Math.log2(total)) : 0;
  
  const nextMilestone = Math.pow(2, currentLevel + 1);
  const prevMilestone = currentLevel === 0 ? 0 : Math.pow(2, currentLevel);
  
  const progressInLevel = total - prevMilestone;
  const levelSize = nextMilestone - prevMilestone;
  const score = Math.round((progressInLevel / levelSize) * 100);
  const videosLeftToLevelUp = nextMilestone - total;

  const draw = useCallback((t) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    const base = t * 0.00022;

    // Nebula glow
    const nb = ctx.createRadialGradient(CX, CY, 0, CX, CY, 310);
    nb.addColorStop(0, 'rgba(25,45,110,0.18)');
    nb.addColorStop(1, 'rgba(6,9,18,0)');
    ctx.fillStyle = nb;
    ctx.beginPath(); ctx.arc(CX, CY, 310, 0, Math.PI * 2); ctx.fill();

    // Orbit ring
    if (todayVideos.length > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(74,127,255,0.18)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([3, 9]);
      ctx.beginPath(); ctx.arc(CX, CY, OR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Video nodes
    if (todayVideos.length > 0) {
      const positions = [];
      todayVideos.forEach((v, i) => {
        const ang = base + (i / todayVideos.length) * Math.PI * 2;
        const nx = CX + Math.cos(ang) * OR;
        const ny = CY + Math.sin(ang) * OR;
        positions.push({ nx, ny, videoId: v.videoId });

        // Thread line
        const dx = nx - CX, dy = ny - CY, dist = Math.sqrt(dx * dx + dy * dy);
        const ex = CX + (dx / dist) * RR, ey = CY + (dy / dist) * RR;
        ctx.save();
        ctx.strokeStyle = 'rgba(74,127,255,0.15)';
        ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(nx, ny); ctx.stroke();
        ctx.restore();

        // Node glow
        const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, 30);
        g.addColorStop(0, 'rgba(74,127,255,0.22)');
        g.addColorStop(1, 'rgba(74,127,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(nx, ny, 30, 0, Math.PI * 2); ctx.fill();

        // Node dot
        const dot = ctx.createRadialGradient(nx, ny, 0, nx, ny, 7);
        dot.addColorStop(0, '#a0c4ff');
        dot.addColorStop(1, '#2a6bdd');
        ctx.fillStyle = dot;
        ctx.beginPath(); ctx.arc(nx, ny, 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(140,190,255,0.5)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Title label
        const label = v.title.length > 22 ? v.title.slice(0, 21) + '…' : v.title;
        const side = nx > CX ? 1 : -1;
        ctx.save();
        ctx.font = "400 11px 'Syne', sans-serif";
        ctx.fillStyle = 'rgba(180,210,255,0.85)';
        ctx.textAlign = side > 0 ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, nx + side * 15, ny + (ny > CY ? 14 : -14));
        ctx.restore();
      });
      nodePositions.current = positions;
    }

    // Ring track
    ctx.save();
    ctx.strokeStyle = 'rgba(74,127,255,0.1)';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(CX, CY, RR, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // Shimmer sweep
    const shimmerEnd = -Math.PI / 2 + (t * 0.0008 % (Math.PI * 2));
    ctx.save();
    ctx.strokeStyle = 'rgba(74,127,255,0.07)';
    ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(CX, CY, RR, -Math.PI / 2, shimmerEnd); ctx.stroke();
    ctx.restore();

    // Progress arc
    if (score > 0) {
      const end = -Math.PI / 2 + (score / 100) * Math.PI * 2;
      const pg = ctx.createLinearGradient(CX - RR, CY, CX + RR, CY);
      pg.addColorStop(0, '#1a4dcc');
      pg.addColorStop(0.5, '#4a7fff');
      pg.addColorStop(1, '#9066ff');
      ctx.save();
      ctx.strokeStyle = pg; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(74,127,255,0.55)'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(CX, CY, RR, -Math.PI / 2, end); ctx.stroke();
      ctx.restore();

      // Pulse dot at tip
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.003);
      ctx.save();
      ctx.fillStyle = `rgba(160,200,255,${pulse})`;
      ctx.beginPath();
      ctx.arc(
        CX + Math.cos(-Math.PI / 2 + (score / 100) * Math.PI * 2) * RR,
        CY + Math.sin(-Math.PI / 2 + (score / 100) * Math.PI * 2) * RR,
        4, 0, Math.PI * 2
      );
      ctx.fill(); ctx.restore();
    }

    // Inner fill
    const cf = ctx.createRadialGradient(CX, CY, 0, CX, CY, RR - 6);
    cf.addColorStop(0, 'rgba(18,26,60,0.96)');
    cf.addColorStop(1, 'rgba(8,12,28,0.92)');
    ctx.fillStyle = cf;
    ctx.beginPath(); ctx.arc(CX, CY, RR - 5, 0, Math.PI * 2); ctx.fill();

    // "Solo Leveling" System Style Text
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    
    // Add that signature glowing Cyan System UI aura
    ctx.shadowColor = '#00d0ff';
    ctx.shadowBlur = 15;
    
    ctx.font = "italic 700 28px 'Space Mono', monospace"; // slanted, aggressive, bold
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`[LV. ${currentLevel}]`, CX, CY - 10);
    
    // Reset glow for subtext
    ctx.shadowBlur = 4;
    ctx.font = "italic 400 12px 'Space Mono', monospace";
    ctx.fillStyle = 'rgba(170,220,255,0.9)';
    ctx.fillText(`${score}%`, CX, CY + 14);
    
    ctx.shadowBlur = 0; // standard clean styling for lowest row
    ctx.font = "400 9px 'Space Mono', monospace";
    ctx.fillStyle = 'rgba(140,180,255,0.5)';
    ctx.fillText(`${videosLeftToLevelUp} TO NEXT RANK`, CX, CY + 28);
    
    ctx.restore();

    rafRef.current = requestAnimationFrame(draw);
  }, [todayVideos, allVideos, score, currentLevel, videosLeftToLevelUp]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  const handleClick = useCallback((e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scale = W / rect.width;
    const mx = (e.clientX - rect.left) * scale;
    const my = (e.clientY - rect.top) * scale;

    // Check orbit nodes
    const hit = nodePositions.current.find(p => Math.hypot(mx - p.nx, my - p.ny) < 22);
    if (hit) { onNodeClick(hit.videoId); return; }

    // Check center circle
    if (Math.hypot(mx - CX, my - CY) < RR + 10) { onCenterClick(); }
  }, [onNodeClick, onCenterClick]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <canvas
        ref={canvasRef}
        width={W} height={H}
        style={{ width: '100%', maxWidth: 720, cursor: 'pointer', touchAction: 'none' }}
        onClick={handleClick}
      />
      <p style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 11,
        color: 'rgba(180,200,255,0.3)',
        letterSpacing: '0.08em',
        marginTop: 4,
        minHeight: 18,
        textAlign: 'center',
      }}>
        {todayVideos.length > 0 ? 'click a node to watch · click ring to expand all' : 'no videos added today'}
      </p>
    </div>
  );
}
