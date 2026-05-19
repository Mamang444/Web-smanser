import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/berita")
      .then(res => res.json())
      .then(data => setList(data));
  }, []);

  return (
    <div style={{ flex: 1 }}>
      <h3>Berita Terkini</h3>

      {list.slice(0, 5).map(item => (
        <p key={item.id}>
          <Link to={`/berita/${item.id}`}>
            {item.title}
          </Link>
        </p>
      ))}
    </div>
  );
}