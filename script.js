// Flip Book JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Get elements
  const pages = document.querySelectorAll('.page');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const currentPageSpan = document.getElementById('currentPage');
  const totalPagesSpan = document.getElementById('totalPages');
  const flipbook = document.querySelector('.flipbook');
  
  let currentPage = 1;
  const totalPages = pages.length;
  let viewedPages = new Set([1]); // Track which pages have been viewed
  const surpriseButton = document.getElementById('surpriseButton');
  
  // Set total pages
  totalPagesSpan.textContent = totalPages;
  
  // Update page display
  function updatePage() {
    // Add current page to viewed pages
    viewedPages.add(currentPage);
    
    pages.forEach((page, index) => {
      const pageNumber = index + 1;
      
      // Remove all classes first
      page.classList.remove('active', 'flipped');
      
      if (pageNumber === currentPage) {
        // Current page is active
        page.classList.add('active');
      } else if (pageNumber < currentPage) {
        // Pages before current are flipped
        page.classList.add('flipped');
      }
    });
    
    // Update counter
    currentPageSpan.textContent = currentPage;
    
    // Update button states
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    // Check if all pages have been viewed
    checkAllPagesViewed();
    
    // Add ripple effect to active page
    addRippleEffect();
  }
  
  // Check if all pages have been viewed and show surprise button
  function checkAllPagesViewed() {
    if (viewedPages.size === totalPages && !surpriseButton.classList.contains('show')) {
      // All pages viewed! Show the surprise button
      setTimeout(() => {
        surpriseButton.classList.remove('hidden');
        surpriseButton.classList.add('show');
        
        // Add confetti effect or celebration
        celebrateCompletion();
      }, 500);
    }
  }
  
  // Celebration effect when all pages are viewed
  function celebrateCompletion() {
    // Create temporary celebration message
    const celebrationMsg = document.createElement('div');
    celebrationMsg.textContent = '🎉 Mana?? scroll sa ubos adiii 🎉';
    celebrationMsg.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 255, 255, 0.95);
      color: #764ba2;
      padding: 20px 40px;
      border-radius: 15px;
      font-size: 1.5em;
      font-weight: bold;
      z-index: 1000;
      animation: fadeInOut 2s ease-in-out;
      pointer-events: none;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(celebrationMsg);
    
    // Remove after animation
    setTimeout(() => {
      celebrationMsg.remove();
    }, 2000);
  }
  
  // Add ripple effect when page changes
  function addRippleEffect() {
    const activePage = document.querySelector('.page.active .page-content');
    if (activePage) {
      activePage.style.animation = 'none';
      setTimeout(() => {
        activePage.style.animation = 'fadeIn 0.8s ease-out';
      }, 10);
    }
  }
  
  // Next page
  function nextPage() {
    if (currentPage < totalPages) {
      currentPage++;
      updatePage();
      playPageFlipSound();
    }
  }
  
  // Previous page
  function prevPage() {
    if (currentPage > 1) {
      currentPage--;
      updatePage();
      playPageFlipSound();
    }
  }
  
  // Play page flip sound (visual feedback)
  function playPageFlipSound() {
    // Add a visual feedback when flipping
    const flipbook = document.querySelector('.flipbook');
    flipbook.style.transform = 'scale(0.98)';
    setTimeout(() => {
      flipbook.style.transform = 'scale(1)';
    }, 100);
  }
  
  // Button event listeners
  nextBtn.addEventListener('click', nextPage);
  prevBtn.addEventListener('click', prevPage);
  
  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextPage();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      prevPage();
    }
  });
  
  // Touch/Swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  flipbook.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  
  flipbook.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swiped left - go to next page
        nextPage();
      } else {
        // Swiped right - go to previous page
        prevPage();
      }
    }
  }
  
  // Mouse wheel navigation (optional)
  let wheelTimeout;
  flipbook.addEventListener('wheel', function(e) {
    e.preventDefault();
    
    // Debounce wheel events
    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => {
      if (e.deltaY > 0) {
        nextPage();
      } else if (e.deltaY < 0) {
        prevPage();
      }
    }, 50);
  }, { passive: false });
  
  // Auto-play feature (optional - commented out by default)
  /*
  let autoPlayInterval;
  
  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      if (currentPage < totalPages) {
        nextPage();
      } else {
        currentPage = 1;
        updatePage();
      }
    }, 3000); // Change page every 3 seconds
  }
  
  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }
  
  // Start auto-play (uncomment to enable)
  // startAutoPlay();
  
  // Stop auto-play on user interaction
  flipbook.addEventListener('click', stopAutoPlay);
  prevBtn.addEventListener('click', stopAutoPlay);
  nextBtn.addEventListener('click', stopAutoPlay);
  */
  
  // Add page indicators (dots)
  function createPageIndicators() {
    const indicatorContainer = document.createElement('div');
    indicatorContainer.className = 'page-indicators';
    indicatorContainer.style.cssText = `
      display: flex;
      gap: 10px;
      justify-content: center;
      margin-top: 20px;
      z-index: 10;
      position: relative;
    `;
    
    for (let i = 1; i <= totalPages; i++) {
      const dot = document.createElement('div');
      dot.className = 'indicator-dot';
      dot.dataset.page = i;
      dot.style.cssText = `
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.4);
        cursor: pointer;
        transition: all 0.3s ease;
      `;
      
      if (i === currentPage) {
        dot.style.background = 'white';
        dot.style.transform = 'scale(1.2)';
      }
      
      dot.addEventListener('click', () => {
        currentPage = i;
        viewedPages.add(i); // Track when jumping to a page
        updatePage();
        updateIndicators();
        playPageFlipSound();
      });
      
      indicatorContainer.appendChild(dot);
    }
    
    document.querySelector('.instructions').before(indicatorContainer);
  }
  
  function updateIndicators() {
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, index) => {
      if (index + 1 === currentPage) {
        dot.style.background = 'white';
        dot.style.transform = 'scale(1.2)';
      } else {
        dot.style.background = 'rgba(255, 255, 255, 0.4)';
        dot.style.transform = 'scale(1)';
      }
    });
  }
  
  // Create indicators
  createPageIndicators();
  
  // Update indicators when page changes
  const originalUpdatePage = updatePage;
  updatePage = function() {
    originalUpdatePage();
    updateIndicators();
  };
  
  // Initialize
  updatePage();
  
  // Add smooth transition to flipbook
  flipbook.style.transition = 'transform 0.1s ease';
  
  // Preload images for smoother experience
  function preloadImages() {
    pages.forEach(page => {
      const img = page.querySelector('img');
      if (img && img.src) {
        const preloadImg = new Image();
        preloadImg.src = img.src;
      }
    });
  }
  
  preloadImages();
  
  // Add entrance animation
  setTimeout(() => {
    document.querySelector('.flipbook').style.opacity = '1';
  }, 100);
});

// Add some sparkle effects on hover
document.addEventListener('DOMContentLoaded', function() {
  const pageContents = document.querySelectorAll('.page-content');
  
  pageContents.forEach(content => {
    content.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.02)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    content.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
});