/* ==========================================================================
   BCA 1st-Year Student Portfolio - Vanilla JavaScript
   Beginner-friendly, cleanly structured, and well-commented.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ----------------------------------------------------------------------
       1. RESPONSIVE HAMBURGER NAVIGATION
       ---------------------------------------------------------------------- */
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        hamburger.setAttribute("aria-expanded", isOpen);
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });

    /* ----------------------------------------------------------------------
       2. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL
       ---------------------------------------------------------------------- */
    const sections = document.querySelectorAll("section[id]");

    function highlightActiveNav() {
        const scrollPosition = window.scrollY + 130;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", highlightActiveNav);

    /* ----------------------------------------------------------------------
       3. HERO TYPING ANIMATION
       ---------------------------------------------------------------------- */
    const typingElement = document.getElementById("typing-text");
    const phrases = [
        "Aspiring Software Developer",
        "Programming Enthusiast",
        "Problem Solver",
        "Continuous Learner"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = isDeleting ? 50 : 95;

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 1600; // Pause at the end of a phrase
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 350;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    /* ----------------------------------------------------------------------
       4. DARK / LIGHT MODE TOGGLE (Saved in LocalStorage)
       ---------------------------------------------------------------------- */
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");

    // Check saved user preference
    if (localStorage.getItem("portfolio-theme") === "light") {
        document.body.classList.add("light-mode");
        themeIcon.textContent = "🌙";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        themeIcon.textContent = isLight ? "🌙" : "☀️";
        localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    });

    /* ----------------------------------------------------------------------
       5. SCROLL-BASED REVEAL ANIMATIONS
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ----------------------------------------------------------------------
       6. BACK-TO-TOP BUTTON
       ---------------------------------------------------------------------- */
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ----------------------------------------------------------------------
       7. EDITABLE TECHNICAL SKILLS (Add / Remove Technologies)
       ---------------------------------------------------------------------- */
    const skillsSection = document.getElementById("skills");
    const toggleEditSkillsBtn = document.getElementById("toggle-edit-skills");
    const resetSkillsBtn = document.getElementById("reset-skills");
    const addSkillForm = document.getElementById("add-skill-form");

    // Save initial HTML of the skills grid so the student can reset anytime
    const skillsGrid = document.querySelector(".skills-grid");
    const defaultSkillsHTML = skillsGrid.innerHTML;

    toggleEditSkillsBtn.addEventListener("click", () => {
        const isEditing = skillsSection.classList.toggle("edit-mode");
        toggleEditSkillsBtn.textContent = isEditing ? "Done Editing" : "Edit Skills";
        addSkillForm.classList.toggle("hidden", !isEditing);
        resetSkillsBtn.classList.toggle("hidden", !isEditing);
    });

    // Remove a skill item using event delegation
    skillsGrid.addEventListener("click", (event) => {
        if (event.target.classList.contains("remove-skill-btn")) {
            const skillItem = event.target.closest(".skill-item");
            skillItem.remove();
        }
    });

    // Add a new skill item
    addSkillForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.getElementById("new-skill-name");
        const categorySelect = document.getElementById("new-skill-category");
        const levelSelect = document.getElementById("new-skill-level");

        const skillName = nameInput.value.trim();
        if (!skillName) return;

        const targetList = document.querySelector(`.skill-list[data-category="${categorySelect.value}"]`);
        const widthMap = {
            "Currently Learning": "40%",
            "Beginner": "60%",
            "Intermediate": "80%"
        };

        const li = document.createElement("li");
        li.className = "skill-item";
        li.innerHTML = `
            <div class="skill-info">
                <span class="skill-name"></span>
                <span class="skill-badge"></span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width: ${widthMap[levelSelect.value]};"></div></div>
            <button type="button" class="remove-skill-btn" title="Remove skill">&times;</button>
        `;
        li.querySelector(".skill-name").textContent = skillName;
        li.querySelector(".skill-badge").textContent = levelSelect.value;

        targetList.appendChild(li);
        nameInput.value = "";
    });

    // Reset skills back to original defaults
    resetSkillsBtn.addEventListener("click", () => {
        skillsGrid.innerHTML = defaultSkillsHTML;
    });

    /* ----------------------------------------------------------------------
       8. ACHIEVEMENTS CATEGORY FILTERING
       ---------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const achievementCards = document.querySelectorAll(".achievement-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Update active tab styling
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const selectedCategory = button.getAttribute("data-filter");

            achievementCards.forEach(card => {
                const cardCategory = card.getAttribute("data-category");
                if (selectedCategory === "all" || cardCategory === selectedCategory) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    /* ----------------------------------------------------------------------
       9. CERTIFICATE & PROOF PREVIEW MODAL INTERACTION
       ---------------------------------------------------------------------- */
    const proofModal = document.getElementById("proof-modal");
    const modalClose = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalOrg = document.getElementById("modal-org");
    const modalDate = document.getElementById("modal-date");
    const modalDesc = document.getElementById("modal-desc");

    document.querySelectorAll(".view-proof-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            modalTitle.textContent = btn.getAttribute("data-title");
            modalOrg.textContent = btn.getAttribute("data-org");
            modalDate.textContent = `Date / Term: ${btn.getAttribute("data-date")}`;
            modalDesc.textContent = btn.getAttribute("data-desc");
            proofModal.classList.add("open");
        });
    });

    modalClose.addEventListener("click", () => {
        proofModal.classList.remove("open");
    });

    // Close modal when clicking outside the dialog box
    proofModal.addEventListener("click", (event) => {
        if (event.target === proofModal) {
            proofModal.classList.remove("open");
        }
    });

    // Helpful prompt for placeholder resume & project demo links
    const resumeBtn = document.getElementById("resume-btn");
    resumeBtn.addEventListener("click", (event) => {
        if (resumeBtn.getAttribute("href") === "#") {
            event.preventDefault();
            alert("Placeholder Action: Add your resume PDF inside the 'assets/' folder and update the href attribute in index.html (e.g., href='assets/resume.pdf').");
        }
    });

    document.querySelectorAll(".demo-placeholder-btn").forEach(btn => {
        btn.addEventListener("click", (event) => {
            event.preventDefault();
            const projectName = btn.getAttribute("data-project");
            alert(`Live Demo Placeholder for "${projectName}": Host your project on GitHub Pages and replace '#' with your live URL.`);
        });
    });

    /* ----------------------------------------------------------------------
       10. CONTACT FORM CLIENT-SIDE VALIDATION
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        let isValid = true;

        // Helper to show/clear errors
        function setError(input, errorId, msg) {
            document.getElementById(errorId).textContent = msg;
            if (msg) isValid = false;
        }

        // Validate Name
        if (name.value.trim().length < 2) {
            setError(name, "name-error", "Please enter your name (at least 2 characters).");
        } else {
            setError(name, "name-error", "");
        }

        // Validate Email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            setError(email, "email-error", "Please enter a valid email address.");
        } else {
            setError(email, "email-error", "");
        }

        // Validate Subject
        if (subject.value.trim().length < 3) {
            setError(subject, "subject-error", "Please enter a subject (at least 3 characters).");
        } else {
            setError(subject, "subject-error", "");
        }

        // Validate Message
        if (message.value.trim().length < 10) {
            setError(message, "message-error", "Please enter a message of at least 10 characters.");
        } else {
            setError(message, "message-error", "");
        }

        // Honest front-end confirmation (since there is no backend server)
        if (isValid) {
            formFeedback.classList.remove("hidden");
            formFeedback.innerHTML = `
                <strong>Validation Passed!</strong> Thank you, <em>${name.value.trim()}</em>. 
                Because this is a static frontend portfolio without a backend server, please click 
                <a href="mailto:your.email@example.com?subject=${encodeURIComponent(subject.value.trim())}&body=${encodeURIComponent(message.value.trim())}" style="color: var(--accent-primary); text-decoration: underline;">here to open your email app</a> 
                to send this message directly.
            `;
            contactForm.reset();
        } else {
            formFeedback.classList.add("hidden");
        }
    });

    // Update copyright year automatically
    document.getElementById("current-year").textContent = new Date().getFullYear();
});