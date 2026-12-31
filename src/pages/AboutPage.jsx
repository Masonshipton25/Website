import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function AboutPage() {
    useEffect(() => {
        document.title = "Mason Shipton - About Me";
    }, []);

    return (
        <section className="content">
            <h1>About Me</h1>

            <h2>Journey</h2>

            <div className="text-and-image">
                <p>My passion for programming began in high school, inspired by my Papa, who programmed in his free time and applied those skills in his career as a high school teacher in English, French, and Math. Back in the 1990s, he created a website for students to view notes, submit work, and ask questions, long before such tools became commonplace. He introduced me to Scratch and later Python, sparking my interest in Computer Science.</p>
                <figure>
                    <img src={assetPath("images/about/john_douglas_shipton.jpg")} alt="Portrait of John Douglas Shipton" className="generic-image"/>
                    <figcaption>My Papa, John Douglas Shipton, 1949-2024</figcaption>
                </figure>
            </div>

            <div className="text-and-image">
                <p>At the end of my first year of university, I became a research team lead for Lee Language Lab (L³), a language technology research laboratory focusing on language diversity and multilinguality. The laboratory is a collaboration between Ontario Tech University and the University of Toronto, and is under Prof. Annie En-Shiun Lee. This lab combines linguistics and technology, aligning with my bilingual background in English and French and my interest in how history and geography shape languages.</p>
                <figure>
                    <img src={assetPath("images/about/al_bbq.jpg")} alt="Mason Shipton, on the right, posing with Lee Language Lab members in front of an Ontario Tech University banner" className="generic-image"/>
                    <figcaption>Lee Language Lab (L³) at an AI Research Summer BBQ & Networking Event</figcaption>
                </figure>
            </div>

            <div className="text-and-image">
                <p>At Lee Lab, I lead the development of URIEL+, a Python-based knowledge base of linguistic features for over 26,000 languages. This knowledge base significantly improved natural language processing (NLP) task performance by up to 50%, and our work was recognized with papers accepted at COLING 2025, EACL 2026, and LREC 2026. In addition, I played a key role in co-developing the NLP curriculum and assignments at Ontario Tech, earning the Audience Award at the Association for Computational Linguistics (ACL) conference. These experiences have honed my skills in computer science, technical report writing, collaboration, and leadership.</p>
                <figure>
                    <img src={assetPath("images/about/audience_award.jpg")} alt="Audience Award certificate for the paper Empowering the Future with Multilinguality and Language Diversity" className="generic-image"/>
                    <figcaption>Audience Award at the Association for Computational Linguistics (ACL) conference</figcaption>
                </figure>
            </div>

            <h2>Education</h2>

            <p>I'm in my third year at Ontario Tech University, pursuing a degree in Computer Science with a minor in Mathematics. I chose Ontario Tech for its growth-focused environment, strong scholarship support, and local accessibility.</p>
            <div className="text-and-image">
                <ul>
                    <li><strong>Perfect GPA</strong>: Achieved A+ in all courses, including key topics such as:
                        <ul>
                            <li>Analysis and Design of Algorithms</li>
                            <li>Machine Learning, Theory and Application</li>
                            <li>Web Application Development</li>
                            <li>Software Systems Development and Integration</li>
                            <li>Software Design and Analysis</li>
                            <li>Data Structures</li>
                            <li>Computer Architecture</li>
                            <li>Scientific Data Analysis</li>
                            <li>Statistics and Probability</li>
                            <li>Linear Algebra</li>
                            <li>Calculus</li>
                        </ul>
                    </li>
                </ul>
                <figure>
                    <img src={assetPath("images/about/university.jpg")} alt="Illuminated university building with a glass exterior reflected in a pond at dusk" className="generic-image"/>
                    <figcaption>Ontario Tech University</figcaption>
                </figure>
            </div>  

            <div className="text-and-image">
                <ul>
                    <li><strong>Honours and Recognition</strong>:
                        <ul>
                            <li>President's List for all semesters</li>
                            <li>Entrance and In-Course Scholarships for academic excellence in all years</li>
                        </ul>
                    </li>
                </ul>
                <figure>
                    <img src={assetPath("images/about/professors.jpg")} alt="Mason Shipton posing with Ontario Tech University professors" className="generic-image"/>
                    <figcaption>My Professors and I</figcaption>
                </figure>
            </div>

            <h2>Experience</h2>

            <ul>
                <li><strong>Programmer Analyst Co-op, Ontario Teachers' Pension Plan</strong>:</li>
                    <ul>
                        <li>Designed and built an agentic AI web app with OpenAI Agents, Streamlit, and Snowflake to automate an end-to-end tax notice workflow, reducing manual work and the risk of error.</li>
                        <li>Developed Python-based AI agent generators, including a decision-tree agent for financial decision-making and a code generation agent that uses retrieval-augmented generation (RAG) to enforce coding standards.</li>
                        <li>Deployed AI applications and services to Kubernetes, scheduled workflows with Airflow, and documented deployment processes.</li>
                        <li>Co-organized an agentic AI hackathon, presented on Google's Agent-to-Agent (A2A) protocol and TruLens to 300+ colleagues, and published a biweekly Innovation Spotlight on emerging technology.</li>
                        <li>Moderated a career panel for over 50 employees and organized French Club events.</li>
                    </ul>
                <li><strong>Teaching Assistant, Faculty of Science</strong>: Led three weekly tutorials for over 70 students, provided individualized support, graded coursework and exams with constructive feedback, proctored examinations, and collaborated with instructors to support student success.</li>
                <li><strong>Peer Educator, Student Learning Centre</strong>: Mentored first- and second-year students in calculus, linear algebra, statistics, and computer science, assisting over 90 students in the 2024-2025 year.</li>
            </ul>

            <h2>Extracurricular Activities</h2>

            <ul>
                <li><strong>OTU Computer Science Club</strong>: Facilitated weekly talks by guest speakers from Lee Lab, enhancing club engagement and fostering academic connections. I was a panelist for the club's Co-op Panel & Networking Event, providing students with advice for obtaining their first co-op.</li>
                <li><strong>Volunteer Experience</strong>: Participated in STEM Hacks 2023 as an Engineering Team Member with Mathstronauts, mentoring 200 Junior students on artificial intelligence and autonomous vehicle challenges.</li>
            </ul>

            <h2>Interests</h2>

            <div className="text-and-image">
                <p>Outside of academics and research work, I am interested in current events, history, geography, reading, swimming, skiing, and spending time in nature through hiking. My fascination with languages, fueled by my bilingual background in English and French, deepens my appreciation for how cultures and communication evolve.</p>
                <figure>
                    <img src={assetPath("images/about/ripley.jpg")} alt="Mason Shipton posing beside a fish, both facing the camera at eye level" className="generic-image"/>
                    <figcaption>Me at Ripley’s Aquarium, Toronto</figcaption>
                </figure>
            </div>

            <h2>Capybaras</h2>

            <div className="text-and-image">
                <img src={assetPath("images/about/capybara.jpg")} alt="Capybara wearing sunglasses, a straw hat, and a blue Hawaiian shirt" className="generic-image"/>
                <p>I LOVE CAPYBARAS! I am captivated by their gentle nature, social behavior, and adaptability. As the largest rodents, they thrive in diverse ecosystems and coexist peacefully with other species, embodying harmony and resilience. Their calm demeanor and unique charm always spark joy and curiosity, reflecting my broader appreciation for the wonders of nature. In fact, I often use the photo of the capybara on the left as my profile picture across most of my social media platforms.</p>
            </div>
        </section>
    );
}

export default AboutPage;