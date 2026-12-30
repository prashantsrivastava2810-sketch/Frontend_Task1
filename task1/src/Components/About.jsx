
import "./About.css";

function About() {
    return (
        <section className="about" id="about">

            <div className="section-heading">
                <small>GET TO KNOW ME</small>
                <h2>About <span>Me</span></h2>
            </div>

            <div className="about-content">

                <div className="about-text">

                    <h3>I'm Prashant Srivastava</h3>

                    <p>
                        I am a Computer Science Engineering
                        diploma student at Government Polytechnic
                        Bara, Prayagraj.
                    </p>

                    <p>
                        I am passionate about web development
                        and currently learning React and MERN
                        Stack development. I enjoy building
                        real-world projects and improving my
                        programming skills.
                    </p>

                    <p>
                        My goal is to become a professional
                        Full Stack Web Developer.
                    </p>

                </div>

                <div className="about-info">

                    <div>
                        <h3>Education</h3>
                        <p>Diploma in Computer Science</p>
                    </div>

                    <div>
                        <h3>Current Semester</h3>
                        <p>5th Semester</p>
                    </div>

                    <div>
                        <h3>Location</h3>
                        <p>Uttar Pradesh, India</p>
                    </div>

                    <div>
                        <h3>Career Goal</h3>
                        <p>Full Stack Developer</p>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;
