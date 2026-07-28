import React, { useEffect, useRef } from 'react';
import { CellType, SolutionType } from '../types';

interface CellCanvasProps {
  cellType: CellType;
  concentration: number; // 0% to 5%
  temperature: number; // 10°C to 50°C
  soluteType: string;
  isSimulating: boolean;
  onVolumeChange?: (vol: number, status: SolutionType, statusName: string) => void;
}

export const CellCanvas: React.FC<CellCanvasProps> = ({
  cellType,
  concentration,
  temperature,
  soluteType,
  isSimulating,
  onVolumeChange
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Compute solution state based on concentration
  // Normal isotonic blood/cell cytoplasm corresponds to ~0.9% NaCl equivalent
  let solutionState: SolutionType = 'isotonik';
  let statusName = '';

  if (concentration < 0.8) {
    solutionState = 'hipotonik';
  } else if (concentration > 1.1) {
    solutionState = 'hipertonik';
  } else {
    solutionState = 'isotonik';
  }

  // Calculate cell scale / swelling
  // Isotonic (0.9%) = 1.0 (100% volume)
  // Hypotonic (<0.9%) -> volume increases up to 1.8x
  // Hypertonic (>0.9%) -> volume decreases down to 0.5x
  let targetVolumeRatio = 1.0;
  if (solutionState === 'hipotonik') {
    targetVolumeRatio = 1.0 + (0.9 - concentration) * 0.85; // e.g. 0% -> 1.765x
  } else if (solutionState === 'hipertonik') {
    targetVolumeRatio = 1.0 - (concentration - 0.9) * 0.12; // e.g. 3% -> 0.748x
    if (targetVolumeRatio < 0.45) targetVolumeRatio = 0.45;
  }

  if (cellType === 'hewan') {
    if (solutionState === 'hipotonik') {
      statusName = targetVolumeRatio > 1.55 ? 'Terganggu / Lisis (Pecah)' : 'Pembengkakan Sel (Terganggu)';
    } else if (solutionState === 'hipertonik') {
      statusName = 'Krenasi (Pengerutan Sel)';
    } else {
      statusName = 'Normal / Bikonkaf (Isotonik)';
    }
  } else {
    if (solutionState === 'hipotonik') {
      statusName = 'Turgid (Segar & Kaku Ideal)';
    } else if (solutionState === 'hipertonik') {
      statusName = 'Plasmolisis (Membran Terlepas)';
    } else {
      statusName = 'Flaksid (Lembek / Seimbang)';
    }
  }

  // Notify parent of volume
  useEffect(() => {
    if (onVolumeChange) {
      onVolumeChange(Math.round(targetVolumeRatio * 100), solutionState, statusName);
    }
  }, [targetVolumeRatio, solutionState, statusName, onVolumeChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let currentScale = 1.0;

    // Create background water and solute particles
    const particleCount = 60;
    const waterParticles: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    const soluteParticles: { x: number; y: number; vx: number; vy: number }[] = [];

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    // Speed multiplier from temp
    const speedFactor = (temperature / 25) * 0.8;

    for (let i = 0; i < particleCount; i++) {
      waterParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2 * speedFactor,
        vy: (Math.random() - 0.5) * 2 * speedFactor,
        radius: 3 + Math.random() * 2
      });
    }

    const numSolute = Math.floor(concentration * 12);
    for (let i = 0; i < numSolute; i++) {
      soluteParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2 * speedFactor,
        vy: (Math.random() - 0.5) * 1.2 * speedFactor
      });
    }

    let time = 0;

    const render = () => {
      time += 0.05;
      ctx.clearRect(0, 0, width, height);

      // Smooth transition to target volume ratio
      if (isSimulating) {
        currentScale += (targetVolumeRatio - currentScale) * 0.04;
      } else {
        currentScale = targetVolumeRatio;
      }

      // Draw extracellular environment gradient
      const bgGrad = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, width / 2);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw Grid / Lab background lines
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.3)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw background particles (Water & Solute)
      // Water molecules (cyan/blue glowing)
      ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
      waterParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Solute particles (amber/yellow circles)
      ctx.fillStyle = '#f59e0b';
      soluteParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.stroke();
      });

      // -------------------------------------------------------------------
      // DRAW CELL
      // -------------------------------------------------------------------
      const baseRadius = 110;
      const effectiveRadius = baseRadius * currentScale;

      if (cellType === 'hewan') {
        // ANIMAL CELL (Eritrosit / Sel Darah)
        ctx.save();
        ctx.translate(centerX, centerY);

        const isLysis = solutionState === 'hipotonik' && currentScale > 1.5;
        const isCrenated = solutionState === 'hipertonik';

        if (isLysis) {
          // Ruptured / Lysis cell representation
          ctx.beginPath();
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 4;
          ctx.setLineDash([8, 8]);
          ctx.arc(0, 0, effectiveRadius, 0, Math.PI * 1.8);
          ctx.stroke();

          // Cytoplasm leak effect
          const leakGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, effectiveRadius * 1.3);
          leakGrad.addColorStop(0, 'rgba(239, 68, 68, 0.6)');
          leakGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = leakGrad;
          ctx.beginPath();
          ctx.arc(0, 0, effectiveRadius * 1.3, 0, Math.PI * 2);
          ctx.fill();

          // Burst particles
          for (let i = 0; i < 12; i++) {
            const angle = (i * Math.PI) / 6 + time * 0.2;
            const dist = effectiveRadius + Math.sin(time + i) * 15;
            ctx.fillStyle = '#f87171';
            ctx.beginPath();
            ctx.arc(Math.cos(angle) * dist, Math.sin(angle) * dist, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Lysis warning label
          ctx.fillStyle = '#f87171';
          ctx.font = 'bold 16px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('LISIS / PECAH!', 0, -effectiveRadius - 15);
        } else {
          // Intact Animal Cell
          ctx.beginPath();
          const points = isCrenated ? 24 : 36;
          for (let i = 0; i <= points; i++) {
            const angle = (i / points) * Math.PI * 2;
            let r = effectiveRadius;

            if (isCrenated) {
              // Spiky crenated boundary
              r += Math.sin(angle * 8) * 12;
            } else {
              // Subtle organic breathing animation
              r += Math.sin(angle * 4 + time) * 3;
            }

            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();

          // Fill cell cytoplasm
          const cellGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, effectiveRadius);
          if (isCrenated) {
            cellGrad.addColorStop(0, 'rgba(220, 38, 38, 0.85)');
            cellGrad.addColorStop(1, 'rgba(153, 27, 27, 0.95)');
          } else {
            cellGrad.addColorStop(0, 'rgba(239, 68, 68, 0.8)');
            cellGrad.addColorStop(1, 'rgba(185, 28, 28, 0.9)');
          }
          ctx.fillStyle = cellGrad;
          ctx.shadowColor = 'rgba(239, 68, 68, 0.4)';
          ctx.shadowBlur = 20;
          ctx.fill();

          ctx.strokeStyle = isCrenated ? '#fca5a5' : '#f87171';
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Inner Biconcave dip reflection
          ctx.beginPath();
          ctx.ellipse(0, 0, effectiveRadius * 0.45, effectiveRadius * 0.35, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(254, 226, 226, 0.25)';
          ctx.fill();

          // Nucleus (if general animal cell)
          ctx.beginPath();
          ctx.arc(effectiveRadius * 0.2, -effectiveRadius * 0.15, effectiveRadius * 0.22, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(168, 85, 247, 0.8)';
          ctx.fill();
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.restore();
      } else {
        // PLANT CELL (Sel Tumbuhan)
        ctx.save();
        ctx.translate(centerX, centerY);

        const w = 240;
        const h = 180;

        // 1. Rigid Cell Wall (Dinding Sel) - Fixed shape
        ctx.strokeStyle = '#10b981'; // emerald green
        ctx.lineWidth = 8;
        ctx.fillStyle = 'rgba(6, 78, 59, 0.4)';
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, 16);
        ctx.fill();
        ctx.stroke();

        // Plasmodesmata pore markers on rigid wall
        ctx.fillStyle = '#34d399';
        [-w / 2, w / 2].forEach((xPos) => {
          [-40, 0, 40].forEach((yPos) => {
            ctx.beginPath();
            ctx.arc(xPos, yPos, 4, 0, Math.PI * 2);
            ctx.fill();
          });
        });

        // 2. Cell Membrane & Cytoplasma (Pulls away in Plasmolysis, expands in Turgid)
        const memW = (w - 16) * Math.min(1.05, currentScale);
        const memH = (h - 16) * Math.min(1.05, currentScale);

        ctx.beginPath();
        ctx.roundRect(-memW / 2, -memH / 2, memW, memH, 12);
        const plantGrad = ctx.createRadialGradient(0, 0, 20, 0, 0, memW / 2);
        plantGrad.addColorStop(0, 'rgba(16, 185, 129, 0.7)');
        plantGrad.addColorStop(1, 'rgba(4, 120, 87, 0.85)');
        ctx.fillStyle = plantGrad;
        ctx.fill();

        ctx.strokeStyle = solutionState === 'hipertonik' ? '#f59e0b' : '#34d399';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 3. Central Vacuole (Vakuola Sentral)
        // Vacuole drastically shrinks during Plasmolysis
        const vacScale = solutionState === 'hipertonik' ? 0.35 : solutionState === 'hipotonik' ? 0.75 : 0.55;
        const vacW = memW * vacScale;
        const vacH = memH * vacScale;

        ctx.beginPath();
        ctx.ellipse(0, 10, vacW / 2, vacH / 2, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.75)';
        ctx.fill();
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Vakuola', 0, 14);

        // 4. Chloroplasts inside cytoplasm
        const chloroPositions = [
          { x: -memW * 0.35, y: -memH * 0.3 },
          { x: memW * 0.35, y: -memH * 0.25 },
          { x: -memW * 0.3, y: memH * 0.3 },
          { x: memW * 0.32, y: memH * 0.32 }
        ];

        chloroPositions.forEach((pos) => {
          ctx.beginPath();
          ctx.ellipse(pos.x, pos.y, 12, 8, Math.PI / 4, 0, Math.PI * 2);
          ctx.fillStyle = '#22c55e';
          ctx.fill();
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // 5. Nucleus
        ctx.beginPath();
        ctx.arc(-memW * 0.25, 0, 18, 0, Math.PI * 2);
        ctx.fillStyle = '#a855f7';
        ctx.fill();

        ctx.restore();
      }

      // -------------------------------------------------------------------
      // WATER FLUX ARROWS
      // -------------------------------------------------------------------
      if (solutionState !== 'isotonik') {
        const arrowDirection = solutionState === 'hipotonik' ? 'IN' : 'OUT';
        ctx.save();
        ctx.strokeStyle = arrowDirection === 'IN' ? '#38bdf8' : '#f59e0b';
        ctx.lineWidth = 3;

        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2 + (arrowDirection === 'IN' ? -time : time) * 0.5;
          const r1 = arrowDirection === 'IN' ? 170 : 100;
          const r2 = arrowDirection === 'IN' ? 120 : 160;

          const x1 = centerX + Math.cos(angle) * r1;
          const y1 = centerY + Math.sin(angle) * r1;
          const x2 = centerX + Math.cos(angle) * r2;
          const y2 = centerY + Math.sin(angle) * r2;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          // Arrow head
          const headAngle = Math.atan2(y2 - y1, x2 - x1);
          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(
            x2 - 10 * Math.cos(headAngle - Math.PI / 6),
            y2 - 10 * Math.sin(headAngle - Math.PI / 6)
          );
          ctx.lineTo(
            x2 - 10 * Math.cos(headAngle + Math.PI / 6),
            y2 - 10 * Math.sin(headAngle + Math.PI / 6)
          );
          ctx.fillStyle = ctx.strokeStyle;
          ctx.fill();
        }
        ctx.restore();
      }

      // Live Legend overlay
      ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
      ctx.fillRect(10, 10, 210, 80);
      ctx.strokeStyle = '#334155';
      ctx.strokeRect(10, 10, 210, 80);

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(25, 30, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Molekul Air (H₂O)', 38, 33);

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(25, 52, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(`Zat Terlarut (${soluteType})`, 38, 55);

      ctx.fillStyle = solutionState === 'hipotonik' ? '#38bdf8' : solutionState === 'hipertonik' ? '#f59e0b' : '#22c55e';
      ctx.fillText(`Aliran Net: ${solutionState === 'hipotonik' ? 'Arah Masuk Sel (In)' : solutionState === 'hipertonik' ? 'Arah Keluar Sel (Out)' : 'Setimbang (Net = 0)'}`, 25, 75);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [cellType, concentration, temperature, soluteType, isSimulating, targetVolumeRatio, solutionState]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
      <canvas
        ref={canvasRef}
        width={580}
        height={380}
        className="w-full h-[380px] object-contain cursor-crosshair"
      />
      <div className="absolute bottom-3 right-3 bg-[#1e293b] border border-slate-700 px-3 py-1.5 rounded text-[11px] font-mono text-slate-300 flex items-center gap-2 shadow">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Suhu: {temperature}°C</span>
        <span className="text-slate-600">|</span>
        <span>Vol: {Math.round(targetVolumeRatio * 100)}%</span>
      </div>
    </div>
  );
};
