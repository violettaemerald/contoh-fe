export async function GET(request) {
  const BACKEND_URL = "https://be-perpustakaan-production-6784.up.railway.app";
  
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path") || "/Buku";

  try {
    const res = await fetch(`${BACKEND_URL}${path}`);
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: String(error) }, { status: 500 });
  }
}