import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function HomePage() {
    useEffect(() => {
        document.title = "Mason Shipton - Home";
    }, []);

    return (
        <section className="content">
            <div className="text-and-image">
                <h1>Welcome!</h1>
            </div>

            <div className="home-text-and-image">
                <div className="image-column">
                    <img src={assetPath("images/home/mason_shipton.jpg")} alt="Me - Mason Shipton" className="generic-image"/>
                    <img src={assetPath("images/home/capybara.jpg")} alt="Capybara dressed in clothing" className="generic-image"/>
                </div>
                <div className="text-column">
                    <p id="p-dark-mode-change">Hi! I'm Mason Shipton — a passionate student, educator, and researcher specializing in natural language processing (NLP) and computer science education.<br></br>
                        Welcome to my personal website! Here, I share my academic journey, research projects, skills, and experiences. Whether you're looking to learn more about my work, explore my latest research, or connect on topics of mutual interest, I'm thrilled to have you here.<br></br>
                        Feel free to dive into my work, read about ongoing projects, and check out my social media for the latest updates. If you have any questions or would like to connect, don't hesitate to reach out through the contact page.<br></br>
                        Thank you for visiting, and I hope you enjoy exploring my site!
                    </p>
                </div>
            </div>
        </section>
    );
}

export default HomePage;