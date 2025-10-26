// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const navHeight = navbar.offsetHeight;
      const targetPosition = targetSection.offsetTop - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    
    // Close mobile menu
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Scroll Progress Bar
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
}

// Navbar scroll effect with throttling
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('visible');
      } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('visible');
      }
      
      updateScrollProgress();
      highlightActiveSection();
      ticking = false;
    });
    ticking = true;
  }
});

// Back to top button
backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Typing animation
const typingText = document.getElementById('typingText');
const phrases = [
  'Data Analyst',
  'Python Developer',
  'Analytics Specialist'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeAnimation() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    typingText.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }
  
  if (!isDeleting && charIndex === currentPhrase.length) {
    // Pause at end
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500;
  }
  
  setTimeout(typeAnimation, typingSpeed);
}

// Start typing animation
typeAnimation();

// Enhanced Ripple effect on button clicks with colors
function createRipple(event) {
  const button = event.currentTarget;
  const rippleContainer = document.getElementById('rippleContainer');
  
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  
  // Determine ripple color based on button type
  let rippleColor = 'rgba(0, 212, 255, 0.4)';
  if (button.classList.contains('btn-secondary')) {
    rippleColor = 'rgba(0, 212, 255, 0.3)';
  } else if (button.classList.contains('btn-project')) {
    rippleColor = 'rgba(139, 92, 246, 0.4)';
  } else if (button.classList.contains('social-icon')) {
    rippleColor = 'rgba(0, 102, 255, 0.5)';
  }
  
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = event.clientX - size / 2 + 'px';
  ripple.style.top = event.clientY - size / 2 + 'px';
  ripple.style.background = `radial-gradient(circle, ${rippleColor}, transparent)`;
  
  rippleContainer.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Add ripple effect to all buttons
const buttons = document.querySelectorAll('.btn, .btn-primary, .btn-secondary, .btn-project, .back-to-top');
buttons.forEach(button => {
  button.addEventListener('click', createRipple);
});

// Enhanced Download Resume Button with Loading State
const downloadResumeBtn = document.getElementById('downloadResumeBtn');

if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // ⚠️ IMPORTANT: Update this line with your resume location
        // OPTION 1: If resume is in same folder as HTML file
        const resumeURL = './Narender__Resume.pdf';
        
        // OPTION 2: If resume is on Google Drive, use this format instead:
        // const resumeURL = 'https://drive.google.com/uc?export=download&id=YOUR_FILE_ID';
        
        // Add loading state
        this.classList.add('btn-loading');
        this.disabled = true;
        const originalText = this.querySelector('.btn-text').textContent;
        this.querySelector('.btn-text').textContent = 'Preparing...';
        
        // Create download link and trigger download
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = resumeURL;
            link.download = 'Vaddi_Narender_Resume.pdf';
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Update button to show success
            this.querySelector('.btn-text').textContent = 'Downloaded!';
            this.querySelector('.btn-icon').textContent = '✓';
            
            // Reset after 2 seconds
            setTimeout(() => {
                this.classList.remove('btn-loading');
                this.disabled = false;
                this.querySelector('.btn-text').textContent = originalText;
                this.querySelector('.btn-icon').textContent = '⬇';
            }, 2000);
        }, 500);
    });
}

// Scroll animations using Intersection Observer
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Animate skill bars with counting
      if (entry.target.classList.contains('skill-category')) {
        animateSkillBars(entry.target);
      }
      
      // Animate section titles
      if (entry.target.classList.contains('section-title')) {
        entry.target.style.animation = 'none';
        setTimeout(() => {
          entry.target.style.animation = '';
        }, 10);
      }
      
      // Trigger section background animation
      const section = entry.target.closest('.section');
      if (section) {
        section.classList.add('visible');
      }
    }
  });
}, observerOptions);

// Observe all animated elements
const animatedElements = document.querySelectorAll(
  '.fade-in, .slide-up, .slide-left, .slide-right'
);

animatedElements.forEach(el => observer.observe(el));

// Animate skill progress bars with counting animation
function animateSkillBars(skillCategory) {
  const skillBars = skillCategory.querySelectorAll('.skill-progress');
  
  skillBars.forEach((bar, index) => {
    setTimeout(() => {
      const progress = parseInt(bar.getAttribute('data-progress'));
      const percentElement = bar.parentElement.previousElementSibling.querySelector('.skill-percent');
      
      // Animate the progress bar
      bar.style.setProperty('--progress-width', progress + '%');
      bar.classList.add('animated');
      bar.style.width = progress + '%';
      
      // Animate the percentage number
      let currentProgress = 0;
      const increment = progress / 60; // 60 frames for smooth animation
      const timer = setInterval(() => {
        currentProgress += increment;
        if (currentProgress >= progress) {
          currentProgress = progress;
          clearInterval(timer);
          
          // Add pulse effect on completion
          bar.style.boxShadow = '0 0 25px var(--color-cyan)';
          setTimeout(() => {
            bar.style.boxShadow = '0 0 15px var(--color-cyan)';
          }, 300);
        }
        percentElement.textContent = Math.floor(currentProgress) + '%';
      }, 25);
    }, index * 150);
  });
}

