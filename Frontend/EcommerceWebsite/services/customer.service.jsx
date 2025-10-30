const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error("API URL is not defined. Please check your environment variables.");
}

export const getCustomers = async () => {
  const res = await fetch(`${API_URL}/customers`);
  return res.json();
};