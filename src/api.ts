export const fetchClashData = async (endpoint: string, token: string) => {
  const res = await fetch(`https://api.clashroyale.com/v1/${endpoint}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("API error");
  return res.json();
};
