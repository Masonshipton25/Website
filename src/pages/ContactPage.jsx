import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function ContactPage() {
    useEffect(() => {
        document.title = "Mason Shipton - Contact";
    }, []);

    return (
        <section className="content">
            <h1>Feel Free To Reach Out!</h1>

            <ul>
                <li><strong>Email</strong>: <a href="mailto:masonshipton25@gmail.com">masonshipton25@gmail.com</a>
                    <img src={assetPath("images/contact/gmail.jpg")} alt="" className="logo"/>
                    <p>I’m always happy to connect regarding questions, collaborations, or opportunities.</p>
                </li>
                <li><strong>LinkedIn</strong>: <a href="https://www.linkedin.com/in/mason-shipton/" target="_blank" rel="noopener">LinkedIn Profile</a>
                    <img src={assetPath("images/contact/linkedin.jpg")} alt="" className="logo"/>
                    <p>Follow me for career updates, including new publications, research, and professional milestones.</p>
                </li>
                <li><strong>YouTube</strong>: <a href="https://www.youtube.com/@masonshipton25" target="_blank" rel="noopener">YouTube Channel</a>
                    <img src={assetPath("images/contact/youtube.jpg")} alt="" className="logo"/>
                    <p>Watch my recorded conference presentations and academic work.</p>
                </li>
                <li><strong>GitHub</strong>: <a href="https://github.com/Masonshipton25" target="_blank" rel="noopener">GitHub Profile</a>
                    <img src={assetPath("images/contact/github.jpg")} alt="" className="logo"/>
                    <p>Check out my repositories and explore the projects I’m working on.</p>
                </li>
                <li><strong>Instagram</strong>: <a href="https://www.instagram.com/leelanguagelab/" target="_blank" rel="noopener">Lee Language Lab Instagram</a>
                    <img src={assetPath("images/contact/instagram.jpg")} alt="" className="logo"/>
                    <p>I manage the Lee Language Lab Instagram account, where we post updates about the lab, including new team members, presentations, and accepted publications.</p>
                </li>
            </ul>
        </section>
    );
}

export default ContactPage;