
import "./Skills.css";

function Skills() {

    const skills = [
        {
            name: "HTML",
            icon: "🌐",
            level: "Web Structure"
        },
        {
            name: "CSS",
            icon: "🎨",
            level: "Web Styling"
        },
        {
            name: "JavaScript",
            icon: "⚡",
            level: "Programming"
        },
        {
            name: "React JS",
            icon: "⚛️",
            level: "Frontend"
        },
        {
            name: "Bootstrap",
            icon: "🅱️",
            level: "Responsive UI"
        },
        {
            name: "Node.js",
            icon: "🟢",
            level: "Backend Learning"
        },
        {
            name: "MongoDB",
            icon: "🍃",
            level: "Database Learning"
        },
        {
            name: "Git & GitHub",
            icon: "🐙",
            level: "Version Control"
        }
    ];

    return (
        <section className="skills" id="skills">

            <div className="section-heading">
                <small>WHAT I KNOW</small>
                <h2>My Technical <span>Skills</span></h2>
            </div>

            <div className="skills-container">

                {skills.map((skill, index) => (

                    <div className="skill-card" key={index}>

                        <div className="skill-icon">
                            {skill.icon}
                        </div>

                        <h3>{skill.name}</h3>

                        <p>{skill.level}</p>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Skills;
