// Navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

// Handle navigation
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetPage = link.getAttribute('data-page');

    // Update active nav link
    navLinks.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');

    // Show target page
    pages.forEach((page) => page.classList.remove('active'));
    document.getElementById(targetPage).classList.add('active');

    // Close mobile menu
    navMenu.classList.remove('active');
  });
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Welcome message functionality
function updateWelcome() {
  const nameInput = document.getElementById('nameInput');
  const welcomeMessage = document.getElementById('welcomeMessage');
  const name = nameInput.value.trim();

  if (name) {
    welcomeMessage.textContent = `Hi ${name}, Welcome To Website`;
  } else {
    welcomeMessage.textContent = 'Hi Guest, Welcome To Website';
  }
}

// Form validation and submission
const contactForm = document.getElementById('contactForm');
const formResult = document.getElementById('formResult');
const resultContent = document.getElementById('resultContent');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Clear previous errors
  clearErrors();

  // Get form data
  const formData = new FormData(contactForm);
  const data = {};
  let isValid = true;

  // Validate and collect data
  data.name = formData.get('name').trim();
  data.email = formData.get('email').trim();
  data.phone = formData.get('phone').trim();
  data.gender = formData.get('gender');
  data.message = formData.get('message').trim();

  // Validation
  if (!data.name) {
    showError('nameError', 'Name is required');
    isValid = false;
  } else if (data.name.length < 2) {
    showError('nameError', 'Name must be at least 2 characters');
    isValid = false;
  }

  if (!data.email) {
    showError('emailError', 'Email is required');
    isValid = false;
  } else if (!isValidEmail(data.email)) {
    showError('emailError', 'Please enter a valid email address');
    isValid = false;
  }

  if (!data.phone) {
    showError('phoneError', 'Phone number is required');
    isValid = false;
  } else if (!isValidPhone(data.phone)) {
    showError('phoneError', 'Please enter a valid phone number');
    isValid = false;
  }

  if (!data.gender) {
    showError('genderError', 'Please select your gender');
    isValid = false;
  }

  if (!data.message) {
    showError('messageError', 'Message is required');
    isValid = false;
  } else if (data.message.length < 10) {
    showError('messageError', 'Message must be at least 10 characters');
    isValid = false;
  }

  if (isValid) {
    displayFormResult(data);
  }
});

function clearErrors() {
  const errorElements = document.querySelectorAll('.error');
  errorElements.forEach((element) => {
    element.textContent = '';
  });
}

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[0-9\-\(\)\s]{8,}$/;
  return phoneRegex.test(phone);
}

function displayFormResult(data) {
  const currentTime = new Date().toLocaleString();

  resultContent.innerHTML = `
                <div class="result-item">
                    <strong>Current Time:</strong>
                    <span>${currentTime}</span>
                </div>
                <div class="result-item">
                    <strong>Name:</strong>
                    <span>${data.name}</span>
                </div>
                <div class="result-item">
                    <strong>Email:</strong>
                    <span>${data.email}</span>
                </div>
                <div class="result-item">
                    <strong>Phone:</strong>
                    <span>${data.phone}</span>
                </div>
                <div class="result-item">
                    <strong>Gender:</strong>
                    <span>${data.gender}</span>
                </div>
                <div class="result-item">
                    <strong>Message:</strong>
                    <span>${data.message}</span>
                </div>
            `;

  // Show success message
  alert('Form submitted successfully! Check the result panel.');
}

// Auto-update welcome message as user types
document.getElementById('nameInput').addEventListener('input', function () {
  const name = this.value.trim();
  const welcomeMessage = document.getElementById('welcomeMessage');

  if (name) {
    welcomeMessage.textContent = `Hi ${name}, Welcome To Website`;
  } else {
    welcomeMessage.textContent = 'Hi Guest, Welcome To Website';
  }
});
