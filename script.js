/**
 * EduMentor - Core Logic
 * - Theme Management (Dark/Light)
 * - Navigation Styling on Scroll
 * - Scroll-reveal Animations
 * - Dynamic Mentor Rendering & Filtering
 * - Form Validations & Modals
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Page Loader Dismissal ---
    const loader = document.getElementById('page-loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 600);
        });
    }

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                if (mobileBtn.querySelector('i')) {
                    mobileBtn.querySelector('i').classList.add('fa-bars');
                    mobileBtn.querySelector('i').classList.remove('fa-times');
                }
            });
        });
    }

    // --- Core Initializations ---
    initTheme();
    initScrollNavbar();
    initRevealAnimations();
    initCounters();
    initTestimonials();

    // Page specific initializations
    if (document.getElementById('mentor-grid')) initMentors();
    if (document.getElementById('bookingForm')) initBooking();
    if (document.getElementById('contactForm')) initContact();
});

/**
 * Theme Management
 */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle?.querySelector('i');

    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        if (icon) icon.className = 'fas fa-sun';
    }

    themeToggle?.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    });
}

/**
 * Navbar Styling on Scroll
 */
function initScrollNavbar() {
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * Reveal Animations on Scroll
 */
function initRevealAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/**
 * Animated Stats Counter
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCount = () => {
                    current += step;
                    if (current < target) {
                        counter.innerText = Math.floor(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 1 });

    counters.forEach(c => observer.observe(c));
}

/**
 * Testimonial Slider
 */
function initTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial-item');
    if (!testimonials.length) return;

    let current = 0;
    setInterval(() => {
        testimonials[current].classList.remove('active');
        current = (current + 1) % testimonials.length;
        testimonials[current].classList.add('active');
    }, 5000);
}

/**
 * Mentor Data & Logic
 */
const mentorData = [
    {
        id: 1,
        name: "Dr. Elena Rodriguez",
        industry: "Software Engineering",
        experience: "Senior Staff Engineer @ Google",
        bio: "Specializing in distributed systems and AI infrastructure. Elena has mentored over 100 students entering Big Tech.",
        expertise: ["Cloud Native", "System Design", "Career Strategy"],
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 2,
        name: "Marcus Thorne",
        industry: "Finance & Fintech",
        experience: "Investment Analyst @ Goldman Sachs",
        bio: "Expert in market analysis and private equity. Marcus helps students navigate the high-stakes world of investment banking.",
        expertise: ["Financial Modeling", "Portfolio Management", "Networking"],
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 3,
        name: "Sophia Chen",
        industry: "Product Design",
        experience: "Lead Designer @ Airbnb",
        bio: "Passion for human-centric design and accessibility. Sophia bridges the gap between creative vision and functional reality.",
        expertise: ["UX/UI Design", "Design Thinking", "Portfolio Review"],
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 4,
        name: "James Wilson",
        industry: "Data Science",
        experience: "Principal Data Scientist @ Netflix",
        bio: "Specialist in recommendation engines and behavioral analytics. James guides students into the evolving field of ML.",
        expertise: ["Python/R", "Deep Learning", "A/B Testing"],
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
];

function initMentors() {
    const grid = document.getElementById('mentor-grid');
    if (!grid) return;

    const renderMentors = (data) => {
        grid.innerHTML = data.map(m => `
            <div class="card mentor-card reveal">
                <div class="mentor-image-container">
                    <img src="${m.image}" alt="${m.name}" loading="lazy">
                </div>
                <div class="mentor-info">
                    <p class="mentor-industry">${m.industry}</p>
                    <h3 class="mentor-name">${m.name}</h3>
                    <p style="font-size: 0.875rem; color: var(--muted-foreground); margin-bottom: 1rem;">${m.experience}</p>
                    <button class="btn btn-secondary" style="width: 100%;" onclick="openMentorModal(${m.id})">View Profile</button>
                </div>
            </div>
        `).join('');
        initRevealAnimations();
    };

    renderMentors(mentorData);

    // Filter Logic
    const search = document.getElementById('mentorSearch');
    search?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = mentorData.filter(m =>
            m.name.toLowerCase().includes(query) ||
            m.industry.toLowerCase().includes(query) ||
            m.expertise.some(ex => ex.toLowerCase().includes(query))
        );
        renderMentors(filtered);
    });
}

