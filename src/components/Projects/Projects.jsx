import "./Projects.css";

function Projects() {

    const projects = [

        {
            title:"Discord Role Automation Bot",

            description:"A Discord bot that automates role management and improves server administration.",

            tech:"Node.js • Discord.js • JavaScript",

            github:"https://github.com/lazybihh/Discord-role-automation-bot"
        },

        {
            title:"Crispy Carnival",

            description:"A responsive food ordering website built using HTML, CSS and JavaScript.",

            tech:"HTML • CSS • JavaScript",

            github:"https://github.com/lazybihh/Crispy-Carnival"
        },

        {
            title:"React Calculator",

            description:"A simple calculator built with React using components and state.",

            tech:"React.js • CSS",

            github:"https://github.com/lazybihh/Calculator-vite-project"
        },

        {
            title:"Discord AI Chatbot",

            description:"A Discord chatbot integrated with the ChatGPT API.",

            tech:"Node.js • OpenAI",

            github:"https://github.com/lazybihh/DISCORD-CHATBOT-CHATGPT-MODEL-"
        }

    ];

    return (

        <section className="projects" id="projects">

            <h2 className="section-title">

                My Projects

            </h2>

            <div className="project-container">

                {projects.map((project,index)=>(

                    <div className="project-card" key={index}>

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <span>{project.tech}</span>

                        <a href={project.github} target="_blank">

                            View Project

                        </a>

                    </div>

                ))}

            </div>

        </section>

    )

}

export default Projects;