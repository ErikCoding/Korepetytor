// Navigation scroll effect
const nav = document.querySelector(".nav")
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    nav.classList.add("scrolled")
  } else {
    nav.classList.remove("scrolled")
  }
})

// Mobile menu toggle
const mobileToggle = document.querySelector("[data-mobile-toggle]")
const navMenu = document.querySelector(".nav-menu")

if (mobileToggle) {
  mobileToggle.addEventListener("click", () => {
    mobileToggle.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  // Close menu when clicking on a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileToggle.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Counter animation
function animateCounter(element, target) {
  let current = 0
  const increment = target / 50
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.ceil(current)
    }
  }, 30)
}

// Intersection Observer for reveal animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed")

        // Animate counters
        if (entry.target.hasAttribute("data-count")) {
          const target = Number.parseInt(entry.target.getAttribute("data-count"))
          animateCounter(entry.target, target)
        }
      }
    })
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  },
)

document.querySelectorAll("[data-reveal]").forEach((el) => {
  revealObserver.observe(el)
})

// Floating animations with mouse parallax
document.querySelectorAll("[data-float]").forEach((panel, index) => {
  const speed = (index + 1) * 0.02

  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30 * speed
    const y = (e.clientY / window.innerHeight - 0.5) * 30 * speed
    panel.style.transform = `translate(${x}px, ${y}px)`
  })
})

// Tilt effect on cards
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`

    // Update mouse position for gradient effect
    const mouseX = (x / rect.width) * 100
    const mouseY = (y / rect.height) * 100
    card.style.setProperty("--mouse-x", `${mouseX}%`)
    card.style.setProperty("--mouse-y", `${mouseY}%`)
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = ""
  })
})

// Testimonials carousel
const carousel = document.querySelector("[data-carousel]")
if (carousel) {
  const track = carousel.querySelector("[data-carousel-track]")
  const prevBtn = document.querySelector("[data-carousel-prev]")
  const nextBtn = document.querySelector("[data-carousel-next]")
  const items = track.querySelectorAll(".testimonial-item")

  let currentIndex = 0
  const itemsToShow = window.innerWidth > 968 ? 3 : 1
  const maxIndex = Math.max(0, items.length - itemsToShow)

  function updateCarousel() {
    const itemWidth = items[0].offsetWidth
    const gap = 32 // 2rem
    const offset = -(currentIndex * (itemWidth + gap))
    track.style.transform = `translateX(${offset}px)`
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentIndex = Math.max(0, currentIndex - 1)
      updateCarousel()
    })
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = Math.min(maxIndex, currentIndex + 1)
      updateCarousel()
    })
  }

  // Update on resize
  window.addEventListener("resize", () => {
    updateCarousel()
  })
}

// Form handling
const contactForm = document.querySelector(".contact-form")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = Object.fromEntries(formData)

    console.log("Form submitted:", data)

    // Show success message
    alert("Dziękuję za wiadomość! Odezwę się wkrótce.")
    contactForm.reset()
  })
}

// Hide scroll indicator on scroll
const scrollIndicator = document.querySelector("[data-scroll-indicator]")
if (scrollIndicator) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      scrollIndicator.style.opacity = "0"
      scrollIndicator.style.pointerEvents = "none"
    } else {
      scrollIndicator.style.opacity = "1"
      scrollIndicator.style.pointerEvents = "all"
    }
  })
}

// Initialize progress rings
document.querySelectorAll(".progress-ring").forEach((ring) => {
  const circle = ring.querySelector(".progress-value")
  if (circle) {
    const progress = circle.style.getPropertyValue("--progress")
    // Trigger animation
    setTimeout(() => {
      circle.style.strokeDashoffset = `calc(163 - (163 * ${progress}) / 100)`
    }, 500)
  }
})
