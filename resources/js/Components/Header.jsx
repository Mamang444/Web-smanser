import React from "react";

export default function Header() {
    return (
        <header style={{
            background: "white",
            borderBottom: "1px solid #e5e7eb",
            padding: "20px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        }}>
            <div>
                <h1 style={{margin:0}}>SMK Nusantara</h1>
                <span style={{fontSize:"12px", color:"#6b7280"}}>
                    Sekolah Unggul & Berkarakter
                </span>
            </div>

            <nav style={{display:"flex", gap:"30px"}}>
                <a href="#">Beranda</a>
                <a href="#">Profil</a>
                <a href="#">Jurusan</a>
                <a href="#">Berita</a>
                <a href="#">Kontak</a>
            </nav>

            <button style={{
                background:"#2563eb",
                color:"white",
                border:"none",
                padding:"10px 18px",
                borderRadius:"6px",
                cursor:"pointer"
            }}>
                PPDB 2026
            </button>
        </header>
    );
}