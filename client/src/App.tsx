import { useState } from "react";
import axios from "axios";
import ResearchResources from "./components/ResearchResources";

interface Concept {
  name: string;
  keywords: string[];
  synonyms: string[];
}

interface AnalysisResult {
  researchQuestion: string;
  improvedResearchQuestions: string[];
  concepts: Concept[];
  booleanQuery: string;
  searchTips: string[];
  refinement: {
    tooManyResults: string[];
    tooFewResults: string[];
  };
}


const API_URL = "https://pnu-research-pathfinder.onrender.com";

function App() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeTopic() {
    if (!topic.trim()) {
      setError("Please enter your research topic.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post<AnalysisResult>(
        `${API_URL}/api/analyze`,
        {
          topic,
        },
      );

      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to analyze the research topic. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyQuery() {
    if (!result) return;

    await navigator.clipboard.writeText(result.booleanQuery);
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="container">
          <p className="eyebrow">
            Information Retrieval Digital ToolKit
          </p>

          <h1>
            Turn your research topic into a better search strategy.
          </h1>

          <p className="subtitle">
            Enter your research topic and get AI-assisted keywords,
            concepts, Boolean search queries, and practical search
            tips.
          </p>
        </div>
      </header>

      <main className="container">

        {/* Search */}
        <section className="search-card">
          <label htmlFor="topic">
            What are you researching?
          </label>

          <textarea
            id="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Example: Effects of social media on academic performance among college students"
            rows={5}
          />

          <div className="examples">
            <span>Try an example:</span>

            <button
              type="button"
              onClick={() =>
                setTopic(
                  "Effects of social media on academic performance among college students",
                )
              }
            >
              Social Media & Academic Performance
            </button>

            <button
              type="button"
              onClick={() =>
                setTopic(
                  "Artificial intelligence and student learning outcomes in higher education",
                )
              }
            >
              AI & Student Learning
            </button>

            <button
              type="button"
              onClick={() =>
                setTopic(
                  "Online learning effectiveness among university students",
                )
              }
            >
              Online Learning
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          <button
            onClick={analyzeTopic}
            disabled={loading}
          >
            {loading
              ? "Analyzing..."
              : "Analyze Research Topic"}
          </button>
        </section>

        {/* How It Works */}
        <section className="how-it-works">
          <div>
            <span className="section-label">
              How it works
            </span>

            <h2>
              From research topic to search strategy.
            </h2>

            <p>
              Pathfinder helps you break down a research topic
              into searchable concepts, keywords, Boolean
              queries, and practical database search tips.
            </p>
          </div>

          <div className="steps">

            <div>
              <strong>01</strong>

              <h3>Enter your topic</h3>

              <p>
                Describe what you want to research.
              </p>
            </div>

            <div>
              <strong>02</strong>

              <h3>Analyze</h3>

              <p>
                AI identifies concepts and related search
                terms.
              </p>
            </div>

            <div>
              <strong>03</strong>

              <h3>Start searching</h3>

              <p>
                Use the generated strategy in academic
                databases.
              </p>
            </div>

          </div>
        </section>

        {/* Results */}
        {result && (
          <section className="results">

            {/* Research Question */}
            <div className="result-card">
              <span className="section-label">
                Research Question
              </span>

              <h2>
                {result.researchQuestion}
              </h2>
            </div>

            {/* Possible Research Questions */}
            <div className="result-card">
              <span className="section-label">
                Possible Research Questions
              </span>

              <p>
                Use these as starting points when narrowing
                or refining your research direction.
              </p>

              <div className="research-questions">
                {result.improvedResearchQuestions.map(
                  (question, index) => (
                    <div
                      className="research-question"
                      key={question}
                    >
                      <span>{index + 1}</span>

                      <p>{question}</p>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Research Concepts */}
            <div className="result-card">
              <span className="section-label">
                Research Concepts
              </span>

              <div className="concept-grid">
                {result.concepts.map((concept) => (
                  <article
                    className="concept"
                    key={concept.name}
                  >
                    <h3>{concept.name}</h3>

                    <strong>Keywords</strong>

                    <div className="tags">
                      {concept.keywords.map(
                        (keyword) => (
                          <span key={keyword}>
                            {keyword}
                          </span>
                        ),
                      )}
                    </div>

                    <strong>Synonyms</strong>

                    <div className="tags">
                      {concept.synonyms.map(
                        (synonym) => (
                          <span key={synonym}>
                            {synonym}
                          </span>
                        ),
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Boolean Query */}
            <div className="result-card">
              <div className="query-header">
                <div>
                  <span className="section-label">
                    Boolean Search Query
                  </span>

                  <p>
                    Copy this query into academic databases
                    to find more targeted results.
                  </p>
                </div>

                <button
                  className="secondary-button"
                  onClick={copyQuery}
                >
                  Copy Query
                </button>
              </div>

              <pre className="query">
                {result.booleanQuery}
              </pre>
            </div>

            {/* Search Tips */}
            <div className="result-card">
              <span className="section-label">
                Search Tips
              </span>

              <div className="tips">
                {result.searchTips.map(
                  (tip, index) => (
                    <div
                      className="tip"
                      key={tip}
                    >
                      <span>{index + 1}</span>

                      <p>{tip}</p>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Search Refinement */}
            <div className="result-card">
              <span className="section-label">
                Search Refinement
              </span>

              <p>
                Adjust your search strategy depending on
                the number of results you get.
              </p>

              <div className="refinement-grid">

                {/* Too Many */}
                <div className="refinement">
                  <h3>
                    Too many results?
                  </h3>

                  {result.refinement.tooManyResults.map(
                    (item) => (
                      <div
                        className="refinement-item"
                        key={item}
                      >
                        <span>+</span>

                        <p>{item}</p>
                      </div>
                    ),
                  )}
                </div>

                {/* Too Few */}
                <div className="refinement">
                  <h3>
                    Too few results?
                  </h3>

                  {result.refinement.tooFewResults.map(
                    (item) => (
                      <div
                        className="refinement-item"
                        key={item}
                      >
                        <span>+</span>

                        <p>{item}</p>
                      </div>
                    ),
                  )}
                </div>

              </div>
            </div>

            {/* Research Resources */}
            <ResearchResources />

          </section>
        )}

      </main>
    </div>
  );
}

export default App;