// Add stagger animation to grid items
const gridContainers = document.querySelectorAll(
  '.about-highlights, .projects-grid, .education-grid, .certifications-grid, .strengths-grid, .contact-grid'
);

gridContainers.forEach(container => {
  const items = container.querySelectorAll('.slide-up, .highlight-card, .project-card, .education-card, .certification-badge, .strength-card, .contact-card');
  items.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
    item.style.animationDelay = `${index * 0.1}s`;
  });
});

// Enhanced Project card button interactions with animation
const projectButtons = document.querySelectorAll('.btn-project');
projectButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    const title = card.querySelector('.project-title').textContent;
    
    // Store original content
    const originalText = button.querySelector('.btn-text').textContent;
    const originalIcon = button.querySelector('.btn-icon').textContent;
    
    // Visual feedback with icon animation
    button.classList.add('btn-loading');
    button.querySelector('.btn-text').textContent = 'Coming Soon!';
    button.querySelector('.btn-icon').textContent = '✨';
    
    setTimeout(() => {
      button.classList.remove('btn-loading');
      button.querySelector('.btn-text').textContent = originalText;
      button.querySelector('.btn-icon').textContent = originalIcon;
    }, 2000);
  });
  
  // Add magnetic hover effect for desktop
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Subtle magnetic pull
      const moveX = x * 0.1;
      const moveY = y * 0.1;
      
      button.style.transform = `translateY(-3px) scale(1.05) translate(${moveX}px, ${moveY}px)`;
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  }
});

// Enhanced parallax effect with throttling
let parallaxTicking = false;

window.addEventListener('mousemove', (e) => {
  if (!parallaxTicking) {
    window.requestAnimationFrame(() => {
      const shapes = document.querySelectorAll('.floating-shape');
      const particles = document.querySelectorAll('.particle');
      const mouseX = e.clientX / window.innerWidth;
      const mouseY = e.clientY / window.innerHeight;
      
      shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        shape.style.transform = `translate(${x}px, ${y}px)`;
      });
      
      particles.forEach((particle, index) => {
        const speed = (index + 1) * 10;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        particle.style.transform = `translate(${x}px, ${y}px)`;
      });
      
      parallaxTicking = false;
    });
    parallaxTicking = true;
  }
});

// Enhanced hover effect for social icons with glow pulse
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    // Trigger animation reset
    const svg = icon.querySelector('svg');
    if (svg) {
      svg.style.animation = 'none';
      setTimeout(() => {
        svg.style.animation = '';
      }, 10);
    }
  });
  
  // Add click ripple effect
  icon.addEventListener('click', createRipple);
  
  // Add magnetic effect (subtle cursor follow)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    icon.addEventListener('mousemove', (e) => {
      const rect = icon.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Subtle magnetic pull (max 4px)
      const moveX = x * 0.15;
      const moveY = y * 0.15;
      
      icon.style.transform = `translateY(-4px) scale(1.15) rotate(5deg) translate(${moveX}px, ${moveY}px)`;
    });
    
    icon.addEventListener('mouseleave', () => {
      icon.style.transform = '';
    });
  }
});

// Performance optimization: Lazy load animations
if ('IntersectionObserver' in window) {
  // Already using Intersection Observer above
} else {
  // Fallback for older browsers
  animatedElements.forEach(el => el.classList.add('visible'));
}

// Add magnetic effect to primary CTA buttons (desktop only)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
  
  ctaButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Subtle magnetic pull (max 3px)
      const moveX = x * 0.08;
      const moveY = y * 0.08;
      
      if (button.classList.contains('btn-primary')) {
        button.style.transform = `translateY(-3px) scale(1.05) translate(${moveX}px, ${moveY}px)`;
      } else {
        button.style.transform = `translateY(-3px) scale(1.05) translate(${moveX}px, ${moveY}px)`;
      }
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });
}

