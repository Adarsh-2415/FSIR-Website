import React, { useRef, useEffect } from 'react';

const TechGlobe = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;
        let animationFrameId = null;

        // Configuration - Optimized for performance
        const particleCount = 60; // Slightly increased for better connectivity
        const connectionDistance = 115; // Increased for more connections
        const sphereRadius = 240;
        let rotationSpeed = 0.0015;
        let rotation = 0;
        let mouseX = 0;
        let lastMouseUpdate = 0;

        let isHovered = false;
        let compression = 1.0;
        let isVisible = true;
        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        let isAnimating = !reducedMotionQuery.matches;

        // Resize handler
        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            }
        };

        const handleMouseMove = (e) => {
            if (!isVisible) return;
            const now = Date.now();
            if (now - lastMouseUpdate < 50) return;
            lastMouseUpdate = now;

            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left - (canvas.width / 2);
        };

        const handleMouseEnter = () => {
            // Only enable on devices that support hover (not touch)
            if (window.matchMedia('(hover: hover)').matches) {
                isHovered = true;
            }
        };

        const handleMouseLeave = () => {
            isHovered = false;
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseenter', handleMouseEnter);
        canvas.addEventListener('mouseleave', handleMouseLeave);
        resizeCanvas();

        // Generate particles on a sphere surface with slight variance
        const particles = [];
        for (let i = 0; i < particleCount; i++) {
            const y = 1 - (i / (particleCount - 1)) * 2;
            const radius = Math.sqrt(1 - y * y);
            const theta = i * 2.39996323;

            const x = Math.cos(theta) * radius;
            const z = Math.sin(theta) * radius;

            particles.push({
                x: x * sphereRadius,
                y: y * sphereRadius,
                z: z * sphereRadius,
                baseX: x * sphereRadius,
                baseY: y * sphereRadius,
                baseZ: z * sphereRadius,
                pulseOffset: Math.random() * Math.PI * 2,
                size: Math.random() * 1.5 + 1.5
            });
        }

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const time = Date.now() * 0.001;
            const floatOffset = Math.sin(time) * 20;
            const centerX = (canvas.width / 2);
            const centerY = (canvas.height / 2) + floatOffset;

            // Interactive Rotation
            const targetSpeedX = (mouseX / canvas.width) * 0.01;
            rotationSpeed += (targetSpeedX - rotationSpeed) * 0.05;
            rotation += rotationSpeed + 0.003;

            // Smooth Compression Logic
            const targetCompression = isHovered ? 0.85 : 1.0;
            compression += (targetCompression - compression) * 0.1;

            // Drawing Core Glow
            const coreGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, sphereRadius * 0.6 * compression);
            coreGradient.addColorStop(0, 'rgba(37, 99, 235, 0.15)');
            coreGradient.addColorStop(1, 'rgba(37, 99, 235, 0)');
            ctx.fillStyle = coreGradient;
            ctx.beginPath();
            ctx.arc(centerX, centerY, sphereRadius * 0.8 * compression, 0, Math.PI * 2);
            ctx.fill();

            particles.forEach(p => {
                // Rotate around Y and X axis for more dynamic feel
                const cosRot = Math.cos(rotation);
                const sinRot = Math.sin(rotation);
                const rotY = rotation * 0.5;
                const cosRotY = Math.cos(rotY);
                const sinRotY = Math.sin(rotY);

                // Apply compression to base positions
                let tx = p.baseX * compression;
                let ty = p.baseY * compression;
                let tz = p.baseZ * compression;

                // Y rotation
                let x1 = tx * cosRot - tz * sinRot;
                let z1 = tz * cosRot + tx * sinRot;

                // X rotation influence
                let y2 = ty * cosRotY - z1 * sinRotY;
                let z2 = z1 * cosRotY + ty * sinRotY;

                p.x = x1;
                p.y = y2;
                p.z = z2;
            });

            // Draw connections
            ctx.globalCompositeOperation = 'screen';
            particles.forEach((p1, i) => {
                particles.forEach((p2, j) => {
                    if (i >= j) return;

                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dz = p1.z - p2.z;
                    const distSq = dx * dx + dy * dy + dz * dz;

                    // Adjust connection distance based on compression to keep lines relative
                    const currentConnectionDist = connectionDistance * compression;

                    if (distSq < currentConnectionDist * currentConnectionDist) {
                        const distFactor = 1 - (Math.sqrt(distSq) / currentConnectionDist);

                        if (distFactor > 0) {
                            ctx.lineWidth = distFactor * 3.5; // Significantly thicker
                            ctx.strokeStyle = `rgba(56, 189, 248, ${distFactor * 1.0})`; // Max opacity
                            ctx.beginPath();
                            ctx.moveTo(centerX + p1.x, centerY + p1.y);
                            ctx.lineTo(centerX + p2.x, centerY + p2.y);
                            ctx.stroke();
                        }
                    }
                });
            });

            // Draw nodes - Optimized shadow blur
            ctx.shadowBlur = 0; // Reset shadow
            particles.forEach(p => {
                const scale = 400 / (400 - p.z);
                const alpha = (p.z + sphereRadius * compression) / (2 * sphereRadius * compression);
                const pulse = Math.sin(time * 3 + p.pulseOffset) * 0.4 + 1.2;
                const size = p.size * scale * pulse;
                const opacity = (0.3 + alpha * 0.7) * (p.z > 0 ? 1 : 0.5);

                ctx.beginPath();
                ctx.arc(centerX + p.x, centerY + p.y, Math.max(0, size), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(56, 189, 248, ${opacity})`;

                // Only apply shadow to front particles, and less frequently
                if (p.z > 100 * compression) {
                    ctx.shadowBlur = 8;
                    ctx.shadowColor = "rgba(56, 189, 248, 0.6)";
                    ctx.fill();
                    ctx.shadowBlur = 0; // Reset immediately
                } else {
                    ctx.fill();
                }
            });
            ctx.globalCompositeOperation = 'source-over';

            if (isVisible && isAnimating) {
                animationFrameId = requestAnimationFrame(render);
            } else {
                animationFrameId = null;
            }
        };

        const startAnimation = () => {
            if (animationFrameId === null && isVisible && isAnimating) {
                animationFrameId = requestAnimationFrame(render);
            }
        };

        const stopAnimation = () => {
            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
        };

        const observer = typeof IntersectionObserver !== 'undefined'
            ? new IntersectionObserver(
                ([entry]) => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) {
                        startAnimation();
                    } else {
                        stopAnimation();
                    }
                },
                { threshold: 0.05 }
            )
            : null;

        if (observer) {
            observer.observe(canvas);
        }

        const handleReducedMotion = (event) => {
            isAnimating = !event.matches;
            if (isAnimating) {
                startAnimation();
            } else {
                stopAnimation();
            }
        };

        reducedMotionQuery.addEventListener('change', handleReducedMotion);
        render();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            reducedMotionQuery.removeEventListener('change', handleReducedMotion);
            if (observer) {
                observer.disconnect();
            }
            if (canvas) {
                canvas.removeEventListener('mouseenter', handleMouseEnter);
                canvas.removeEventListener('mouseleave', handleMouseLeave);
            }
            stopAnimation();
        };
    }, []);

    return (
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-primary-600/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />

            <canvas
                ref={canvasRef}
                className="w-full h-full max-w-[700px] max-h-[700px] relative z-10"
            />
        </div>
    );
};

export default TechGlobe;

