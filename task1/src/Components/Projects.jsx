
import "./Projects.css";

function Projects() {

    const projects = [
        {
            title: "KhetSathi",
            category: "MERN Stack Project",
            description:
                "An agriculture platform providing crop information, weather, fertilizer details and useful farmer services.",
            tech: "React, Node.js, MongoDB"
        },
        {
            title: "ShopKart",
            category: "E-Commerce Website",
            description:
                "A shopping website with product listings, modern design and interactive user interface.",
            tech: "HTML, CSS, JavaScript"
        },
        {
            title: "Student Management",
            category: "React JS Project",
            description:
                "A student management application to add, edit, delete and search student records.",
            tech: "React, CSS, JavaScript"
        }
    ];

    return (
        <section className="projects" id="projects">

            <div className="section-heading">
                <small>MY RECENT WORK</small>
                <h2>My <span>Projects</span></h2>
            </div>

            <div className="projects-container">

                {projects.map((project, index) => (

                    <div className="project-card" key={index}>

                        <div className="project-number">
                            0{index + 1}
                        </div>

                        <h3>{project.title}</h3>

                        <span>{project.category}</span>

                        <p>{project.description}</p>

                        <div className="tech-stack">
                            {project.tech}
                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Projects;
