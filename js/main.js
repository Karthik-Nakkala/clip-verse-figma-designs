/**
 * Clip-Verse Netflix-Style Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Navbar Scroll Effect (Transparent to Solid Dark)
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Run once on load just in case we are scrolled down
    if (window.scrollY > 40) navbar.classList.add('scrolled');
  }

  // 2. Search Toggle
  const searchToggle = document.getElementById('search-toggle');
  if (searchToggle) {
    // Create the search input wrap dynamically
    const searchWrap = document.createElement('div');
    searchWrap.className = 'navbar-search-wrap';
    searchWrap.innerHTML = `
      <svg class="navbar-search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input type="text" class="navbar-search-input" placeholder="Titles, people, genres" />
    `;
    
    // Replace the button with the expanding search
    searchToggle.replaceWith(searchWrap);
    
    const searchInput = searchWrap.querySelector('input');
    const searchIcon = searchWrap.querySelector('svg');

    // Click icon to expand
    searchWrap.addEventListener('click', (e) => {
      if (!searchWrap.classList.contains('open')) {
        searchWrap.classList.add('open');
        setTimeout(() => searchInput.focus(), 300);
      }
    });

    // Blur to close (if empty)
    searchInput.addEventListener('blur', () => {
      if (searchInput.value.trim() === '') {
        searchWrap.classList.remove('open');
      }
    });
  }

  // 3. Like Buttons (Thumbs up/down toggle)
  const likeBtns = document.querySelectorAll('.btn-circle-like');
  likeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); // prevent triggering card hover/click if inside one
      e.stopPropagation();
      btn.classList.toggle('liked');
      if (btn.classList.contains('liked')) {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"></path></svg>`;
      } else {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"></path></svg>`;
      }
    });
  });

  // 4. "+" Add to My List Buttons
  const addBtns = document.querySelectorAll('.btn-circle-add');
  addBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Toggle to checkmark
      if (btn.innerHTML.includes('line')) {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      } else {
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`;
      }
    });
  });


  // 5. Watch Page Description "Show More"
  const descText = document.getElementById('description-text');
  const showMoreBtn = document.getElementById('show-more-btn');
  if (descText && showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
      descText.classList.toggle('expanded');
      showMoreBtn.textContent = descText.classList.contains('expanded') ? 'Show less' : 'Show more';
    });
  }

  // 6. Watch Page Video Player Dummy Controls
  const videoPlayerWrap = document.getElementById('video-player');
  const centerPlayBtn = document.getElementById('center-play');
  const playBtn = document.querySelector('.play-btn');
  let isPlaying = false;

  function togglePlay() {
    isPlaying = !isPlaying;
    
    // Hide center button when playing
    if (centerPlayBtn) {
      centerPlayBtn.style.opacity = isPlaying ? '0' : '1';
      centerPlayBtn.style.pointerEvents = isPlaying ? 'none' : 'auto';
    }

    // Toggle bottom play/pause icon
    if (playBtn) {
      if (isPlaying) {
        // Pause icon
        playBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
      } else {
        // Play icon
        playBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
      }
    }
  }

  if (centerPlayBtn) centerPlayBtn.addEventListener('click', togglePlay);
  if (playBtn) playBtn.addEventListener('click', togglePlay);
  if (videoPlayerWrap) {
    // Click video to toggle play/pause
    videoPlayerWrap.addEventListener('click', (e) => {
      // Don't toggle if clicking bottom controls
      if (!e.target.closest('.player-controls-overlay')) {
        togglePlay();
      }
    });
  }

  // Progress Bar click (watch page)
  const progressTrack = document.getElementById('progress-track');
  const progressFill = document.getElementById('progress-fill');
  if (progressTrack && progressFill) {
    progressTrack.addEventListener('click', (e) => {
      const rect = progressTrack.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      progressFill.style.width = Math.max(0, Math.min(100, pos * 100)) + '%';
    });
  }

  // 7. Pill interaction (browse page / home page genres)
  const pills = document.querySelectorAll('.pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      // In a real app, this would filter. Here we just toggle active class within the parent bar
      const bar = pill.closest('.category-bar');
      if (bar) {
        bar.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      }
      pill.classList.add('active');
    });
  });

  // 8. Episode List Selection
  const episodes = document.querySelectorAll('.episode-item');
  episodes.forEach(ep => {
    ep.addEventListener('click', () => {
      episodes.forEach(e => e.classList.remove('active'));
      ep.classList.add('active');
    });
  });
});
