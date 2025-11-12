// Menu Tab Functionality
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn")
  const menuCategories = document.querySelectorAll(".menu-category")

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const category = this.getAttribute("data-category")

      // Remove active class from all buttons
      tabButtons.forEach((btn) => btn.classList.remove("active"))

      // Add active class to clicked button
      this.classList.add("active")

      // Hide all categories
      menuCategories.forEach((cat) => cat.classList.remove("active"))

      // Show selected category
      const selectedCategory = document.querySelector(`.menu-category[data-category="${category}"]`)
      if (selectedCategory) {
        selectedCategory.classList.add("active")
      }
    })
  })

  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]')

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      if (targetId === "#") return

      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const headerOffset = 80
        const elementPosition = targetSection.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Header scroll effect
  let lastScroll = 0
  const header = document.querySelector(".header")

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      header.style.boxShadow = "0 4px 12px rgba(44, 24, 16, 0.15)"
    } else {
      header.style.boxShadow = "0 1px 3px rgba(44, 24, 16, 0.1)"
    }

    lastScroll = currentScroll
  })

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe menu items for staggered animation
  const menuItems = document.querySelectorAll(".menu-item")
  menuItems.forEach((item, index) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(20px)"
    item.style.transition = `opacity 0.5s ease ${index * 0.05}s, transform 0.5s ease ${index * 0.05}s`
    observer.observe(item)
  })

  // WhatsApp button pulse animation
  const whatsappButton = document.querySelector(".whatsapp-button")

  setInterval(() => {
    whatsappButton.style.transform = "scale(1.1)"
    setTimeout(() => {
      whatsappButton.style.transform = "scale(1)"
    }, 200)
  }, 3000)
})
