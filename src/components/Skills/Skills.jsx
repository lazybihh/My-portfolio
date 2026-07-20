import "./Skills.css";

function Skills() {

    const skills = [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Node.js",
        "Python",
        "SQL",
        "Git & GitHub"
    ];

    return (

        <section className="skills" id="skills">

            <h2 className="section-title">
                My Skills
            </h2>

            <div className="skills-container">

                {skills.map((skill,index)=>(
                    <div className="skill-card" key={index}>
                        {skill}
                    </div>
                ))}

            </div>

        </section>

    )

}

export default Skills;