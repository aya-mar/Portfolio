function Projects()
{
    return ( <section id="projects" class="section projects-section">
            <div class="container">
                <h2 class="section-title">Projects</h2>
                <div class="projects-grid">
                    <article class="project-card">
                        <div class="project-image-placeholder"></div>
                        <div class="project-info">
                            <h3 class="project-title">Blog-App Backend</h3>
                            <p class="project-desc">A scalable backend system that manages users, content blocks, and interactions. It handles authentication, data storage, API requests, and business logic, ensuring fast, secure, and reliable communication between the app and the database.</p>
                            <div class="project-tags">
                                <span>Postman</span>
                                <span>Node.js</span>
                                <span>MongoDB</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="link-icon" aria-label="View Source Code"><i
                                        class="fab fa-github"></i></a>
                                <a href="#" class="link-icon" aria-label="View Live Demo"><i
                                        class="fas fa-external-link-alt"></i></a>
                            </div>
                        </div>
                    </article>

                    <article class="project-card">
                        <div class="project-image-placeholder"></div>
                        <div class="project-info">
                            <h3 class="project-title">DestinAl App</h3>
                            <p class="project-desc">Destinal helps students discover their ideal career path with fun, interactive quizzes and clear guidance.</p>
                            <div class="project-tags">
                                <span>React.js</span>
                                <span>MongoDB</span>
                                <span>Express.js</span>
                                <span>Tailwind</span>
                            </div>
                            <div class="project-links">
                                <a href="#" class="link-icon" aria-label="View Source Code"><i
                                        class="fab fa-github"></i></a>
                                <a href="#" class="link-icon" aria-label="View Live Demo"><i
                                        class="fas fa-external-link-alt"></i></a>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
        );
};

export default Projects;
