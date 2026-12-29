import { useEffect } from "react";
import { assetPath } from "../utils/assetPath.js";

function ResearchPage() {
    useEffect(() => {
        document.title = "Mason Shipton - Research";
    }, []);

    return (
        <section className="content">
            <div className="text-and-image">
                <h1>Lee Language Lab</h1>
            </div>

            <div className="text-and-image">
                <p id="p-dark-mode-change">Since April 2024, I have been working at Lee Language Lab (L³), a research lab at Ontario Tech University and the University of Toronto, led by Dr. Annie En-Shiun Lee. The lab focuses on language diversity and multilingualism in language technology, aiming to make the technology more inclusive and accessible. Notable publications from the lab include <a href="https://arxiv.org/abs/2406.09334" target="_blank" rel="noopener">ProxyLM</a>, a framework for predicting the performance of models such as M2M100 and NLLB in multilingual settings; <a href="https://aclanthology.org/2024.findings-emnlp.793/" target="_blank" rel="noopener">AfriInstruct</a>, which explores instruction-tuning for multiple African languages across various tasks; and <a href="https://arxiv.org/abs/2409.18472" target="_blank" rel="noopener">URIEL+</a>, a knowledge base of language features for natural language processing tasks and linguistics, which I led the development of. Learn more about Lee Language Lab: <a href="https://www.cs.toronto.edu/~ealee/public/" target="_blank" rel="noopener">Lee Language Lab website</a>.</p>
                
                <figure>
                    <img src={assetPath("images/research/leelab.jpg")} alt="Lee Language Lab (L³) Logo" className="generic-image"/>
                    <figcaption id="p-dark-mode-change">Lee Language Lab (L³) Logo.</figcaption>
                </figure>
            </div>

            <div className="heading-and-image">
                <h1>URIEL+</h1>
            </div>

            <figure>
                <iframe
                    src="https://www.youtube.com/embed/teqLE4P0AiI"
                    title="URIEL+ presentation at COLING 2025"
                    allowFullScreen
                ></iframe>
                <figcaption id="p-dark-mode-change">Video of the URIEL+ conference presentation at COLING 2025 by Aditya Khan.</figcaption>
            </figure>

            <div className="text-and-image">
                <p id="p-dark-mode-change">I am the team lead of the Language Distance team at L³. My work began with assisting in and proofreading the camera-ready version of the workshop paper, <i><a href="https://aclanthology.org/2024.naacl-srw.25/" target="_blank" rel="noopener">A Reproducibility Study on Quantifying Language Similarity: The Impact of Missing Values in the URIEL Knowledge Base</a></i>, for NAACL 2024. This paper aimed to reproduce the language distances in URIEL, a knowledge base that represents languages as geographical, phylogenetic, and typological vectors. In addition, URIEL contains pre-computed numerical distances between these language vectors, indicating how similar (0 for identical) or different (1 for furthest apart) two languages are. These distances are retrieved using lang2vec, a Python query tool for the URIEL knowledge base.</p>

                <figure>
                    <img src={assetPath("images/research/uriel.jpg")} alt="Figure outlining how URIEL unifies information from various sources. Taken from Toossi et al., 2024." className="generic-image"/>
                    <figcaption id="p-dark-mode-change">Figure outlining how URIEL unifies information from various sources. Taken from Toossi et al., 2024.</figcaption>
                </figure>
            </div>

            <p id="p-dark-mode-change">The authors of the reproducibility study became interested in URIEL after publishing another paper, <i><a href="https://aclanthology.org/2024.findings-eacl.100/" target="_blank" rel="noopener">Predicting Machine Translation Performance on Low-Resource Languages: The Role of Domain Similarity</a></i>. For that study, they used URIEL and lang2vec to retrieve language distances between South Asian languages as predictors for machine translation performance. However, they found that the distances between these languages were nearly identical, which reduced the effectiveness of the distance values as predictors. Upon further investigation, the team discovered that low-resource languages, including many South Asian languages, had sparse data in URIEL, prompting a deeper dive into the knowledge base.<br></br>
                In their reproducibility study, they found that nearly a third (31.24%) of the languages in URIEL that supported language distances had no typological linguistic feature information. In addition, they discovered that missing values in feature vectors were likely replaced with defaults: a value of 1 if all values were missing, and a 0 if only some values were missing. However, there was no explanation for these replacement decisions in the URIEL paper, URIEL documentation, or the lang2vec library documentation. Furthermore, the study revealed conflicting documentation regarding how the distances were computed, with the URIEL documentation referencing modified angular distance, while the lang2vec documentation referred to cosine distance.<br></br>
                This brings us to L³’s next initiative: improving the URIEL knowledge base by addressing the issues identified in the reproducibility study, which I led. To tackle the low typological feature coverage, particularly for low-resource languages, data from five new or updated linguistic resources—SAPhon, BDPROTO, Grambank, APiCS, and eWAVE—was integrated into URIEL+. URIEL+ now includes 361 additional languages compared to URIEL and expands typological feature coverage for 2,898 languages.</p>

            <figure>
                <img src={assetPath("images/research/feature_coverage.jpg")} alt="Number of languages with available syntactic (syn), phonological (pho), inventory (inv), and morphological (mor) data in URIEL and URIEL+ with all five databases, is shown for high resource languages (HRLs), medium resource languages (MRLs), and low resource languages (LRLs) (Joshi et al., 2020) from left to right. Taken from Khan et al., 2025." className="research-image"/>
                <figcaption id="p-dark-mode-change">Number of languages with available syntactic (syn), phonological (pho), inventory (inv), and morphological (mor) data in URIEL and URIEL+ with all five databases, is shown for high resource languages (HRLs), medium resource languages (MRLs), and low resource languages (LRLs) (Joshi et al., 2020) from left to right. Taken from Khan et al., 2025.</figcaption>
            </figure>

            <p id="p-dark-mode-change">The ambiguity in handling missing values and inconsistent documentation was resolved with several user-focused enhancements. We implemented a robust distance calculation system that:</p>
            <ol id="p-dark-mode-change">
                <li>Disallows calculations when two languages do not have enough data.</li>
                <li>Allows users to choose the distance metric (angular or cosine).</li>
                <li>Enables customized distance calculations using arbitrary subsets of features.</li>
            </ol>

            <p id="p-dark-mode-change">To support distance calculations for languages without data, we introduced advanced imputation algorithms, including k-nearest neighbor imputation, MIDASpy imputation, and softImpute imputation. In addition, we incorporated confidence scores for distances, which account for factors in the language vectors such as data completeness, data agreement, and imputation quality.<br></br>
                We validated URIEL+ through three key evaluations:</p>
            <ol id="p-dark-mode-change">
                <li><strong id="p-dark-mode-change">Imputation Quality Test</strong>: Metrics such as accuracy and F1-score were used to assess the provided imputation algorithms, all of which achieved over 84% accuracy, outperforming baseline mean imputation.</li>
                <figure>
                    <img src={assetPath("images/research/imputation_quality_test.jpg")} alt="Summary of imputation quality test results, with metrics grouped by union-aggregated and average-aggregated data. We maximise F1 on union-aggregated data and minimise RMSE on average-aggregated data. Bolded entries indicate the best results in each category. Taken from Khan et al., 2025." className="research-image"/>
                    <figcaption id="p-dark-mode-change">Summary of imputation quality test results, with metrics grouped by union-aggregated and average-aggregated data. We maximise F1 on union-aggregated data and minimise RMSE on average-aggregated data. Bolded entries indicate the best results in each category. Taken from Khan et al., 2025.</figcaption>
                </figure>
                <li><strong id="p-dark-mode-change">Performance in Natural Language Processing Tasks</strong>: We tested URIEL+ vectors and distances in natural language processing tasks previously reliant on URIEL, including ProxyLM (performance prediction using URIEL distances), LangRank (ranking transfer languages), and LinguAlchemy (enhancing multilingual model performance using syntactic and geographic vectors). URIEL+ improved task performance by up to 50%.</li>
                <figure>
                    <img src={assetPath("images/research/downstream_tasks.jpg")} alt="Results for each subtasks in LANGRANK, LINGUALCHEMY, and PROXYLM. Higher values indicate better performance for LANGRANK and LINGUALCHEMY, while lower values do so for PROXYLM. ↑ indicates an improvement, and ↓ signifies a decline relative to URIEL. Bolded numbers indicate results that are statistically significant at a 0.05 significance level using the Wilcoxon signed-rank test. Taken from Khan et al., 2025." className="research-image"/>
                    <figcaption id="p-dark-mode-change">Results for each subtasks in LANGRANK, LINGUALCHEMY, and PROXYLM. Higher values indicate better performance for LANGRANK and LINGUALCHEMY, while lower values do so for PROXYLM. ↑ indicates an improvement, and ↓ signifies a decline relative to URIEL. Bolded numbers indicate results that are statistically significant at a 0.05 significance level using the Wilcoxon signed-rank test. Taken from Khan et al., 2025.</figcaption>
                </figure>
                <li><strong id="p-dark-mode-change">Alignment with the Gower Coefficient</strong>: URIEL+ showed positive correlation with the Gower coefficient, a linguistic distance measure, whereas URIEL showed negative correlation.</li>
            </ol>

            <p id="p-dark-mode-change">We released URIEL+ as an open-source knowledge base on GitHub and as a Python library. In addition, we presented our work in a paper, <i><a href="https://arxiv.org/abs/2409.18472" target="_blank" rel="noopener">URIEL+: Enhancing Linguistic Inclusion and Usability in a Typological and Multilingual Knowledge Base</a></i>, accepted at the International Conference on Computational Linguistics (COLING 2025).</p>
        
            <div className="heading-and-image">
                <h1>CSCI 4055U - Natural Language Processing</h1>
            </div>

            <figure>
                <iframe
                    src="https://www.youtube.com/embed/ZCM5J7Ehw40"
                    title="CSCI 4055U presentation at ACL 2024"
                    allowFullScreen  
                ></iframe>
                <figcaption id="p-dark-mode-change">Video of the CSCI 4055U conference presentation at ACL 2024 by Mekael Wasti, Kosei Uemura, and I.</figcaption>
            </figure>

            <p id="p-dark-mode-change">Around the same time I was leading the development of URIEL+, I collaborated with a small team to develop the natural language processing (NLP) curriculum and assignments for the undergraduate and graduate computer science course CSCI 4055U - Natural Language Processing at Ontario Tech University. The course assignments focus on multilinguality and leveraging personal experiences, reflecting the diversity of the local community in Oshawa, where Ontario Tech is located. Oshawa has a high proportion of first-generation immigrants, and in 2023, every graduate student at the university spoke a second, non-official language. Therefore, this focus empowers the university’s diverse population.</p>
            <figure>
                <img src={assetPath("images/research/contents.jpg")} alt="Contents of the weekly lectures and corresponding lab notebooks. Taken from Lee et al., 2024." className="research-image"/>
                <figcaption id="p-dark-mode-change">Contents of the weekly lectures and corresponding lab notebooks. Taken from Lee et al., 2024.</figcaption>
            </figure>

            <p id="p-dark-mode-change">The course features three assignments:</p>
            <ul id="p-dark-mode-change">
                <li>Assignment 1:  A Journey through Language Modelling - Introduces language modeling for low-resource languages.</li>
                <li>Assignment 2: Neural Machine Translation with Custom Vocabulary Building & Transformer - Covers neural machine translation (NMT) through custom vocabulary and transformer implementation.</li>
                <li>Assignment 3: Adapting Languages with Fine-Tuning - Focuses on adapting models for low-resource languages.</li>
            </ul>

            <p id="p-dark-mode-change">The course is described in more detail in the paper, <i><a href="https://aclanthology.org/2024.teachingnlp-1.10/" target="_blank" rel="noopener">Empowering the Future with Multilinguality and Language Diversity</a></i>, which was accepted at the Association for Computational Linguistics (ACL 2024) conference and received the Audience Award.</p>
            <figure>
            <img src={assetPath("images/research/audience_award.jpg")} alt="Association for Computational Linguistics (ACL) 2024 conference Audience Award." className="audience-award2"/>
                <figcaption id="p-dark-mode-change">Association for Computational Linguistics (ACL) 2024 conference Audience Award.</figcaption>
            </figure>
            
            <div className="heading-and-image">
                <h1>URIEL++</h1>
            </div>

            <p id="p-dark-mode-change">I am currently leading enhancements to URIEL+, including the integration of writing systems as a new feature type. These features capture details such as whether a language uses an alphabet, is written left-to-right, or includes spaces between words.<br></br>
                We are developing a user-friendly interface for URIEL+ that allows researchers to access the data most relevant to their needs without requiring them to clone a repository or download a library. In addition, we are exploring the feature set of URIEL+ to optimize it by trimming redundant features, reducing the runtime of imputation algorithms.<br></br>
                These enhancements have already increased typological feature coverage by up to 150% compared to URIEL. Stay tuned for updates on this exciting initiative!</p>
        </section>
    );
}

export default ResearchPage;