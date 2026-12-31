import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function ResumePage() {
    useEffect(() => {
        document.title = "Mason Shipton - Resume";
    }, []);

    return (
        <section className="content">
            <h1>My Resume</h1>

            <p>Below is my resume. While I tailor my resume for each application, this version serves as a general resume for computer science positions.</p>
        
            <p>
                <a href={assetPath("images/resume/resume.pdf")} target="_blank" rel="noopener">
                    Open resume (PDF)
                </a>
            </p>
            <object data={assetPath("images/resume/resume.pdf")} type="application/pdf">
                <p>Your browser does not support PDFs. <a href={assetPath("images/resume/resume.pdf")}>Download the resume</a>.</p>
            </object>
        </section>
    );
}

export default ResumePage;