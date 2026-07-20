import "./Achievement.css";

function Achievement() {

    const achievements = [

        {
            title: "Completed Class 12",
            description: "Graduated from SGTB Khalsa Boys School, Delhi in 2026."
        },

        {
            title: "Web Development Training",
            description: "Currently pursuing a Software Engineering course at Webmonk."
        },

        {
            title: "Built Multiple Projects",
            description: "Created websites, Discord bots, React applications, and AI chatbot projects."
        },

        {
            title: "Learning Backend Development",
            description: "Expanding my skills with Node.js and backend technologies."
        }

    ];

    return (

        <section className="achievement">

            <h2 className="section-title">
                Achievements
            </h2>

            <div className="achievement-container">

                {achievements.map((item, index) => (

                    <div className="achievement-card" key={index}>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>

                    </div>

                ))}

            </div>

        </section>

    )

}

export default Achievement;