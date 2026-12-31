import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function HomePage() {
    useEffect(() => {
        document.title = "Mason Shipton - Home";
    }, []);

    return (
        <section className="content">
            <h1>Welcome!</h1>

            <div className="home-text-and-image">
                <div className="image-column">
                    <img src={assetPath("images/home/mason_shipton.jpg")} alt="Mason Shipton wearing an Ontario Tech University sweater" className="generic-image"/>
                </div>
                <div className="text-column">
                    <p>Hi! I'm Mason Shipton</p>
                    <p>I'm a passionate student, educator, and researcher specializing in natural language processing (NLP) and computer science education.</p>
                    <p>Welcome to my website! Take a look around and reach out through the Contact page if you have questions or want to discuss shared interests. Thanks for visiting!</p>
                </div>
            </div>
        </section>
    );
}

export default HomePage;