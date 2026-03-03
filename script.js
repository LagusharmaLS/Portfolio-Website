// Projects Data
const projects = [
    {
        title: "Gas By Gas Distribution System",
        description: "Modern web application for gas distribution management built with Next.js and Node.js.",
        technologies: ["Next.js", "Node.js", "React", "TypeScript"],
        githubUrl: "https://github.com/LagusharmaLS/GAS-BY-GAS.git",
        category: "Web Application",
        featured: true,
        stars: 12,
    },
    {
        title: "Grifindo Toys Employee Management System",
        description: "A comprehensive employee management system built with C# and MySQL for efficient workforce administration.",
        technologies: ["C#", "MySQL", "Windows Forms"],
        githubUrl: "https://github.com/LagusharmaLS/Grifindo-Toys.git",
        category: "Desktop Application",
        featured: true,
        stars: 8,
    },
    {
        title: "Wedding Planner System",
        description: "ASP.NET web application for managing wedding events, bookings, and vendor coordination.",
        technologies: ["ASP.NET", "C#", "SQL Server"],
        githubUrl: "https://github.com/LagusharmaLS/Wedding-Planner.git",
        category: "Web Application",
        featured: true,
        stars: 6,
    },
    {
        title: "BookHeaven POS System",
        description: "Point of sale system for bookstore management with inventory tracking and sales analytics.",
        technologies: ["C#", "MySQL", "Windows Forms"],
        githubUrl: "https://github.com/LagusharmaLS/BookHaven-System.git",
        category: "Desktop Application",
        stars: 5,
    },
    {
        title: "Sales Analysis System",
        description: "Python-based data analysis system for Sampath Food City with comprehensive sales reporting.",
        technologies: ["Python", "Pandas", "Matplotlib", "Data Analysis"],
        githubUrl: "https://github.com/LagusharmaLS/Sampath_Food_City.git",
        category: "Data Analysis",
        stars: 7,
    },
    {
        title: "Grifindo Travels Management",
        description: "Travel management system for booking and managing travel packages and customer information.",
        technologies: ["C#", "MySQL", "Windows Forms"],
        githubUrl: "https://github.com/LagusharmaLS/Grifindo-Travels.git",
        category: "Desktop Application",
        stars: 4,
    },
    {
        title: "Bus Reservation System",
        description: "Java-based application for managing bus ticket bookings and route scheduling.",
        technologies: ["Java", "Swing", "MySQL"],
        githubUrl: "https://github.com/LagusharmaLS/Bus-Booking-System.git",
        category: "Desktop Application",
        stars: 3,
    },
    {
        title: "Wildlife Safari System",
        description: "Figma design for a user-friendly platform managing safari tours and wildlife experiences.",
        technologies: ["Figma", "UI/UX Design", "Prototyping"],
        githubUrl: "https://github.com/LagusharmaLS/Wildlife-Safari.git",
        category: "Design Project",
        stars: 9,
    },
];

// Skills Data
const skillCategories = [
    {
        title: "Programming Languages",
        icon: "💻",
        skills: [
            { name: "C#", level: 90 },
            { name: "Java", level: 85 },
            { name: "Python", level: 80 },
            { name: "JavaScript", level: 88 },
            { name: "TypeScript", level: 82 },
            { name: "PHP", level: 75 },
        ],
    },
    {
        title: "Web Technologies",
        icon: "⚡",
        skills: [
            { name: "React", level: 90 },
            { name: "Next.js", level: 85 },
            { name: "HTML", level: 95 },
            { name: "CSS", level: 90 },
            { name: "Tailwind CSS", level: 88 },
            { name: "Bootstrap", level: 80 },
            { name: "ASP.NET", level: 85 },
        ],
    },
    {
        title: "Database & Backend",
        icon: "🗄️",
        skills: [
            { name: "MySQL", level: 85 },
            { name: "SQL Server", level: 80 },
            { name: "Node.js", level: 78 },
            { name: "RESTful APIs", level: 82 },
        ],
    },
    {
        title: "Design & Creative",
        icon: "🎨",
        skills: [
            { name: "Figma", level: 88 },
            { name: "Canva", level: 92 },
            { name: "UI/UX Design", level: 85 },
            { name: "Poster Design", level: 90 },
        ],
    },
    {
        title: "Development Tools",
        icon: "⚙️",
        skills: [
            { name: "GitHub", level: 90 },
            { name: "Visual Studio", level: 88 },
            { name: "VS Code", level: 95 },
            { name: "Android Studio", level: 75 },
            { name: "PyCharm", level: 80 },
        ],
    },
    {
        title: "Soft Skills",
        icon: "🧠",
        skills: [
            { name: "Problem Solving", level: 90 },
            { name: "System Design", level: 82 },
            { name: "Data Analysis", level: 78 },
            { name: "Team Collaboration", level: 85 },
        ],
    },
];

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Load saved theme preference
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Navigation Links
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Render Projects
function renderProjects(filter = 'all') {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = '';

    const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter);

    filteredProjects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.style.animationDelay = `${index * 0.1}s`;
        projectCard.innerHTML = `
            <div class="project-badge">${project.category}</div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                ⚙️ View Code
            </a>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// Filter Buttons
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
    });
});

// Render Skills
function renderSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    skillsGrid.innerHTML = '';

    skillCategories.forEach((category, categoryIndex) => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.style.animationDelay = `${categoryIndex * 0.15}s`;
        skillCard.innerHTML = `
            <div class="skill-header">
                <div class="skill-icon">${category.icon}</div>
                <h3 class="skill-title">${category.title}</h3>
            </div>
            <div class="skill-items">
                ${category.skills.map(skill => `
                    <div class="skill-item">
                        <div class="skill-name">
                            <span class="skill-label">${skill.name}</span>
                            <span class="skill-percentage">${skill.level}%</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" style="width: 0%;" data-width="${skill.level}"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        skillsGrid.appendChild(skillCard);
    });

    // Animate skill bars on scroll
    observeElements('.skill-progress');
}

// Observe Elements for Animation
function observeElements(selector) {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// Contact Form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Create mailto link
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    window.location.href = `mailto:lagutharans@gmail.com?subject=${subject}&body=${body}`;
    
    // Reset form
    contactForm.reset();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderSkills();
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 60;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
