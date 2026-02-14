onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    
    // Add a fade-in effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in';
    
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 50);
    
    clearTimeout(c);
  }, 1000);
};

// Add interactive sparkle effect on click
document.addEventListener('click', (e) => {
  createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: 10px;
    height: 10px;
    background: radial-gradient(circle, #fff, transparent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    animation: sparkle-burst 0.8s ease-out forwards;
  `;
  
  document.body.appendChild(sparkle);
  
  setTimeout(() => {
    sparkle.remove();
  }, 800);
}

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkle-burst {
    0% {
      transform: scale(0) rotate(0deg);
      opacity: 1;
    }
    50% {
      transform: scale(1.5) rotate(180deg);
      opacity: 0.8;
    }
    100% {
      transform: scale(0) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Add mouse trail effect
let mouseX = 0;
let mouseY = 0;
let trailElements = [];
const maxTrails = 15;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  // Create trail element occasionally
  if (Math.random() > 0.85) {
    createTrail(mouseX, mouseY);
  }
});

function createTrail(x, y) {
  if (trailElements.length >= maxTrails) {
    const oldTrail = trailElements.shift();
    if (oldTrail && oldTrail.parentNode) {
      oldTrail.remove();
    }
  }
  
  const trail = document.createElement('div');
  const size = Math.random() * 6 + 3;
  const colors = ['#ff69b4', '#00ffff', '#fffb3d', '#9b59b6'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  
  trail.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: ${size}px;
    height: ${size}px;
    background: ${color};
    border-radius: 50%;
    pointer-events: none;
    z-index: 999;
    box-shadow: 0 0 10px ${color};
    animation: trail-fade 1.5s ease-out forwards;
  `;
  
  document.body.appendChild(trail);
  trailElements.push(trail);
}

// Add trail fade animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
  @keyframes trail-fade {
    0% {
      opacity: 0.8;
      transform: translate(-50%, -50%) scale(1);
    }
    100% {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0);
    }
  }
`;
document.head.appendChild(trailStyle);