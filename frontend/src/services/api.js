const BASE_URL = "http://localhost:8000";

export async function getDashboardData() {
  const response = await fetch(`${BASE_URL}/dashboard`);

  if (!response.ok) {
    throw new Error("Failed to fetch the dashboard data");
  }

  return response.json();
}
