
import "./Education.css";

function Education() {

    const education = [
        {
            year: "2025 - Present",
            title: "Diploma in Computer Science Engineering",
            place: "Government Polytechnic Bara, Prayagraj",
            detail: "BTEUP"
        },
        {
            year: "2025",
            title: "Intermediate (12th)",
            place: "UP Board",
            detail: "55% Marks"
        },
        {
            year: "2023",
            title: "High School (10th)",
            place: "UP Board",
            detail: "78% Marks"
        }
    ];

    return (
        <section className="education">

            <div className="section-heading">
                <small>MY QUALIFICATION</small>
                <h2>My <span>Education</span></h2>
            </div>

            <div className="education-container">

                {education.map((item, index) => (

                    <div className="education-card" key={index}>

                        <span>{item.year}</span>

                        <h3>{item.title}</h3>

                        <p>{item.place}</p>

                        <small>{item.detail}</small>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Education;
