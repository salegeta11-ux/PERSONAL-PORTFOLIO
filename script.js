// Mobile menu
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn && navLinks) {
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
}

// Download CV
const downloadBtn = document.getElementById('downloadCV');
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    const cvContent = `SALEGETA MOKYALEW
Web Designer & Full Stack Developer

EXPERIENCE: apparent 2 months

SKILLS
- Web Design
- Frontend Development
- UI/UX Design
- HTML, CSS, JavaScript, React, Python

CONTACT
Email: salegeta11@gmail.com
Phone: +251944474991`;

    const blob = new Blob([cvContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Salegeta_Mokyalew_CV.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

// More About Me button - scrolls to skills section
const moreBtn = document.getElementById('moreAboutBtn');
if (moreBtn) {
  moreBtn.addEventListener('click', () => {
    document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
  });
}

// Smooth scroll for navigation
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId && targetId !== '#') {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Contact form handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !subject || !message) {
      formStatus.innerHTML = '<p style="color: #ff4444;">Please fill all fields.</p>';
      return;
    }
    
    const mailtoLink = `mailto:salegeta11@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    window.location.href = mailtoLink;
    
    formStatus.innerHTML = '<p style="color: #00d4ff;">Opening your email client... I will respond within 24 hours.</p>';
    contactForm.reset();
    
    setTimeout(() => {
      formStatus.innerHTML = '';
    }, 5000);
  });
}

// Active navigation highlight on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  const scrollPosition = window.scrollY + 150;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    const href = item.getAttribute('href').substring(1);
    if (href === current) {
      item.style.color = '#00d4ff';
    } else {
      item.style.color = '';
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);