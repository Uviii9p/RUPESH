import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import confetti from 'canvas-confetti'

gsap.registerPlugin(ScrollTrigger)

document.addEventListener('DOMContentLoaded', () => {
  // Music Toggle with YouTube API
  const musicToggle = document.getElementById('music-toggle')
  let isPlaying = false
  let ytPlayer;

  window.onYouTubeIframeAPIReady = function() {
    ytPlayer = new YT.Player('player', {
      height: '1',
      width: '1',
      videoId: '56tBagXBH5A', // Provided YouTube video ID
      playerVars: {
        'autoplay': 0,
        'controls': 0,
        'loop': 1,
        'playlist': '56tBagXBH5A'
      },
      events: {
        'onReady': onPlayerReady
      }
    });
  }

  // Fallback if API loads before this script
  if (window.YT && window.YT.Player) {
    window.onYouTubeIframeAPIReady();
  }

  function onPlayerReady(event) {
    musicToggle.addEventListener('click', () => {
      if (isPlaying) {
        event.target.pauseVideo()
        musicToggle.textContent = '🎵 Play Music'
      } else {
        event.target.playVideo()
        musicToggle.textContent = '⏸️ Pause Music'
      }
      isPlaying = !isPlaying
    })
  }

  // Initial Confetti
  const duration = 3 * 1000
  const end = Date.now() + duration

  ;(function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#8B4513', '#FFFDD0', '#FFD700', '#FFA07A']
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#8B4513', '#FFFDD0', '#FFD700', '#FFA07A']
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }())

  // Floating Hearts
  const heartsContainer = document.getElementById('hearts-container')
  
  function createHeart() {
    const heart = document.createElement('div')
    heart.classList.add('floating-heart')
    heart.textContent = '🤍'
    heart.style.left = Math.random() * 100 + 'vw'
    heart.style.top = '100vh'
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px'
    heart.style.opacity = Math.random() * 0.5 + 0.1
    
    heartsContainer.appendChild(heart)

    gsap.to(heart, {
      y: -window.innerHeight - 100,
      x: `+=${Math.random() * 100 - 50}`,
      rotation: Math.random() * 360,
      duration: Math.random() * 5 + 5,
      ease: 'none',
      onComplete: () => {
        heart.remove()
      }
    })
  }

  setInterval(createHeart, 500)

  // GSAP Animations
  // Hero Section
  gsap.from('.hero-content', {
    y: 50,
    opacity: 0,
    duration: 1.5,
    ease: 'power3.out',
    delay: 0.5
  })

  // Surprise Button Scroll
  const surpriseBtn = document.getElementById('surprise-btn')
  surpriseBtn.addEventListener('click', () => {
    document.getElementById('letter').scrollIntoView({ behavior: 'smooth' })
  })

  // Scroll Animations for sections
  const sections = document.querySelectorAll('.section, #final')
  
  sections.forEach(section => {
    gsap.from(section.querySelector('.glass-card, .section-title') || section, {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
  })

  // Chai Cards Stagger
  gsap.from('.chai-card', {
    scrollTrigger: {
      trigger: '#chai-lover',
      start: 'top 70%'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.7)'
  })

  // Heart Lines Sequence
  gsap.to('.heart-line', {
    scrollTrigger: {
      trigger: '#heart-lines',
      start: 'top 60%',
    },
    x: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.4,
    ease: 'power2.out'
  })

  // Timeline Items
  gsap.from('.timeline-item', {
    scrollTrigger: {
      trigger: '#timeline',
      start: 'top 70%',
    },
    x: (i) => i % 2 === 0 ? -50 : 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: 'power2.out'
  })

  // Wishes Wall
  gsap.from('.wish-card', {
    scrollTrigger: {
      trigger: '#wishes-wall',
      start: 'top 70%',
    },
    scale: 0,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(2)'
  })

  // Final Section Confetti Burst
  ScrollTrigger.create({
    trigger: '#final',
    start: 'top 50%',
    onEnter: () => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#8B4513', '#FFFDD0', '#FFD700', '#FFA07A']
      })
    }
  })
})
