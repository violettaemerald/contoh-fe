"use client";

import { useState, useEffect, useCallback } from "react";

export interface Buku {
  id: number;
  judul: string;
  pengarang?: string;
  penerbit?: string;
  tahun?: number;
  kategori?: string;
  stok?: number;
}

export function useAllBuku() {
  const [data, setData] = useState<Buku[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/buku/Buku")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}

export function useBukuById(id: string | null) {
  const [data, setData] = useState<Buku | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/buku/Buku/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { data, loading, error };
}

export function useBukuByJudul() {
  const [data, setData] = useState<Buku[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback((judul: string) => {
    if (!judul.trim()) return;
    setLoading(true);
    fetch(`/api/buku/Buku/judul/${encodeURIComponent(judul)}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((result) => setData(Array.isArray(result) ? result : [result]))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error, search };
}