import React, { useState } from "react";

export default function NewReport() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);

  async function handleSubmit(e: any) {
    e.preventDefault();
    const token = localStorage.getItem("token"); // simple auth usage
    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", description);
    fd.append("lat", lat);
    fd.append("lng", lng);
    if (photo) fd.append("photo", photo);
    const res = await fetch((process.env.NEXT_PUBLIC_API_URL || "") + "/api/reports", {
      method: "POST",
      body: fd,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (res.ok) {
      alert("Laporan terkirim");
      location.href = "/";
    } else {
      alert("Error");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Tambah Laporan</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Judul<input value={title} onChange={e => setTitle(e.target.value)} /></label>
        </div>
        <div>
          <label>Deskripsi<textarea value={description} onChange={e => setDescription(e.target.value)} /></label>
        </div>
        <div>
          <label>Lat<input value={lat} onChange={e => setLat(e.target.value)} /></label>
        </div>
        <div>
          <label>Lng<input value={lng} onChange={e => setLng(e.target.value)} /></label>
        </div>
        <div>
          <label>Foto<input type="file" onChange={e => setPhoto(e.target.files ? e.target.files[0] : null)} /></label>
        </div>
        <button type="submit">Kirim</button>
      </form>
    </div>
  );
}
