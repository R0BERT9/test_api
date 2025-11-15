const BASE_URL = "https://ghibliapi.vercel.app";

export async function fetchFilms() {
  const res = await fetch(`${BASE_URL}/films`);
  return res.json();
}
