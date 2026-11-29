import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Play, RotateCcw, Volume2, VolumeX, Trophy, Zap, Sparkles } from 'lucide-react';
import { useXP } from '../../../hooks/useXP';

interface RunnerProps {
  theme?: 'temple' | 'quantum' | 'cyber';
  onBack: () => void;
}

interface Obstacle {
  id: number;
  lane: number; // -1: Left, 0: Center, 1: Right
  z: number;    // 0 = player position, 1000 = horizon
  type: 'jump' | 'slide' | 'dodge';
}

interface Collectible {
  id: number;
  lane: number;
  z: number;
  type: 'coin' | 'gem';
  collected?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

export const TempleRunnerGame: React.FC<RunnerProps> = ({
  theme = 'temple',
  onBack,
}) => {
  const { recordGameSession, getGameBestScore } = useXP();
  const isCyber = theme === 'cyber';
  const isQuantum = theme === 'quantum';
  const gameId = isCyber ? 'cyber-runner' : isQuantum ? 'quantum-runner' : 'temple-runner';
  const gameTitle = isCyber ? 'Cyber Vault Rush 3D' : isQuantum ? 'Quantum Warp Runner 3D' : 'Temple Gold Runner 3D';
  const levelNote = isCyber
    ? 'Opens after Level 15 (Celestial Apex)'
    : isQuantum
    ? 'Opens after Level 12 (Quantum Voyager)'
    : 'Opens after Level 10 (Titanium Sentinel)';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Game state
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'gameover'>('ready');
  const [distance, setDistance] = useState(0);
  const [coins, setCoins] = useState(0);
  const [score, setScore] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bestScore, setBestScore] = useState(() => getGameBestScore(gameId));
  const [lastResult, setLastResult] = useState<{
    score: number;
    distance: number;
    coins: number;
    xpAwarded: number;
    isNewBest: boolean;
  } | null>(null);

  // Runtime game references
  const audioCtxRef = useRef<AudioContext | null>(null);
  const reqIdRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // Dynamic game physics
  const playerLane = useRef<number>(0); // -1, 0, 1
  const playerTargetLane = useRef<number>(0);
  const playerVisualX = useRef<number>(0);
  const isJumping = useRef<boolean>(false);
  const jumpTime = useRef<number>(0);
  const isSliding = useRef<boolean>(false);
  const slideTime = useRef<number>(0);

  const speedRef = useRef<number>(8);
  const distanceRef = useRef<number>(0);
  const coinsRef = useRef<number>(0);
  const scoreRef = useRef<number>(0);

