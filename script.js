// Custom site interactions
//
// This script handles the featured work slider, section reveal
// animations, the interactive projects carousel, the global scroll
// progress bar and horizontal scroll behaviour for the hero and
// services section.  All logic is enclosed in a DOMContentLoaded
// callback to ensure the DOM is ready before querying elements.

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------
   * Featured Work Slider
   * --------------------------------------------------
   * A simple slider that cycles through featured projects.  The
   * slider translates the inner container along the X axis.  Both
   * manual navigation via previous/next buttons and automatic
   * cycling every few seconds are supported.
   */
  const slider = document.getElementById('workSlider');
  if (slider) {
    const slides = slider.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentIndex = 0;
    function updateSlider() {
      slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
    prevBtn?.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider();
    });
    nextBtn?.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    });
    // Auto cycle
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    }, 7000);
  }

  /* --------------------------------------------------
   * Section Reveal Animations
   * --------------------------------------------------
   * Fade and slide sections into view when they enter the viewport.
   * Sections with class 'horizontal' are marked visible immediately
   * to avoid unwanted vertical translation.
   */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('section').forEach(section => {
    if (!section.classList.contains('horizontal')) {
      observer.observe(section);
    } else {
      section.classList.add('visible');
    }
  });

  /* --------------------------------------------------
   * Projects Showcase Carousel
   * --------------------------------------------------
   * The projects section displays one project at a time.  The user
   * can scroll up/down within the section to cycle through the
   * projects.  A ring indicator rotates with each project and the
   * current project number updates.  A custom cursor appears when
   * hovering over the section.
   */
  const projectsSection = document.querySelector('.projects');
  if (projectsSection) {
    const projectSlides = projectsSection.querySelectorAll('.project-slide');
    const totalProjects = projectSlides.length;
    let projectIndex = 0;
    let isScrollingProjects = false;
    // Display the specified project
    function showProject(idx) {
      projectSlides.forEach((slide, i) => {
        if (i === idx) {
          slide.classList.add('active');
          const ring = slide.querySelector('.project-ring');
          if (ring) {
            ring.style.transform = `rotate(${idx * 90}deg)`;
          }
          const counter = slide.querySelector('.project-counter .current');
          if (counter) counter.textContent = String(idx + 1).padStart(2, '0');
        } else {
          slide.classList.remove('active');
        }
      });
    }
    // Initialise with the first project active
    showProject(projectIndex);
    // Scroll to change projects
    projectsSection.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (isScrollingProjects) return;
      isScrollingProjects = true;
      const delta = e.deltaY;
      if (delta > 0) {
        projectIndex = Math.min(projectIndex + 1, totalProjects - 1);
      } else {
        projectIndex = Math.max(projectIndex - 1, 0);
      }
      showProject(projectIndex);
      setTimeout(() => {
        isScrollingProjects = false;
      }, 700);
    }, { passive: false });
    // Custom cursor
    const cursor = document.getElementById('projectsCursor');
    projectsSection.addEventListener('mousemove', (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (cursor) {
        cursor.style.opacity = '1';
        cursor.style.transform = `translate(${x}px, ${y}px)`;
      }
    });
    projectsSection.addEventListener('mouseenter', () => {
      if (cursor) cursor.style.opacity = '1';
    });
    projectsSection.addEventListener('mouseleave', () => {
      if (cursor) cursor.style.opacity = '0';
    });
  }

  /* --------------------------------------------------
   * Global Scroll Handling
   * --------------------------------------------------
   * Two behaviours: update the page progress bar and animate the
   * horizontal scroll for the hero and services section.  The
   * horizontal section height is set dynamically based on the
   * number of slides so the vertical scroll distance matches the
   * desired horizontal translation distance.
   */
  const progressBar = document.querySelector('.progress-bar .progress');
  const horizontalSection = document.querySelector('.horizontal');
  const horizontalInner = horizontalSection ? horizontalSection.querySelector('.horizontal-inner') : null;
  const slideCount = horizontalInner ? horizontalInner.children.length : 0;
  if (horizontalSection && horizontalInner && slideCount > 0) {
    horizontalSection.style.height = `${slideCount * 100}vh`;
    horizontalInner.style.width = `${slideCount * 100}vw`;
  }
  window.addEventListener('scroll', () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    const progressPercent = scrollableHeight > 0 ? (scrolled / scrollableHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${progressPercent}%`;
    }
    if (horizontalSection && horizontalInner && slideCount > 0) {
      const sectionTop = horizontalSection.offsetTop;
      const maxScroll = horizontalSection.offsetHeight - window.innerHeight;
      const rawScroll = window.pageYOffset - sectionTop;
      const scrollPos = Math.min(Math.max(rawScroll, 0), maxScroll);
      const progress = maxScroll > 0 ? (scrollPos / maxScroll) : 0;
      horizontalInner.style.transform = `translateX(-${progress * (slideCount - 1) * 100}vw)`;
    }
  });
});