function openMentorModal(id) {
    const mentor = mentorData.find(m => m.id === id);
    if (!mentor) return;

    // Implementation of Modal creation/injection
    const modalHtml = `
        <div id="dynamic-modal" class="modal active" onclick="this.remove()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <span class="close-button" onclick="document.getElementById('dynamic-modal').remove()">&times;</span>
                <div style="display: flex; gap: 2rem; align-items: flex-start;">
                    <img src="${mentor.image}" style="width: 180px; border-radius: var(--radius);">
                    <div style="text-align: left;">
                        <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">${mentor.name}</h2>
                        <p style="color: var(--primary); font-weight: 700;">${mentor.experience}</p>
                        <p style="margin: 1.5rem 0; color: var(--muted-foreground);">${mentor.bio}</p>
                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                            ${mentor.expertise.map(ex => `<span style="padding: 0.25rem 0.75rem; background: var(--muted); border-radius: 20px; font-size: 0.75rem;">${ex}</span>`).join('')}
                        </div>
                        <a href="book-session.html?mentorId=${mentor.id}" class="btn btn-primary" style="margin-top: 2rem; width: 100%;">Schedule Free Session</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

/**
 * Page-Specific Logic
 */
function initBooking() {
    const form = document.getElementById('bookingForm');
    const select = document.getElementById('mentorSelect');

    // Pre-select mentor from URL
    const urlParams = new URLSearchParams(window.location.search);
    const mentorId = urlParams.get('mentorId');
    if (mentorId && select) {
        select.value = mentorId;
    }

    form?.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show a more professional success state
        const successHtml = `
            <div class="card reveal active" style="text-align: center; padding: 4rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--secondary); margin-bottom: 2rem;"></i>
                <h2>Request Received!</h2>
                <p style="margin: 1rem 0; color: var(--muted-foreground);">We've sent your request to the mentor. You'll receive an email confirmation shortly.</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: 1rem;">Back to Home</a>
            </div>
        `;
        form.parentElement.innerHTML = successHtml;
    });
}

function initContact() {
    const form = document.getElementById('contactForm');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message sent! Our team will respond within 24 hours.');
        form.reset();
    });
}

/**
 * Matchmaker Quiz Logic
 */
function openMatchmaker() {
    document.getElementById('matchmaker-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMatchmaker() {
    document.getElementById('matchmaker-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
    // Reset quiz
    setTimeout(() => {
        document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
        document.querySelector('.quiz-step[data-step="1"]').classList.add('active');
    }, 400);
}

function nextQuizStep(currentStep, value) {
    const steps = document.querySelectorAll('.quiz-step');
    steps.forEach(s => s.classList.remove('active'));

    if (currentStep === 1) {
        window.quizInterest = value;
        document.querySelector('.quiz-step[data-step="2"]').classList.add('active');
    } else if (currentStep === 2) {
        document.querySelector('.quiz-step[data-step="loading"]').classList.add('active');

        // Simulate "AI" matching
        setTimeout(() => {
            steps.forEach(s => s.classList.remove('active'));
            document.querySelector('.quiz-step[data-step="result"]').classList.add('active');
            showQuizResult();
        }, 1500);
    }
}

function showQuizResult() {
    const interest = window.quizInterest;
    let matchedMentor = mentorData[0]; // Default

    if (interest === 'Tech') matchedMentor = mentorData.find(m => m.industry.includes('Software')) || mentorData[0];
    if (interest === 'Design') matchedMentor = mentorData.find(m => m.industry.includes('Design')) || mentorData[2];
    if (interest === 'Finance') matchedMentor = mentorData.find(m => m.industry.includes('Finance')) || mentorData[1];

    const resultContent = document.getElementById('quiz-result-content');
    resultContent.innerHTML = `
        <div class="result-wrapper">
            <div class="result-image">
                <img src="${matchedMentor.image}" alt="${matchedMentor.name}">
            </div>
            <h2 style="margin-bottom: 0.5rem;">Perfect Match!</h2>
            <p style="color: var(--muted-foreground); margin-bottom: 2rem; padding: 0 1rem;">Based on your goals, <strong>${matchedMentor.name}</strong> is the best expert to guide you.</p>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-direction: column;">
                <a href="book-session.html?mentorId=${matchedMentor.id}" class="btn btn-primary" style="width: 100%;">Schedule Your Session</a>
                <button onclick="closeMatchmaker()" class="btn btn-secondary" style="width: 100%; border: none; background: none; font-size: 0.85rem;">Not what I'm looking for? Try again</button>
            </div>
        </div>
    `;
}

/**
 * Toast Notification System
 */
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';

    toast.innerHTML = `
        <i class="fas ${icon}" style="color: var(--primary);"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Live Activity Simulator
const activityUsers = ["Aarav", "Priya", "Liam", "Sophia", "Noah", "Emma", "Chen", "Fatima"];
const activityActions = ["booked a session with", "downloaded resources from", "is chatting with", "joined the waitlist for"];

function startLiveActivity() {
    const container = document.getElementById('activity-ticker');
    if (!container) return;

    setInterval(() => {
        const user = activityUsers[Math.floor(Math.random() * activityUsers.length)];
        const action = activityActions[Math.floor(Math.random() * activityActions.length)];
        const mentor = mentorData[Math.floor(Math.random() * mentorData.length)].name;

        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="pulse-dot"></div>
            <span><strong>${user}</strong> ${action} <strong>${mentor}</strong></span>
        `;
        container.appendChild(item);

        setTimeout(() => item.remove(), 4500);
    }, 8000);
}

// Hero Parallax Effect
const hero = document.querySelector('.hero-banner');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const icons = hero.querySelectorAll('.floating-icon');
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;

        icons.forEach((icon, index) => {
            const depth = (index + 1) * 0.5;
            icon.style.transform = `translate(${x * depth}px, ${y * depth}px) rotate(${x}deg)`;
        });
    });
}

// Initialize All Advanced Features
document.addEventListener('DOMContentLoaded', () => {
    // 1. Start Activity Ticker
    startLiveActivity();

    // 2. Setup FAQ Accordions
    document.querySelectorAll('.faq-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
        });
    });

    // 3. System Welcome Toast
    setTimeout(() => {
        showToast("Welcome to EduMentor! Need help? Try our new Matchmaker.");
    }, 2000);

    // 4. Dev Branding
    console.log("%c EduMentor Engine v2.0 Started Successfully ", "background: #4f46e5; color: white; border-radius: 4px; padding: 4px; font-weight: bold;");
});

// Expand Mentor Data for better Matchmaking
mentorData.push(
    {
        id: 5,
        name: "Satoshi Nakamoto",
        industry: "Blockchain & Cryptography",
        experience: "Visionary @ Bitcoin",
        bio: "Expert in decentralized protocols and privacy. Satoshi guides students into the world of Web3 and secure systems.",
        expertise: ["Blockchain", "Security", "Consensus"],
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 6,
        name: "Emily Watson",
        industry: "Human Resources",
        experience: "Talent Partner @ Meta",
        bio: "Specialist in hiring pipelines for Big Tech. Emily knows exactly what recruiters look for in a junior candidate.",
        expertise: ["Mock Interviews", "Salary Negotiation", "Resume Storytelling"],
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
    }
);
// --- CRAZY INTERACTIVITY ENGINE ---

// 1. Magic Cursor & Mesh Movement
const cursor = document.getElementById('magic-cursor');
const mesh = document.getElementById('mesh-bg');

document.addEventListener('mousemove', (e) => {
    // Cursor movement
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }

    // Subtle mesh background movement
    if (mesh) {
        const xPos = (e.clientX / window.innerWidth) * 100;
        const yPos = (e.clientY / window.innerHeight) * 100;
        mesh.style.background = `
            radial-gradient(circle at ${xPos}% ${yPos}%, rgba(99, 102, 241, 0.08), transparent 60%),
            radial-gradient(circle at ${100 - xPos}% ${100 - yPos}%, rgba(16, 185, 129, 0.08), transparent 60%)
        `;
    }

    // Interactive hover states for cursor
    if (e.target.closest('a') || e.target.closest('button')) {
        cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        cursor.style.background = 'white';
    } else {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.background = 'var(--primary)';
    }
});

// 2. 3D Card Tilt Expansion
function handleCardTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
}

function resetCardTilt(e) {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
}

document.querySelectorAll('.card-3d').forEach(card => {
    card.addEventListener('mousemove', handleCardTilt);
    card.addEventListener('mouseleave', resetCardTilt);
});

// 3. Logic for interactive ripple on click
document.addEventListener('mousedown', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
});