  const obstaclesRef = useRef<Obstacle[]>([]);
  const collectiblesRef = useRef<Collectible[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const nextSpawnZRef = useRef<number>(600);

  // Sound synthesis via Web Audio API
  const playSound = useCallback((type: 'jump' | 'slide' | 'coin' | 'gem' | 'crash') => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtxClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;

      if (type === 'jump') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.18);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'slide') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === 'coin') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(987, now);
        osc.frequency.setValueAtTime(1318, now + 0.08);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === 'gem') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1174, now);
        osc.frequency.setValueAtTime(1760, now + 0.09);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
      } else if (type === 'crash') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.35);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    } catch {
      // Audio fallback silent
    }
  }, [soundEnabled]);

  // Player Actions
  const moveLeft = useCallback(() => {
    if (gameState !== 'playing') return;
    if (playerTargetLane.current > -1) {
      playerTargetLane.current -= 1;
      playSound('slide');
    }
  }, [gameState, playSound]);

  const moveRight = useCallback(() => {
    if (gameState !== 'playing') return;
    if (playerTargetLane.current < 1) {
      playerTargetLane.current += 1;
      playSound('slide');
    }
  }, [gameState, playSound]);

  const triggerJump = useCallback(() => {
    if (gameState !== 'playing') return;
    if (!isJumping.current && !isSliding.current) {
      isJumping.current = true;
      jumpTime.current = 0;
      playSound('jump');
    }
  }, [gameState, playSound]);

  const triggerSlide = useCallback(() => {
    if (gameState !== 'playing') return;
    if (!isSliding.current && !isJumping.current) {
      isSliding.current = true;
      slideTime.current = 0;
      playSound('slide');
    }
  }, [gameState, playSound]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveLeft();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveRight();
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        e.preventDefault();
        triggerJump();
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        triggerSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, moveLeft, moveRight, triggerJump, triggerSlide]);

  // Touch swipe handling on canvas
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || gameState !== 'playing') return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (Math.max(absX, absY) > 25) {
      if (absX > absY) {
        if (dx > 0) moveRight();
        else moveLeft();
      } else {
        if (dy > 0) triggerSlide();
        else triggerJump();
      }
    }
    touchStartRef.current = null;
  };

  // Start a new game run
  const startGame = () => {
    playerLane.current = 0;
    playerTargetLane.current = 0;
    playerVisualX.current = 0;
    isJumping.current = false;
    jumpTime.current = 0;
    isSliding.current = false;
    slideTime.current = 0;

    speedRef.current = 8.5;
    distanceRef.current = 0;
    coinsRef.current = 0;
    scoreRef.current = 0;

    obstaclesRef.current = [];
    collectiblesRef.current = [];
    particlesRef.current = [];
    nextSpawnZRef.current = 450;

    setDistance(0);
    setCoins(0);
    setScore(0);
    setGameState('playing');
    lastTimeRef.current = performance.now();
  };

  // Handle Game Over
  const handleGameOver = useCallback(() => {
    setGameState('gameover');
    playSound('crash');

    const finalDistance = Math.floor(distanceRef.current);
    const finalCoins = coinsRef.current;
    const finalScore = scoreRef.current;

    // Calculate XP payout
    let xpAward = 80;
    if (finalDistance >= 1000) xpAward = isCyber ? 450 : 300;
    else if (finalDistance >= 500) xpAward = isCyber ? 320 : 220;
    else if (finalDistance >= 250) xpAward = isCyber ? 200 : 150;
    else if (finalDistance >= 100) xpAward = isCyber ? 120 : 100;

    const summary = `Endless Runner: ${finalDistance}m, ${finalCoins} coins, Score: ${finalScore}`;
    const { xpAwarded, isNewBest } = recordGameSession(
      gameId,
      gameTitle,
      finalScore,
      xpAward,
      summary
    );

    if (isNewBest) {
      setBestScore(finalScore);
    }

    setLastResult({
      score: finalScore,
      distance: finalDistance,
      coins: finalCoins,
      xpAwarded,
      isNewBest,
    });
  }, [gameId, gameTitle, isCyber, playSound, recordGameSession]);

  // Game Loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnWave = (atZ: number) => {
      // Pick 1 or 2 lanes for obstacles
      const obstacleLanes = [-1, 0, 1].sort(() => Math.random() - 0.5);
      const chosenLane = obstacleLanes[0];
      const types: ('jump' | 'slide' | 'dodge')[] = ['jump', 'slide', 'dodge'];
      const chosenType = types[Math.floor(Math.random() * types.length)];

      obstaclesRef.current.push({
        id: Math.random(),
        lane: chosenLane,
        z: atZ,
        type: chosenType,
      });

      // Spawn coins in free lanes
      const freeLane = obstacleLanes[1];
      for (let c = 0; c < 3; c++) {
        collectiblesRef.current.push({
          id: Math.random(),
          lane: freeLane,
          z: atZ + (c - 1) * 70,
          type: Math.random() < 0.2 ? 'gem' : 'coin',
        });
      }
    };

    const updatePhysics = (dt: number) => {
      // Speed acceleration over time
      speedRef.current = Math.min(18, speedRef.current + dt * 0.08);
      const currentSpeed = speedRef.current;

      distanceRef.current += (currentSpeed * dt * 4);
      setDistance(Math.floor(distanceRef.current));

      // Smooth lane movement
      playerLane.current += (playerTargetLane.current - playerLane.current) * 0.25;
      playerVisualX.current = playerLane.current;

      // Jump mechanics (duration ~ 0.55s)
      if (isJumping.current) {
        jumpTime.current += dt;
        if (jumpTime.current > 0.55) {
          isJumping.current = false;
          jumpTime.current = 0;
        }
      }

      // Slide mechanics (duration ~ 0.6s)
      if (isSliding.current) {
        slideTime.current += dt;
        if (slideTime.current > 0.6) {
          isSliding.current = false;
          slideTime.current = 0;
        }
      }

      // Move obstacles towards player (z decreases)
      const zShift = currentSpeed * dt * 50;
      nextSpawnZRef.current -= zShift;

      // Spawn new wave if needed
      if (nextSpawnZRef.current <= 550) {
        spawnWave(950);
        nextSpawnZRef.current = 900;
      }

      // Update obstacles
      for (let i = obstaclesRef.current.length - 1; i >= 0; i--) {
        const obs = obstaclesRef.current[i];
        obs.z -= zShift;

        // Collision detection window
        if (obs.z <= 60 && obs.z >= -20) {
          const laneDist = Math.abs(playerVisualX.current - obs.lane);
          if (laneDist < 0.62) {
            let hit = false;
            if (obs.type === 'jump') {
              // Player must be in mid-jump
              if (!isJumping.current || jumpTime.current < 0.1 || jumpTime.current > 0.48) {
                hit = true;
              }
            } else if (obs.type === 'slide') {
              // Player must be sliding
              if (!isSliding.current) {
                hit = true;
              }
            } else {
              // 'dodge' -> full blocker, crash!
              hit = true;
            }

            if (hit) {
              handleGameOver();
              return;
            }
          }
        }

        // Remove passed obstacles
        if (obs.z < -80) {
          obstaclesRef.current.splice(i, 1);
        }
      }

      // Update collectibles
      for (let i = collectiblesRef.current.length - 1; i >= 0; i--) {
        const col = collectiblesRef.current[i];
        col.z -= zShift;

        // Pickup detection
        if (!col.collected && col.z <= 70 && col.z >= -20) {
          const laneDist = Math.abs(playerVisualX.current - col.lane);
          if (laneDist < 0.6) {
            col.collected = true;
            if (col.type === 'coin') {
              coinsRef.current += 1;
              scoreRef.current += 15;
              playSound('coin');
            } else {
              coinsRef.current += 5;
              scoreRef.current += 60;
              playSound('gem');
            }
            setCoins(coinsRef.current);
            setScore(scoreRef.current);

            // Add sparkle particles
            for (let p = 0; p < 8; p++) {
              particlesRef.current.push({
                x: 0,
                y: 0,
                vx: (Math.random() - 0.5) * 6,
                vy: (Math.random() - 0.5) * 6 - 2,
                color: col.type === 'gem' ? '#00e5ff' : '#f5b83d',
                size: Math.random() * 4 + 2,
                life: 1.0,
              });
            }
          }
        }

        if (col.z < -80) {
          collectiblesRef.current.splice(i, 1);
        }
      }

      // Update particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= dt * 2.2;
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
        }
      }

      // Continuous score from distance
      scoreRef.current += Math.floor(dt * 12);
      setScore(scoreRef.current);
    };

    // Render Canvas Frame
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      // Clear & Background Sky
      if (isCyber) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
        skyGrad.addColorStop(0, '#0a0d1a');
        skyGrad.addColorStop(0.5, '#120f2e');
        skyGrad.addColorStop(1, '#05070e');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);
      } else {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
        skyGrad.addColorStop(0, '#1a140d');
        skyGrad.addColorStop(0.4, '#2d1e11');
        skyGrad.addColorStop(1, '#0e1219');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Vanishing point horizon
      const horizonY = height * 0.38;
      const groundY = height * 0.94;
      const centerX = width * 0.5;

      // Perspective projection helper
      const project = (laneX: number, z: number, yOffset: number = 0) => {
        const factor = Math.max(0.01, 800 / (800 + Math.max(0, z)));
        const screenX = centerX + (laneX * 140) * factor;
        const screenY = horizonY + (groundY - horizonY) * factor + (yOffset * factor);
        return { x: screenX, y: screenY, scale: factor };
      };

      // Draw Perspective 3-Lane Runway
      ctx.save();
      const pLeftFar = project(-1.8, 950);
      const pRightFar = project(1.8, 950);
      const pLeftNear = project(-1.8, 0);
      const pRightNear = project(1.8, 0);

      // Floor runway
      ctx.beginPath();
      ctx.moveTo(pLeftFar.x, pLeftFar.y);
      ctx.lineTo(pRightFar.x, pRightFar.y);
      ctx.lineTo(pRightNear.x, pRightNear.y);
      ctx.lineTo(pLeftNear.x, pLeftNear.y);
      ctx.closePath();

      if (isCyber) {
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#1c1917';
        ctx.fill();
        ctx.strokeStyle = '#f5b83d';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Lane dividers
      [-0.6, 0.6].forEach((divider) => {
        const far = project(divider, 950);
        const near = project(divider, 0);
        ctx.beginPath();
        ctx.moveTo(far.x, far.y);
        ctx.lineTo(near.x, near.y);
        ctx.strokeStyle = isCyber ? 'rgba(0, 229, 255, 0.4)' : 'rgba(245, 184, 61, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([12, 12]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Side decorative pillars / torches
      const step = 150;
      const offset = (distanceRef.current * 1.5) % step;
      for (let z = 950 - offset; z >= 0; z -= step) {
        const leftPost = project(-2.1, z);
        const rightPost = project(2.1, z);
        const postH = 45 * leftPost.scale;

        // Left post
        ctx.fillStyle = isCyber ? '#ff007f' : '#b45309';
        ctx.fillRect(leftPost.x - 3 * leftPost.scale, leftPost.y - postH, 6 * leftPost.scale, postH);
        // Right post
        ctx.fillRect(rightPost.x - 3 * rightPost.scale, rightPost.y - postH, 6 * rightPost.scale, postH);

        // Glow beacon
        ctx.beginPath();
        ctx.arc(leftPost.x, leftPost.y - postH, 5 * leftPost.scale, 0, Math.PI * 2);
        ctx.arc(rightPost.x, rightPost.y - postH, 5 * rightPost.scale, 0, Math.PI * 2);
        ctx.fillStyle = isCyber ? '#00e5ff' : '#f59e0b';
        ctx.fill();
      }

      // Draw Collectibles (Coins & Gems)
      collectiblesRef.current.forEach((col) => {
        if (col.collected) return;
        const p = project(col.lane, col.z, -30);
        const radius = (col.type === 'gem' ? 12 : 9) * p.scale;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        if (col.type === 'gem') {
          ctx.fillStyle = '#00e5ff';
          ctx.shadowColor = '#00e5ff';
          ctx.shadowBlur = 12 * p.scale;
        } else {
          ctx.fillStyle = '#f5b83d';
          ctx.shadowColor = '#f5b83d';
          ctx.shadowBlur = 8 * p.scale;
        }
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5 * p.scale;
        ctx.stroke();
        ctx.restore();
      });

      // Draw Obstacles
      obstaclesRef.current.forEach((obs) => {
        const p = project(obs.lane, obs.z);
        const w = 55 * p.scale;
        const h = 48 * p.scale;

        ctx.save();
        if (obs.type === 'jump') {
          // LOW OBSTACLE (Spikes / Log): Must jump over
          ctx.fillStyle = isCyber ? '#ef4444' : '#d97706';
          ctx.beginPath();
          // Draw 3 triangle spikes
          for (let s = -1; s <= 1; s++) {
            const sx = p.x + s * (w * 0.32);
            ctx.moveTo(sx - w * 0.16, p.y);
            ctx.lineTo(sx, p.y - h * 0.75);
            ctx.lineTo(sx + w * 0.16, p.y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5 * p.scale;
          ctx.stroke();

          // "JUMP" indicator badge
          ctx.fillStyle = 'rgba(239, 68, 68, 0.9)';
          ctx.font = `bold ${Math.max(9, Math.floor(11 * p.scale))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('▲ JUMP', p.x, p.y - h * 0.85);
        } else if (obs.type === 'slide') {
          // HIGH OBSTACLE (Laser Beam / Flame Arch): Must slide under
          const archH = 65 * p.scale;
          ctx.fillStyle = isCyber ? '#06b6d4' : '#dc2626';
          ctx.fillRect(p.x - w * 0.55, p.y - archH, w * 1.1, 14 * p.scale);

          // Beam glow
          ctx.shadowColor = isCyber ? '#00e5ff' : '#f97316';
          ctx.shadowBlur = 10 * p.scale;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2 * p.scale;
          ctx.strokeRect(p.x - w * 0.55, p.y - archH, w * 1.1, 14 * p.scale);

          // "SLIDE" indicator badge
          ctx.fillStyle = 'rgba(6, 182, 212, 0.9)';
          ctx.font = `bold ${Math.max(9, Math.floor(11 * p.scale))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('▼ SLIDE', p.x, p.y - archH - 5);
        } else {
          // FULL BLOCKER (Boulder / Stone Pillar): Must dodge to another lane
          ctx.fillStyle = isCyber ? '#475569' : '#78350f';
          ctx.fillRect(p.x - w * 0.45, p.y - h * 1.2, w * 0.9, h * 1.2);
          ctx.strokeStyle = isCyber ? '#38bdf8' : '#f59e0b';
          ctx.lineWidth = 2 * p.scale;
          ctx.strokeRect(p.x - w * 0.45, p.y - h * 1.2, w * 0.9, h * 1.2);

          // Warning hazard stripes
          ctx.fillStyle = '#ef4444';
          ctx.font = `bold ${Math.max(9, Math.floor(11 * p.scale))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('✖ DODGE', p.x, p.y - h * 1.25);
        }
        ctx.restore();
      });

      // Draw Player Character
      let playerJumpYOffset = 0;
      if (isJumping.current) {
        // Parabolic jump arc: peak at t = 0.27s
        const t = jumpTime.current / 0.55;
        playerJumpYOffset = -120 * 4 * (t - t * t);
      }

      const pPlayer = project(playerVisualX.current, 0, playerJumpYOffset);
      const playerScale = pPlayer.scale;
      const playerWidth = (isSliding.current ? 46 : 38) * playerScale;
      const playerHeight = (isSliding.current ? 22 : 54) * playerScale;

      ctx.save();
      // Player shadow on ground
      const pShadow = project(playerVisualX.current, 0);
      ctx.beginPath();
      ctx.ellipse(pShadow.x, pShadow.y - 2, playerWidth * 0.65, 8 * playerScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fill();

      // Runner Body
      const bodyColor = isCyber ? '#38bdf8' : '#f59e0b';
      const accentColor = isCyber ? '#ec4899' : '#d97706';

      if (isSliding.current) {
        // Sliding posture (crouched sprint capsule)
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.roundRect(
          pPlayer.x - playerWidth * 0.5,
          pPlayer.y - playerHeight,
          playerWidth,
          playerHeight,
          8 * playerScale
        );
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2 * playerScale;
        ctx.stroke();

        // Slide spark trail
        ctx.fillStyle = '#f5b83d';
        ctx.fillRect(pPlayer.x - playerWidth * 0.7, pPlayer.y - 4, 12, 3);
      } else {
        // Upright Runner
        // Torso
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.roundRect(
          pPlayer.x - playerWidth * 0.45,
          pPlayer.y - playerHeight,
          playerWidth * 0.9,
          playerHeight * 0.75,
          6 * playerScale
        );
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5 * playerScale;
        ctx.stroke();

        // Head helmet
        ctx.beginPath();
        ctx.arc(pPlayer.x, pPlayer.y - playerHeight - 12 * playerScale, 11 * playerScale, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Visor glow
        ctx.fillStyle = isCyber ? '#00e5ff' : '#fef08a';
        ctx.fillRect(
          pPlayer.x - 7 * playerScale,
          pPlayer.y - playerHeight - 14 * playerScale,
          14 * playerScale,
          4 * playerScale
        );

        // Running legs
        const legPhase = Math.sin(distanceRef.current * 0.2);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 4 * playerScale;
        ctx.beginPath();
        ctx.moveTo(pPlayer.x - 7 * playerScale, pPlayer.y - playerHeight * 0.25);
        ctx.lineTo(pPlayer.x - 7 * playerScale + legPhase * 8, pPlayer.y);
        ctx.moveTo(pPlayer.x + 7 * playerScale, pPlayer.y - playerHeight * 0.25);
        ctx.lineTo(pPlayer.x + 7 * playerScale - legPhase * 8, pPlayer.y);
        ctx.stroke();
      }

      // Draw Particles
      particlesRef.current.forEach((p) => {
        ctx.beginPath();
        ctx.arc(pPlayer.x + p.x, pPlayer.y + p.y - 20, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      ctx.restore();
    };

    const loop = (timestamp: number) => {
      const dt = Math.min(0.05, (timestamp - lastTimeRef.current) / 1000);
      lastTimeRef.current = timestamp;

      updatePhysics(dt);
      render();

      reqIdRef.current = requestAnimationFrame(loop);
    };

    reqIdRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(reqIdRef.current);
    };
  }, [gameState, handleGameOver, isCyber, playSound]);

  return (
    <div className="temple-runner-container py-3">
      {/* Top Header Bar */}
      <div className="d-flex align-items-center justify-content-between mb-3 bg-dark-subtle p-3 rounded-3 border border-secondary border-opacity-25">
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1 text-white"
            onClick={onBack}
          >
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <h5 className="mb-0 text-white fw-bold d-flex align-items-center gap-2">
              {isCyber ? <Sparkles size={20} className="text-info" /> : <Zap size={20} className="text-warning" />}
              {gameTitle}
            </h5>
            <span className="small text-secondary">
              {levelNote}
            </span>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          <div className="text-end d-none d-sm-block">
            <span className="small text-secondary d-block">Best Score</span>
            <span className="fw-bold text-gold">{bestScore.toLocaleString()} pts</span>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm text-secondary"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? 'Mute Sound' : 'Enable Sound'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="position-relative bg-black rounded-3 overflow-hidden border border-secondary border-opacity-25 shadow-lg text-center">
        {/* Live HUD */}
        {gameState === 'playing' && (
          <div className="position-absolute top-0 start-0 w-100 p-3 d-flex justify-content-between align-items-center pointer-events-none" style={{ zIndex: 10 }}>
            <div className="bg-dark bg-opacity-75 px-3 py-1 rounded-pill border border-warning border-opacity-50 text-white small fw-bold">
              🪙 {coins} Coins
            </div>
            <div className="bg-dark bg-opacity-75 px-3 py-1 rounded-pill border border-info border-opacity-50 text-white small fw-bold">
              🏃 {distance} m
            </div>
            <div className="bg-dark bg-opacity-75 px-3 py-1 rounded-pill border border-secondary text-gold small fw-bold">
              ★ {score.toLocaleString()} Pts
            </div>
          </div>
        )}

        {/* Ready Overlay */}
        {gameState === 'ready' && (
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center bg-black bg-opacity-75 p-4" style={{ zIndex: 20 }}>
            <div className="p-3 rounded-circle bg-warning bg-opacity-25 text-warning mb-3">
              {isCyber ? <Sparkles size={40} /> : <Zap size={40} />}
            </div>
            <h3 className="text-white fw-bold mb-2">{gameTitle}</h3>
            <p className="text-secondary small mb-4" style={{ maxWidth: '420px' }}>
              Run across 3 lanes! Use Arrow Keys or on-screen buttons to switch lanes, jump over ground spikes, and slide under laser archways.
            </p>
            <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
              <span className="badge bg-secondary bg-opacity-50 text-light px-2 py-1">◀ [A / Left] Move</span>
              <span className="badge bg-secondary bg-opacity-50 text-light px-2 py-1">▲ [W / Up / Space] Jump</span>
              <span className="badge bg-secondary bg-opacity-50 text-light px-2 py-1">▼ [S / Down] Slide</span>
              <span className="badge bg-secondary bg-opacity-50 text-light px-2 py-1">▶ [D / Right] Move</span>
            </div>
            <button
              type="button"
              className="btn btn-warning btn-lg px-4 fw-bold d-flex align-items-center gap-2 text-dark shadow"
              onClick={startGame}
            >
              <Play size={20} fill="currentColor" /> Start Run
            </button>
          </div>
        )}

        {/* Game Over Modal Overlay */}
        {gameState === 'gameover' && lastResult && (
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center bg-black bg-opacity-85 p-4" style={{ zIndex: 20 }}>
            <div className="p-3 rounded-circle bg-danger bg-opacity-25 text-danger mb-2">
              <Trophy size={36} />
            </div>
            <h3 className="text-white fw-bold mb-1">Run Finished!</h3>
            <p className="text-secondary small mb-3">
              {lastResult.isNewBest ? '★ Outstanding! New Personal Best Record!' : 'Solid run! Check your achievements below:'}
            </p>

            <div className="row g-2 w-100 mb-3" style={{ maxWidth: '380px' }}>
              <div className="col-4">
                <div className="p-2 rounded bg-dark border border-secondary border-opacity-25 text-center">
                  <span className="small text-secondary d-block">Distance</span>
                  <span className="fw-bold text-info fs-6">{lastResult.distance}m</span>
                </div>
              </div>
              <div className="col-4">
                <div className="p-2 rounded bg-dark border border-secondary border-opacity-25 text-center">
                  <span className="small text-secondary d-block">Coins</span>
                  <span className="fw-bold text-warning fs-6">{lastResult.coins}</span>
                </div>
              </div>
              <div className="col-4">
                <div className="p-2 rounded bg-dark border border-secondary border-opacity-25 text-center">
                  <span className="small text-secondary d-block">Final Score</span>
                  <span className="fw-bold text-white fs-6">{lastResult.score}</span>
                </div>
              </div>
            </div>

            <div className="p-2 px-3 rounded-pill bg-warning bg-opacity-25 text-warning fw-bold mb-4 d-flex align-items-center gap-2">
              <Zap size={16} /> +{lastResult.xpAwarded} XP Deposited
            </div>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-warning fw-bold px-4 text-dark d-flex align-items-center gap-2"
                onClick={startGame}
              >
                <RotateCcw size={16} /> Run Again
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary px-3 text-light"
                onClick={onBack}
              >
                Back to Games
              </button>
            </div>
          </div>
        )}

        {/* 600x420 Game Canvas */}
        <canvas
          ref={canvasRef}
          width={640}
          height={420}
          className="w-100"
          style={{ maxHeight: '440px', display: 'block', touchAction: 'none' }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        />
      </div>

      {/* Tactile On-Screen Mobile Controls */}
      <div className="mt-3 bg-dark-subtle p-3 rounded-3 border border-secondary border-opacity-25">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="small text-secondary fw-semibold">On-Screen Controls / Touch Gestures</span>
          <span className="small text-secondary">Desktop: Arrow Keys, A/W/S/D or Space</span>
        </div>
        <div className="row g-2">
          <div className="col-3">
            <button
              type="button"
              className="btn btn-dark w-100 py-3 border border-secondary text-white fw-bold d-flex flex-column align-items-center justify-content-center"
              onClick={moveLeft}
              disabled={gameState !== 'playing'}
            >
              <span className="fs-5">◀</span>
              <span className="small" style={{ fontSize: '0.75rem' }}>LEFT</span>
            </button>
          </div>
          <div className="col-3">
            <button
              type="button"
              className="btn btn-warning w-100 py-3 border border-warning text-dark fw-bold d-flex flex-column align-items-center justify-content-center shadow-sm"
              onClick={triggerJump}
              disabled={gameState !== 'playing'}
            >
              <span className="fs-5">▲</span>
              <span className="small" style={{ fontSize: '0.75rem' }}>JUMP</span>
            </button>
          </div>
          <div className="col-3">
            <button
              type="button"
              className="btn btn-info w-100 py-3 border border-info text-dark fw-bold d-flex flex-column align-items-center justify-content-center shadow-sm"
              onClick={triggerSlide}
              disabled={gameState !== 'playing'}
            >
              <span className="fs-5">▼</span>
              <span className="small" style={{ fontSize: '0.75rem' }}>SLIDE</span>
            </button>
          </div>
          <div className="col-3">
            <button
              type="button"
              className="btn btn-dark w-100 py-3 border border-secondary text-white fw-bold d-flex flex-column align-items-center justify-content-center"
              onClick={moveRight}
              disabled={gameState !== 'playing'}
            >
              <span className="fs-5">▶</span>
              <span className="small" style={{ fontSize: '0.75rem' }}>RIGHT</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleRunnerGame;
