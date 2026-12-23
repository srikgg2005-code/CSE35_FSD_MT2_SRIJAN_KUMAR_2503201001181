const API = "http://localhost:4000";

export async function http(method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  }).catch(() => {
    throw new Error("The backend is not responding. Start it and try again.");
  });

  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}
