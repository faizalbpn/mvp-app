import React from "react";
import useSWR from "swr";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("../components/Map"), { ssr: false });

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Home() {
  const { data: reports } = useSWR("/api/reports", fetcher, { fallbackData: [] });

  return (
    <div style={{ padding: 20 }}>
      <h1>Daftar Laporan</h1>
      <a href="/new-report">Tambah Laporan</a>
      <div style={{ height: 400, marginTop: 20 }}>
        <Map reports={reports} />
      </div>
      <ul>
        {reports?.map((r: any) => (
          <li key={r.id}>
            <strong>{r.title}</strong> — {r.description} {r.photo_url && <a href={r.photo_url}>foto</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}
