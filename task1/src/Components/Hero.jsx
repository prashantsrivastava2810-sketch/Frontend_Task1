
import profile from "../assets/profile.png";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-text">

                <small>WELCOME TO MY PORTFOLIO</small>

                <h1>
                    Hi, I'm <span>Prashant Srivastava</span>
                </h1>

                <h2>Frontend Developer</h2>

                <p>
                    I am a Computer Science Engineering student
                    and aspiring Web Developer. I enjoy creating
                    modern, responsive and user-friendly websites
                    using HTML, CSS, JavaScript and React.
                </p>

                <div className="hero-buttons">

                    <a href="#projects" className="primary-btn">
                        Explore My Work →
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Contact Me
                    </a>

                </div>

            </div>

            <div className="hero-image">

                <img src={profile} alt="Prashant Srivastava" />

            </div>

        </section>
    );
}

export default Hero;
