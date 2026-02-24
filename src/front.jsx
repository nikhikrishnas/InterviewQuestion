import React, { useRef, useState } from "react";

export default function InterviewQuestionsUI() {
  const fileRef = useRef(null);

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Demo output (UI only)
  const [questions, setQuestions] = useState([]);

  const handlePickFile = () => fileRef.current?.click();

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) setFile(f);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleGenerate = async () => {
    // UI demo only (replace with API call)
    setIsGenerating(true);
    setQuestions([]);

    setTimeout(() => {
      setQuestions([
        "Tell me about yourself and how your recent projects relate to this role.",
        "Explain a time you faced a challenging bug and how you debugged it.",
        "How do you optimize a web app for performance and scalability?",
        "Describe your experience with databases and writing efficient queries.",
        "What are your strengths and areas you’re currently improving?",
      ]);
      setIsGenerating(false);
    }, 900);
  };

  return (
    <div style={styles.page}>
      {/* Top bar */}
      <header style={styles.topbar}>
        <div style={styles.brand}>
          <div style={styles.logo}>RN</div>
          <div>
            <div style={styles.brandTitle}>RoleNavigator</div>
            <div style={styles.brandSub}>AI-Powered Interview Questions Generation</div>
          </div>
        </div>

        <button style={styles.newBtn} type="button">
          + New Session
        </button>
      </header>

      {/* Main */}
      <main style={styles.main}>
        <h1 style={styles.h1}>Generate Interview Questions in Seconds</h1>
        <p style={styles.sub}>
          Upload your resume and optionally add a job description to get tailored interview questions
          based on your profile and target role.
        </p>

        <div style={styles.card}>
          {/* Upload box */}
          <div
            style={styles.uploadBox}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            role="button"
            tabIndex={0}
          >
            <div style={styles.cloudWrap}>
              <div style={styles.cloudIcon}>☁️</div>
            </div>

            <div style={styles.uploadTitle}>Upload Your Resume</div>
            <div style={styles.uploadHint}>
              Drag and drop your PDF file here, or click to browse
            </div>

            <div style={styles.uploadNote}>
              For best results, use a text-based PDF resume (not scanned images).
            </div>

            <input
              ref={fileRef}
              type="file"
              accept=".pdf"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

            <button type="button" style={styles.chooseBtn} onClick={handlePickFile}>
              Choose File
            </button>

            {file && (
              <div style={styles.filePill}>
                <span style={styles.fileDot} />
                <span style={styles.fileName}>{file.name}</span>
              </div>
            )}
          </div>

          {/* Job description */}
          <div style={styles.jdCard}>
            <div style={styles.jdTitle}>Job Description (Optional)</div>
            <div style={styles.jdSub}>
              Paste a job description to get job-specific interview questions powered by AI
            </div>

            <textarea
              style={styles.textarea}
              placeholder={`Paste the job description here... (e.g., "We are looking for a React developer with 3+ years of experience...")`}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          {/* Generate button */}
          <div style={styles.btnRow}>
            <button
              type="button"
              style={{
                ...styles.primaryBtn,
                opacity: !file || isGenerating ? 0.7 : 1,
                cursor: !file || isGenerating ? "not-allowed" : "pointer",
              }}
              disabled={!file || isGenerating}
              onClick={handleGenerate}
            >
              {isGenerating ? "Generating..." : "⚡ Generate Interview Questions"}
            </button>
          </div>
        </div>

        {/* Output section (optional but useful UI) */}
        <div style={styles.outputCard}>
          <div style={styles.outputTitle}>Generated Questions</div>
          <div style={styles.outputSub}>
            Your AI-generated interview questions will appear here.
          </div>

          {questions.length === 0 ? (
            <div style={styles.emptyState}>
              {isGenerating
                ? "Working on it…"
                : "Upload a resume and click “Generate Interview Questions” to see results."}
            </div>
          ) : (
            <ol style={styles.list}>
              {questions.map((q, i) => (
                <li key={i} style={styles.listItem}>
                  {q}
                </li>
              ))}
            </ol>
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f6f8fb",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
    color: "#0f172a",
  },

  topbar: {
    height: 64,
    background: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
  },

  brand: { display: "flex", alignItems: "center", gap: 12 },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 10,
    background: "#e7f0ff",
    color: "#2563eb",
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
  },
  brandTitle: { fontWeight: 800, fontSize: 16, lineHeight: "18px" },
  brandSub: { fontSize: 12, color: "#64748b", marginTop: 2 },

  newBtn: {
    background: "#3b82f6",
    border: "1px solid #3b82f6",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },

  main: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "48px 16px 60px",
  },

  h1: { textAlign: "center", fontSize: 34, margin: "0 0 10px", fontWeight: 900 },
  sub: {
    textAlign: "center",
    margin: "0 auto 26px",
    maxWidth: 650,
    color: "#475569",
    lineHeight: 1.6,
  },

  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
  },

  uploadBox: {
    border: "2px dashed #cbd5e1",
    borderRadius: 14,
    padding: "34px 18px",
    textAlign: "center",
    background: "#ffffff",
  },

  cloudWrap: {
    width: 54,
    height: 54,
    margin: "0 auto 8px",
    borderRadius: 14,
    background: "#f1f5ff",
    display: "grid",
    placeItems: "center",
  },
  cloudIcon: { fontSize: 22 },

  uploadTitle: { fontSize: 18, fontWeight: 900, marginTop: 6 },
  uploadHint: { color: "#475569", marginTop: 6 },
  uploadNote: { color: "#94a3b8", marginTop: 10, fontSize: 12 },

  chooseBtn: {
    marginTop: 14,
    background: "#3b82f6",
    color: "#fff",
    border: "1px solid #3b82f6",
    padding: "10px 16px",
    borderRadius: 10,
    fontWeight: 800,
    cursor: "pointer",
  },

  filePill: {
    marginTop: 14,
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 12px",
    borderRadius: 999,
    border: "1px solid #e2e8f0",
    background: "#f8fafc",
  },
  fileDot: { width: 8, height: 8, borderRadius: 999, background: "#22c55e" },
  fileName: { fontSize: 13, color: "#0f172a", fontWeight: 700 },

  jdCard: {
    marginTop: 14,
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: 14,
    background: "#fff",
  },
  jdTitle: { fontWeight: 900, marginBottom: 6 },
  jdSub: { color: "#64748b", fontSize: 13, marginBottom: 10 },

  textarea: {
    width: "100%",
    minHeight: 140,
    resize: "vertical",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
    padding: 12,
    outline: "none",
    fontSize: 14,
    lineHeight: 1.5,
  },

  btnRow: { display: "flex", justifyContent: "center", marginTop: 18 },
  primaryBtn: {
    background: "#3b82f6",
    border: "1px solid #3b82f6",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: 12,
    fontWeight: 900,
  },

  outputCard: {
    marginTop: 18,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
  },
  outputTitle: { fontWeight: 900, fontSize: 16 },
  outputSub: { color: "#64748b", fontSize: 13, marginTop: 4 },

  emptyState: {
    marginTop: 14,
    border: "1px dashed #cbd5e1",
    borderRadius: 14,
    padding: 16,
    color: "#64748b",
    background: "#f8fafc",
  },

  list: { marginTop: 14, paddingLeft: 18 },
  listItem: {
    marginBottom: 10,
    lineHeight: 1.6,
    color: "#0f172a",
    fontWeight: 600,
  },
};