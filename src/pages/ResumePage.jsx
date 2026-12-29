import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function ResumePage() {
    useEffect(() => {
        document.title = "Mason Shipton - Resume";
    }, []);

    return (
        <section className="content">
            <div className="text-and-image">
                <h1>My Resume</h1>
            </div>

            <p id="p-dark-mode-change">Below is my OLD resume. Since starting at Ontario Teachers' Pension Plan in May, I have not updated my resume. Therefore, the work I have done at Teachers' as well as papers I continued to publish for Lee Language Lab, are not mentioned. While I tailor my resume for each application, this version serves as a general resume for computer science positions.</p>
        
            <object data={assetPath("images/resume/resume.pdf")} type="application/pdf" width="100%" height="600px">
                <p>Your browser does not support PDFs. <a href="images/resume/resume.pdf">Download the resume</a>.</p>
            </object>
        </section>
    );
}

export default ResumePage;