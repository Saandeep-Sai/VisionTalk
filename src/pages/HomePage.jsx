import React, { useEffect, useRef } from 'react';
import './HomePage.css';

function HomePage() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const mouse = { x: null, y: null };
  const ripples = [];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size to full viewport
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particle system
    const particles = [];
    const particleCount = 200;

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.color = Math.random() > 0.5 ? '#38BDF8' : '#EC4899';
        this.glow = Math.random() * 0.5 + 0.5;
      }

      update() {
        // Stronger attraction to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 250) {
            const force = (250 - distance) / 250;
            this.x += (dx / distance) * force * 3;
            this.y += (dy / distance) * force * 3;
          }
        }

        // Normal movement
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Twinkling effect
        this.opacity = Math.random() * 0.5 + 0.3;
        this.glow = Math.random() * 0.5 + 0.5;
      }

      draw() {
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fillStyle = `rgba(${this.color === '#38BDF8' ? '56, 189, 248' : '236, 72, 153'}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Ripple class for click effect
    class Ripple {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 0;
        this.maxRadius = 100;
        this.speed = 2;
        this.opacity = 1;
      }

      update() {
        this.radius += this.speed;
        this.opacity = 1 - this.radius / this.maxRadius;
        if (this.radius >= this.maxRadius) {
          const index = ripples.indexOf(this);
          if (index !== -1) ripples.splice(index, 1);
        }
      }

      draw() {
        ctx.strokeStyle = `rgba(56, 189, 248, ${this.opacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Connect particles with lines
    const connectParticles = () => {
      const maxDistance = 100;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance;
            ctx.strokeStyle = `rgba(203, 213, 225, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    // Animation loop
    const animate = () => {
      // Draw gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0D1117');
      gradient.addColorStop(1, '#1E2A3C');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Update and draw ripples
      ripples.forEach((ripple) => {
        ripple.update();
        ripple.draw();
      });

      // Draw connections
      connectParticles();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Mouse move event
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Mouse click event for ripples
    const handleMouseClick = (e) => {
      ripples.push(new Ripple(e.clientX, e.clientY));
    };
    window.addEventListener('click', handleMouseClick);

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles.forEach((particle) => {
        if (particle.x > canvas.width) particle.x = canvas.width;
        if (particle.y > canvas.height) particle.y = canvas.height;
      });
    };
    window.addEventListener('resize', handleResize);

    // Text animation with fallback
    const hero = heroRef.current;
    const h1 = hero.querySelector('h1');
    if (h1) {
      h1.style.opacity = '0';
      h1.style.transform = 'scale(0.95)';
      setTimeout(() => {
        h1.style.transition = 'opacity 1s ease, transform 1s ease';
        h1.style.opacity = '1';
        h1.style.transform = 'scale(1)';
      }, 500);

      // Fallback to ensure h1 visibility
      setTimeout(() => {
        if (h1.style.opacity !== '1') {
          h1.style.opacity = '1';
          h1.style.transform = 'scale(1)';
        }
      }, 2000);
    }

    // Parallax effect on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      hero.style.transform = `scale(1) translateY(${scrollY * 0.3}px)`;
    };
    window.addEventListener('scroll', handleScroll);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleMouseClick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="home" role="main" aria-label="Welcome to Vision Talk homepage">
      <canvas
        ref={canvasRef}
        className="particle-canvas"
        aria-label="Dynamic particle animation in the background with floating particles, connecting lines, and ripple effects that react to mouse movement and clicks."
      ></canvas>
      
      <div className="hero" ref={heroRef}>
        <h1>
          Welcome to <span className="highlight">Vision Talk</span>
        </h1>
        <p className="hero-subtitle">Your AI-powered assistant combining vision, voice, and intelligence for enhanced accessibility.</p>
        <div className="hero-buttons">
          <a href="/chat" className="cta-button primary">Get Started</a>
          <a href="/login" className="cta-button secondary">Login to Save</a>
        </div>
      </div>

      <section className="features-section">
        <h2 className="section-title">What is Vision Talk?</h2>
        <p className="section-description">
          Vision Talk is an innovative AI-powered platform designed to assist visually impaired individuals 
          and anyone who needs intelligent visual analysis. Using advanced computer vision, natural language processing, 
          and text-to-speech technology, Vision Talk makes the digital world more accessible.
        </p>

        <div className="features-grid">
          <div className="feature-card glass">
            <div className="feature-icon">💬</div>
            <h3>AI Chat Assistant</h3>
            <p>Engage in natural conversations with our intelligent AI assistant powered by Google's Gemini. Ask questions, get information, and receive helpful responses.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">👁️</div>
            <h3>Image Recognition</h3>
            <p>Upload or capture images to get detailed descriptions. Our AI identifies objects, reads text, recognizes scenes, and describes what it sees.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">🎯</div>
            <h3>Real-time Detection</h3>
            <p>Use your camera for live object detection with YOLOv8. Perfect for identifying items, navigating spaces, and understanding your surroundings.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">🎙️</div>
            <h3>Voice Interaction</h3>
            <p>Speak naturally using speech recognition. Listen to responses with customizable text-to-speech including voice cloning capabilities.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">📖</div>
            <h3>Story Generation</h3>
            <p>Transform images into creative stories. Get narrative descriptions that bring visual content to life through words.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">🎵</div>
            <h3>Music Generation</h3>
            <p>Create background music based on image moods and contexts using Meta's AudioCraft AI technology.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">🧠</div>
            <h3>Learning Mode</h3>
            <p>Engage with educational content derived from images. Perfect for students and curious minds wanting to learn more.</p>
          </div>

          <div className="feature-card glass">
            <div className="feature-icon">🗺️</div>
            <h3>Navigation Help</h3>
            <p>Get directional guidance and spatial understanding from images to help navigate unfamiliar environments.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Start a Conversation</h3>
            <p>Begin chatting with our AI assistant - no login required! Use text or voice input.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Share Images</h3>
            <p>Upload photos or use your camera to capture what you want to understand.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get Insights</h3>
            <p>Receive detailed descriptions, answers, stories, or any assistance you need.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Login to Save</h3>
            <p>Sign in with Google to save your chat history and access it across devices.</p>
          </div>
        </div>
      </section>

      <section className="tech-stack">
        <h2 className="section-title">Powered By Advanced AI</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <h4>🤖 Google Gemini</h4>
            <p>Advanced conversational AI and vision understanding</p>
          </div>
          <div className="tech-item">
            <h4>🎯 YOLOv8</h4>
            <p>State-of-the-art real-time object detection</p>
          </div>
          <div className="tech-item">
            <h4>🎵 AudioCraft</h4>
            <p>AI-powered music generation by Meta</p>
          </div>
          <div className="tech-item">
            <h4>🗣️ Text-to-Speech</h4>
            <p>Natural voice synthesis with cloning support</p>
          </div>
          <div className="tech-item">
            <h4>🔥 Firebase</h4>
            <p>Secure authentication and cloud storage</p>
          </div>
          <div className="tech-item">
            <h4>⚛️ React</h4>
            <p>Modern, responsive user interface</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Experience Vision Talk?</h2>
        <p>Start using our AI assistant today - completely free, no signup required!</p>
        <div className="cta-buttons">
          <a href="/chat" className="cta-button primary large">Start Chatting Now</a>
          <a href="/detect" className="cta-button secondary large">Try Object Detection</a>
        </div>
      </section>

      <footer className="home-footer">
        <p>© 2026 Vision Talk - Empowering accessibility through AI</p>
      </footer>
    </div>
  );
}

export default HomePage;