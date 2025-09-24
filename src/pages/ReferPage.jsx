// src/pages/ReferPage.jsx
import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export default function ReferPage() {
  const { currentUser } = useAuth();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [experience, setExperience] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "jobOpenings"), {
        title,
        company,
        location,
        description,
        experience,
        postedBy: currentUser?.email || "Anonymous",
        createdAt: serverTimestamp(),
      });

      alert("Job Opening Posted Successfully ✅");

      setTitle("");
      setCompany("");
      setLocation("");
      setDescription("");
      setExperience("");
    } catch (error) {
      console.error("Error posting job opening:", error);
      alert("Error posting job. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "3rem", maxWidth: "700px", margin: "auto" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem" }}>
        Post a Job Opening
      </h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
          style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Experience (e.g. 2-4 years)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          required
          style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid #ccc" }}
        />
        <textarea
          placeholder="Job Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="5"
          style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            background: "linear-gradient(45deg, #10b981, #059669)",
            color: "white",
            padding: "0.75rem",
            borderRadius: "8px",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer"
          }}
        >
          {loading ? "Posting..." : "Submit Opening"}
        </button>
      </form>
    </div>
  );
}
