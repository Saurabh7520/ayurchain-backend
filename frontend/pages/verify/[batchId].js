import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function VerifyPage() {
  const router = useRouter();
  const { batchId } = router.query;
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (batchId) {
      fetch(`${process.env.BACKEND_URL}/api/batch/${batchId}`)
        .then((res) => res.json())
        .then((data) => {
          setHistory(data.history || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [batchId]);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h2>Batch Verification: {batchId}</h2>
      {history.length === 0 ? (
        <p>No records found.</p>
      ) : (
        <ul>
          {history.map((entry, i) => (
            <li key={i}>
              <b>{entry.stage}</b> → {entry.details}  
              <br />
              <small>{entry.timestamp}</small>
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}