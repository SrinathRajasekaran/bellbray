import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, Play, Award } from 'lucide-react';

interface LaunchScreenProps {
  onComplete?: () => void;
  isOpen: boolean;
  onClose: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  wobble: number;
  wobbleSpeed: number;
  shape: 'rect' | 'circle' | 'ribbon';
  length?: number;
  opacity: number;
}

export const LaunchScreen: React.FC<LaunchScreenProps> = ({ isOpen, onClose }) => {
  const [phase, setPhase] = useState<'idle' | 'igniting' | 'celebrating' | 'entering'>('idle');
  const [countdown, setCountdown] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  // Ceremonial Sound Fanfare using Web Audio API (Zero external assets needed)
  const playFanfare = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Celebratory majestic chime frequencies (A major triad chords + sparkling overtone shimmer)
      const now = ctx.currentTime;
      const chord = [220, 277.18, 329.63, 440, 554.37, 659.25, 880];

      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.25 / (idx + 1), now + idx * 0.08 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + 3.5);
      });
    } catch {
      // Audio autoplay policy fallback (silent grace)
    }
  }, []);

  // Confetti Particle Engine
  const spawnConfettiBurst = useCallback((originX: number, originY: number, count: number, spreadAngle: number, angleDeg: number) => {
    const colors = [
      '#F5A623', // Bellbray Gold
      '#FFD700', // Metallic Gold
      '#FFA500', // Bright Amber
      '#FFFFFF', // Crisp Pure White
      '#111111', // Deep Black
      '#E09618', // Deep Amber
      '#FBE7C6', // Warm Champagne
    ];

    const rad = (angleDeg * Math.PI) / 180;
    const spread = (spreadAngle * Math.PI) / 180;

    for (let i = 0; i < count; i++) {
      const pAngle = rad + (Math.random() - 0.5) * spread;
      const speed = Math.random() * 22 + 10;
      const isRibbon = Math.random() > 0.65;

      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(pAngle) * speed,
        vy: Math.sin(pAngle) * speed,
        size: isRibbon ? Math.random() * 8 + 6 : Math.random() * 10 + 6,
        length: isRibbon ? Math.random() * 25 + 15 : undefined,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        wobble: Math.random() * 10,
        wobbleSpeed: Math.random() * 0.1 + 0.05,
        shape: isRibbon ? 'ribbon' : Math.random() > 0.4 ? 'rect' : 'circle',
        opacity: 1,
      });
    }
  }, []);

  // Launch Trigger Execution
  const triggerLaunch = useCallback(() => {
    if (phase !== 'idle') return;

    setPhase('igniting');
    setCountdown(3);
    playFanfare();

    // 3, 2, 1 Launch Sequence
    const timer1 = setTimeout(() => setCountdown(2), 700);
    const timer2 = setTimeout(() => setCountdown(1), 1400);
    const timer3 = setTimeout(() => {
      setCountdown(null);
      setPhase('celebrating');

      // Multi-stage fireworks and confetti blast!
      const w = window.innerWidth;
      const h = window.innerHeight;

      // Left Cannon
      spawnConfettiBurst(w * 0.1, h * 0.9, 140, 60, -60);
      // Right Cannon
      spawnConfettiBurst(w * 0.9, h * 0.9, 140, 60, -120);
      // Center Grand Burst
      spawnConfettiBurst(w * 0.5, h * 0.5, 180, 360, 0);

      // Follow-up secondary burst after 600ms
      setTimeout(() => {
        spawnConfettiBurst(w * 0.25, h * 0.4, 90, 80, -45);
        spawnConfettiBurst(w * 0.75, h * 0.4, 90, 80, -135);
      }, 600);

      // After celebrating for 4.2 seconds, smoothly transition to the live website
      setTimeout(() => {
        setPhase('entering');
        setTimeout(() => {
          onClose();
        }, 800);
      }, 4200);
    }, 2100);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [phase, playFanfare, spawnConfettiBurst, onClose]);

  // Keyboard shortcut listener (Enter or Spacebar)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        triggerLaunch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, triggerLaunch]);

  // Confetti Animation Loop
  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gravity = 0.38;
      const drag = 0.985;

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += gravity;
        p.vx *= drag;
        p.vy *= drag;
        p.rotation += p.rotationSpeed;
        p.wobble += p.wobbleSpeed;

        // Fade out near bottom
        if (p.y > canvas.height * 0.85) {
          p.opacity -= 0.02;
        }

        if (p.y > canvas.height + 50 || p.opacity <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;

        const wobbleX = Math.sin(p.wobble) * p.size;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'ribbon' && p.length) {
          ctx.fillRect(-wobbleX / 2, -p.length / 2, wobbleX, p.length);
        } else {
          ctx.fillRect(-wobbleX / 2, -p.size / 2, wobbleX, p.size);
        }

        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ${
        phase === 'entering' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      } bg-[#0A0A0A] text-white`}
    >
      {/* Background Ambience: Subtle Geometric Grid & Golden Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(245,166,35,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Confetti Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-20 pointer-events-none" />

      {/* Main Ceremony Container */}
      <div className="relative z-30 max-w-4xl w-full mx-auto px-6 py-8 text-center flex flex-col items-center justify-center space-y-8">
        {/* VIP Dignitary Top Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-neutral-900/90 border border-[#F5A623]/40 text-[#F5A623] text-xs font-mono tracking-widest uppercase shadow-lg shadow-[#F5A623]/10">
          <Award className="w-4 h-4 text-[#F5A623] animate-pulse" />
          <span>Official Inauguration & Digital Unveiling</span>
        </div>

        {/* Official Brand Logo */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#F5A623]/20 via-[#FFD700]/30 to-[#F5A623]/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity" />
          <div className="relative p-5 sm:p-7 rounded-2xl bg-white border border-neutral-800 shadow-2xl">
            <img
              src="/brand/bellbray-logo.png"
              alt="BELLBRAY Asset Care Management"
              className="h-9 sm:h-12 md:h-14 w-auto object-contain"
            />
          </div>
        </div>

        {/* Ceremony Headline & Chief Guest Greeting */}
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs sm:text-sm font-mono tracking-wider text-neutral-400 uppercase">
            Honoured Chief Guest & Distinguished Gathering
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white leading-tight">
            {phase === 'celebrating' || phase === 'entering' ? (
              <span className="text-[#F5A623] animate-bounce">
                BELLBRAY IS OFFICIALLY LIVE!
              </span>
            ) : (
              <>
                Inaugurate the Digital Portal of{' '}
                <span className="text-[#F5A623]">BELLBRAY</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-light max-w-xl mx-auto leading-relaxed">
            {phase === 'celebrating' || phase === 'entering' ? (
              <span className="font-mono text-sm tracking-widest text-[#FFD700]">
                YOUR ASSET. OUR CARE. — ALL OVER INDIA
              </span>
            ) : (
              <>
                Connecting property owners with their assets through systematic inspections,
                maintenance coordination, and transparent governance across India.
              </>
            )}
          </p>
        </div>

        {/* Countdown / Status Indicator during Ignition */}
        {phase === 'igniting' && countdown !== null && (
          <div className="flex flex-col items-center justify-center space-y-2 py-4">
            <div className="text-6xl sm:text-7xl font-black font-mono text-[#F5A623] animate-ping">
              {countdown}
            </div>
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Unveiling Portal...
            </div>
          </div>
        )}

        {/* Grand Tactile Launch Button */}
        {phase === 'idle' && (
          <div className="flex flex-col items-center space-y-4 pt-2">
            <div className="relative inline-block">
              {/* Pulsing Aura Rings */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#F5A623] to-[#FFD700] rounded-2xl blur-lg opacity-70 animate-pulse" />
              <div className="absolute -inset-1 bg-[#F5A623] rounded-2xl opacity-40 animate-ping pointer-events-none" />

              <button
                onClick={triggerLaunch}
                className="relative px-8 sm:px-12 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-[#F5A623] via-[#FFD700] to-[#E09618] text-black font-black text-sm sm:text-base font-display tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-[#F5A623]/40 flex items-center gap-3 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-black" />
                <span>Launch the Website Now</span>
                <Sparkles className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* Keyboard shortcut hint for Chief Guest on laptop / stage presentation */}
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 pt-1">
              <span>Or press</span>
              <kbd className="px-2.5 py-1 rounded-md bg-neutral-800 border border-neutral-700 text-neutral-200 font-semibold shadow-inner">
                ⏎ ENTER
              </kbd>
              <span>on keyboard to inaugurate</span>
            </div>
          </div>
        )}

        {/* Celebration State Announcement */}
        {phase === 'celebrating' && (
          <div className="space-y-4 py-2 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5A623]/20 border border-[#F5A623] text-[#F5A623] text-sm font-mono font-bold tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-[#F5A623] animate-spin" />
              <span>Official Website Successfully Inaugurated</span>
            </div>
            <div>
              <button
                onClick={() => {
                  setPhase('entering');
                  setTimeout(onClose, 600);
                }}
                className="px-6 py-2.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Enter Portal Immediately →
              </button>
            </div>
          </div>
        )}

        {/* Discreet Direct Skip Link for event coordinator setup */}
        <div className="pt-6">
          <button
            onClick={onClose}
            className="text-[11px] font-mono text-neutral-600 hover:text-neutral-400 transition-colors uppercase tracking-widest cursor-pointer"
          >
            Direct Access (Bypass Screen)
          </button>
        </div>
      </div>
    </div>
  );
};
