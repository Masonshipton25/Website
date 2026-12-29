import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function ContactPage() {
    useEffect(() => {
        document.title = "Mason Shipton - Contact";
    }, []);

    return (
        <section className="content">
            <div className="text-and-image">
                <h1>Feel Free To Reach Out!</h1>
            </div>

            <ul>
                <li><strong id="p-dark-mode-change">Email</strong>: <a href="mailto:masonshipton25@gmail.com" target="_blank" rel="noopener">masonshipton25@gmail.com</a>
                    <img src={assetPath("images/contact/gmail.jpg")} alt="Gmail" className="logo"/>
                </li>
                <p id="p-dark-mode-change">I’m always happy to connect regarding questions, collaborations, or opportunities.</p>
                <li><strong id="p-dark-mode-change">LinkedIn</strong>: <a href="https://www.linkedin.com/in/mason-shipton/" target="_blank" rel="noopener">LinkedIn Profile</a>
                    <img src={assetPath("images/contact/linkedin.jpg")} alt="LinkedIn Profile" className="logo"/>
                </li>
                <p id="p-dark-mode-change">Follow me for career updates, including new publications, projects, and professional milestones.</p>
                <li><strong id="p-dark-mode-change">GitHub</strong>: <a href="https://github.com/Masonshipton25" target="_blank" rel="noopener">GitHub Profile</a>
                    <img src={assetPath("images/contact/github.jpg")} alt="GitHub Profile" className="logo"/>
                </li>
                <p id="p-dark-mode-change">Check out my repositories and explore the projects I’m working on.</p>
                <li><strong id="p-dark-mode-change">Instagram</strong>: <a href="https://www.instagram.com/leelanguagelab/" target="_blank" rel="noopener">Lee Language Lab Instagram</a>
                    <img src={assetPath("images/contact/instagram.jpg")} alt="Lee Language Lab Instagram" className="logo"/>
                </li>
                <p id="p-dark-mode-change">I manage the Lee Language Lab Instagram account, where we post updates about the lab, including new team members, presentations, and accepted publications.</p>
            </ul>
        </section>
    );
}

export default ContactPage;