
const typingElement = document.getElementById("typing");

const words = [
    "BSIT Student",
    "Future Web Developer",
    "Aspiring Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}




// SUNSET SCROLL REVEAL

const sections = document.querySelectorAll(
    "#about, #skills, #education, #contact"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        section.classList.add("reveal");
        revealObserver.observe(section);
    });
} else {
    sections.forEach((section) => {
        section.classList.add("show");
    });
}
// CREATE FLOATING SUNSET PARTICLES

const particleContainer = document.querySelector(".sunset-particles");

if (particleContainer) {
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.animationDuration = (5 + Math.random() * 6) + "s";

        particleContainer.appendChild(particle);
    }
}



// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}











// SUNSET DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.textContent = "🌙 Dark Mode";
        } else {
            themeToggle.textContent = "☀️ Light Mode";
        }
    });
}

// SUNSET SKILL BAR ANIMATION

const skillBars = document.querySelectorAll(".skill-progress");

if (skillBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const progress = entry.target.dataset.progress;

                entry.target.style.width = progress + "%";

                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach((bar) => {
        skillObserver.observe(bar);
    });
}

// COPY EMAIL FUNCTION

const copyEmailButton = document.getElementById("copyEmail");

if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async () => {
        const emailCard = [...document.querySelectorAll(".contact-card")]
            .find(card => card.querySelector("h2")?.textContent.trim() === "Email");

        const email = emailCard?.querySelector("p")?.textContent.trim();

        if (email) {
            try {
                await navigator.clipboard.writeText(email);
                copyEmailButton.textContent = "Copied! ✓";
            } catch (error) {
                copyEmailButton.textContent = "Copy failed";
            }
        }
    });
}



// COPY FACEBOOK FUNCTION

const copyFacebookButton = document.getElementById("copyFacebook");

if (copyFacebookButton) {
    copyFacebookButton.addEventListener("click", async () => {
        const facebookCard = [...document.querySelectorAll(".contact-card")]
            .find(card => card.querySelector("h2")?.textContent.trim() === "Facebook");

        const facebook = facebookCard?.querySelector("p")?.textContent.trim();

        if (facebook) {
            try {
                await navigator.clipboard.writeText(facebook);
                copyFacebookButton.textContent = "Copied! ✓";
            } catch (error) {
                copyFacebookButton.textContent = "Copy failed";
            }
        }
    });
}


// COPY PHONE FUNCTION

const copyPhoneButton = document.getElementById("copyPhone");

if (copyPhoneButton) {
    copyPhoneButton.addEventListener("click", async () => {
        const phoneCard = [...document.querySelectorAll(".contact-card")]
            .find(card => card.querySelector("h2")?.textContent.trim() === "Phone");

        const phone = phoneCard?.querySelector("p")?.textContent.trim();

        if (phone) {
            try {
                await navigator.clipboard.writeText(phone);
                copyPhoneButton.textContent = "Copied! ✓";
            } catch (error) {
                copyPhoneButton.textContent = "Copy failed";
            }
        }
    });
}









// HOME PAGE MOUSE PARALLAX EFFECT

const home = document.querySelector(".home");

if (home) {
    const content = home.querySelector(".content");

    home.addEventListener("mousemove", (event) => {
        const rect = home.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const moveX = (mouseX / rect.width - 0.5) * -20;
        const moveY = (mouseY / rect.height - 0.5) * -20;

        home.style.setProperty("--move-x", moveX + "px");
        home.style.setProperty("--move-y", moveY + "px");

        if (content) {
            content.style.transform =
                `translate(${moveX * 0.3}px, ${moveY * 0.3}px)`;
        }
    });

    home.addEventListener("mouseleave", () => {
        home.style.setProperty("--move-x", "0px");
        home.style.setProperty("--move-y", "0px");

        if (content) {
            content.style.transform = "translate(0px, 0px)";
        }
    });
}