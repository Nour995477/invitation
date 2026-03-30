import { useState, useRef, useEffect } from 'react';
import './index.css';

// ========== RIDEAUX SIMPLES ROUGE FONCÉ ==========
function Curtain({ onOpen }) {
  const [dragProgress, setDragProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [finalPosition, setFinalPosition] = useState(0.3);
  const containerRef = useRef(null);

  const handleDrag = (e) => {
    if (isOpen) return;
    
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const width = window.innerWidth;
    let progress = (clientX / width) * 2;
    progress = Math.min(Math.max(progress, 0), 1);
    
    setDragProgress(progress);
    
    if (progress >= 0.95) {
      setIsOpen(true);
      setFinalPosition(0.3);
      setTimeout(() => onOpen(), 500);
    }
  };

  const startDrag = () => {
    if (!isOpen) setIsDragging(true);
  };

  const endDrag = () => {
    setIsDragging(false);
    if (dragProgress < 0.5 && !isOpen) {
      setDragProgress(0);
    }
  };

  useEffect(() => {
    if (isOpen) return;
    
    const handleMouseMove = (e) => {
      if (isDragging) handleDrag(e);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchmove', handleDrag);
    window.addEventListener('touchend', endDrag);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', endDrag);
      window.removeEventListener('touchmove', handleDrag);
      window.removeEventListener('touchend', endDrag);
    };
  }, [isDragging, dragProgress, isOpen]);

  const leftTransform = isOpen ? `-${finalPosition * 100}%` : `-${dragProgress * 100}%`;
  const rightTransform = isOpen ? `${finalPosition * 100}%` : `${dragProgress * 100}%`;

  return (
    <div 
      className="curtain-container" 
      ref={containerRef}
      onMouseDown={startDrag}
      onTouchStart={startDrag}
    >
      <div className="curtain-bg"></div>
      
      <div className="curtain-rod">
        <div className="rod-main"></div>
        <div className="rod-left-finial"></div>
        <div className="rod-right-finial"></div>
      </div>
      
      <div 
        className="curtain-left"
        style={{ transform: `translateX(${leftTransform})` }}
      >
        <div className="curtain-fabric"></div>
        <div className="curtain-fold-lines"></div>
      </div>
      
      <div 
        className="curtain-right"
        style={{ transform: `translateX(${rightTransform})` }}
      >
        <div className="curtain-fabric"></div>
        <div className="curtain-fold-lines"></div>
      </div>
      
      {!isOpen && dragProgress === 0 && (
        <div className="drag-instruction">
          <div className="drag-icon">←</div>
          <p>drag to open</p>
          <div className="drag-icon">→</div>
        </div>
      )}
      
      {dragProgress > 0 && dragProgress < 0.95 && !isOpen && (
        <div className="drag-progress">
          <div className="progress-bar"></div>
        </div>
      )}
    </div>
  );
}

// ========== HERO VINTAGE ==========
function Hero({ couple }) {
  return (
    <section className="hero vintage-hero">
      <div className="hero-bg-particles vintage-particles">
        {[ '📜', '✒️', '🕯️', '🌹', '💌', '🎞️', '📷', '⌛', '🌸'].map((emoji, i) => (
          <div key={i} className="floating-emoji vintage-float" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${12 + Math.random() * 12}s`,
            fontSize: `${14 + Math.random() * 18}px`
          }}>
            {emoji}
          </div>
        ))}
      </div>
      
      <div className="hero-card vintage-card">
        <div className="hero-card-inner">
          <div className="bismillah vintage-bismillah">بسم الله الرحمن الرحيم</div>
          
          <div className="hero-decoration-top vintage-deco">
            <span className="deco-line vintage-line"></span>
            <span className="deco-diamond">✧</span>
            <span className="deco-line vintage-line"></span>
          </div>
          
          <p className="hero-subtitle vintage-subtitle">You're warmly invited</p>
          
          <div className="hero-names-container">
            <div className="name-card vintage-name-card bride">
              <span className="name-label vintage-label">🌹 Bride</span>
              <h2 className="hero-bride vintage-bride">{couple.bride}</h2>
            </div>
            <div className="name-ampersand vintage-ampersand">
              <span>&</span>
            </div>
            <div className="name-card vintage-name-card groom">
              <span className="name-label vintage-label">🌿 Groom</span>
              <h2 className="hero-groom vintage-groom">{couple.groom}</h2>
            </div>
          </div>
          
          <div className="hero-message vintage-message">
            <p>to celebrate our wedding day</p>
          </div>
          
          <div className="hero-decoration-bottom vintage-deco">
            <span className="deco-line vintage-line"></span>
            <span className="deco-heart">🕊️</span>
            <span className="deco-line vintage-line"></span>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll vintage-scroll">
        <span>Discover more</span>
        <div className="scroll-arrow">⌄</div>
      </div>
    </section>
  );
}

// ========== STORY VINTAGE ==========
function Story() {
  return (
    <section className="story vintage-story">
      <div className="story-card vintage-story-card">
        <div className="story-icon-top">📜</div>
        <h2>Our Story</h2>
        <p>
          Our hearts met, our paths crossed, and Alhamdulillah, here we are tying the knot!<br />
          Every turn, twist, and little moment has been a blessing, and we can't wait to celebrate
          this journey with the people who mean the most to us.
        </p>
        <div className="story-icon-bottom">🕊️</div>
      </div>
    </section>
  );
}

// ========== SCRATCH VINTAGE - MOIS, JOUR, ANNÉE ==========
function ScratchCard({ dateParts, onScratchComplete }) {
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [revealedParts, setRevealedParts] = useState({ month: false, day: false, year: false });
  const circlesScratched = useRef({ circle1: false, circle2: false, circle3: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Fond vintage parchemin
    ctx.fillStyle = '#E8DCCC';
    ctx.fillRect(0, 0, width, height);
    
    // Ajouter texture vintage
    ctx.fillStyle = '#D4C4B0';
    for(let i = 0; i < 200; i++) {
      ctx.fillRect(Math.random() * width, Math.random() * height, 1, 1);
    }
    
    const circles = [
      { x: width * 0.25, y: height/2, radius: 28, label: '', emoji: '📅' },
      { x: width/2, y: height/2, radius: 28, label: '', emoji: '📆' },
      { x: width * 0.75, y: height/2, radius: 28, label: '', emoji: '⌛' }
    ];
    
    circles.forEach(circle => {
      // Cercle extérieur doré
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius + 4, 0, Math.PI * 2);
      ctx.strokeStyle = '#B89A6E';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Cercle intérieur
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#F5E8D4';
      ctx.fill();
      ctx.strokeStyle = '#C4A27A';
      ctx.stroke();
      
      // Emoji et label
      ctx.fillStyle = '#8B6B42';
      ctx.font = 'bold 16px "Playfair Display"';
      ctx.fillText(circle.emoji, circle.x - 12, circle.y - 8);
      ctx.font = '10px "Playfair Display"';
      ctx.fillText(circle.label, circle.x - 18, circle.y + 15);
    });
    
    let isDrawing = false;
    
    const scratch = (x, y) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const canvasX = (x - rect.left) * scaleX;
      const canvasY = (y - rect.top) * scaleY;
      
      circles.forEach((circle, index) => {
        const dx = canvasX - circle.x;
        const dy = canvasY - circle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < circle.radius + 10) {
          const circleKey = `circle${index + 1}`;
          if (!circlesScratched.current[circleKey]) {
            circlesScratched.current[circleKey] = true;
            
            // Révéler la partie correspondante
            if (index === 0) setRevealedParts(prev => ({ ...prev, month: true }));
            if (index === 1) setRevealedParts(prev => ({ ...prev, day: true }));
            if (index === 2) setRevealedParts(prev => ({ ...prev, year: true }));
            
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, circle.radius + 3, 0, Math.PI * 2);
            ctx.fill();
            
            // Ajouter effet vintage
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = '#E8DCCC';
            ctx.font = 'bold 14px "Playfair Display"';
            if (index === 0) ctx.fillText(dateParts.month, circle.x - 15, circle.y + 5);
            if (index === 1) ctx.fillText(dateParts.day, circle.x - 8, circle.y + 5);
            if (index === 2) ctx.fillText(dateParts.year, circle.x - 15, circle.y + 5);
          }
        }
      });
      
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(canvasX, canvasY, 12, 0, Math.PI * 2);
      ctx.fill();
      
      const allScratched = Object.values(circlesScratched.current).every(v => v === true);
      if (allScratched && !isRevealed) {
        setIsRevealed(true);
        setShowConfetti(true);
        onScratchComplete();
        setTimeout(() => setShowConfetti(false), 3000);
      }
    };
    
    const startScratch = () => isDrawing = true;
    const endScratch = () => isDrawing = false;
    
    const moveScratch = (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      scratch(clientX, clientY);
    };
    
    canvas.addEventListener('mousedown', startScratch);
    canvas.addEventListener('mouseup', endScratch);
    canvas.addEventListener('mousemove', moveScratch);
    canvas.addEventListener('touchstart', startScratch);
    canvas.addEventListener('touchend', endScratch);
    canvas.addEventListener('touchmove', moveScratch);
    
    return () => {
      canvas.removeEventListener('mousedown', startScratch);
      canvas.removeEventListener('mouseup', endScratch);
      canvas.removeEventListener('mousemove', moveScratch);
      canvas.removeEventListener('touchstart', startScratch);
      canvas.removeEventListener('touchend', endScratch);
      canvas.removeEventListener('touchmove', moveScratch);
    };
  }, [dateParts, onScratchComplete]);
  
  return (
    <section className="scratch vintage-scratch">
      {showConfetti && <Confetti />}
      <h2>Reveal the Date</h2>
      <p className="scratch-instruction vintage-instr">✨ scratch each circle ✨</p>
      <div className="scratch-container vintage-scratch-container">
        <div className="scratch-date-hidden vintage-date-hidden">
          <div className="date-parts">
            <span className={`date-part ${revealedParts.month ? 'revealed' : 'hidden'}`}>
              {revealedParts.month ? dateParts.month : '? ? ?'}
            </span>
            <span className="date-separator">•</span>
            <span className={`date-part ${revealedParts.day ? 'revealed' : 'hidden'}`}>
              {revealedParts.day ? dateParts.day : '? ?'}
            </span>
            <span className="date-separator">•</span>
            <span className={`date-part ${revealedParts.year ? 'revealed' : 'hidden'}`}>
              {revealedParts.year ? dateParts.year : '? ? ? ?'}
            </span>
          </div>
        </div>
        <canvas ref={canvasRef} width={400} height={140} className="scratch-canvas vintage-canvas" />
        {isRevealed && <div className="scratch-celebration vintage-celebration">✨ Date revealed! ✨</div>}
      </div>
    </section>
  );
}

// ========== LOCATION REVEAL VINTAGE ==========
function LocationReveal({ location, isRevealed }) {
  const [showLocation, setShowLocation] = useState(false);

  useEffect(() => {
    if (isRevealed) {
      setTimeout(() => setShowLocation(true), 500);
    }
  }, [isRevealed]);

  if (!showLocation) return null;

  return (
    <section className="location-reveal vintage-location">
      <div className="location-card vintage-location-card">
        <h2>The Celebration</h2>
        <div className="venue-name vintage-venue">🏛️ {location.name}</div>
        <p>📍 {location.address}<br />{location.city}</p>
        <div className="location-time vintage-time">
          <div className="time-item">⏰ Ceremony begins at 4:00 PM</div>
          <div className="time-item">🍽️ Reception to follow</div>
        </div>
        <div className="location-icon">🕊️</div>
      </div>
    </section>
  );
}

// ========== CONFETTIS VINTAGE ==========
function Confetti() {
  useEffect(() => {
    const colors = ['#D4C4B0', '#B89A6E', '#C4A27A', '#E8DCCC', '#9B7B5E'];
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);
    
    for (let i = 0; i < 120; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti vintage-confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.animationDelay = Math.random() * 3 + 's';
      confetti.style.animationDuration = Math.random() * 2 + 1 + 's';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = Math.random() * 8 + 4 + 'px';
      confetti.style.height = Math.random() * 12 + 6 + 'px';
      container.appendChild(confetti);
    }
    
    setTimeout(() => container.remove(), 3500);
  }, []);
  
  return null;
}

// ========== RSVP VINTAGE ==========
function Rsvp() {
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 4000);
  };

  return (
    <section className="rsvp vintage-rsvp">
      <div className="rsvp-card vintage-rsvp-card">
        <h2>Join Us</h2>
        <p>We would be honored to have you with us</p>
        <button className="btn-primary vintage-btn" onClick={handleClick}>
          💌 Let us know you're coming
        </button>
        
        {showMessage && (
          <div className="rsvp-message vintage-rsvp-message">
            <span className="message-icon">🕊️</span>
            <p>Thank you! We can't wait to celebrate with you.</p>
            <span className="message-subtle">See you soon!</span>
          </div>
        )}
      </div>
    </section>
  );
}

// ========== APP ==========
function App() {
  const [showInvitation, setShowInvitation] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  
  const couplesList = [
    { bride: 'Khouloud', groom: 'Taha' },
  
  ];
  
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const days = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31'];
  const years = ['2026', '2027', '2028'];
  
  const randomMonth = months[Math.floor(Math.random() * months.length)];
  const randomDay = days[Math.floor(Math.random() * 28) + 1];
  const randomYear = years[Math.floor(Math.random() * years.length)];
  
  const dateParts = {
    month: randomMonth,
    day: randomDay,
    year: randomYear
  };
  
  const locationList = {
    name: 'Le Domaine des Étoiles',
    address: '123 Avenue des Amoureux',
    city: 'Ben arous, Tunisia'
  };
  
  const couple = couplesList[Math.floor(Math.random() * couplesList.length)];
  
  return (
    <div className="App">
      {!showInvitation && <Curtain onOpen={() => setShowInvitation(true)} />}
      
      {showInvitation && (
        <div className="invitation-content">
          <Hero couple={couple} />
          <Story />
          <ScratchCard 
            dateParts={dateParts}
            onScratchComplete={() => setDateRevealed(true)}
          />
          <LocationReveal location={locationList} isRevealed={dateRevealed} />
          <Rsvp />
          <footer className="footer vintage-footer">
            <p>{couple.bride} & {couple.groom} | 🕊️🤍</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;