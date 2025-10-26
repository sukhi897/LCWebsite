/* js/scripts.js */

// Theme Toggle Logic
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

// Function to set the theme
const setTheme = (isDark) => {
  if (isDark) {
    body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
  updateThemeIcon(isDark);
};

// Function to update the theme icon
const updateThemeIcon = (isDark) => {
  const icon = themeToggle.querySelector('i');
  icon.classList.toggle('fa-moon', !isDark);
  icon.classList.toggle('fa-sun', isDark);
};

// Event listener for theme toggle
themeToggle.addEventListener('click', () => {
  const isDark = body.getAttribute('data-theme') === 'dark';
  setTheme(!isDark);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  setTheme(true);
} else {
  setTheme(false);
}

// Scroll Animations (if needed on all pages)
const sections = document.querySelectorAll('.about, .services, .contact');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  observer.observe(section);
});

// Contact Form Submission (moved from contact.html)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const submitButton = e.target.querySelector('button[type="submit"]');
      submitButton.textContent = 'Sending...'; // change button text
      submitButton.disabled = true; // disable the button

      const response = await fetch(e.target.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "green";
        e.target.reset(); // Clear the form
      } else {
        formStatus.textContent = "Failed to send message. Please try again.";
        formStatus.style.color = "red";
      }
    } catch (error) {
      console.error("Error:", error);
      formStatus.textContent = "An error occurred. Please try again.";
      formStatus.style.color = "red";
    } finally {
      const submitButton = e.target.querySelector('button[type="submit"]');
      submitButton.textContent = 'Send Message'; // restore button text
      submitButton.disabled = false; // enable the button
    }
  });
}

// Principle Card Expansion (somatic-healing.html)
const principleCards = document.querySelectorAll('.principle-card');

principleCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
  });
});
