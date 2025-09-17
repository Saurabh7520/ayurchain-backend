import { useState } from "react";

export default function Home() {
  const [batchId, setBatchId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `/verify/${batchId}`;
  };

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>🌿 AyurChain</h1>
      <p>Track your Ayurvedic herbs with blockchain transparency.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Batch ID"
          value={batchId}
          onChange={(e) => setBatchId(e.target.value)}
          required
        />
        <button type="submit">Verify</button>
      </form>
    </div>
  );
}