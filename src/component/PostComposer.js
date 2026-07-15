import React, { useState } from "react";

const platformRules = {
  twitter: 280,
  instagram: 2200,
  linkedin: 3000,
};

function PostComposer() {
  const [text, setText] = useState("");
  const [platform, setPlatform] = useState("twitter");

  const limit = platformRules[platform];
  const remaining = limit - text.length;

  const isExceeded = remaining < 0;

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Post Composer</h2>

      {/* Platform Selection */}
      <select onChange={(e) => setPlatform(e.target.value)}>
        <option value="twitter">Twitter</option>
        <option value="instagram">Instagram</option>
        <option value="linkedin">LinkedIn</option>
      </select>

      {/* Text Area */}
      <textarea
        rows="5"
        style={{ width: "100%", marginTop: "10px" }}
        placeholder="Write your post..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Character Counter */}
      <p style={{ color: isExceeded ? "red" : "green" }}>
        {remaining} characters remaining
      </p>

      {/* Error Message */}
      {isExceeded && <p style={{ color: "red" }}>Character limit exceeded!</p>}
    </div>
  );
}

export default PostComposer;