// Enhanced Contact Card interactions with ripple
const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach(card => {
  card.addEventListener('click', createRipple);
  
  // Add magnetic effect on hover (desktop only)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const moveX = x * 0.05;
      const moveY = y * 0.05;
      
      card.style.transform = `translateY(-12px) scale(1.05) translate(${moveX}px, ${moveY}px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  }
});

// Pulse animation for buttons on scroll into view
const buttonObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const button = entry.target;
      
      // Add a subtle bounce animation when button enters viewport
      button.style.animation = 'buttonEntrance 0.6s ease-out';
      
      setTimeout(() => {
        button.style.animation = '';
      }, 600);
    }
  });
}, { threshold: 0.5 });

// Observe all interactive buttons
const observableButtons = document.querySelectorAll('.btn, .btn-project');
observableButtons.forEach(btn => buttonObserver.observe(btn));

// Add entrance animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes buttonEntrance {
    0% {
      opacity: 0;
      transform: translateY(20px) scale(0.9);
    }
    50% {
      transform: translateY(-5px) scale(1.02);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;
document.head.appendChild(style);

// Add 3D tilt effect to about image on hover
const aboutImageWrapper = document.querySelector('.about-image-wrapper');
if (aboutImageWrapper) {
  aboutImageWrapper.addEventListener('mousemove', (e) => {
    const rect = aboutImageWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    // Apply 3D tilt while maintaining floating animation
    aboutImageWrapper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  
  aboutImageWrapper.addEventListener('mouseleave', () => {
    aboutImageWrapper.style.transform = '';
  });
  
  // Add parallax effect to floating shapes
  const floatShapes = document.querySelectorAll('.float-shape');
  aboutImageWrapper.parentElement.addEventListener('mousemove', (e) => {
    const rect = aboutImageWrapper.parentElement.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    floatShapes.forEach((shape, index) => {
      const speed = (index + 1) * 8;
      const moveX = (x - 0.5) * speed;
      const moveY = (y - 0.5) * speed;
      
      // Preserve existing transform properties
      if (shape.classList.contains('shape-triangle')) {
        shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
      } else if (shape.classList.contains('shape-diamond-1') || shape.classList.contains('shape-diamond-2')) {
        shape.style.transform = `rotate(45deg) translate(${moveX}px, ${moveY}px)`;
      } else {
        shape.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    });
  });
  
  aboutImageWrapper.parentElement.addEventListener('mouseleave', () => {
    floatShapes.forEach((shape) => {
      shape.style.transform = '';
    });
  });
}



// Timeline drawing animation
function animateTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;
  
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const line = timeline.querySelector('::before');
        entry.target.style.setProperty('--line-height', '100%');
      }
    });
  }, { threshold: 0.2 });
  
  timelineObserver.observe(timeline);
}

animateTimeline();

// Enhanced Scroll Spy - Active Navigation Highlighting
function highlightActiveSection() {
  let current = '';
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY;
  const offset = 100; // Navbar height offset
  
  // Find which section is currently in viewport
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const sectionId = section.getAttribute('id');
    
    // Check if section is in viewport (with offset for navbar height)
    if (scrollY >= sectionTop - offset && scrollY < sectionTop + sectionHeight - offset) {
      current = sectionId;
    }
  });
  
  // Handle edge case: when at very top, highlight home
  if (scrollY < 100) {
    current = 'home';
  }
  
  // Update active class on navigation links
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    if (href === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// Add scroll event listener for active section highlighting
window.addEventListener('scroll', highlightActiveSection);

// Call on page load to set initial active state  
document.addEventListener('DOMContentLoaded', () => {
  highlightActiveSection();
  updateScrollProgress();
  
  // Add stagger animation to buttons on page load
  const heroButtons = document.querySelectorAll('.hero-buttons .btn');
  heroButtons.forEach((btn, index) => {
    btn.style.opacity = '0';
    btn.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      btn.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    }, 800 + (index * 150));
  });
});

// Reduced motion support
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Disable complex animations
  document.querySelectorAll('.particle, .floating-shape, .float-shape').forEach(el => {
    el.style.animation = 'none';
  });
}

// Soft skill tags hover animation
const softSkillTags = document.querySelectorAll('.soft-skill-tag');
softSkillTags.forEach(tag => {
  tag.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-4px) scale(1.05)';
  });
  
  tag.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// Project card enhanced interactions
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.willChange = 'transform';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.willChange = 'auto';
  });
});

// Certification badge flip effect
const certBadges = document.querySelectorAll('.certification-badge');
certBadges.forEach(badge => {
  badge.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-8px) scale(1.05) rotateY(5deg)';
  });
  
  badge.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// Initialize scroll progress on load
updateScrollProgress();

// Add smooth reveal for sections on load
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  
  // Trigger floating animations for about section shapes
  const floatShapes = document.querySelectorAll('.float-shape');
  floatShapes.forEach((shape, index) => {
    shape.style.animationDelay = `${index * 0.5}s`;
  });
  
  // Add shimmer effect to image border on scroll into view
  const aboutSection = document.querySelector('.about-section');
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const wrapper = entry.target.querySelector('.about-image-wrapper');
        if (wrapper) {
          wrapper.classList.add('visible-animated');
        }
      }
    });
  }, { threshold: 0.3 });
  
  if (aboutSection) {
    aboutObserver.observe(aboutSection);
  }
});

// Add special interaction for about image - click to pause/resume animations
if (aboutImageWrapper) {
  let animationsPaused = false;
  
  aboutImageWrapper.addEventListener('click', () => {
    animationsPaused = !animationsPaused;
    const container = aboutImageWrapper.parentElement;
    
    if (animationsPaused) {
      aboutImageWrapper.style.animationPlayState = 'paused';
      container.querySelectorAll('.float-shape, .glow-ring, .about-blob-bg').forEach(el => {
        el.style.animationPlayState = 'paused';
      });
    } else {
      aboutImageWrapper.style.animationPlayState = 'running';
      container.querySelectorAll('.float-shape, .glow-ring, .about-blob-bg').forEach(el => {
        el.style.animationPlayState = 'running';
      });
    }
  });
}