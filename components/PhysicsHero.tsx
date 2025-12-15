import React, { useEffect, useRef } from 'react';

const PhysicsHero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;

    canvas.width = width;
    canvas.height = height;

    const colors = ['#4285F4', '#DB4437', '#F4B400', '#0F9D58', '#1967D2']; 

    interface Dot {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      color: string;
      depth: number; // 0 to 1, where 1 is closest
    }

    const dots: Dot[] = [];
    // Decreased gap for higher density
    const gap = 25; 
    
    const init = () => {
      dots.length = 0;
      for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
          // Add randomness to position
          const randomX = (Math.random() - 0.5) * 20;
          const randomY = (Math.random() - 0.5) * 20;
          
          // Random depth for 3D effect
          const depth = Math.random();

          dots.push({
            x: x + randomX,
            y: y + randomY,
            baseX: x + randomX,
            baseY: y + randomY,
            // Size depends on depth: Closer (1) = bigger, Farther (0) = smaller
            // Range: 0.5px to 2.5px
            size: (depth * 2) + 0.5, 
            color: colors[Math.floor(Math.random() * colors.length)],
            depth: depth
          });
        }
      }
      
      // Sort by depth so closer dots are drawn on top (painter's algorithm)
      // though for simple dots this is subtle
      dots.sort((a, b) => a.depth - b.depth);
    };

    init();

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Smooth mouse movement with slightly faster ease
      const ease = 0.15;
      mouseX += (targetMouseX - mouseX) * ease;
      mouseY += (targetMouseY - mouseY) * ease;

      // Calculate center offset relative to screen
      const centerOffsetX = (mouseX - width / 2) / width;
      const centerOffsetY = (mouseY - height / 2) / height;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        
        // 3D Parallax Logic:
        // Objects closer (higher depth) move MORE than objects further away.
        // Multiplier increased for faster movement.
        const movementFactor = 60 * dot.depth; 

        dot.x = dot.baseX + (centerOffsetX * movementFactor);
        dot.y = dot.baseY + (centerOffsetY * movementFactor);

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        
        // Adjust opacity based on depth for atmospheric perspective
        ctx.globalAlpha = 0.3 + (dot.depth * 0.7); 
        ctx.fillStyle = dot.color;
        ctx.fill();
        ctx.globalAlpha = 1.0; // Reset
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full z-10 pointer-events-none"
    />
  );
};

export default PhysicsHero;