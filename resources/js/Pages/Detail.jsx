import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";

export default function Detail() {
  const { id } = useParams();
  const [berita, setBerita] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/api/berita/${id}`)
      .then(res => res.json())
      .then(data => setBerita(data));
  }, [id]);

  return (
    <Layout>
      <div style={{ flex: 3 }}>
        {berita ? (
          <>
            <h1>{berita.title}</h1>
            <p>{berita.content}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>

      <Sidebar />
    </Layout>
  );
}