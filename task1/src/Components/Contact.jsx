
import "./Contact.css";

function Contact() {
    return (
        <section className="contact" id="contact">

            <div className="section-heading">
                <small>GET IN TOUCH</small>
                <h2>Contact <span>Me</span></h2>
                <p>
                    Have a project or opportunity?
                    Let's connect!
                </p>
            </div>

            <div className="contact-container">

                <div className="contact-info">

                    <h3>Let's Talk</h3>

                    <p>
                        I am always interested in learning,
                        building projects and exploring
                        new opportunities.
                    </p>

                    <div className="contact-detail">
                        <strong>Email</strong>
                        <p>[prashantsrivastava2810@gmail.com]</p>
                    </div>

                    <div className="contact-detail">
                        <strong>Location</strong>
                        <p>Uttar Pradesh, India</p>
                    </div>

                    <div className="contact-detail">
                        <strong>GitHub</strong>
                        <a
                            href="https://github.https://github.com/prashantsrivastava2810-sketchcom/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Visit GitHub
                        </a>
                    </div>

                    <div className="contact-detail">
                        <strong>LinkedIn</strong>
                        <a
                            href="https://www.linkedhttps://www.linkedin.com/in/prashant-srivastava-3333113a8/in.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Visit LinkedIn
                        </a>
                    </div>

                </div>

                <form
                    className="contact-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert("Contact form will be connected soon!");
                    }}
                >

                    <input
                        type="text"
                        placeholder="Your Name"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        required
                    />

                    <textarea
                        rows="5"
                        placeholder="Your Message"
                        required
                    />

                    <button type="submit">
                        Send Message →
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Contact;
