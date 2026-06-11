document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Inject Profile/Bio Data
    document.getElementById("profile-img").src = portfolioData.profile.avatar;
    document.getElementById("profile-name").innerText = portfolioData.profile.name;
    document.getElementById("profile-role").innerText = portfolioData.profile.role;
    document.getElementById("profile-bio").innerText = portfolioData.profile.bio;

    // 2. Inject Projects Data Dynamically
    const projectsGrid = document.getElementById("projects-grid");
    portfolioData.projects.forEach(project => {
        const projectCard = document.createElement("div");
        projectCard.className = "card";
        projectCard.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <div class="card-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="card-links">
                    <a href="${project.liveLink}" target="_blank">Live Demo</a>
                    <a href="${project.githubLink}" target="_blank">GitHub</a>
                </div>
            </div>
        `;
        projectsGrid.appendChild(projectCard);
    });

    // 3. Inject Certifications Data Dynamically
    const certsGrid = document.getElementById("certs-grid");
    portfolioData.certifications.forEach(cert => {
        const certCard = document.createElement("div");
        certCard.className = "card";
        certCard.innerHTML = `
            <img src="${cert.image}" alt="${cert.title}">
            <div class="card-content">
                <h3>${cert.title}</h3>
                <p>${cert.issuer} &bull; ${cert.date}</p>
            </div>
        `;
        certsGrid.appendChild(certCard);
    });

    // 4. Smooth, Non-Intrusive Scroll Reveal Animation Engine
    const revealElements = document.querySelectorAll(".scroll-reveal");
    
    const observerOptions = {
        root: null, 
        threshold: 0.15,
        rootMargin: "0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Unobserve to maximize performance once animated
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
});