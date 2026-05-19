import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />

      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {children}
      </div>
    </div>
  );
}